// Cloudflare Stream integration for IBT course video.
//
// Why Stream and not the Supabase bucket the rest of the portal uses: 40 hours
// of 1080p is roughly 60-80 GB, and a single 45-minute module is around a
// gigabyte. Supabase Storage caps a free project at 1 GB total and 50 MB per
// file, and even on Pro the egress runs to about $6.30 per student who watches
// everything, delivered from us-west-1 to students in Dubai. Stream bills per
// minute *delivered* with no egress charge and no regional premium, includes
// encoding and adaptive bitrate, and is edge-delivered.
//
// Everything here is server-only. The API token can create and delete videos on
// the account, and the signing key can mint playback tokens for any video —
// neither may ever reach the browser. The one public value is the customer
// subdomain, which appears in playback URLs anyway.
import crypto from "node:crypto";

const ACCOUNT_ID = process.env.CLOUDFLARE_ACCOUNT_ID;
const API_TOKEN = process.env.CLOUDFLARE_STREAM_API_TOKEN;
const KEY_ID = process.env.CLOUDFLARE_STREAM_KEY_ID;
const PRIVATE_KEY = process.env.CLOUDFLARE_STREAM_PRIVATE_KEY;
// Read at runtime, not build time.
//
// This was originally NEXT_PUBLIC_, which Next inlines into the bundle during
// `next build` — so on a host that builds before the environment is populated,
// the literal `undefined` gets baked in and setting the variable afterwards has
// no effect. The value is only ever used server-side (to construct playback
// URLs), so it never needed the prefix. The old name is still accepted so an
// existing deployment doesn't break on upgrade.
const CUSTOMER_CODE =
  process.env.CLOUDFLARE_STREAM_CUSTOMER_CODE || process.env.NEXT_PUBLIC_CLOUDFLARE_STREAM_CUSTOMER_CODE;

const API_BASE = "https://api.cloudflare.com/client/v4";

/** Can we upload? Needs the account and an API token. */
export function canUploadToStream() {
  return !!(ACCOUNT_ID && API_TOKEN);
}

/** Can we mint signed playback URLs? Needs the signing key as well. */
export function canSignStream() {
  return !!(KEY_ID && PRIVATE_KEY && CUSTOMER_CODE);
}

/**
 * Which pieces are missing, for an admin screen to say so precisely rather than
 * failing with a generic error.
 */
export function streamConfigStatus() {
  return {
    accountId: !!ACCOUNT_ID,
    apiToken: !!API_TOKEN,
    signingKeyId: !!KEY_ID,
    privateKey: !!PRIVATE_KEY,
    customerCode: !!CUSTOMER_CODE,
    canUpload: canUploadToStream(),
    canSign: canSignStream(),
  };
}

type CfResponse<T> = { success: boolean; result: T; errors?: { code: number; message: string }[] };

async function cf<T>(path: string, init?: RequestInit): Promise<{ ok: true; result: T } | { ok: false; error: string }> {
  if (!ACCOUNT_ID || !API_TOKEN) return { ok: false, error: "Cloudflare Stream isn't configured." };

  try {
    const res = await fetch(`${API_BASE}/accounts/${ACCOUNT_ID}${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${API_TOKEN}`, ...(init?.headers ?? {}) },
      cache: "no-store",
    });
    const body = (await res.json()) as CfResponse<T>;
    if (!res.ok || !body.success) {
      return { ok: false, error: body.errors?.map((e) => e.message).join("; ") || `Cloudflare returned ${res.status}` };
    }
    return { ok: true, result: body.result };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : "Couldn't reach Cloudflare." };
  }
}

export type StreamVideo = {
  uid: string;
  readyToStream: boolean;
  status?: { state?: string; pctComplete?: string; errorReasonText?: string };
  duration?: number;
  thumbnail?: string;
  meta?: Record<string, string>;
};

/**
 * A one-time URL the browser can PUT a file to directly.
 *
 * The file never passes through the app server, which is the whole point — a
 * 45-minute module would otherwise have to be buffered in a Next.js request
 * body. `requireSignedURLs` is set at creation so a video is never publicly
 * playable, even in the window before anything else runs.
 *
 * maxDurationSeconds is Cloudflare's own guard; it refuses uploads longer than
 * this. Four hours is far above any plausible lesson and well below the account
 * limit.
 */
// Only our own site may embed a video, so a leaked manifest URL is far less
// useful than it would otherwise be. Belt and braces with signed URLs.
//
// NOTE: this is set per-video at upload time and is NOT retroactive. The
// lessons uploaded on specialminds.ae carry that site's list; when IBT moved
// to the Academy (Dec 2026) specialminds.academy was added to each of them
// through the Cloudflare API. specialminds.ae stays on the list so nothing
// breaks for a student mid-lesson during the switch-over.
const ALLOWED_ORIGINS = [
  "specialminds.academy",
  "www.specialminds.academy",
  "specialminds.ae",
  "www.specialminds.ae",
  "localhost:3000",
];

