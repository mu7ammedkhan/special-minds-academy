"use server";
import { revalidatePath } from "next/cache";
import { getCurrentAppUser, isStaffRole } from "@/lib/auth";
import { ibtDb } from "@/lib/ibt-portal.server";

export type ActionState = { ok?: boolean; error?: string; message?: string };

/**
 * Answers a student's question from the instructor dashboard.
 *
 * The authorisation that matters lives in ibt_answer_query, which accepts staff
 * or a partner and stamps answered_by from auth.uid(). This wrapper only checks
 * enough to give a clean message instead of a database error, and deliberately
 * doesn't duplicate the rule — one place decides who may answer.
 */
export async function answerQueryAsPartner(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const appUser = await getCurrentAppUser();
  if (!appUser || appUser.suspended) return { error: "Not authorised." };

  const db = await ibtDb();
  if (!isStaffRole(appUser.role)) {
    const { data: partner } = await db
      .from("ibt_partner_users")
      .select("app_user_id")
      .eq("app_user_id", appUser.id)
      .maybeSingle();
    if (!partner) return { error: "Not authorised." };
  }

  const { data, error } = await db.rpc("ibt_answer_query", {
    p_id: String(formData.get("id")),
    p_answer: String(formData.get("answer") || ""),
    p_pin: formData.get("pin") === "on",
  });

  if (error) return { error: error.message };

  const result = data as { ok: boolean; reason?: string } | null;
  if (!result?.ok) {
    return {
      error:
        result?.reason === "empty_answer"
          ? "Write an answer first."
          : result?.reason === "not_found"
            ? "That question no longer exists."
            : "Couldn't save the answer.",
    };
  }

  revalidatePath("/partner/questions");
  revalidatePath("/partner");
  // Staff see the same queue from their own side.
  revalidatePath("/staff/ibt/queries");
  return { ok: true, message: "Answer sent to the student." };
}
