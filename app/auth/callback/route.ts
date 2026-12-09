import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNext } from "@/lib/safe-next";
import { ACADEMY_URL } from "@/lib/urls";

// Where the "confirm your email" and "reset your password" links land: swap the
// one-time code for a session, then on to the course (or to choosing a new
// password). A bad or reused code goes back to login, or for a reset, to ask
// for a new link.
export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const next = safeNext(url.searchParams.get("next"), "/portal/training");
  const site = siteOrigin(url);
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return redirect(`${site}${next}`);
  }
  const failed = next === "/reset-password" ? "/forgot-password?error=expired" : "/login?error=auth";
  return redirect(`${site}${failed}`);
}

// On Hostinger the request reaches Next as https://0.0.0.0:3000/..., so the
// request's own URL can't be the base for a redirect: that sent every reset and
// confirmation link to a dead address. A local build or a Vercel preview keeps
// its own origin; everywhere else goes to the live domain.
function siteOrigin(url: URL): string {
  const local = url.hostname === "localhost" || url.hostname === "127.0.0.1" || url.hostname.endsWith(".localhost");
  const preview = url.hostname.endsWith(".vercel.app") && url.hostname.startsWith("special-minds-academy");
  return local || preview ? url.origin : ACADEMY_URL;
}

// 303 so the browser follows with a GET. (No-store for this path is set in
// next.config.mjs, whose headers override any set here.)
const redirect = (to: string) => NextResponse.redirect(to, 303);
