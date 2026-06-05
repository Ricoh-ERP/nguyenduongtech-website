import { getRequestConfig } from "next-intl/server";

export default getRequestConfig(async (params) => {
  // Support both requestLocale (next-intl v3/v4) and locale, and handle Next.js 15 Async Params
  const resolvedParams = await params;
  const requestLocale =
    resolvedParams.locale || (resolvedParams as any).requestLocale;
  const locale =
    requestLocale && ["vi", "en"].includes(requestLocale)
      ? requestLocale
      : "vi";

  return {
    locale,
    messages: (await import(`../../locales/${locale}.json`)).default,
  };
});
