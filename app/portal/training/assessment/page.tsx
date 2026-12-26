import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, GraduationCap, Lock, CheckCircle2, AlertTriangle, RotateCcw } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { getAttempts, getCohortConfig, getEnrolment, loadCourseState } from "@/lib/ibt-portal.server";
import { COMPLETION_PERCENT, START_ATTEMPT_MESSAGES, type IbtAttemptRow } from "@/lib/ibt-portal";
import { startAttempt } from "../actions";

export const metadata = { title: "Assessment", robots: { index: false } };

function AttemptRow({ attempt, label }: { attempt: IbtAttemptRow; label: string }) {
  return (
    <li className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline py-2.5 last:border-0">
      <span className="text-sm">
        {label}
        <span className="ml-2 text-xs text-soft">
          attempt {attempt.attempt_number}
          {attempt.kind === "final" && attempt.variant !== "A" ? ` · version ${attempt.variant}` : ""}
        </span>
      </span>
      <span className="flex items-center gap-3">
        {attempt.submitted_at ? (
          <>
            <span className={`text-sm font-semibold ${attempt.passed ? "text-bronze" : "text-danger"}`}>
              {attempt.score}% · {attempt.passed ? "passed" : "not passed"}
            </span>
            <Link href={`/portal/training/attempt/${attempt.id}`} className="text-xs font-semibold text-bronze hover:underline">
              Review
            </Link>
          </>
        ) : (
          <Link href={`/portal/training/attempt/${attempt.id}`} className="text-xs font-semibold text-bronze hover:underline">
            Resume
          </Link>
        )}
      </span>
    </li>
  );
}

