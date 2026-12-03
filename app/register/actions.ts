"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isBot, overLimit, readContact, returnOrigin, TOO_MANY } from "@/lib/form-security";

export type RegisterState = { error?: string; needsConfirmation?: boolean };

// A student account on the Academy. The signup trigger (migration 0002)
// creates the app_users row; if this email paid for IBT, the auto-enrol
// trigger then opens the course — so students should register with the email
// they paid with, which the thank-you page tells them.
export async function registerAccount(_prev: RegisterState, formData: FormData): Promise<RegisterState> {
  if (isBot(formData)) return { needsConfirmation: true };
  const read = readContact(formData);
  if ("error" in read) return { error: read.error };
  const { name, email, phone } = read.contact;
  const password = String(formData.get("password") || "");
  if (!email) return { error: "Please add your email — it's how you sign in." };
  if (password.length < 8) return { error: "Choose a password of at least 8 characters." };
  if (password.length > 200) return { error: "That password is too long." };
  if (await overLimit("register", 5, 10 * 60_000)) return { error: TOO_MANY };

  const supabase = await createClient();
  const next = "/portal/training";
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${await returnOrigin()}/auth/callback?next=${next}`,
      data: { name, phone },
    },
  });

  if (error) {
    if (/already|exists/i.test(error.message)) return { error: "An account with that email already exists — try signing in instead." };
    if (error.status === 429 || /rate limit/i.test(error.message)) {
      return { error: "We're sending too many emails right now — please try again in a few minutes, or message us on WhatsApp." };
    }
    return { error: "Couldn't create your account — please try again, or message us on WhatsApp if this keeps happening." };
  }
  if (data.user?.identities && data.user.identities.length === 0) {
    return { error: "An account with that email already exists — try signing in instead." };
  }
  if (data.session) redirect(next);
  return { needsConfirmation: true };
}
