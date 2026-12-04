"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Check, AlertCircle, Clapperboard } from "lucide-react";
import * as tus from "tus-js-client";
import { createStreamUploadTicket, finaliseStreamUpload } from "@/app/staff/ibt/actions";

type Phase = "idle" | "preparing" | "uploading" | "encoding" | "done" | "error";

/**
 * Uploads a lesson video to Cloudflare Stream.
 *
 * Four visible steps, because a 45-minute file is a multi-minute operation and a
 * silent spinner is indistinguishable from a hang:
 *
 *   1. ask our server for a one-time Cloudflare upload URL
 *   2. send the bytes straight to Cloudflare in chunks, with real progress
 *   3. poll while Cloudflare encodes (it reports a percentage)
 *   4. attach it — at which point the lesson's duration is written from
 *      Cloudflare's own metadata rather than typed by hand
 *
 * Step 2 is tus, not a single POST. Cloudflare's basic upload endpoint returns
 * 413 above 200 MB, which nearly every real lesson exceeds; tus is the only
 * documented way to the 30 GB ceiling. It also uploads in chunks, so a
 * connection that drops twenty minutes into a large file resumes from the last
 * completed chunk instead of starting over.
 */
export function StreamUpload({
  lessonId,
  configured,
  needsRefresh,
}: {
  lessonId: string;
  configured: boolean;
  /** True when a Stream video is attached but the duration never came back. */
  needsRefresh?: boolean;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [percent, setPercent] = useState(0);
  const [encodePct, setEncodePct] = useState("0");
  const [message, setMessage] = useState<string | null>(null);

  /** Re-reads duration from Cloudflare for an already-uploaded video. */
  async function refresh() {
    setPhase("encoding");
    setMessage(null);
    const result = await finaliseStreamUpload(lessonId);
    if (result.error) {
      setPhase("error");
      setMessage(result.error);
      return;
    }
    if (result.pending) {
      setPhase("error");
      setMessage(`Still encoding (${result.pct ?? "0"}%) — try again shortly.`);
      return;
    }
    setPhase("done");
    setMessage(result.message ?? "Duration refreshed.");
    router.refresh();
  }

  if (!configured) {
    return (
      <div className="rounded-xl2 border border-dashed border-hairline p-4">
        <p className="flex items-center gap-2 text-sm font-semibold">
          <Clapperboard size={16} className="text-soft" aria-hidden="true" /> Cloudflare Stream
        </p>
        <p className="mt-1 text-xs text-soft">
          Not configured yet. Add <code>CLOUDFLARE_ACCOUNT_ID</code> and <code>CLOUDFLARE_STREAM_API_TOKEN</code> to
          your environment, then restart — see docs/IBT_PORTAL.md.
        </p>
      </div>
    );
  }

  async function start() {
    const file = inputRef.current?.files?.[0];
    if (!file) {
      setPhase("error");
      setMessage("Choose a video file first.");
      return;
    }

    setPhase("preparing");
    setPercent(0);
    setMessage(null);

    // tus has to declare the total size when it opens the upload, so the size
    // goes to the server with the request for the ticket.
    const ticket = await createStreamUploadTicket(lessonId, file.size);
    if (!ticket.ok || !ticket.uploadUrl || !ticket.uid) {
      setPhase("error");
      setMessage(ticket.error ?? "Couldn't start the upload.");
      return;
    }

    setPhase("uploading");
    try {
      await new Promise<void>((resolve, reject) => {
        const upload = new tus.Upload(file, {
          uploadUrl: ticket.uploadUrl,
          // 50 MB parts. Cloudflare requires every chunk except the last to be a
          // multiple of 256 KiB, and rejects the upload outright otherwise.
          chunkSize: 50 * 1024 * 1024,
          // A lesson upload is long enough that a brief drop in the middle is
          // ordinary rather than exceptional. Retrying from the last completed
          // chunk is the whole reason for moving to tus.
          retryDelays: [0, 3000, 6000, 12000, 24000],
          metadata: { filename: file.name, filetype: file.type },
          onProgress: (sent, total) => setPercent(Math.round((sent / total) * 100)),
          onSuccess: () => resolve(),
          onError: (err) => reject(err),
        });
        upload.start();
      });
    } catch (err) {
      setPhase("error");
      setMessage(err instanceof Error ? err.message : "Upload failed.");
      return;
    }

    // Encoding is asynchronous, so poll. Capped so a stuck encode surfaces as a
    // message rather than spinning forever.
    setPhase("encoding");
    for (let attempt = 0; attempt < 120; attempt++) {
      const result = await finaliseStreamUpload(lessonId, ticket.uid);
      if (result.error) {
        setPhase("error");
        setMessage(result.error);
        return;
      }
      if (result.pending) {
        setEncodePct(result.pct ?? "0");
        await new Promise((r) => setTimeout(r, 5000));
        continue;
      }
      setPhase("done");
      setMessage(result.message ?? "Attached.");
      router.refresh();
      return;
    }

    setPhase("error");
    setMessage("Cloudflare is taking longer than expected. The upload is safe — reopen this lesson shortly to attach it.");
  }

  const busy = phase === "preparing" || phase === "uploading" || phase === "encoding";

  return (
    <div className="grid gap-2 rounded-xl2 border border-hairline p-4">
      <p className="flex items-center gap-2 text-sm font-semibold">
        <Clapperboard size={16} className="text-bronze" aria-hidden="true" /> Upload to Cloudflare Stream
      </p>
      <p className="text-xs text-soft">
        Goes straight from your browser to Cloudflare — no size limit from our server. The duration is read from the
        file, so you don&apos;t have to type it.
      </p>

      {needsRefresh && (
        <div className="rounded-md border border-danger/30 bg-danger/5 p-3">
          <p className="text-xs text-danger">
            A video is attached but its duration never came back — the page stopped polling before Cloudflare finished
            encoding. Students would complete this lesson instantly. No need to re-upload:
          </p>
          <button
            type="button"
            onClick={refresh}
            disabled={busy}
            className="btn btn-ghost mt-2 w-fit text-ink disabled:opacity-60"
          >
            Refresh duration from Cloudflare
          </button>
        </div>
      )}

      <input ref={inputRef} type="file" accept="video/*" disabled={busy} className="mt-1 text-sm" />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={start} disabled={busy} className="btn btn-ghost w-fit text-ink disabled:opacity-60">
          <UploadCloud size={16} />
          {phase === "preparing"
            ? "Preparing…"
            : phase === "uploading"
              ? `Uploading ${percent}%`
              : phase === "encoding"
                ? `Encoding ${encodePct}%`
                : "Upload video"}
        </button>

        {phase === "done" && (
          <span className="flex items-center gap-1.5 text-sm text-bronze">
            <Check size={15} aria-hidden="true" /> {message}
          </span>
        )}
        {phase === "error" && (
          <span className="flex items-start gap-1.5 text-sm text-danger">
            <AlertCircle size={15} className="mt-0.5 shrink-0" aria-hidden="true" /> {message}
          </span>
        )}
      </div>

      {(phase === "uploading" || phase === "encoding") && (
        <div
          className="h-1.5 overflow-hidden rounded-full bg-hairline"
          role="progressbar"
          aria-valuenow={phase === "uploading" ? percent : Number(encodePct)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-[width] ${phase === "encoding" ? "bg-bronze" : "bg-amethyst"}`}
            style={{ width: `${Math.max(2, phase === "uploading" ? percent : Number(encodePct))}%` }}
          />
        </div>
      )}

      {phase === "encoding" && (
        <p className="text-xs text-soft">
          Cloudflare is transcoding into the quality ladder students will stream. Safe to leave this tab.
        </p>
      )}
    </div>
  );
}
