"use client";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, Check, AlertCircle } from "lucide-react";
import {
  attachSignature,
  attachUploadedFile,
  createSignatureUploadTicket,
  createVideoUploadTicket,
  type SignatureSlot,
} from "@/app/staff/ibt/actions";

type Phase = "idle" | "preparing" | "uploading" | "attaching" | "done" | "error";

/**
 * Uploads a file straight from the browser into the private storage bucket,
 * then points the lesson (or, for a signature, the certificate) at it.
 *
 * Three steps, deliberately visible in the UI because a 45-minute video is a
 * multi-minute operation and a silent spinner is indistinguishable from a hang:
 *
 *   1. ask the server for a one-shot signed upload URL for this exact path
 *   2. PUT the bytes directly to storage, with real progress from XHR
 *   3. tell the server the object landed, which verifies it exists before
 *      recording the path on the lesson
 *
 * XMLHttpRequest rather than fetch: fetch still has no upload-progress event,
 * and for a file this size a progress bar isn't a nicety.
 */
export function DirectUpload({
  accept,
  label,
  hint = "Goes straight to storage, so file size isn't limited by the app server. Leave the tab open until it finishes.",
  ...target
}: {
  accept: string;
  label: string;
  hint?: string;
} & ({ kind: "video" | "captions"; lessonId: string } | { kind: "signature"; which: SignatureSlot })) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [percent, setPercent] = useState(0);
  const [message, setMessage] = useState<string | null>(null);

  async function start() {
    const file = inputRef.current?.files?.[0];
    if (!file) {
      setPhase("error");
      setMessage("Choose a file first.");
      return;
    }

    setPhase("preparing");
    setPercent(0);
    setMessage(null);

    const ticket = 
      target.kind === "signature"
        ? await createSignatureUploadTicket(target.which, file.type, file.size)
        : await createVideoUploadTicket(target.lessonId, file.name, target.kind);
    if (!ticket.ok || !ticket.token || !ticket.path) {
      setPhase("error");
      setMessage(ticket.error ?? "Couldn't start the upload.");
      return;
    }

    setPhase("uploading");

    const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const url = `${base}/storage/v1/object/upload/sign/${ticket.bucket}/${ticket.path}?token=${encodeURIComponent(ticket.token)}`;

    try {
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("PUT", url);
        xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) setPercent(Math.round((e.loaded / e.total) * 100));
        };
        xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`Upload failed (${xhr.status})`)));
        xhr.onerror = () => reject(new Error("Network error during upload."));
        xhr.send(file);
      });
    } catch (err) {
      setPhase("error");
      setMessage(err instanceof Error ? err.message : "Upload failed.");
      return;
    }

    setPhase("attaching");
    const attached = 
      target.kind === "signature"
        ? await attachSignature(target.which, ticket.path)
        : await attachUploadedFile(target.lessonId, ticket.path, target.kind);
    if (attached.error) {
      setPhase("error");
      setMessage(attached.error);
      return;
    }

    setPhase("done");
    setMessage(attached.message ?? "Uploaded.");
    // Refresh so the lesson row shows the new path without a manual reload.
    router.refresh();
  }

  const busy = phase === "preparing" || phase === "uploading" || phase === "attaching";

  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold">{label}</label>
      <input ref={inputRef} type="file" accept={accept} disabled={busy} className="text-sm" />

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={start} disabled={busy} className="btn btn-ghost w-fit text-ink disabled:opacity-60">
          <UploadCloud size={16} />
          {phase === "preparing"
            ? "Preparing…"
            : phase === "uploading"
              ? `Uploading ${percent}%`
              : phase === "attaching"
                ? "Finishing…"
                : target.kind === "signature"
                  ? "Upload signature"
                  : "Upload directly"}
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

      {phase === "uploading" && (
        <div
          className="h-1.5 overflow-hidden rounded-full bg-hairline"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="h-full rounded-full bg-amethyst transition-[width]" style={{ width: `${Math.max(2, percent)}%` }} />
        </div>
      )}

      <p className="text-xs text-soft">{hint}</p>
    </div>
  );
}
