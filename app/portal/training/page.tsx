import Link from "next/link";
import { redirect } from "next/navigation";
import { CheckCircle2, Lock, PlayCircle, Award, GraduationCap, ClipboardCheck } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { SITE } from "@/lib/site";
import { getCohortConfig, getEnrolment, loadCourseState } from "@/lib/ibt-portal.server";
import { COMPLETION_PERCENT, formatDuration, type LessonState, type ModuleState } from "@/lib/ibt-portal";
import { startAttempt } from "./actions";

export const metadata = { title: "IBT Training", robots: { index: false } };

const STATUS_NOTE: Record<string, string> = {
  Suspended: "Your course access is on hold. Message us and we'll sort it out.",
  Revoked: "Your course access has ended.",
};

function LessonRow({ lesson }: { lesson: LessonState }) {
  const state = lesson.completed ? "complete" : lesson.unlocked ? "open" : "locked";

  const inner = (
    <div className="flex items-center gap-4 px-4 py-3">
      <span className="shrink-0" aria-hidden="true">
        {state === "complete" ? (
          <CheckCircle2 size={20} className="text-bronze" />
        ) : state === "open" ? (
          <PlayCircle size={20} className="text-amethyst" />
        ) : (
          <Lock size={18} className="text-soft" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block truncate text-sm font-semibold ${state === "locked" ? "text-soft" : ""}`}>
          {lesson.order}. {lesson.title}
        </span>
        {lesson.objective && <span className="mt-0.5 block truncate text-xs text-soft">{lesson.objective}</span>}
      </span>
      <span className="shrink-0 text-right">
        <span className="block text-xs text-soft">{formatDuration(lesson.duration_seconds)}</span>
        {state === "complete" ? (
          <span className="eyebrow block text-[0.65rem]">Done</span>
        ) : lesson.percent > 0 ? (
          <span className="block text-xs font-semibold text-amethyst">{lesson.percent}%</span>
        ) : !lesson.is_required ? (
          <span className="block text-xs text-soft">Optional</span>
        ) : null}
      </span>
    </div>
  );

  if (state === "locked") {
    return (
      // aria-disabled sat on the <li>, whose implicit listitem role does not
      // support it — so assistive tech dropped it and the locked state was
      // announced to nobody. It belongs on the element that carries the state,
      // with a real accessible name rather than a title tooltip that a keyboard
      // or screen-reader user never sees.
      <li className="border-b border-hairline last:border-0">
        <div
          role="group"
          aria-disabled="true"
          aria-label={`Locked — finish the earlier lessons and assessments to unlock "${lesson.title}"`}
          title={`Finish the earlier lessons and assessments to unlock "${lesson.title}"`}
        >
          {inner}
        </div>
      </li>
    );
  }

  return (
    <li className="border-b border-hairline last:border-0">
      <Link href={`/portal/training/${lesson.slug}`} className="block hover:bg-paper">
        {inner}
      </Link>
    </li>
  );
}

/** The last row of a module: its assessment, which opens the next module. */
function AssessmentRow({ mod, passMark }: { mod: ModuleState; passMark: number }) {
  const { assessment, module } = mod;
  if (!assessment.required) return null;
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 bg-paper/60 px-4 py-3.5">
      <span className="flex items-center gap-3">
        {assessment.passed ? (
          <CheckCircle2 size={18} className="shrink-0 text-bronze" aria-hidden="true" />
        ) : assessment.open ? (
          <ClipboardCheck size={18} className="shrink-0 text-amethyst" aria-hidden="true" />
        ) : (
          <Lock size={18} className="shrink-0 text-soft" aria-hidden="true" />
        )}
        <span>
          <span className={`block text-sm font-semibold ${!assessment.passed && !assessment.open ? "text-soft" : ""}`}>
            Module assessment
          </span>
          <span className="block text-xs text-soft">
            {assessment.passed
              ? `Passed${assessment.bestScore != null ? ` · ${assessment.bestScore}%` : ""}`
              : assessment.open
                ? `Pass with ${passMark}% to open the next module${assessment.bestScore != null ? ` · best so far ${assessment.bestScore}%` : ""}`
                : "Opens when you finish this module's lessons"}
          </span>
        </span>
      </span>
      {!assessment.passed && assessment.open && (
        <form action={startAttempt}>
          <input type="hidden" name="kind" value="quiz" />
          <input type="hidden" name="module_id" value={module.id} />
          <button type="submit" className="btn btn-primary py-2 text-sm">
            {assessment.bestScore != null ? "Try again" : "Take the assessment"}
          </button>
        </form>
      )}
    </li>
  );
}

export default async function TrainingHomePage() {
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/login");

  const enrolment = await getEnrolment(appUser.id);

  if (!enrolment) {
    return (
      <section className="shell py-16">
        <p className="eyebrow">IBT Training</p>
        <h1 className="mt-2 text-3xl">You&apos;re not enrolled yet</h1>
        <p className="prose-measure mt-4 text-soft">
          If you&apos;ve already paid for the course, your access is linked by email — make sure you registered here with
          the same address you paid with, and we&apos;ll connect it. If you used a different
          email, message us and we&apos;ll open your course.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/courses/ibt-training" className="btn btn-primary">See the course</Link>
          <a href={SITE.contact.whatsapp} className="btn btn-ghost text-ink" target="_blank" rel="noopener">
            Message us on WhatsApp
          </a>
        </div>
      </section>
    );
  }

  if (enrolment.status === "Suspended" || enrolment.status === "Revoked") {
    return (
      <section className="shell py-16">
        <p className="eyebrow">IBT Training</p>
        <h1 className="mt-2 text-3xl">Course access paused</h1>
        <p className="prose-measure mt-4 text-soft">{STATUS_NOTE[enrolment.status]}</p>
        <a href={SITE.contact.whatsapp} className="btn btn-primary mt-6" target="_blank" rel="noopener">
          Message us on WhatsApp
        </a>
      </section>
    );
  }

  const [course, config] = await Promise.all([loadCourseState(enrolment.id, enrolment.cohort), getCohortConfig(enrolment.cohort)]);
  const passMark = config?.quiz_pass_mark ?? 80;
  // When no lesson is open, the next step is the assessment that's in the way.
  const assessmentNext = !course.nextLesson && course.pendingAssessment?.assessment.open ? course.pendingAssessment : null;

  return (
    <section className="shell grid gap-8 py-10 md:py-14">
      <div>
        <p className="eyebrow">IBT Training</p>
        <h1 className="mt-2 text-3xl md:text-4xl">
          {course.requiredCompleted === 0 ? "Let's get started." : "Welcome back."}
        </h1>
        <p className="prose-measure mt-3 text-soft">
          Lessons unlock in order — watch {COMPLETION_PERCENT}% of one to open the next. Each module ends with an
          assessment: pass it with {passMark}% to open the next module.
        </p>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Your progress</p>
            <p className="mt-1 font-display text-3xl">{course.requiredPercent}%</p>
            <p className="mt-1 text-sm text-soft">
              {course.requiredCompleted} of {course.requiredLessons} required lessons complete
            </p>
          </div>
          {course.nextLesson ? (
            <Link href={`/portal/training/${course.nextLesson.slug}`} className="btn btn-primary">
              <PlayCircle size={16} />
              {course.requiredCompleted === 0 ? "Start lesson 1" : "Continue"}
            </Link>
          ) : assessmentNext ? (
            <form action={startAttempt}>
              <input type="hidden" name="kind" value="quiz" />
              <input type="hidden" name="module_id" value={assessmentNext.module.id} />
              <button type="submit" className="btn btn-primary">
                <ClipboardCheck size={16} />
                Take the {assessmentNext.module.title} assessment
              </button>
            </form>
          ) : null}
        </div>
        <div
          className="mt-4 h-2 overflow-hidden rounded-full bg-hairline"
          role="progressbar"
          aria-valuenow={Math.round(course.requiredPercent)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Overall course progress"
        >
          <div
            className="h-full rounded-full bg-amethyst-deep transition-[width] duration-500"
            style={{ width: `${Math.min(100, Math.max(1, course.requiredPercent))}%` }}
          />
        </div>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="flex items-center gap-3">
          <ClipboardCheck size={22} className="text-bronze" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {enrolment.final_assessment_passed_at
                ? "Final assessment passed"
                : course.requiredPercent >= COMPLETION_PERCENT && course.assessmentsPassed
                  ? "Your final assessment is ready"
                  : "Assessments"}
            </p>
            <p className="text-sm text-soft">
              {enrolment.final_assessment_passed_at
                ? `Recorded${enrolment.final_assessment_score != null ? ` at ${enrolment.final_assessment_score}%` : ""}.`
                : course.requiredPercent >= COMPLETION_PERCENT && course.assessmentsPassed
                  ? "You've finished the coursework and passed every module assessment — the final assessment is open."
                  : `Each module's assessment opens when you finish its lessons. The final opens once every module assessment is passed and you've watched ${COMPLETION_PERCENT}% of the coursework.`}
            </p>
          </div>
        </div>
        <Link href="/portal/training/assessment" className="btn btn-ghost text-ink">
          {enrolment.final_assessment_passed_at ? "Review your answers" : "Go to assessment"}
        </Link>
      </div>

      {enrolment.certificate_issued_at && !enrolment.certificate_revoked_at && (
        <div className="card flex flex-wrap items-center justify-between gap-4 p-6">
          <div className="flex items-center gap-3">
            <Award size={22} className="text-bronze" aria-hidden="true" />
            <div>
              <p className="font-semibold">Your certificate has been issued</p>
              <p className="text-sm text-soft">
                Serial {enrolment.certificate_serial} ·{" "}
                {new Date(enrolment.certificate_issued_at).toLocaleDateString("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href="/portal/training/certificate" className="btn btn-primary">View certificate</Link>
            <a href={SITE.contact.whatsapp} className="btn btn-ghost text-ink" target="_blank" rel="noopener">
              Ask us a question
            </a>
          </div>
        </div>
      )}

      {!course.modules.length && (
        <div className="card p-8 text-center">
          <GraduationCap size={24} className="mx-auto text-soft" aria-hidden="true" />
          <p className="mt-3 font-semibold">Your course is being prepared</p>
          <p className="mx-auto mt-2 max-w-measure text-sm text-soft">
            The lessons for your cohort aren&apos;t published yet. We&apos;ll email you the moment they are.
          </p>
        </div>
      )}

      <div className="grid gap-6">
        {course.modules.map((mod) => {
          const { module, lessons, completedRequired, totalRequired } = mod;
          return (
            <div key={module.id} className="card overflow-hidden">
              <div className="border-b border-hairline p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="text-xl">{module.title}</h2>
                  <span className="text-xs text-soft">
                    {completedRequired}/{totalRequired} complete
                  </span>
                </div>
                {module.topic_area && <p className="eyebrow mt-1 text-[0.65rem]">{module.topic_area}</p>}
                {module.summary && <p className="mt-2 text-sm text-soft">{module.summary}</p>}
              </div>
              <ul>
                {lessons.map((lesson) => (
                  <LessonRow key={lesson.id} lesson={lesson} />
                ))}
                {!lessons.length && <li className="px-4 py-4 text-sm text-soft">No lessons published in this module yet.</li>}
                <AssessmentRow mod={mod} passMark={passMark} />
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
}
