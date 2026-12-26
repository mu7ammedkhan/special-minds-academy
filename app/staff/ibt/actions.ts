"use server";
import { revalidatePath } from "next/cache";
import { getCurrentAppUser, isStaffRole, isMasterAdmin } from "@/lib/auth";
import { ibtDb } from "@/lib/ibt-portal.server";
import { reconcilePendingIbtPayments } from "@/lib/ibt-payment.server";
import { canUploadToStream, createStreamTusUpload, getStreamVideo, STREAM_MAX_BYTES } from "@/lib/cloudflare-stream";
import {
  DEFAULT_COHORT,
  VIDEO_BUCKET,
  certificateSerial,
  formatDuration,
  slugify,
  type EnrolmentStatus,
  type IbtEnrolmentRow,
  type VideoProvider,
} from "@/lib/ibt-portal";

// Anything that can meaningfully refuse returns this and is driven through
// <ActionForm> (useActionState). Actions that can only succeed or no-op keep the
// plain `(formData) => void` shape the rest of /staff uses.
export type ActionState = { ok?: boolean; error?: string; message?: string };

// RLS already restricts every table here to is_staff(), so this is
// defence-in-depth rather than the gate — but it also turns a policy rejection
// (which surfaces as a confusing empty result) into a clear refusal.
async function requireStaff() {
  const appUser = await getCurrentAppUser();
  if (!appUser || !isStaffRole(appUser.role) || appUser.suspended) return null;
  return appUser;
}

function refresh() {
  revalidatePath("/staff/ibt");
  revalidatePath("/staff/ibt/curriculum");
  revalidatePath("/staff/ibt/royalty");
}

// ---------- payments ----------

// The Academy has no Ziina webhook of its own (see lib/ibt-payment.server.ts),
// so a student who paid but closed the tab before the thank-you page stays
// Pending until this asks Stripe or Ziina directly.
export async function checkPendingPayments(_prev: ActionState, _formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  if (!process.env.IBT_PAYMENT_SECRET) return { error: "IBT_PAYMENT_SECRET isn't set on the server, so payments can't be recorded." };
  const r = await reconcilePendingIbtPayments();
  refresh();
  if (r.checked === 0) return { ok: true, message: "No pending payments to check." };
  return {
    ok: true,
    message: `Checked ${r.checked} pending ${r.checked === 1 ? "payment" : "payments"}: ${r.completed} now marked paid${r.failed ? `, ${r.failed} couldn't be checked (try again later)` : ""}.`,
  };
}

// ---------- curriculum ----------

export async function createModule(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const title = String(formData.get("title") || "").trim();
  if (!title) return { error: "A module needs a title." };

  const { error } = await (await ibtDb())
    .from("ibt_modules")
    .insert({
      cohort: String(formData.get("cohort") || DEFAULT_COHORT),
      title,
      slug: slugify(String(formData.get("slug") || "") || title),
      topic_area: String(formData.get("topic_area") || "").trim() || null,
      summary: String(formData.get("summary") || "").trim() || null,
      position: Number(formData.get("position") || 0),
    });

  refresh();
  return error ? { error: error.message } : { ok: true, message: `Module "${title}" added.` };
}

export async function updateModule(formData: FormData) {
  if (!(await requireStaff())) return;
  await (await ibtDb())
    .from("ibt_modules")
    .update({
      title: String(formData.get("title") || "").trim(),
      topic_area: String(formData.get("topic_area") || "").trim() || null,
      summary: String(formData.get("summary") || "").trim() || null,
      position: Number(formData.get("position") || 0),
      is_published: formData.get("is_published") === "on",
    })
    .eq("id", String(formData.get("id")));
  refresh();
}

// Master-admin only, same as the other destructive actions in /staff. This
// cascades to the module's lessons and to every student's progress on them,
// which is why it isn't offered to every staff role.
export async function deleteModule(formData: FormData) {
  const appUser = await requireStaff();
  if (!isMasterAdmin(appUser?.role)) return;
  await (await ibtDb()).from("ibt_modules").delete().eq("id", String(formData.get("id")));
  refresh();
}

