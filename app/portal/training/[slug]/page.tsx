import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Lock, FileText, AlertTriangle, MessageCircleQuestion } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { SITE } from "@/lib/site";
import {
  getEnrolment,
  getLessonQueries,
  loadCourseState,
  resolveCaptionsUrl,
  resolveVideoUrl,
} from "@/lib/ibt-portal.server";
import { LessonPlayer } from "@/components/portal/LessonPlayer";
import { COMPLETION_PERCENT, formatDuration } from "@/lib/ibt-portal";
import { askQuestion } from "../actions";

export const metadata = { title: "Lesson", robots: { index: false } };

export default async function LessonPage({
  params: paramsP,
  searchParams: searchParamsP,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ asked?: string }>;
}) {
  const params = await paramsP;
  const searchParams = await searchParamsP;
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/login");

  const enrolment = await getEnrolment(appUser.id);
  if (!enrolment) redirect("/portal/training");
  if (enrolment.status === "Suspended" || enrolment.status === "Revoked") redirect("/portal/training");

  // The whole course is loaded rather than just this lesson, because the two
  // things this page needs beyond the video — is it unlocked, and what comes
  // next — are both properties of the sequence, not of the row.
  const course = await loadCourseState(enrolment.id, enrolment.cohort);
  const index = course.lessons.findIndex((l) => l.slug === params.slug);
  if (index === -1) notFound();

  const lesson = course.lessons[index];
  const next = course.lessons[index + 1] ?? null;
  const previous = course.lessons[index - 1] ?? null;

  // After a module's last lesson, "next" is the module's assessment while it
  // still has to be passed: the next module's lessons stay locked until then.
  const ownModule = course.modules.find((m) => m.module.id === lesson.moduleId);
  const assessmentNext =
    !!ownModule &&
    ownModule.lessons[ownModule.lessons.length - 1]?.id === lesson.id &&
    ownModule.assessment.required &&
    !ownModule.assessment.passed;
  const nextHref = assessmentNext ? "/portal/training/assessment" : next ? `/portal/training/${next.slug}` : null;
  const nextTitle = assessmentNext ? `${ownModule.module.title} assessment` : next?.title ?? null;

  // A locked lesson renders its own page instead of redirecting: someone who
  // followed a bookmark deserves to be told which lesson is in the way, not
  // bounced silently. The server-side gate that actually matters is in
  // ibt_record_progress() — no coverage is ever recorded for a locked lesson,
  // even if this page were bypassed.
  if (!lesson.unlocked) {
    const blocker = course.lessons.slice(0, index).find((l) => l.is_required && !l.completed);
    // Or an earlier module's assessment, if it comes before any unfinished lesson.
    const moduleIndex = (id: string) => course.modules.findIndex((m) => m.module.id === id);
    const gate = course.modules
      .slice(0, moduleIndex(lesson.moduleId))
      .find((m) => m.assessment.required && !m.assessment.passed);
    const gateFirst = gate && (!blocker || moduleIndex(blocker.moduleId) > moduleIndex(gate.module.id));
    return (
      <section className="shell max-w-measure py-16">
        <Link href="/portal/training" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Back to the course
        </Link>
        <Lock size={22} className="mt-8 text-soft" aria-hidden="true" />
        <h1 className="mt-3 text-3xl">{lesson.title} is locked</h1>
        <p className="mt-4 text-soft">
          Lessons open in order.{" "}
          {gateFirst ? (
            <>
              Pass the <strong>{gate.module.title}</strong> assessment and the next module opens.
            </>
          ) : blocker ? (
            <>
              Finish <strong>{blocker.title}</strong> — you&apos;re {blocker.percent}% through it — and this one unlocks.
            </>
          ) : (
            <>Work through the earlier lessons and this one will unlock.</>
          )}
        </p>
        {gateFirst ? (
          <Link href="/portal/training/assessment" className="btn btn-primary mt-6">
            Go to the assessment
          </Link>
        ) : (
          blocker && (
            <Link href={`/portal/training/${blocker.slug}`} className="btn btn-primary mt-6">
              Go to {blocker.title}
            </Link>
          )
        )}
      </section>
    );
  }

  // RLS returns the student's own questions plus any pinned answer on this
  // lesson, so a good answer gets written once and helps everyone after.
  const [videoUrl, captionsUrl, queries] = await Promise.all([
    resolveVideoUrl(lesson),
    resolveCaptionsUrl(lesson.captions_ref),
    getLessonQueries(lesson.id),
  ]);
  const resources = Array.isArray(lesson.resources) ? lesson.resources : [];

  return (
    <section className="shell grid gap-8 py-8 md:py-12">
      <div>
        <Link href="/portal/training" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Back to the course
        </Link>
        <p className="eyebrow mt-4">
          {lesson.moduleTitle}
          {lesson.moduleTopicArea ? ` · ${lesson.moduleTopicArea}` : ""}
        </p>
        <h1 className="mt-2 text-3xl md:text-4xl">
          {lesson.order}. {lesson.title}
        </h1>
        {lesson.objective && <p className="prose-measure mt-3 text-soft">{lesson.objective}</p>}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <div>
          {!videoUrl ? (
            <div className="card p-8 text-center">
              <AlertTriangle size={22} className="mx-auto text-soft" aria-hidden="true" />
              <p className="mt-3 font-semibold">This video isn&apos;t available right now</p>
              <p className="mx-auto mt-2 max-w-measure text-sm text-soft">
                Something went wrong loading it. Please refresh, and let us know if it keeps happening.
              </p>
              <a href={SITE.contact.whatsapp} className="btn btn-ghost mt-4 text-ink" target="_blank" rel="noopener">
                Tell us about it
              </a>
            </div>
          ) : lesson.video_provider === "iframe" ? (
            // Embedded third-party video: playback works, but coverage can't be
            // measured, which is why the schema forbids these on required
            // lessons. Shown here for optional/bonus material only.
            <div className="grid gap-3">
              <div className="overflow-hidden rounded-xl2 border border-hairline bg-black">
                <iframe
                  src={videoUrl}
                  title={lesson.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="aspect-video w-full"
                />
              </div>
              <p className="text-xs text-soft">
                Bonus material — {formatDuration(lesson.duration_seconds)}. This one isn&apos;t tracked and doesn&apos;t
                count toward your {COMPLETION_PERCENT}% requirement.
              </p>
            </div>
          ) : (
            <LessonPlayer
              key={lesson.id}
              lessonId={lesson.id}
              title={lesson.title}
              src={videoUrl}
              captionsSrc={captionsUrl}
              isHls={lesson.video_provider === "stream"}
              durationSeconds={lesson.duration_seconds}
              resumeAt={lesson.progress?.furthest_second ?? 0}
              initialPercent={lesson.percent}
              initialCompleted={lesson.completed}
              nextHref={nextHref}
              nextTitle={nextTitle}
            />
          )}
        </div>

        <div className="grid gap-6">
          {!!resources.length && (
            <div className="card p-5">
              <div className="flex items-center gap-2">
                <FileText size={18} className="text-bronze" aria-hidden="true" />
                <h2 className="text-lg">Materials</h2>
              </div>
              <ul className="mt-3 grid gap-2">
                {resources.map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener"
                      className="text-sm font-semibold text-bronze hover:underline"
                    >
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="card p-5">
            <h2 className="text-lg">This module</h2>
            <ul className="mt-3 grid gap-1">
              {course.lessons
                .filter((l) => l.moduleId === lesson.moduleId)
                .map((l) => (
                  <li key={l.id}>
                    {l.unlocked ? (
                      <Link
                        href={`/portal/training/${l.slug}`}
                        className={`flex items-center justify-between gap-3 rounded-md px-2 py-1.5 text-sm hover:bg-paper ${
                          l.id === lesson.id ? "bg-paper font-semibold" : ""
                        }`}
                      >
                        <span className="truncate">
                          {l.order}. {l.title}
                        </span>
                        <span className="shrink-0 text-xs text-soft">{l.completed ? "✓" : `${l.percent}%`}</span>
                      </Link>
                    ) : (
                      <span className="flex items-center justify-between gap-3 px-2 py-1.5 text-sm text-soft">
                        <span className="truncate">
                          {l.order}. {l.title}
                        </span>
                        <Lock size={13} aria-hidden="true" />
                      </span>
                    )}
                  </li>
                ))}
            </ul>
          </div>

          <div className="card p-5">
            <div className="flex items-center gap-2">
              <MessageCircleQuestion size={18} className="text-bronze" aria-hidden="true" />
              <h2 className="text-lg">Ask about this lesson</h2>
            </div>
            <p className="mt-1 text-sm text-soft">
              Stuck on something? Your question goes to the behaviour analyst who teaches this material.
            </p>

            {searchParams?.asked === "1" && (
              <p className="mt-3 rounded-xl2 border border-hairline bg-paper p-3 text-sm text-bronze">
                Question sent — we&apos;ll reply here.
              </p>
            )}
            {searchParams?.asked === "failed" && (
              <p className="mt-3 rounded-xl2 border border-hairline bg-paper p-3 text-sm text-danger">
                That didn&apos;t send. Please try again.
              </p>
            )}

            <form action={askQuestion} className="mt-3 grid gap-2">
              <input type="hidden" name="enrolment_id" value={enrolment.id} />
              <input type="hidden" name="lesson_id" value={lesson.id} />
              <input type="hidden" name="slug" value={lesson.slug} />
              <textarea
                name="body"
                required
                rows={3}
                placeholder="What would you like to ask?"
                className="rounded-md border border-hairline px-3 py-2 text-sm"
              />
              <button type="submit" className="btn btn-ghost w-fit text-ink">Send question</button>
            </form>

            {!!queries.length && (
              <ul className="mt-5 grid gap-4 border-t border-hairline pt-4">
                {queries.map((q) => (
                  <li key={q.id}>
                    <p className="text-sm font-medium">{q.body}</p>
                    <p className="mt-0.5 text-xs text-soft">
                      {q.enrolment_id === enrolment.id ? "You" : "Another student"} ·{" "}
                      {new Date(q.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                    </p>
                    {q.answer ? (
                      <p className="mt-2 rounded-xl2 border border-hairline bg-paper p-3 text-sm">{q.answer}</p>
                    ) : (
                      <p className="mt-2 text-xs italic text-soft">Waiting for a reply.</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            {previous?.unlocked ? (
              <Link href={`/portal/training/${previous.slug}`} className="text-soft hover:text-ink">
                ← {previous.title}
              </Link>
            ) : (
              <span />
            )}
            <span className="text-xs text-soft">
              Lesson {lesson.order} of {course.lessons.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
