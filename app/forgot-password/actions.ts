"use server";
import { createClient } from "@/lib/supabase/server";
import { isBot, overLimit, returnOrigin, TOO_MANY } from "@/lib/form-security";

export type ForgotState = { error?: string; sent?: boolean };

// Emails a password-reset link. The answer is the same whether or not the email
// has an account, so the form can't be used to find out who's enrolled.
export async function requestPasswordReset(_prev: ForgotState, formData: FormData): Promise<ForgotState> {
  if (isBot(formData)) return { sent: true };
  const email = String(formData.get("email") || "").trim().slice(0, 160);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Enter the email you signed up with." };
  if (await overLimit("password-reset", 5, 10 * 60_000)) return { error: TOO_MANY };

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    // The link signs them in through the callback, which sends them on to
    // choose a new password.
    redirectTo: `${await returnOrigin()}/auth/callback?next=/reset-password`,
  });
  if (error && (error.status === 429 || /rate limit/i.test(error.message))) {
    return { error: "We're sending too many emails right now — please try again in a few minutes, or message us on WhatsApp." };
  }
  return { sent: true };
}