export async function createLesson(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const title = String(formData.get("title") || "").trim();
  const moduleId = String(formData.get("module_id") || "");
  const duration = Number(formData.get("duration_seconds") || 0);
  if (!title || !moduleId) return { error: "Pick a module and give the lesson a title." };
  // The duration is the denominator behind every percentage the agreement is
  // priced on, so it can't be allowed to default to zero.
  if (!Number.isFinite(duration) || duration <= 0) {
    return {
      error:
        "Duration must be a positive number of seconds. If you're uploading to Cloudflare Stream, leave it as 1 — the real value is read from the file.",
    };
  }

  const { error } = await (await ibtDb())
    .from("ibt_lessons")
    .insert({
      module_id: moduleId,
      title,
      slug: slugify(String(formData.get("slug") || "") || title),
      objective: String(formData.get("objective") || "").trim() || null,
      duration_seconds: Math.round(duration),
      video_provider: String(formData.get("video_provider") || "supabase") as VideoProvider,
      video_ref: String(formData.get("video_ref") || "").trim() || null,
      is_required: formData.get("is_required") === "on",
      position: Number(formData.get("position") || 0),
    });

  refresh();
  return error ? { error: error.message } : { ok: true, message: `Lesson "${title}" added.` };
}

export async function updateLesson(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const duration = Number(formData.get("duration_seconds") || 0);
  if (!Number.isFinite(duration) || duration <= 0) return { error: "Duration must be a positive number of seconds." };

  const { error } = await (await ibtDb())
    .from("ibt_lessons")
    .update({
      title: String(formData.get("title") || "").trim(),
      objective: String(formData.get("objective") || "").trim() || null,
      duration_seconds: Math.round(duration),
      video_provider: String(formData.get("video_provider") || "supabase") as VideoProvider,
      video_ref: String(formData.get("video_ref") || "").trim() || null,
      captions_ref: String(formData.get("captions_ref") || "").trim() || null,
      is_required: formData.get("is_required") === "on",
      is_published: formData.get("is_published") === "on",
      position: Number(formData.get("position") || 0),
    })
    .eq("id", String(formData.get("id")));

  refresh();
  return error ? { error: error.message } : { ok: true, message: "Saved." };
}

/**
 * Sets a lesson's materials — the slide decks, handouts and references Schedule 1
 * obliges the Partner to deliver alongside each module.
 *
 * Entered as `Label | https://url` per line rather than as a repeating field set:
 * whoever is transferring the partner's material has a list, and a textarea takes
 * a list. Rows that don't parse are dropped rather than saved half-formed.
 */
export async function updateLessonResources(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  const lines = String(formData.get("resources") || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const resources: { label: string; url: string }[] = [];
  const bad: string[] = [];

  for (const line of lines) {
    // Split on the last pipe so a label may itself contain one.
    const cut = line.lastIndexOf("|");
    const label = (cut >= 0 ? line.slice(0, cut) : "").trim();
    const url = (cut >= 0 ? line.slice(cut + 1) : line).trim();

    if (!/^https?:\/\//i.test(url)) {
      bad.push(line);
      continue;
    }
    resources.push({ label: label || url, url });
  }

  const { error } = await (await ibtDb())
    .from("ibt_lessons")
    .update({ resources })
    .eq("id", String(formData.get("id")));

  refresh();
  if (error) return { error: error.message };
  return {
    ok: true,
    message: bad.length
      ? `Saved ${resources.length}. Skipped ${bad.length} line${bad.length === 1 ? "" : "s"} with no http(s) URL.`
      : `Saved ${resources.length} material${resources.length === 1 ? "" : "s"}.`,
  };
}

export async function deleteLesson(formData: FormData) {
  const appUser = await requireStaff();
  if (!isMasterAdmin(appUser?.role)) return;
  await (await ibtDb()).from("ibt_lessons").delete().eq("id", String(formData.get("id")));
  refresh();
}

/**
 * Mints a one-shot signed upload URL so the browser can PUT a large file
 * straight into the private bucket, bypassing the app server entirely.
 *
 * This is the path that makes loading the real 40 hours possible. The
 * server-action upload below works but routes the whole file through Next's
 * request body, which is capped and would need the cap raised to something
 * absurd for a 45-minute 1080p module — and even then it would buffer a
 * gigabyte in the app process.
 *
 * The token is scoped by Supabase to exactly this one object path and expires on
 * use, so handing it to the browser grants nothing beyond writing this file.
 */
export async function createVideoUploadTicket(
  lessonId: string,
  filename: string,
  kind: "video" | "captions" = "video"
): Promise<{ ok: boolean; error?: string; path?: string; token?: string; bucket?: string }> {
  if (!(await requireStaff())) return { ok: false, error: "Not authorised." };
  if (!lessonId) return { ok: false, error: "No lesson selected." };

  const db = await ibtDb();
  const { data: lesson } = await db.from("ibt_lessons").select("id, slug").eq("id", lessonId).single();
  if (!lesson) return { ok: false, error: "Lesson not found." };

  const fallback = kind === "captions" ? "vtt" : "mp4";
  // Extension only — never the caller's filename, which would let a path
  // separator or a leading dot escape the intended prefix.
  const ext = (filename.split(".").pop() ?? fallback).toLowerCase().replace(/[^a-z0-9]/g, "") || fallback;
  const path = `${DEFAULT_COHORT}/${(lesson as { slug: string }).slug}-${Date.now()}.${ext}`;

  const { data, error } = await db.storage.from(VIDEO_BUCKET).createSignedUploadUrl(path);
  if (error || !data) return { ok: false, error: error?.message ?? "Couldn't start the upload." };

  return { ok: true, path: data.path, token: data.token, bucket: VIDEO_BUCKET };
}

/**
 * Points a lesson at a file that has already been uploaded directly.
 *
 * Separate from minting the ticket so a failed or abandoned browser upload never
 * leaves a lesson referencing an object that isn't there.
 */
export async function attachUploadedFile(
  lessonId: string,
  path: string,
  kind: "video" | "captions"
): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  if (!lessonId || !path) return { error: "Missing lesson or file path." };

  const db = await ibtDb();
  // Confirm the object really landed before recording it. Without this, a
  // silently-failed PUT would publish a lesson whose video 404s for every
  // student — and because ibt_lessons_publishable only checks that video_ref is
  // non-empty, nothing else would catch it.
  const folder = path.split("/").slice(0, -1).join("/");
  const name = path.split("/").pop()!;
  const { data: listed } = await db.storage.from(VIDEO_BUCKET).list(folder, { search: name, limit: 1 });
  if (!listed?.some((o) => o.name === name)) {
    return { error: "The upload didn't complete — nothing was found at that path. Please try again." };
  }

  const { error } = await db
    .from("ibt_lessons")
    .update(kind === "captions" ? { captions_ref: path } : { video_provider: "supabase", video_ref: path })
    .eq("id", lessonId);

  refresh();
  return error ? { error: error.message } : { ok: true, message: `${kind === "captions" ? "Captions" : "Video"} attached.` };
}