/** Cloudflare's hard ceiling for a single Stream upload. */
export const STREAM_MAX_BYTES = 30 * 1024 * 1024 * 1024;

/**
 * Opens a resumable (tus) upload and returns a URL the browser can send to.
 *
 * Deliberately NOT /stream/direct_upload. That endpoint hands back a URL you
 * POST the whole file to in one multipart request, and Cloudflare rejects that
 * request with a 413 above 200 MB — which is most of a lesson. tus is the only
 * documented route to the 30 GB ceiling, and because it uploads in chunks it
 * also survives a dropped connection twenty minutes into a big file, which the
 * single POST could not.
 *
 * The upload URL is one-time and scoped to this one video, so handing it to the
 * browser grants nothing else on the account — the API token stays server-side.
 *
 * Settings that were a JSON body on the old endpoint have to travel as tus
 * Upload-Metadata here: comma-separated `key base64value` pairs, except valueless
 * flags like requiresignedurls, where the key's presence is the value.
 */
export async function createStreamTusUpload(
  name: string,
  uploadLength: number,
  maxDurationSeconds = 4 * 60 * 60
): Promise<{ ok: true; uploadUrl: string; uid: string } | { ok: false; error: string }> {
  if (!canUploadToStream()) return { ok: false, error: "Cloudflare Stream isn't configured." };

  const b64 = (v: string) => Buffer.from(v).toString("base64");
  const metadata = [
    `name ${b64(name)}`,
    "requiresignedurls",
    `allowedorigins ${b64(ALLOWED_ORIGINS.join(","))}`,
    `maxdurationseconds ${b64(String(maxDurationSeconds))}`,
  ].join(",");

  let res: Response;
  try {
    res = await fetch(`${API_BASE}/accounts/${ACCOUNT_ID}/stream?direct_user=true`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        "Tus-Resumable": "1.0.0",
        "Upload-Length": String(uploadLength),
        "Upload-Metadata": metadata,
      },
    });
  } catch {
    return { ok: false, error: "Couldn't reach Cloudflare to start the upload." };
  }

  // A tus create returns 201 with the upload URL in Location and the video's id
  // in stream-media-id. There is no JSON body to read, so failures have to be
  // reported from the status — the body on an error IS json, hence the attempt.
  if (res.status !== 201) {
    let detail = "";
    try {
      const body = (await res.json()) as { errors?: { message: string }[] };
      detail = body.errors?.map((e) => e.message).join(", ") ?? "";
    } catch {
      /* non-JSON error body; the status is all we have */
    }
    return { ok: false, error: detail || `Cloudflare refused the upload (${res.status}).` };
  }

  const uploadUrl = res.headers.get("Location");
  const uid = res.headers.get("stream-media-id");
  if (!uploadUrl || !uid) return { ok: false, error: "Cloudflare didn't return an upload URL." };

  return { ok: true, uploadUrl, uid };
}

/** Encoding progress and, once ready, the exact duration. */
export async function getStreamVideo(uid: string) {
  return cf<StreamVideo>(`/stream/${encodeURIComponent(uid)}`);
}

export async function deleteStreamVideo(uid: string) {
  return cf<unknown>(`/stream/${encodeURIComponent(uid)}`, { method: "DELETE" });
}

function base64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/**
 * Mints a signed playback token for one video.
 *
 * RS256, signed with the private half of a Stream signing key. The token names
 * a single video (`sub`) and expires, so handing it to a browser grants
 * time-limited access to that lesson and nothing else — the same shape as the
 * signed Supabase URLs the rest of the portal uses.
 *
 * Four hours matches resolveVideoUrl's Supabase TTL: generous for a 45-minute
 * lesson with pauses, useless by the next day.
 */
export function signStreamToken(uid: string, ttlSeconds = 4 * 60 * 60) {
  if (!KEY_ID || !PRIVATE_KEY) return null;

  const now = Math.floor(Date.now() / 1000);
  const header = { alg: "RS256", kid: KEY_ID };
  const payload = {
    sub: uid,
    kid: KEY_ID,
    exp: now + ttlSeconds,
    // 30 seconds of leeway for clock skew between us and the edge.
    nbf: now - 30,
  };

  const signingInput = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;

  // The key is stored base64-encoded (Cloudflare hands it over that way, and it
  // keeps a multi-line PEM out of a single-line .env file).
  const pem = PRIVATE_KEY.includes("BEGIN")
    ? PRIVATE_KEY.replace(/\\n/g, "\n")
    : Buffer.from(PRIVATE_KEY, "base64").toString("utf8");

  try {
    const signature = crypto.createSign("RSA-SHA256").update(signingInput).end().sign(pem);
    return `${signingInput}.${base64url(signature)}`;
  } catch {
    // A malformed key shouldn't take the lesson page down — the caller renders
    // the "video unavailable" state instead.
    return null;
  }
}

