import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle, Award, AlertTriangle } from "lucide-react";
import { getCurrentAppUser } from "@/lib/auth";
import { getEnrolment, ibtDb } from "@/lib/ibt-portal.server";
import { AttemptForm } from "@/components/portal/AttemptForm";
import type { IbtAttemptRow, ReviewQuestion, ServedQuestion } from "@/lib/ibt-portal";

export const metadata = { title: "Assessment", robots: { index: false } };

export default async function AttemptPage({
  params: paramsP,
  searchParams: searchParamsP,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ submitted?: string; error?: string }>;
}) {
  const params = await paramsP;
  const searchParams = await searchParamsP;
  const appUser = await getCurrentAppUser();
  if (!appUser) redirect("/login");

  const enrolment = await getEnrolment(appUser.id);
  if (!enrolment) redirect("/portal/training");

  const db = await ibtDb();
  // RLS (ibt_attempts_read) already limits this to the caller's own enrolment,
  // so a guessed attempt id from another student simply isn't found.
  const { data: attemptRow } = await db.from("ibt_attempts").select("*").eq("id", params.id).maybeSingle();
  const attempt = attemptRow as IbtAttemptRow | null;
  if (!attempt) notFound();

  const kindLabel = attempt.kind === "final" ? "final assessment" : "module assessment";
  const submitted = !!attempt.submitted_at;

  // Two different RPCs on purpose: before submission the answer key must not be
  // in the response at all, so the open-attempt path can only ever call the
  // function that omits it.
  if (!submitted) {
    const { data } = await db.rpc("ibt_attempt_questions", { p_attempt_id: attempt.id });
    const questions = ((data as ServedQuestion[] | null) ?? []).map((q) => ({
      ...q,
      options: (q.options ?? []) as string[],
    }));

    return (
      <section className="shell grid gap-6 py-8 md:py-12">
        <div>
          <Link href="/portal/training/assessment" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
            <ArrowLeft size={16} /> Assessment
          </Link>
          <p className="eyebrow mt-4">IBT Training</p>
          <h1 className="mt-2 text-3xl capitalize md:text-4xl">{kindLabel}</h1>
        </div>

        {searchParams.error === "submit" && (
          <p className="card flex items-start gap-2 p-4 text-sm">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden="true" />
            Your answers couldn&apos;t be submitted. Nothing was recorded — please try again.
          </p>
        )}

        {!questions.length ? (
          <p className="card p-6 text-sm text-soft">
            This assessment has no questions available. Please let us know so we can sort it out.
          </p>
        ) : (
          <AttemptForm
            attemptId={attempt.id}
            questions={questions}
            passMark={Number(attempt.pass_mark)}
            kindLabel={kindLabel}
          />
        )}
      </section>
    );
  }

  const { data: reviewData } = await db.rpc("ibt_attempt_review", { p_attempt_id: attempt.id });
  const review = ((reviewData as ReviewQuestion[] | null) ?? []).map((q) => ({
    ...q,
    options: (q.options ?? []) as string[],
  }));

  const passed = !!attempt.passed;
  // Null on a module assessment the student hasn't passed yet (0004): they see
  // which answers were wrong, not what the right ones are.
  const keyShown = review.some((q) => q.correct_index != null);

  return (
    <section className="shell grid gap-6 py-8 md:py-12">
      <div>
        <Link href="/portal/training/assessment" className="inline-flex items-center gap-2 text-sm text-soft hover:text-ink">
          <ArrowLeft size={16} /> Assessment
        </Link>
        <p className="eyebrow mt-4">IBT Training</p>
        <h1 className="mt-2 text-3xl capitalize md:text-4xl">{kindLabel} results</h1>
      </div>

      <div className="card p-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={`flex items-center gap-2 font-display text-3xl ${passed ? "text-bronze" : "text-danger"}`}>
              {passed ? <CheckCircle2 size={26} aria-hidden="true" /> : <XCircle size={26} aria-hidden="true" />}
              {attempt.score}%
            </p>
            <p className="mt-1 text-sm text-soft">
              {attempt.correct_count} of {attempt.total_count} correct · pass mark {attempt.pass_mark}%
              {attempt.kind === "final" && attempt.variant !== "A" ? ` · version ${attempt.variant}` : ""}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {attempt.kind === "final" && !passed && (
              <Link href="/portal/training/assessment" className="btn btn-primary">Re-sit the assessment</Link>
            )}
            {attempt.kind === "quiz" && passed && (
              <Link href="/portal/training" className="btn btn-primary">Continue the course</Link>
            )}
            {attempt.kind === "quiz" && !passed && (
              <Link href="/portal/training/assessment" className="btn btn-primary">Try again</Link>
            )}
            {attempt.kind === "final" && passed && enrolment.certificate_issued_at && (
              <Link href="/portal/training/certificate" className="btn btn-primary">
                <Award size={16} /> View your certificate
              </Link>
            )}
            <Link href="/portal/training/assessment" className="btn btn-ghost text-ink">Back to assessment</Link>
          </div>
        </div>

        {attempt.kind === "quiz" && (
          <p className="mt-4 rounded-xl2 border border-hairline bg-paper p-4 text-sm text-soft">
            {passed
              ? "Well done — this module is complete and the next one is open."
              : `You need ${attempt.pass_mark}% to open the next module. Look again at the questions you got wrong, rewatch the lessons if it helps, and try again whenever you're ready.`}
          </p>
        )}

        {attempt.kind === "final" && passed && !enrolment.certificate_issued_at && (
          <p className="mt-4 rounded-xl2 border border-hairline bg-paper p-4 text-sm text-soft">
            Your pass is recorded. Our team issues certificates once the coursework and assessment are both complete —
            we&apos;ll let you know as soon as yours is ready.
          </p>
        )}
      </div>

      <div className="grid gap-4">
        <h2 className="text-xl">Your answers</h2>
        {!keyShown && attempt.kind === "quiz" && (
          <p className="-mt-2 text-sm text-soft">The correct answers show here once you&apos;ve passed this assessment.</p>
        )}
        <ol className="grid gap-4">
          {review.map((q) => (
            <li key={q.question_id} className="card p-5">
              <p className="font-semibold">
                <span className="mr-2 text-soft">{q.ordinal}.</span>
                {q.prompt}
              </p>
              {q.topic_area && <p className="eyebrow mt-1 text-[0.62rem]">{q.topic_area}</p>}
              <ul className="mt-3 grid gap-1.5">
                {q.options.map((option, index) => {
                  const isChosen = index === q.chosen_index;
                  // Without the key, the chosen answer is marked by is_correct alone.
                  const isKey = q.correct_index != null ? index === q.correct_index : isChosen && !!q.is_correct;
                  return (
                    <li
                      key={index}
                      className={`flex items-start gap-2 rounded-md px-3 py-2 text-sm ${
                        isKey ? "bg-bronze/10 font-semibold" : isChosen ? "bg-danger/10" : ""
                      }`}
                    >
                      <span className="shrink-0 text-soft">
                        {isKey ? "✓" : isChosen ? "✗" : "·"}
                      </span>
                      <span>
                        {option}
                        {isChosen && !isKey && <span className="ml-2 text-xs text-danger">your answer</span>}
                        {isKey && !isChosen && q.correct_index != null && (
                          <span className="ml-2 text-xs text-bronze">correct answer</span>
                        )}
                        {isKey && isChosen && <span className="ml-2 text-xs text-bronze">your answer — correct</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
              {q.chosen_index === -1 && <p className="mt-2 text-xs text-soft">You didn&apos;t answer this one.</p>}
              {q.rationale && (
                <p className="mt-3 border-t border-hairline pt-3 text-sm text-soft">
                  <span className="font-semibold text-ink">Why: </span>
                  {q.rationale}
                </p>
              )}
            </li>
          ))}
          {!review.length && <li className="card p-5 text-sm text-soft">No answer detail available for this attempt.</li>}
        </ol>
      </div>
    </section>
  );
}