/**
 * Asks Cloudflare for a one-time upload URL. The browser PUTs the file straight
 * there, so a 45-minute module never touches the app server.
 */
export async function createStreamUploadTicket(
  lessonId: string,
  uploadLength: number
): Promise<{ ok: boolean; error?: string; uploadUrl?: string; uid?: string }> {
  if (!(await requireStaff())) return { ok: false, error: "Not authorised." };
  if (!canUploadToStream()) {
    return { ok: false, error: "Cloudflare Stream isn't configured — add the account ID and API token first." };
  }

  // tus declares the total size when the upload is opened, so an unreadable or
  // absurd size has to be caught here rather than halfway through the transfer.
  if (!Number.isInteger(uploadLength) || uploadLength <= 0) {
    return { ok: false, error: "Couldn't read that file's size." };
  }
  if (uploadLength > STREAM_MAX_BYTES) {
    return { ok: false, error: "That file is over Cloudflare's 30 GB limit for a single video." };
  }

  const db = await ibtDb();
  const { data: lesson } = await db.from("ibt_lessons").select("id, slug, title").eq("id", lessonId).single();
  if (!lesson) return { ok: false, error: "Lesson not found." };

  const meta = lesson as { slug: string; title: string };
  const result = await createStreamTusUpload(`${DEFAULT_COHORT} · ${meta.slug} · ${meta.title}`, uploadLength);
  if (!result.ok) return { ok: false, error: result.error };

  return { ok: true, uploadUrl: result.uploadUrl, uid: result.uid };
}

/**
 * Polls Cloudflare while it encodes, and attaches the video once ready.
 *
 * The valuable part is that Cloudflare reports the **exact** duration, which is
 * written straight onto the lesson. That removes the single most dangerous
 * manual field in the whole portal: duration is the denominator for every
 * progress percentage including the 90% the royalty depends on, and a typed
 * value that's slightly long makes a lesson impossible to complete.
 */
