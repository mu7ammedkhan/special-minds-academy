/**
 * The private parts of the site: the student portal, the IBT staff workspace,
 * the instructor area, and the sign-in and account pages that lead into them.
 *
 * One list, read by two places that must agree:
 *   - proxy.ts sends `X-Robots-Tag: noindex, nofollow` on all of them;
 *   - components/AnalyticsTags.tsx loads no GA4, Google Ads or Clarity on them,
 *     and switches the tags off if a visitor moves into one from a public page
 *     without a reload.
 *
 * A prefix matches itself and anything under it ("/staff", "/staff/ibt"), not
 * a longer word.
 */
export const PRIVATE_PATH_PREFIXES = [
  "/staff",
  "/portal",
  "/partner",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/auth",
] as const;

export function isPrivatePath(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  return PRIVATE_PATH_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}
