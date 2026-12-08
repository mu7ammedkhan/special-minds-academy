"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { overLimit, TOO_MANY } from "@/lib/form-security";

export type ResetState = { error?: string };

// Sets a new password for whoever the reset link signed in.
export async function updatePassword(_prev: ResetState, formData: FormData): Promise<ResetState> {
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");
  if (password.length < 8) return { error: "Choose a password of at least 8 characters." };
  if (password.length > 200) return { error: "That password is too long." };
  if (password !== confirm) return { error: "The two passwords don't match." };
  if (await overLimit("password-update", 10, 10 * 60_000)) return { error: TOO_MANY };

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/forgot-password?error=expired");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    if (/different from the old|same_password/i.test(`${error.code} ${error.message}`)) {
      return { error: "That's your current password — choose a new one." };
    }
    if (/weak/i.test(`${error.code} ${error.message}`)) return { error: "That password is too easy to guess — choose a stronger one." };
    return { error: "Couldn't save your new password — please try again, or message us on WhatsApp." };
  }
  redirect("/portal");
}