export async function finaliseStreamUpload(
  lessonId: string,
  uid?: string
): Promise<ActionState & { pending?: boolean; pct?: string; duration?: number }> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  // No uid means "repair this lesson": the upload landed and video_ref was
  // written, but the browser stopped polling before encoding finished, so the
  // duration is still the placeholder. That leaves a lesson a student completes
  // instantly — and clears the 90% royalty gate having watched nothing — so it
  // has to be recoverable without re-uploading a 45-minute file.
  if (!uid) {
    const { data: lesson } = await (await ibtDb())
      .from("ibt_lessons")
      .select("video_ref, video_provider")
      .eq("id", lessonId)
      .single();
    const row = lesson as { video_ref: string | null; video_provider: string } | null;
    if (!row?.video_ref || row.video_provider !== "stream") {
      return { error: "This lesson has no Cloudflare video to refresh." };
    }
    uid = row.video_ref;
  }

  const video = await getStreamVideo(uid);
  if (!video.ok) return { error: video.error };

  const v = video.result;
  if (v.status?.state === "error") {
    return { error: v.status.errorReasonText || "Cloudflare couldn't process that file." };
  }
  if (!v.readyToStream) {
    return { pending: true, pct: v.status?.pctComplete ?? "0", message: "Cloudflare is still encoding…" };
  }

  const duration = Math.round(v.duration ?? 0);
  if (duration <= 0) {
    return { error: "Cloudflare reported no duration for that file — please check it and try again." };
  }

  const { error } = await (await ibtDb())
    .from("ibt_lessons")
    .update({ video_provider: "stream", video_ref: uid, duration_seconds: duration })
    .eq("id", lessonId);

  refresh();
  return error
    ? { error: error.message }
    : { ok: true, duration, message: `Attached. Duration read from Cloudflare: ${formatDuration(duration)}.` };
}

/**
 * Small-file fallback for the in-page upload. Fine for a short clip or a .vtt;
 * use createVideoUploadTicket for anything sizeable.
 */
export async function uploadLessonVideo(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const id = String(formData.get("id"));
  const file = formData.get("video") as File | null;
  if (!file || file.size === 0) return { error: "Choose a file first." };

  const db = await ibtDb();
  const { data: lesson } = await db.from("ibt_lessons").select("id, slug").eq("id", id).single();
  if (!lesson) return { error: "Lesson not found." };

  const ext = file.name.split(".").pop()?.toLowerCase() || "mp4";
  const path = `${DEFAULT_COHORT}/${(lesson as { slug: string }).slug}-${Date.now()}.${ext}`;

  const { error: uploadError } = await db.storage.from(VIDEO_BUCKET).upload(path, file, {
    contentType: file.type || "video/mp4",
    upsert: false,
  });
  if (uploadError) return { error: uploadError.message };

  const { error } = await db.from("ibt_lessons").update({ video_provider: "supabase", video_ref: path }).eq("id", id);

  refresh();
  return error ? { error: error.message } : { ok: true, message: "Video uploaded and linked." };
}

// ---------- enrolments ----------

export async function grantEnrolment(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const email = String(formData.get("email") || "").trim();
  const netFeeRaw = String(formData.get("net_fee_aed") || "").trim();

  const { data, error } = await (await ibtDb()).rpc("ibt_grant_enrolment", {
    p_email: email,
    p_cohort: String(formData.get("cohort") || DEFAULT_COHORT),
    // Omitted rather than null: both have SQL defaults, so the generated types
    // make them optional and passing null is a type error. Same result.
    p_net_fee: netFeeRaw ? Number(netFeeRaw) : undefined,
    p_registration_id: String(formData.get("registration_id") || "") || undefined,
  });

  if (error) return { error: error.message };

  const result = data as { ok: boolean; reason?: string } | null;
  if (result?.ok) {
    refresh();
    return { ok: true, message: `${email} now has course access.` };
  }

  const REASONS: Record<string, string> = {
    no_email: "Enter an email address.",
    no_account: `No portal account exists for ${email} yet — ask them to register at /register with that exact address first.`,
    ambiguous: "More than one account matches that email. Resolve that before granting access.",
    no_portal_profile: "That account exists but has no portal profile linked yet.",
    already_enrolled: `${email} is already enrolled in this cohort.`,
  };
  return { error: REASONS[result?.reason ?? ""] ?? "Couldn't grant access." };
}

export async function updateEnrolmentStatus(formData: FormData) {
  if (!(await requireStaff())) return;
  const id = String(formData.get("id"));
  await (await ibtDb())
    .from("ibt_enrolments")
    .update({ status: String(formData.get("status")) as EnrolmentStatus })
    .eq("id", id);
  refresh();
  revalidatePath(`/staff/ibt/${id}`);
}

/**
 * The Schedule 2(a) figure: the net fee actually received and retained for this
 * enrolment. Entered by hand because nothing here knows it — the registration
 * row records what was charged, not what survived payment fees, or a AED 99
 * deposit plus a bank-transfer balance.
 */
