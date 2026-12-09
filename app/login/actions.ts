"use server";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { overLimit, TOO_MANY } from "@/lib/form-security";
import { safeNext } from "@/lib/safe-next";

export type LoginState = { error?: string };

export async function signInWithPassword(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") || "").trim().slice(0, 160);
  const password = String(formData.get("password") || "").slice(0, 200);
  if (!email || !password) return { error: "Enter your email and password." };
  if (await overLimit("login", 10, 10 * 60_000)) return { error: TOO_MANY };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email and password combination didn't work." };
  redirect(safeNext(formData.get("next")));
}
