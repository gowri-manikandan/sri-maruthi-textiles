/**
 * Locale list, kept dependency-free because proxy.ts imports it and the proxy
 * bundle should stay tiny.
 *
 * English is the default and is served unprefixed ("/collection"); the proxy
 * rewrites those paths to "/en/..." internally. Tamil and Malayalam are only
 * ever prefixed ("/ta", "/ml/collection").
 */
export const LOCALES = ["en", "ta", "ml"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return (LOCALES as readonly string[]).includes(value ?? "");
}

/** Public path for `path` in `locale`; English stays unprefixed. */
export function localePath(locale: Locale, path: string = "/"): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  return clean === "/" ? `/${locale}` : `/${locale}${clean}`;
}

/** `lang` attribute value for <html>. */
export function htmlLang(locale: Locale): string {
  return locale === "en" ? "en-IN" : locale;
}

/**
 * Published pages per language — decided 2026-11-22: no half-translated
 * pages. A Tamil or Malayalam page goes live only once its whole text is
 * translated and reviewed by a native speaker; list its path here then.
 * Until a path is listed, proxy.ts sends /ta/<path> and /ml/<path> to the
 * English page (307, temporary), the language switch is hidden on that page,
 * and the sitemap and hreflang tags leave that language out.
 *
 * The homepage hero is translated but the rest of the homepage is not, so
 * nothing is listed yet. Next translation job: the whole homepage.
 */
const TRANSLATED_PATHS: Record<Locale, "all" | readonly string[]> = {
  en: "all",
  ta: [],
  ml: [],
};

function normalisePath(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
}

/** Is `path` published in `locale`? */
export function isPublished(locale: Locale, path: string): boolean {
  const list = TRANSLATED_PATHS[locale];
  return list === "all" || list.includes(normalisePath(path));
}

/** Languages that have at least one published page. */
export const PUBLISHED_LOCALES: Locale[] = LOCALES.filter((l) => {
  const list = TRANSLATED_PATHS[l];
  return list === "all" || list.length > 0;
});

/** Languages in which this particular page is published. */
export function localesFor(path: string): Locale[] {
  return LOCALES.filter((l) => isPublished(l, path));
}

/**
 * Link target for an in-site link from a `locale` page: the page in that
 * language if it is published, otherwise the English page.
 */
export function pageHref(locale: Locale, path: string = "/"): string {
  return localePath(isPublished(locale, path) ? locale : DEFAULT_LOCALE, path);
}
