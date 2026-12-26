"use client";
import { useActionState } from "react";
import { askQuestion, type AskQuestionState } from "@/app/portal/training/actions";

/**
 * "Ask about this lesson". Answers in place instead of redirecting: a redirect
 * remounts the page, which stopped the video the student was asking about.
 */
export function AskQuestionForm({ enrolmentId, lessonId, slug }: { enrolmentId: string; lessonId: string; slug: string }) {
  const [state, action, pending] = useActionState<AskQuestionState, FormData>(askQuestion, {});

  return (
    <>
      <p role="status" className={state.ok || state.error ? "mt-3 rounded-xl2 border border-hairline bg-paper p-3 text-sm" : "sr-only"}>
        {state.ok && <span className="text-bronze">Question sent — we&apos;ll reply here.</span>}
        {state.error && <span className="text-danger">{state.error}</span>}
      </p>
      <form action={action} className="mt-3 grid gap-2">
        <input type="hidden" name="enrolment_id" value={enrolmentId} />
        <input type="hidden" name="lesson_id" value={lessonId} />
        <input type="hidden" name="slug" value={slug} />
        <textarea
          name="body"
          required
          rows={3}
          aria-label="Your question"
          placeholder="What would you like to ask?"
          // React clears the form after an action, so a failed send hands the text back.
          defaultValue={state.body}
          key={state.body ?? ""}
          className="rounded-md border border-hairline px-3 py-2 text-sm"
        />
        <button type="submit" disabled={pending} className="btn btn-ghost w-fit text-ink disabled:opacity-60">
          {pending ? "Sending…" : "Send question"}
        </button>
      </form>
    </>
  );
}
