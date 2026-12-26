"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Lock, AlertTriangle } from "lucide-react";
import { recordProgress } from "@/app/portal/training/actions";
import { BUCKET_SECONDS, COMPLETION_PERCENT, HEARTBEAT_MS, formatDuration } from "@/lib/ibt-portal";

type Props = {
  lessonId: string;
  title: string;
  /** Signed/absolute video URL, resolved server-side per view. */
  src: string;
  /** Signed/absolute WebVTT URL, or null when no transcript has been processed yet. */
  captionsSrc?: string | null;
  /**
   * True when `src` is an HLS manifest (Cloudflare Stream) rather than a
   * progressive file. Safari plays HLS natively; everything else needs hls.js.
   */
  isHls?: boolean;
  durationSeconds: number;
  /** Seconds to resume from, from the student's last session. */
  resumeAt: number;
  initialPercent: number;
  initialCompleted: boolean;
  nextHref: string | null;
  nextTitle: string | null;
};

/**
 * Native <video> plus coverage tracking.
 *
 * The unit of progress is a 10-second bucket that was actually played, not
 * elapsed time and not furthest position. That choice is what makes the
 * resulting percentage defensible under Schedule 2(b) of the fulfilment-partner
 * agreement, and it has a pleasant side effect: because skipping ahead earns
 * nothing, there's no reason to disable seeking. Students can scrub back to
 * re-watch a tricky explanation, or forward to see what's coming, and the
 * number still only reflects what played.
 *
 * Buckets are collected locally and flushed on an interval (and on pause, tab
 * hide, and unload) rather than sent per timeupdate event, which would be ~4
 * requests a second.
 */