export async function updateEnrolmentFee(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const id = String(formData.get("id"));
  const raw = String(formData.get("net_fee_aed") || "").trim();
  const value = raw === "" ? null : Number(raw);
  if (value !== null && (!Number.isFinite(value) || value < 0)) return { error: "Enter a valid amount." };

  const { error } = await (await ibtDb()).from("ibt_enrolments").update({ net_fee_aed: value }).eq("id", id);
  refresh();
  revalidatePath(`/staff/ibt/${id}`);
  return error ? { error: error.message } : { ok: true, message: "Net fee saved." };
}

/**
 * Records the Schedule 2(c) final-assessment pass. Manual until the quiz engine
 * exists (see docs/IBT_PORTAL.md), which is why the score is stored alongside
 * the date rather than just a boolean — it's the only evidence of the mark.
 */
export async function recordAssessment(formData: FormData) {
  if (!(await requireStaff())) return;
  const id = String(formData.get("id"));
  const passed = formData.get("passed") === "on";
  const scoreRaw = String(formData.get("score") || "").trim();
  await (await ibtDb())
    .from("ibt_enrolments")
    .update({
      final_assessment_passed_at: passed ? new Date().toISOString() : null,
      final_assessment_score: scoreRaw ? Number(scoreRaw) : null,
    })
    .eq("id", id);
  refresh();
  revalidatePath(`/staff/ibt/${id}`);
}

/**
 * Issues a certificate — which starts the 30-day clock in Schedule 2(e) and so
 * commits Special Minds to a AED 150 Royalty.
 *
 * Because of that it refuses when the video or assessment gates aren't met,
 * rather than warning. A certificate issued early can be revoked, but the
 * Clause 7 clawback is a monthly-statement adjustment, not an undo.
 */
export async function issueCertificate(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const id = String(formData.get("id"));
  const db = await ibtDb();

  const [{ data: enrolment }, { data: progress }] = await Promise.all([
    db.from("ibt_enrolments").select("*").eq("id", id).single(),
    db.from("ibt_enrolment_progress").select("required_percent_watched").eq("enrolment_id", id).single(),
  ]);

  const e = enrolment as IbtEnrolmentRow | null;
  const percent = Number((progress as { required_percent_watched: number } | null)?.required_percent_watched ?? 0);
  if (!e) return { error: "Enrolment not found." };
  if (e.certificate_issued_at && !e.certificate_revoked_at) return { error: "A certificate has already been issued." };
  if (percent < 90) {
    return { error: `Video coverage is ${percent}% — Schedule 2(b) requires 90% before a certificate can be issued.` };
  }
  if (!e.final_assessment_passed_at) return { error: "Record the final-assessment pass first — Schedule 2(c)." };

  const { error } = await db
    .from("ibt_enrolments")
    .update({
      certificate_serial: e.certificate_serial ?? certificateSerial(e.cohort),
      certificate_issued_at: new Date().toISOString(),
      // Frozen here so publishing more lessons to this cohort later can't
      // retroactively drop an already-certified student below the 90% gate and
      // un-qualify a royalty that was properly earned.
      certificate_video_percent: percent,
      certificate_revoked_at: null,
      status: "Completed",
    })
    .eq("id", id);

  refresh();
  revalidatePath(`/staff/ibt/${id}`);
  return error ? { error: error.message } : { ok: true, message: "Certificate issued." };
}

/** Schedule 2(e): a revoked certificate stops the Royalty ever qualifying. */
export async function revokeCertificate(formData: FormData) {
  if (!(await requireStaff())) return;
  const id = String(formData.get("id"));
  await (await ibtDb())
    .from("ibt_enrolments")
    .update({ certificate_revoked_at: new Date().toISOString() })
    .eq("id", id);
  refresh();
  revalidatePath(`/staff/ibt/${id}`);
}

/**
 * A refund, chargeback or reversal inside the 30-day window. Recording it keeps
 * the enrolment out of the Royalty ledger — and, if the Royalty was already
 * paid, evidences the Clause 7 clawback.
 */
export async function markFeeRefunded(formData: FormData) {
  if (!(await requireStaff())) return;
  const id = String(formData.get("id"));
  const clear = formData.get("clear") === "1";
  await (await ibtDb())
    .from("ibt_enrolments")
    .update({ fee_refunded_at: clear ? null : new Date().toISOString() })
    .eq("id", id);
  refresh();
  revalidatePath(`/staff/ibt/${id}`);
}

// ---------- cohort configuration ----------

