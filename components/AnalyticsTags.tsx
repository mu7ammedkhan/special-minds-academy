"use client";
import { useEffect } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";
import { GoogleAnalytics } from "@next/third-parties/google";
import { GoogleAdsTag } from "@/components/GoogleAdsTag";
import { GOOGLE_ADS_IDS } from "@/lib/google-ads";
import { isPrivatePath } from "@/lib/private-paths";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "";

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    __smTagsOff?: () => void;
    __smTagsAreOff?: boolean;
  }
}

/**
 * GA4, Google Ads and Microsoft Clarity — on public pages only.
 *
 * The private pages (lib/private-paths.ts: /staff, /portal, /partner, /login,
 * /register, /forgot-password, /reset-password, /auth) are never tracked:
 *   - opened directly, none of the tags is rendered, so the page's HTML
 *     carries no tag script or ID and nothing is loaded or sent;
 *   - reached from a public page by Next's router, the history hook below sees
 *     the change before gtag.js does (it wraps pushState/replaceState, so it
 *     runs first) and turns the tags off for the rest of the visit:
 *     ga-disable-<id> for GA4 and every Ads ID, and clarity('stop') (or Clarity
 *     never loads, if it had not yet). Tags still loading then send nothing.
 * Public pages load exactly what they did before, in the same way.
 */
export function AnalyticsTags() {
  const isPrivate = isPrivatePath(usePathname());

  useEffect(() => {
    if (isPrivate) window.__smTagsOff?.();
    else installGuard();
  }, [isPrivate]);

  if (isPrivate) return null;
  return (
    <>
      {/* Loaded via @next/third-parties, which defers gtag.js so it never
          blocks initial render. Only active once NEXT_PUBLIC_GA_ID is set. */}
      {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      {/* Google Ads conversion tag. Must render after GoogleAnalytics —
          it configures the AW- ID on the gtag.js instance GA4 loads rather
          than pulling the library down a second time. Only active once
          NEXT_PUBLIC_GOOGLE_ADS_ID is set — see lib/google-ads.ts. */}
      <GoogleAdsTag />
      {/* Microsoft Clarity, if used. lazyOnload: it records a session rather
          than counting a visit, so it waits for the browser to go idle. Only
          active once NEXT_PUBLIC_CLARITY_PROJECT_ID is set. */}
      {CLARITY_ID && (
        <Script id="ms-clarity" strategy="lazyOnload">
          {`(function(c,l,a,r,i,t,y){
              if(c.__smTagsAreOff)return;
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${CLARITY_ID}");`}
        </Script>
      )}
    </>
  );
}

// Installed once, on the first public page, before any client-side navigation
// can happen (the router only runs after hydration).
function installGuard() {
  if (window.__smTagsOff) return;
  let off = false;
  const stop = () => {
    if (off) return;
    off = true;
    const w = window as unknown as Record<string, unknown>;
    for (const id of [GA_ID, ...GOOGLE_ADS_IDS]) if (id) w[`ga-disable-${id}`] = true;
    // Clarity waits for the browser to go idle, so it may not have started:
    // its loader checks this flag and then never loads. If it has, stop it.
    window.__smTagsAreOff = true;
    window.clarity?.("stop");
  };
  const check = (url: string | URL | null | undefined) => {
    if (url == null) return;
    try {
      if (isPrivatePath(new URL(url, location.href).pathname)) stop();
    } catch {}
  };
  for (const m of ["pushState", "replaceState"] as const) {
    const original = history[m];
    history[m] = function (this: History, data: unknown, unused: string, url?: string | URL | null) {
      check(url);
      return original.call(this, data, unused, url);
    };
  }
  window.addEventListener("popstate", () => check(location.href), true);
  window.__smTagsOff = stop;
}
