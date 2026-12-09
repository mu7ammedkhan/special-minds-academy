"use client";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { AlertTriangle } from "lucide-react";
import { submitAttempt } from "@/app/portal/training/actions";
import type { ServedQuestion } from "@/lib/ibt-portal";

function SubmitButton({ answered, total }: { answered: number; total: number }) {
  const { pending } = useFormStatus();
  const complete = answered === total;
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button type="submit" disabled={pending} className="btn btn-primary disabled:opacity-60">
        {pending ? "Submitting…" : "Submit answers"}
      </button>
      <span className="text-sm text-soft">
        {answered} of {total} answered
      </span>
      {!complete && (
        <span className="flex items-center gap-1.5 text-xs text-soft">
          <AlertTriangle size={13} aria-hidden="true" /> Unanswered questions are marked wrong
        </span>
      )}
    </div>
  );
}

/**
 * Sits an assessment.
 *
 * Nothing is graded here and no correct answer is present in the payload — the
 * server sends prompts and options only, and ibt_submit_attempt does the
 * marking. The client's only job is collecting choices and telling the student
 * how many are still blank.
 */
export function AttemptForm({
  attemptId,
  questions,
  passMark,
  kindLabel,
}: {
  attemptId: string;
  questions: ServedQuestion[];
  passMark: number;
  kindLabel: string;
}) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const answered = Object.keys(answers).length;

  return (
    <form action={submitAttempt} className="grid gap-6">
      <input type="hidden" name="attempt_id" value={attemptId} />

      <p className="text-sm text-soft">
        {questions.length} questions · pass mark {passMark}%. Your answers are marked when you submit.
      </p>

      <ol className="grid gap-5">
        {questions.map((q) => (
          <li key={q.question_id} className="card p-5">
            <fieldset>
              <legend className="text-base font-semibold">
                <span className="mr-2 text-soft">{q.ordinal}.</span>
                {q.prompt}
              </legend>
              {q.topic_area && <p className="eyebrow mt-1 text-[0.62rem]">{q.topic_area}</p>}
              <div className="mt-3 grid gap-2">
                {q.options.map((option, index) => {
                  const id = `${q.question_id}-${index}`;
                  const checked = answers[q.question_id] === index;
                  return (
                    <label
                      key={id}
                      htmlFor={id}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl2 border p-3 text-sm ${
                        checked ? "border-amethyst bg-paper" : "border-hairline hover:bg-paper"
                      }`}
                    >
                      <input
                        id={id}
                        type="radio"
                        name={`q:${q.question_id}`}
                        value={index}
                        checked={checked}
                        onChange={() => setAnswers((prev) => ({ ...prev, [q.question_id]: index }))}
                        className="mt-0.5"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="card p-5">
        <p className="text-sm font-semibold">Submit your {kindLabel}</p>
        <p className="mt-1 text-sm text-soft">You can&apos;t change your answers once submitted.</p>
        <div className="mt-4">
          <SubmitButton answered={answered} total={questions.length} />
        </div>
      </div>
    </form>
  );
}