/**
 * The pass mark is the Partner's to set under Clause 4.1, and the certificate
 * identity (their name, credential, IBAO number and specimen signature) is
 * licensed under Clause 8. This is where both are recorded.
 */
export async function updateCohortConfig(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const cohort = String(formData.get("cohort") || DEFAULT_COHORT);

  const finalMark = Number(formData.get("final_pass_mark"));
  const quizMark = Number(formData.get("quiz_pass_mark"));
  const count = Number(formData.get("final_question_count"));
  const hours = Number(formData.get("certificate_hours"));

  if (![finalMark, quizMark].every((n) => Number.isFinite(n) && n >= 0 && n <= 100)) {
    return { error: "Pass marks must be between 0 and 100." };
  }
  if (!Number.isFinite(count) || count < 1) return { error: "The final needs at least one question." };
  if (!Number.isFinite(hours) || hours <= 0) return { error: "Certificate hours must be a positive number." };

  const { error } = await (await ibtDb())
    .from("ibt_cohort_config")
    .update({
      final_pass_mark: finalMark,
      quiz_pass_mark: quizMark,
      final_question_count: Math.round(count),
      certificate_hours: hours,
      partner_name: String(formData.get("partner_name") || "").trim() || null,
      partner_credential: String(formData.get("partner_credential") || "").trim() || null,
      partner_ibao_number: String(formData.get("partner_ibao_number") || "").trim() || null,
      director_name: String(formData.get("director_name") || "").trim() || null,
      updated_at: new Date().toISOString(),
    })
    .eq("cohort", cohort);

  refresh();
  revalidatePath("/staff/ibt/settings");
  return error ? { error: error.message } : { ok: true, message: "Settings saved." };
}

const SIGNATURE_TYPES: Record<string, string> = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp" };
const SIGNATURE_MAX_BYTES = 2 * 1024 * 1024;

export type SignatureSlot = "partner" | "director";
const isSignatureSlot = (which: string): which is SignatureSlot => which === "partner" || which === "director";

/**
 * A one-shot upload URL for a specimen signature. Direct to storage, like the
 * lesson files, because next.config.mjs caps server-action bodies at 64 KB to
 * protect the public forms and a scanned signature is usually larger.
 */
export async function createSignatureUploadTicket(
  which: string,
  contentType: string,
  size: number
): Promise<{ ok: boolean; error?: string; path?: string; token?: string; bucket?: string }> {
  if (!(await requireStaff())) return { ok: false, error: "Not authorised." };
  if (!isSignatureSlot(which)) return { ok: false, error: "Unknown signature slot." };
  const ext = SIGNATURE_TYPES[contentType];
  if (!ext) return { ok: false, error: "Use a PNG, JPG or WebP image." };
  if (!(size > 0 && size <= SIGNATURE_MAX_BYTES)) return { ok: false, error: "Keep the signature image under 2 MB." };

  const path = `${DEFAULT_COHORT}/signatures/${which}-${Date.now()}.${ext}`;
  const { data, error } = await (await ibtDb()).storage.from(VIDEO_BUCKET).createSignedUploadUrl(path);
  if (error || !data) return { ok: false, error: error?.message ?? "Couldn't start the upload." };
  return { ok: true, path: data.path, token: data.token, bucket: VIDEO_BUCKET };
}

/** Puts an uploaded signature on the certificate, once it's really in storage. */
export async function attachSignature(which: string, path: string): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const folder = `${DEFAULT_COHORT}/signatures`;
  const name = path.split("/").pop() ?? "";
  if (!isSignatureSlot(which) || path !== `${folder}/${name}` || !name.startsWith(`${which}-`)) {
    return { error: "Unknown signature file." };
  }

  const db = await ibtDb();
  const { data: listed } = await db.storage.from(VIDEO_BUCKET).list(folder, { search: name, limit: 1 });
  const file = listed?.find((o) => o.name === name);
  if (!file) return { error: "The upload didn't complete. Please try again." };
  // The ticket was issued on the browser's word; this is what actually landed.
  const size = Number(file.metadata?.size ?? 0);
  if (size > SIGNATURE_MAX_BYTES || !SIGNATURE_TYPES[String(file.metadata?.mimetype ?? "")]) {
    await db.storage.from(VIDEO_BUCKET).remove([path]);
    return { error: "That file isn't an image under 2 MB." };
  }

  const { error } = await db
    .from("ibt_cohort_config")
    .update(which === "partner" ? { partner_signature_path: path } : { director_signature_path: path })
    .eq("cohort", DEFAULT_COHORT);

  revalidatePath("/staff/ibt/settings");
  return error ? { error: error.message } : { ok: true, message: "Signature uploaded." };
}

