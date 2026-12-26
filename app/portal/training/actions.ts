"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { ibtDb } from "@/lib/ibt-portal.server";
import type { QuestionKind, StartAttemptResult, SubmitAttemptResult } from "@/lib/ibt-portal";

export type ProgressResult = {
  ok: boolean;
  reason?: "unavailable" | "not_enrolled" | "locked";
  percent?: number;
  completed?: boolean;
  just_completed?: boolean;
  throttled?: boolean;
};

/**
 * Reports the 10-second buckets of a lesson the player actually played.
 *
 * Everything meaningful — enrolment, unlock order, bucket bounds, and the rate
 * limit that keeps the 90% figure honest — is checked inside
 * ibt_record_progress(). This action deliberately adds no logic of its own
 * beyond shape-checking the payload: the player is a browser, so it is not a
 * place where a Royalty-relevant number can be decided.
 *
 * Not wrapped in revalidatePath — a heartbeat fires every 10 seconds and
 * re-rendering the page each time would be pure waste. The player calls
 * router.refresh() itself on the one beat that completes a lesson.
 */
export async function recordProgress(
  lessonId: string,
  buckets: number[],
  positionSecond: number
): Promise<ProgressResult> {
  if (!lessonId || !Array.isArray(buckets)) return { ok: false, reason: "unavailable" };

  // Cap the payload before it reaches Postgres. A 45-minute lesson is 270
  // buckets in total, so anything beyond that in a single beat is malformed
  // rather than merely optimistic — the server would discard it anyway, but
  // there's no reason to ship it.
  const clean = Array.from(
    new Set(
      buckets
        .map((b) => Math.floor(Number(b)))
        .filter((b) => Number.isFinite(b) && b >= 0 && b < 100_000)
    )
  ).slice(0, 1000);

  const position = Number.isFinite(positionSecond) ? Math.max(0, Math.floor(positionSecond)) : 0;

  const { data, error } = await (await ibtDb()).rpc("ibt_record_progress", {
    p_lesson_id: lessonId,
    p_buckets: clean,
    p_position: position,
  });

  if (error) return { ok: false, reason: "unavailable" };
  return (data as ProgressResult) ?? { ok: false, reason: "unavailable" };
}

/**
 * Asks a question about a lesson.
 *
 * The insert policy is what guarantees a student can't write their own answer:
 * it requires answer/answered_at/answered_by to be null and is_pinned false, so
 * even a forged payload can only ever create an unanswered question on the
 * caller's own enrolment.
 */
export type AskQuestionState = { ok?: boolean; error?: string; body?: string };

export async function askQuestion(_prev: AskQuestionState, formData: FormData): Promise<AskQuestionState> {
  const enrolmentId = String(formData.get("enrolment_id") || "");
  const lessonId = String(formData.get("lesson_id") || "");
  const slug = String(formData.get("slug") || "");
  const body = String(formData.get("body") || "").trim();

  if (!enrolmentId || !body) return { error: "Type your question first." };

  const { error } = await (await ibtDb())
    .from("ibt_lesson_queries")
    .insert({ enrolment_id: enrolmentId, lesson_id: lessonId || null, body });
  if (error) return { error: "That didn't send. Please try again.", body };

  revalidatePath(`/portal/training/${slug}`);
  return { ok: true };
}

/**
 * Opens a sitting and sends the student straight into it.
 *
 * Eligibility (90% video for the final, module complete for a quiz) is decided
 * by ibt_start_attempt, not here — see the notes on that function. On refusal
 * this redirects back with the reason in the query string rather than throwing,
 * so the student gets an explanation instead of an error page.
 */
export async function startAttempt(formData: FormData) {
  const kind = String(formData.get("kind") || "") as QuestionKind;
  const moduleId = String(formData.get("module_id") || "") || undefined;

  const { data, error } = await (await ibtDb()).rpc("ibt_start_attempt", {
    p_kind: kind,
    p_module_id: moduleId,
  });

  if (error) redirect("/portal/training/assessment?error=unavailable");

  const result = (data as StartAttemptResult) ?? { ok: false };
  if (!result.ok || !result.attempt_id) {
    redirect(`/portal/training/assessment?error=${result.reason ?? "unavailable"}`);
  }

  redirect(`/portal/training/attempt/${result.attempt_id}`);
}

/**
 * Marks a sitting. Grading happens entirely in ibt_submit_attempt — this only
 * shapes the answer payload, because a score the browser could influence is a
 * score the Royalty can't rest on.
 */
export async function submitAttempt(formData: FormData): Promise<void> {
  const attemptId = String(formData.get("attempt_id") || "");
  if (!attemptId) redirect("/portal/training/assessment?error=no_attempt");

  // Answers arrive as q:<uuid> = <option index>. Anything unparseable is simply
  // left out, and an omitted question is marked wrong by the grader.
  const answers: Record<string, number> = {};
  for (const [key, value] of formData.entries()) {
    if (!key.startsWith("q:")) continue;
    const index = Number(value);
    if (Number.isInteger(index) && index >= 0) answers[key.slice(2)] = index;
  }

  const { error } = await (await ibtDb()).rpc("ibt_submit_attempt", {
    p_attempt_id: attemptId,
    p_answers: answers,
  });

  if (error) redirect(`/portal/training/attempt/${attemptId}?error=submit`);

  // The result page reads the graded attempt back, and a pass changes the
  // course home (certificate becomes reachable), so both need revalidating.
  revalidatePath(`/portal/training/attempt/${attemptId}`);
  revalidatePath("/portal/training");
  revalidatePath("/portal/training/assessment");
  redirect(`/portal/training/attempt/${attemptId}?submitted=1`);
}