/** Signed HLS manifest for a Stream video, or null if signing isn't configured. */
export function streamPlaybackUrl(uid: string, ttlSeconds?: number) {
  if (!CUSTOMER_CODE) return null;
  const token = signStreamToken(uid, ttlSeconds);
  if (!token) return null;
  return `https://customer-${CUSTOMER_CODE}.cloudflarestream.com/${token}/manifest/video.m3u8`;
}

export type StreamCheck = { step: string; ok: boolean; detail: string };

/**
 * Actually exercises the configuration, rather than checking that variables are
 * merely present.
 *
 * A presence check can't tell you a value is wrong, which is the failure mode
 * that matters: a truncated private key, a customer code pasted as a full
 * hostname, a token scoped to the wrong product. Each of those produces exactly
 * the same "video isn't available" as a missing variable, and none of them is
 * debuggable from a hosting panel. This calls Cloudflare and reports which link
 * in the chain breaks.
 *
 * Runs server-side and returns no secrets — only lengths and shapes.
 */
export async function streamSelfTest(sampleVideoUid?: string): Promise<StreamCheck[]> {
  const checks: StreamCheck[] = [];

  const present = [
    ["CLOUDFLARE_ACCOUNT_ID", ACCOUNT_ID],
    ["CLOUDFLARE_STREAM_API_TOKEN", API_TOKEN],
    ["CLOUDFLARE_STREAM_KEY_ID", KEY_ID],
    ["CLOUDFLARE_STREAM_PRIVATE_KEY", PRIVATE_KEY],
    ["CLOUDFLARE_STREAM_CUSTOMER_CODE", CUSTOMER_CODE],
  ] as const;

  const missing = present.filter(([, v]) => !v).map(([k]) => k);
  checks.push({
    step: "Variables present",
    ok: missing.length === 0,
    detail: missing.length ? `Missing: ${missing.join(", ")}` : "All five set",
  });
  if (missing.length) return checks;

  // Shape checks catch the paste mistakes a presence check can't.
  const codeLooksWrong = /^https?:|\.|\//.test(CUSTOMER_CODE!);
  checks.push({
    step: "Customer code shape",
    ok: !codeLooksWrong,
    detail: codeLooksWrong
      ? `Contains a dot, slash or protocol — it should be just the code, e.g. "abc123", not the full hostname (${CUSTOMER_CODE!.length} chars)`
      : `Looks right (${CUSTOMER_CODE!.length} chars)`,
  });

  const pem = PRIVATE_KEY!.includes("BEGIN")
    ? PRIVATE_KEY!.replace(/\\n/g, "\n")
    : (() => {
        try {
          return Buffer.from(PRIVATE_KEY!, "base64").toString("utf8");
        } catch {
          return "";
        }
      })();
  const pemOk = pem.includes("PRIVATE KEY");
  checks.push({
    step: "Private key decodes",
    ok: pemOk,
    detail: pemOk
      ? `Valid PEM (${PRIVATE_KEY!.length} chars stored)`
      : `Doesn't decode to a PEM — usually truncated on paste. Expect ~2,200 chars; got ${PRIVATE_KEY!.length}`,
  });

  // Does the token actually work against Stream on this account?
  const list = await cf<unknown[]>("/stream?per_page=1");
  checks.push({
    step: "API token reaches Stream",
    ok: list.ok,
    detail: list.ok ? "Authorised" : list.error,
  });

  if (!pemOk) return checks;

  const token = signStreamToken(sampleVideoUid ?? "diagnostic", 60);
  checks.push({
    step: "Playback token signs",
    ok: !!token,
    detail: token ? "Signed successfully" : "Signing failed — key ID and private key may be from different keys",
  });

  // The end-to-end proof: does Cloudflare accept a URL we just signed?
  if (token && sampleVideoUid) {
    try {
      const res = await fetch(
        `https://customer-${CUSTOMER_CODE}.cloudflarestream.com/${token}/manifest/video.m3u8`,
        { cache: "no-store" }
      );
      checks.push({
        step: "Signed playback accepted",
        ok: res.status === 200,
        detail:
          res.status === 200
            ? "Cloudflare served the manifest — playback works"
            : res.status === 401
              ? "401 — the signing key isn't recognised for this account"
              : res.status === 404
                ? "404 — customer code is wrong, or the video isn't on this account"
                : `Cloudflare returned ${res.status}`,
      });
    } catch (err) {
      checks.push({
        step: "Signed playback accepted",
        ok: false,
        detail: err instanceof Error ? err.message : "Request failed",
      });
    }
  }

  return checks;
}

/** Poster image, same signing. Used for the player's preview frame. */
export function streamThumbnailUrl(uid: string, ttlSeconds?: number) {
  if (!CUSTOMER_CODE) return null;
  const token = signStreamToken(uid, ttlSeconds);
  if (!token) return null;
  return `https://customer-${CUSTOMER_CODE}.cloudflarestream.com/${token}/thumbnails/thumbnail.jpg`;
}