// ---------- question bank ----------

export async function createQuestion(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  const kind = String(formData.get("kind") || "quiz") as "quiz" | "final";
  const prompt = String(formData.get("prompt") || "").trim();
  if (!prompt) return { error: "Give the question a prompt." };

  // One option per line, blanks dropped. Simpler for whoever is transcribing the
  // partner's bank than four fixed fields, and the DB enforces 2-8 anyway.
  const options = String(formData.get("options") || "")
    .split("\n")
    .map((o) => o.trim())
    .filter(Boolean);
  if (options.length < 2) return { error: "Enter at least two options, one per line." };
  if (options.length > 8) return { error: "Eight options maximum." };

  const correctIndex = Number(formData.get("correct_index"));
  if (!Number.isInteger(correctIndex) || correctIndex < 1 || correctIndex > options.length) {
    return { error: `The correct answer must be a number between 1 and ${options.length}.` };
  }

  const moduleId = String(formData.get("module_id") || "") || null;
  const topicArea = String(formData.get("topic_area") || "").trim() || null;
  if (kind === "quiz" && !moduleId) return { error: "A module quiz question needs a module." };
  if (kind === "final" && !topicArea) return { error: "A final-assessment question needs a topic area." };

  const { error } = await (await ibtDb()).from("ibt_questions").insert({
    cohort: String(formData.get("cohort") || DEFAULT_COHORT),
    module_id: kind === "quiz" ? moduleId : null,
    topic_area: topicArea,
    kind,
    variant: String(formData.get("variant") || "A").trim().toUpperCase() || "A",
    prompt,
    options,
    // Authors count from 1; the answer key is stored 0-based.
    correct_index: correctIndex - 1,
    rationale: String(formData.get("rationale") || "").trim() || null,
    position: Number(formData.get("position") || 0),
    is_published: formData.get("is_published") === "on",
  });

  revalidatePath("/staff/ibt/questions");
  return error ? { error: error.message } : { ok: true, message: "Question added." };
}

export async function toggleQuestionPublished(formData: FormData) {
  if (!(await requireStaff())) return;
  await (await ibtDb())
    .from("ibt_questions")
    .update({ is_published: formData.get("is_published") === "on" })
    .eq("id", String(formData.get("id")));
  revalidatePath("/staff/ibt/questions");
}

export async function deleteQuestion(formData: FormData) {
  const appUser = await requireStaff();
  if (!isMasterAdmin(appUser?.role)) return;
  await (await ibtDb()).from("ibt_questions").delete().eq("id", String(formData.get("id")));
  revalidatePath("/staff/ibt/questions");
}

// ---------- partner access ----------

/**
 * Grants a partner account the Clause 7 read-only statement view. Same
 * email-resolution problem as granting course access, so it reuses the same
 * approach — resolve through auth.users, require an existing portal profile.
 */
export async function grantPartnerAccess(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };
  const email = String(formData.get("email") || "").trim().toLowerCase();
  if (!email) return { error: "Enter an email address." };

  // ibt_invite_partner handles both cases: an existing account is granted
  // straight away, and an unknown email is allow-listed so that when she
  // registers she gets an instructor account and no CRM record.
  const { data, error } = await (await ibtDb()).rpc("ibt_invite_partner", {
    p_email: email,
    p_cohort: String(formData.get("cohort") || "").trim() || undefined,
    p_display_name: String(formData.get("display_name") || "").trim() || undefined,
  });

  if (error) return { error: error.message };

  const result = data as { ok: boolean; reason?: string; granted_immediately?: boolean } | null;
  if (result?.ok) {
    refresh();
    return {
      ok: true,
      message: result.granted_immediately
        ? `${email} already had an account — instructor access is live now.`
        : `${email} is invited. Send them the registration link; their instructor access activates the moment they sign up.`,
    };
  }

  const REASONS: Record<string, string> = {
    no_email: "Enter an email address.",
    ambiguous: "More than one account matches that email.",
    no_portal_profile: "That account exists but has no portal profile linked yet.",
  };
  return { error: REASONS[result?.reason ?? ""] ?? "Couldn't invite that instructor." };
}

