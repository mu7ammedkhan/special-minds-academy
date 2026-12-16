import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Private areas and the sign-in/account pages stay out of search results even
// if a link to one leaks: a header as well as each page's robots meta, because
// the header also covers redirects and route handlers (/auth/callback).
function noindex(response: NextResponse) {
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}

// Sign-in gate for the IBT areas, ported from specialminds.ae's middleware:
// /portal (students), /staff (the IBT staff workspace) and /partner (the
// instructor). Each page then checks the specific grant (enrolment, staff role,
// instructor row); this only guarantees a session, and keeps it refreshed.
export async function proxy(request: NextRequest) {
  // The sign-in and account pages (see the matcher) are open to everyone, but
  // not for search engines.
  const path = request.nextUrl.pathname;
  const gated = ["/portal", "/staff", "/partner"].some((p) => path === p || path.startsWith(`${p}/`));
  if (!gated) return noindex(NextResponse.next());

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll: (cookiesToSet) => {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
        },
      },
    }
  );

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    url.searchParams.set("next", request.nextUrl.pathname);
    return noindex(NextResponse.redirect(url));
  }
  return noindex(response);
}

export const config = {
  // Keep in step with lib/private-paths.ts.
  matcher: [
    "/portal/:path*", "/staff/:path*", "/partner/:path*",
    "/login/:path*", "/register/:path*", "/forgot-password/:path*", "/reset-password/:path*", "/auth/:path*",
  ],
};
