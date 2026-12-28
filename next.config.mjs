/*
 * What the pages may load, and from where. Report-only: browsers list anything
 * outside these rules in their console and block nothing. Once the list stays
 * empty, the same rules can move into Content-Security-Policy. A new outside
 * service (analytics, video, payments) needs its address added here.
 */
const SCRIPT_RULES = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.doubleclick.net https://www.googleadservices.com https://www.google.com https://www.google.ae https://www.google.co.in https://*.clarity.ms https://c.bing.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.doubleclick.net https://www.googleadservices.com https://www.google.com https://www.google.ae https://www.google.co.in https://*.clarity.ms https://c.bing.com https://*.supabase.co https://*.cloudflarestream.com https://*.videodelivery.net",
  "font-src 'self' data:",
  "media-src 'self' blob: https://*.supabase.co https://*.cloudflarestream.com https://*.videodelivery.net",
  "connect-src 'self' https://*.googletagmanager.com https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://*.doubleclick.net https://www.googleadservices.com https://www.google.com https://www.google.ae https://www.google.co.in https://*.clarity.ms https://c.bing.com https://*.supabase.co https://*.cloudflarestream.com https://*.videodelivery.net",
  "frame-src 'self' https://*.cloudflarestream.com https://*.videodelivery.net https://www.googletagmanager.com https://td.doubleclick.net",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://checkout.stripe.com https://*.ziina.com",
].join("; ");

/** @type {import('next').NextConfig} */

// Paths that belong to specialminds.ae: the clinical app and family intake.
// Anyone who lands on one here is sent across, path and query intact. (Login,
// the IBT portal, the IBT staff workspace and the instructor dashboard moved
// here from specialminds.ae in December 2026.)
const MAIN_SITE = "https://specialminds.ae";
const MAIN_SITE_SECTIONS = "clinical|intake";

// Vercel only ever serves previews of this site (it goes live on Hostinger),
// so every Vercel build carries noindex.
const NOINDEX = process.env.VERCEL === "1" || process.env.NOINDEX === "1";

const nextConfig = {
  // Keep `next build` and `next dev` out of each other's output directory, so
  // a build run while a dev server is up can't swap the chunks under it.
  distDir: process.env.NODE_ENV === "development" ? ".next-dev" : ".next",
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // WebP, not AVIF: AVIF is many times slower to encode, and the first
    // request for each size is encoded on Hostinger's shared node.
    formats: ["image/webp"],
    // Source images are renamed when they change, so a month is safe.
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
    // The forms send a few short fields; refuse anything larger than this.
    serverActions: { bodySizeLimit: "64kb" },
  },
  async redirects() {
    return [
      // www → the bare domain.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.specialminds.academy" }],
        destination: "https://specialminds.academy/:path*",
        permanent: true,
      },
      {
        source: `/:section(${MAIN_SITE_SECTIONS})`,
        destination: `${MAIN_SITE}/:section`,
        permanent: false,
      },
      {
        source: `/:section(${MAIN_SITE_SECTIONS})/:path*`,
        destination: `${MAIN_SITE}/:section/:path*`,
        permanent: false,
      },
      // The old IBT landing paths, and where Ziina sends someone who cancels
      // or whose payment fails (the IBT actions build those links from the
      // request's own origin): the course page. ?cancelled / ?failed ride
      // along so the page can say what happened. Exact paths only:
      // /ibt-training/*/success are real pages.
      { source: "/ibt-training", destination: "/courses/ibt-training", permanent: false },
      { source: "/ibt-training/cohort-1", destination: "/courses/ibt-training", permanent: false },
      { source: "/ibt-training/pathway", destination: "/courses/ibt-training", permanent: false },
    ];
  },
  async headers() {
    // The immutable year-long cache suits production, where every file under
    // /_next/static carries a content hash. Skip it in development.
    if (process.env.NODE_ENV !== "production") return [];
    const pageHeaders = [
      // Next serves a prerendered page with s-maxage of a year, assuming the
      // CDN is purged on every deploy. Hostinger's (hcdn) is not: it kept
      // serving old HTML that asked for chunks the deploy had replaced, and
      // pages died with "Application error". So cap how long a shared cache
      // may keep an HTML document, and let stale-while-revalidate keep it fast.
      { key: "Cache-Control", value: "public, max-age=0, s-maxage=60, stale-while-revalidate=86400" },
      { key: "Strict-Transport-Security", value: "max-age=31536000" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
      // The parts of a Content-Security-Policy that can't break Google Analytics
      // or Ads: no framing by other sites, no <base> or plugin tricks, and forms
      // may only post here (a no-JavaScript checkout is redirected on to Stripe or Ziina).
      // Scripts aren't restricted, because gtag loads from several Google hosts.
      {
        key: "Content-Security-Policy",
        value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self' https://*.ziina.com https://checkout.stripe.com; upgrade-insecure-requests",
      },
      { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
      { key: "Content-Security-Policy-Report-Only", value: SCRIPT_RULES },
    ];
    const rules = [
      {
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      { source: "/((?!_next/).*)", headers: pageHeaders },
      // The sign-in links land here and leave with a session cookie: no shared
      // cache may keep that. (The last rule to set a header wins.)
      { source: "/auth/:path*", headers: [{ key: "Cache-Control", value: "private, no-store" }] },
    ];
    if (NOINDEX) rules.push({ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] });
    return rules;
  },
};
export default nextConfig;