/**
 * Removes everything that was seeded to make the portal walkable before real
 * content existed: the "Demo —" modules (which cascade to their lessons and all
 * recorded progress on them), the "DEMO —" question bank, and any enrolment
 * flagged as a demo in its notes.
 *
 * Exists as a button rather than a note in a handover doc because "delete the
 * demo data" is exactly the kind of step that gets skipped, and demo rows sitting
 * in the royalty ledger are worse than no demo at all. Master-admin only, same as
 * the other destructive actions.
 *
 * Nothing here can touch a real student: the match is on the literal "Demo —" /
 * "DEMO —" prefixes and on the demo marker written into notes at seed time.
 */
export async function purgeDemoContent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const appUser = await requireStaff();
  if (!isMasterAdmin(appUser?.role)) return { error: "Only a master admin can remove demo content." };
  if (String(formData.get("confirm") || "") !== "REMOVE DEMO") {
    return { error: 'Type REMOVE DEMO to confirm.' };
  }

  const db = await ibtDb();
  const removed: string[] = [];

  // Questions first: they reference modules, and deleting a module would cascade
  // its quiz questions anyway, but counting them separately makes the report honest.
  const { count: questionCount } = await db
    .from("ibt_questions")
    .delete({ count: "exact" })
    .like("prompt", "DEMO%");
  if (questionCount) removed.push(`${questionCount} question${questionCount === 1 ? "" : "s"}`);

  // Cascades to ibt_lessons and, through them, to ibt_lesson_progress and
  // ibt_view_events for those lessons.
  const { count: moduleCount } = await db
    .from("ibt_modules")
    .delete({ count: "exact" })
    .like("title", "Demo —%");
  if (moduleCount) removed.push(`${moduleCount} module${moduleCount === 1 ? "" : "s"} and their lessons`);

  const { count: enrolmentCount } = await db
    .from("ibt_enrolments")
    .delete({ count: "exact" })
    .like("notes", "%DEMO%");
  if (enrolmentCount) removed.push(`${enrolmentCount} demo enrolment${enrolmentCount === 1 ? "" : "s"}`);

  // Seeded demo *logins* live in auth.users, which no anon-key client can reach.
  // Matched on the .invalid TLD, which RFC 2606 reserves so it can never belong
  // to a real person — see the migration for why that's the safe marker.
  const { data: purged, error: purgeError } = await db.rpc("ibt_purge_demo_accounts");
  if (purgeError) return { error: `Content removed, but demo accounts failed: ${purgeError.message}` };
  const accounts = (purged as { accounts_removed?: number } | null)?.accounts_removed ?? 0;
  if (accounts) removed.push(`${accounts} demo account${accounts === 1 ? "" : "s"}`);

  refresh();
  revalidatePath("/staff/ibt/settings");
  revalidatePath("/staff/ibt/nudges");
  revalidatePath("/staff/ibt/queries");

  return removed.length
    ? { ok: true, message: `Removed ${removed.join(", ")}.` }
    : { ok: true, message: "Nothing left to remove — no demo content found." };
}

export async function revokePartnerAccess(formData: FormData) {
  const appUser = await requireStaff();
  if (!isMasterAdmin(appUser?.role)) return;
  await (await ibtDb()).from("ibt_partner_users").delete().eq("app_user_id", String(formData.get("app_user_id")));
  refresh();
}

// ---------- lesson Q&A ----------

/**
 * Answers a student's question. Goes through ibt_answer_query so `answered_by`
 * is the caller and `answered_at` is server time — neither should be something a
 * form gets to assert.
 *
 * Pinning makes the answer visible to every student on that lesson, which is how
 * one careful reply stops being answered five more times.
 */
export async function answerQuery(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!(await requireStaff())) return { error: "Not authorised." };

  const { data, error } = await (await ibtDb()).rpc("ibt_answer_query", {
    p_id: String(formData.get("id")),
    p_answer: String(formData.get("answer") || ""),
    p_pin: formData.get("pin") === "on",
  });

  if (error) return { error: error.message };
  const result = data as { ok: boolean; reason?: string } | null;
  if (!result?.ok) {
    return {
      error:
        result?.reason === "empty_answer"
          ? "Write an answer first."
          : result?.reason === "not_found"
            ? "That question no longer exists."
            : "Couldn't save the answer.",
    };
  }

  revalidatePath("/staff/ibt/queries");
  return { ok: true, message: "Answer sent to the student." };
}

export async function updateEnrolmentNotes(formData: FormData) {
  if (!(await requireStaff())) return;
  const id = String(formData.get("id"));
  await (await ibtDb())
    .from("ibt_enrolments")
    .update({ notes: String(formData.get("notes") || "").trim() || null })
    .eq("id", id);
  revalidatePath(`/staff/ibt/${id}`);
}
