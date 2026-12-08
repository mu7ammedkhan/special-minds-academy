import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe-next";

// Where the "confirm your email" and "reset your password" links land: swap the
// one-time code for a session, then on to the course (or to choosing a new
// password). A bad or reused code goes back to login, or for a reset, to ask
// for a new link.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNext(searchParams.get("next"), "/portal/training");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, request.url));
  }
  const failed = next === "/reset-password" ? "/forgot-password?error=expired" : "/login?error=auth";
  return NextResponse.redirect(new URL(failed, request.url));
}
