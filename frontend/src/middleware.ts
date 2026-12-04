import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  // A list of all locales that are supported
  locales: ["vi", "en"],

  // Used when no locale matches
  defaultLocale: "vi",
  // Ignore stale browser locale cookies when choosing the public root locale.
  localeDetection: false,
  localePrefix: "always", // Always prefix paths (e.g. /vi/about, /en/about)
});

export const config = {
  // Match only internationalized pathnames
  matcher: [
    // Match all pathnames except for
    // - API routes (/api)
    // - Static files under public (e.g. favicon.ico)
    // - Next.js internal paths (_next)
    "/((?!api|_next|_vercel|.*\\..*).*)",
    // Match all locales
    "/(vi|en)/:path*",
  ],
};