export function LessonPlayer({
  lessonId,
  title,
  src: latestSrc,
  captionsSrc: latestCaptionsSrc,
  isHls,
  durationSeconds,
  resumeAt,
  initialPercent,
  initialCompleted,
  nextHref,
  nextTitle,
}: Props) {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const pending = useRef<Set<number>>(new Set());
  const position = useRef(resumeAt);
  const inFlight = useRef(false);
  const resumed = useRef(false);

  // The server signs a new URL on every render, and router.refresh() below
  // re-renders the page the moment a lesson reaches 90%. Following the new URL
  // would reload the video: back to 0:00 and paused, with the last tenth
  // unwatched. So the URL this lesson opened with is kept for as long as it's
  // open; the page keys the player by lesson, so the next lesson gets its own.
  const [src] = useState(latestSrc);
  const [captionsSrc] = useState(latestCaptionsSrc);

  const [percent, setPercent] = useState(initialPercent);
  const [completed, setCompleted] = useState(initialCompleted);
  const [notice, setNotice] = useState<string | null>(null);

  const flush = useCallback(async () => {
    if (inFlight.current || pending.current.size === 0) return;
    const batch = Array.from(pending.current);
    pending.current.clear();
    inFlight.current = true;
    try {
      const result = await recordProgress(lessonId, batch, Math.floor(position.current));
      if (!result.ok) {
        // Put the batch back: a transient failure shouldn't cost the student
        // coverage they genuinely watched.
        batch.forEach((b) => pending.current.add(b));
        if (result.reason === "locked") setNotice("Finish the earlier lessons before this one is recorded.");
        else if (result.reason === "not_enrolled") setNotice("Your enrolment isn't active — please contact us.");
        return;
      }
      setNotice(null);
      if (typeof result.percent === "number") setPercent(result.percent);
      if (result.completed) setCompleted(true);
      // Refresh only on the beat that completes the lesson, so the server-
      // rendered course state (unlocks, overall progress) catches up exactly
      // once rather than every 10 seconds.
      if (result.just_completed) router.refresh();
    } catch {
      batch.forEach((b) => pending.current.add(b));
    } finally {
      inFlight.current = false;
    }
  }, [lessonId, router]);

  // HLS attachment.
  //
  // Deliberately the *only* thing that differs for Cloudflare Stream: hls.js
  // feeds segments into this same <video> element, so timeupdate fires exactly
  // as it does for a progressive file and every line of bucket tracking below is
  // untouched. That matters — the 90% figure the partner royalty rests on has to
  // mean the same thing regardless of where the video is hosted.
  //
  // Safari (and iOS) play HLS natively, so hls.js is only loaded when it isn't
  // supported — and it's imported dynamically so the ~150 KB never reaches a
  // student watching a progressive MP4.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isHls) return;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
      return;
    }

    let destroyed = false;
    let hls: { destroy: () => void } | null = null;

    import("hls.js").then(({ default: Hls }) => {
      if (destroyed || !Hls.isSupported()) return;
      const instance = new Hls({ enableWorker: true });
      hls = instance;
      instance.loadSource(src);
      instance.attachMedia(video);
      instance.on(Hls.Events.ERROR, (_e, data) => {
        // Only fatal errors are worth surfacing; hls.js recovers from most
        // network and media errors on its own.
        if (data.fatal) setNotice("The video stream dropped. Refresh the page to continue.");
      });
    });

    return () => {
      destroyed = true;
      hls?.destroy();
    };
  }, [isHls, src]);

  // Interval flush. Kept separate from the media events below so a student who
  // simply lets a lesson play never goes more than HEARTBEAT_MS without their
  // progress being durable.
  useEffect(() => {
    const id = window.setInterval(() => void flush(), HEARTBEAT_MS);
    return () => window.clearInterval(id);
  }, [flush]);

  // Tab hidden and page unload. Progress earned in the last few seconds before
  // someone closes the tab is still progress; without these it's lost.
  useEffect(() => {
    const onHide = () => {
      if (document.visibilityState === "hidden") void flush();
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => {
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
      void flush();
    };
  }, [flush]);

  const onTimeUpdate = () => {
    const video = videoRef.current;
    if (!video) return;
    position.current = video.currentTime;
    // Only credit a bucket while the video is genuinely advancing. A paused or
    // seeking element still fires timeupdate, and an idle tab left open all
    // night must not accumulate anything.
    if (video.paused || video.seeking || video.ended) return;
    pending.current.add(Math.floor(video.currentTime / BUCKET_SECONDS));
  };

  const onLoadedMetadata = () => {
    const video = videoRef.current;
    if (!video || resumed.current) return;
    resumed.current = true;
    // Don't drop someone back at the very end of a lesson they nearly finished
    // — that reads as broken. Anything within the last 15 seconds restarts.
    const target = resumeAt > 5 && resumeAt < (video.duration || durationSeconds) - 15 ? resumeAt - 2 : 0;
    if (target > 0) video.currentTime = target;
  };

  const durationLabel = formatDuration(durationSeconds);

  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-xl2 border border-hairline bg-black">
        <video
          ref={videoRef}
          // For HLS the source is attached by the effect above (natively in
          // Safari, via hls.js elsewhere), so setting it here as well would
          // start a second, redundant load.
          src={isHls ? undefined : src}
          // Only when a caption track is actually present. A cross-origin
          // <track> is ignored unless the media element is in CORS mode, but
          // turning CORS mode on unconditionally would break playback from any
          // host that doesn't send Access-Control-Allow-Origin — which includes
          // plenty of perfectly good progressive-MP4 CDNs.
          crossOrigin={captionsSrc ? "anonymous" : undefined}
          controls
          controlsList="nodownload"
          disablePictureInPicture={false}
          playsInline
          preload="metadata"
          className="aspect-video w-full"
          onTimeUpdate={onTimeUpdate}
          onLoadedMetadata={onLoadedMetadata}
          onPause={() => void flush()}
          onEnded={() => void flush()}
        >
          {/* Default-on: many students here are learning in a second language,
              and captions measurably improve completion. */}
          {captionsSrc && (
            <track kind="captions" src={captionsSrc} srcLang="en" label="English" default />
          )}
        </video>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-sm font-semibold">
            {completed ? "Completed" : `${percent}% watched`}
            <span className="ml-2 font-normal text-soft">
              {completed ? `· ${durationLabel}` : `· ${COMPLETION_PERCENT}% needed to unlock the next lesson`}
            </span>
          </p>
          <p className="text-xs text-soft">{durationLabel}</p>
        </div>
        <div
          className="mt-2 h-2 overflow-hidden rounded-full bg-hairline"
          role="progressbar"
          aria-valuenow={Math.round(percent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Progress through ${title}`}
        >
          <div
            className={`h-full rounded-full transition-[width] duration-500 ${completed ? "bg-bronze" : "bg-amethyst-deep"}`}
            style={{ width: `${Math.min(100, Math.max(2, percent))}%` }}
          />
        </div>
        <p className="mt-2 text-xs text-soft">
          Skipping ahead doesn&apos;t count — only the parts you actually play are recorded, so scrub back and re-watch
          anything you like.
        </p>
      </div>

      {notice && (
        <p className="flex items-start gap-2 rounded-xl2 border border-hairline bg-surface p-3 text-sm text-soft">
          <AlertTriangle size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {notice}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {completed ? (
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-bronze">
            <CheckCircle2 size={18} aria-hidden="true" /> Lesson complete
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 text-sm text-soft">
            <Lock size={16} aria-hidden="true" /> Watch {COMPLETION_PERCENT}% to continue
          </span>
        )}

        {nextHref ? (
          completed ? (
            <Link href={nextHref} className="btn btn-primary">
              Next: {nextTitle}
            </Link>
          ) : (
            <button type="button" className="btn btn-ghost text-soft" disabled aria-disabled="true">
              Next: {nextTitle}
            </button>
          )
        ) : (
          completed && <span className="text-sm text-soft">That&apos;s the last lesson in the course.</span>
        )}
      </div>
    </div>
  );
}