export default async function AssessmentPage({ searchParams: searchParamsP }: { searchParams: Promise<{ error?: string }> }) {
  const searchParams = await searchParamsP;
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/login");

  const enrolment = await getEnrolment(appUser.id);
  if (!enrolment) redirect("/portal/training");
  // Paused access: the course page explains it. The lessons do the same.
  if (enrolment.status === "Suspended" || enrolment.status === "Revoked") redirect("/portal/training");

  const [course, config, attempts] = await Promise.all([
    loadCourseState(enrolment.id, enrolment.cohort),
    getCohortConfig(enrolment.cohort),
    getAttempts(enrolment.id),
  ]);

  const videoReady = course.requiredPercent >= COMPLETION_PERCENT;
  const quizPassMark = config?.quiz_pass_mark ?? 80;
  const finalAttempts = attempts.filter((a) => a.kind === "final");
  const quizAttempts = attempts.filter((a) => a.kind === "quiz");
  const alreadyPassed = !!enrolment.final_assessment_passed_at;
  const openFinal = finalAttempts.find((a) => !a.submitted_at);
  const moduleTitles = new Map(course.modules.map((m) => [m.module.id, m.module.title]));

  return (
    <section className="shell grid gap-8 py-10 md:py-14">
      <div>
        <Link href="/portal/training" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Back to the course
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl md:text-4xl">Assessment</h1>
        <p className="prose-measure mt-3 text-soft">
          Each module ends with an assessment you take once its lessons are done. Pass it with {quizPassMark}% to open
          the next module. The final assessment opens once every module assessment is passed.
        </p>
      </div>

      {searchParams.error && (
        <p className="card flex items-start gap-2 p-4 text-sm">
          <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
          {START_ATTEMPT_MESSAGES[searchParams.error] ?? "Something went wrong starting that assessment."}
        </p>
      )}

      <div className="card p-6">
        <div className="flex items-center gap-2">
          <GraduationCap size={20} className="text-bronze" aria-hidden="true" />
          <h2 className="text-xl">Final assessment</h2>
        </div>

        {alreadyPassed ? (
          <div className="mt-3">
            <p className="flex items-center gap-2 font-semibold text-bronze">
              <CheckCircle2 size={18} aria-hidden="true" /> Passed
              {enrolment.final_assessment_score != null && ` — ${enrolment.final_assessment_score}%`}
            </p>
            <p className="mt-1 text-sm text-soft">
              Recorded{" "}
              {new Date(enrolment.final_assessment_passed_at!).toLocaleDateString("en-GB", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              . Your certificate is issued by our team once this and the coursework are both complete.
            </p>
          </div>
        ) : !course.assessmentsPassed ? (
          <div className="mt-4 rounded-xl2 border border-dashed border-hairline p-6 text-center">
            <Lock size={20} className="mx-auto text-soft" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold">Opens once every module assessment is passed</p>
            <p className="mx-auto mt-1 max-w-measure text-sm text-soft">
              {course.pendingAssessment
                ? `Next up: the ${course.pendingAssessment.module.title} assessment.`
                : "Pass the module assessments below and the final unlocks automatically."}
            </p>
          </div>
        ) : !videoReady ? (
          <div className="mt-4 rounded-xl2 border border-dashed border-hairline p-6 text-center">
            <Lock size={20} className="mx-auto text-soft" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold">Opens at {COMPLETION_PERCENT}% of the coursework</p>
            <p className="mx-auto mt-1 max-w-measure text-sm text-soft">
              You&apos;re at {course.requiredPercent}%. Keep going and the final assessment unlocks automatically.
            </p>
            {course.nextLesson && (
              <Link href={`/portal/training/${course.nextLesson.slug}`} className="btn btn-primary mt-4">
                Continue the coursework
              </Link>
            )}
          </div>
        ) : (
          <div className="mt-3">
            <p className="text-sm text-soft">
              {config?.final_question_count ?? 50} questions across all topic areas. Pass mark{" "}
              <strong>{config?.final_pass_mark ?? 80}%</strong>. You can re-sit if you don&apos;t pass first time — a
              re-sit uses a different version of the paper.
            </p>
            <form action={startAttempt} className="mt-4">
              <input type="hidden" name="kind" value="final" />
              <button type="submit" className="btn btn-primary">
                {openFinal ? "Resume the final assessment" : finalAttempts.length ? "Re-sit the final assessment" : "Start the final assessment"}
              </button>
            </form>
            {!!finalAttempts.length && (
              <p className="mt-3 flex items-center gap-1.5 text-xs text-soft">
                <RotateCcw size={13} aria-hidden="true" /> {finalAttempts.length} previous{" "}
                {finalAttempts.length === 1 ? "attempt" : "attempts"}
              </p>
            )}
          </div>
        )}

        {!!finalAttempts.length && (
          <ul className="mt-5">
            {finalAttempts.map((a) => (
              <AttemptRow key={a.id} attempt={a} label="Final assessment" />
            ))}
          </ul>
        )}
      </div>

      <div className="card p-6">
        <h2 className="text-xl">Module assessments</h2>
        <p className="mt-1 text-sm text-soft">
          Pass each one with {quizPassMark}% to open the next module. You can retake an assessment until you pass.
        </p>
        <ul className="mt-4 grid gap-3">
          {course.modules.map(({ module, completedRequired, totalRequired, assessment }) => {
            const done = totalRequired > 0 && completedRequired === totalRequired;
            const moduleQuizzes = quizAttempts.filter((a) => a.module_id === module.id);
            const best = moduleQuizzes.filter((a) => a.submitted_at).sort((a, b) => (b.score ?? 0) - (a.score ?? 0))[0];
            return (
              <li key={module.id} className="rounded-xl2 border border-hairline p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="flex items-center gap-2 font-semibold">
                      {module.title}
                      {assessment.passed && (
                        <span className="inline-flex items-center gap-1 text-xs text-bronze">
                          <CheckCircle2 size={14} aria-hidden="true" /> Passed
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-soft">
                      {completedRequired}/{totalRequired} lessons complete
                      {best && ` · best score ${best.score}%`}
                    </p>
                  </div>
                  {!assessment.required ? (
                    <span className="text-xs text-soft">No assessment for this module</span>
                  ) : done ? (
                    <form action={startAttempt}>
                      <input type="hidden" name="kind" value="quiz" />
                      <input type="hidden" name="module_id" value={module.id} />
                      <button type="submit" className={assessment.passed ? "btn btn-ghost text-ink" : "btn btn-primary"}>
                        {assessment.passed ? "Retake for practice" : moduleQuizzes.length ? "Try again" : "Take the assessment"}
                      </button>
                    </form>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-soft">
                      <Lock size={13} aria-hidden="true" /> Finish the lessons first
                    </span>
                  )}
                </div>
                {!!moduleQuizzes.length && (
                  <ul className="mt-3">
                    {moduleQuizzes.map((a) => (
                      <AttemptRow key={a.id} attempt={a} label={moduleTitles.get(module.id) ?? "Module assessment"} />
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          {!course.modules.length && <li className="text-sm text-soft">No modules published yet.</li>}
        </ul>
      </div>
    </section>
  );
}
