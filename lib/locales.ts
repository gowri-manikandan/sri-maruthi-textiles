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
 * The homepage is published in Tamil and Malayalam (native-reviewed
 * 2026-12-08). Every other page is English only for now.
 *
 * An entry ending in "/*" covers every page under it ("/towels/*" is all 33
 * towel pages); an unknown slug under it is still a 404.
 */
const REST_OF_SITE = [
  "/collection",
  "/collection/*",
  "/towels/*",
  "/how-to-order",
  "/about",
  "/privacy",
] as const;
const TRANSLATED_PATHS: Record<Locale, "all" | readonly string[]> = {
  en: "all",
  ta: ["/"],
  // Malayalam rest of the site: native review applied 2026-12-09.
  ml: ["/", ...REST_OF_SITE],
};

/**
 * Drafted translations waiting for a native speaker's review: the Tamil
 * rest of the site, drafted 2026-12-09 (the homepages were reviewed and
 * published 2026-12-08; the Malayalam rest of the site 2026-12-09). Drafts stay hidden, exactly like untranslated pages, unless
 * NEXT_PUBLIC_TRANSLATION_PREVIEW=1 is set: set it on your own machine, or
 * for Vercel's *Preview* environment only, so a reviewer can read the drafts
 * on the real page. Never set it for Production. Draft pages are noindex
 * even then. Once a draft is approved, move its path to TRANSLATED_PATHS.
 */
const DRAFT_PATHS: Record<Locale, readonly string[]> = {
  en: [],
  ta: REST_OF_SITE,
  ml: [],
};
const PREVIEW_DRAFTS = process.env.NEXT_PUBLIC_TRANSLATION_PREVIEW === "1";

function normalisePath(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
}

/** Does `path` match one of `list`: exactly, or under a "/prefix/*" entry? */
function listed(list: readonly string[], path: string): boolean {
  const clean = normalisePath(path);
  return list.some((entry) =>
    entry.endsWith("/*") ? clean.startsWith(entry.slice(0, -1)) : entry === clean,
  );
}

/** Is `path` a draft translation in `locale` (not yet reviewed)? */
export function isDraft(locale: Locale, path: string): boolean {
  const list = TRANSLATED_PATHS[locale];
  return list !== "all" && !listed(list, path) && listed(DRAFT_PATHS[locale], path);
}

/** Is `path` published in `locale`? Drafts count only in preview. */
export function isPublished(locale: Locale, path: string): boolean {
  const list = TRANSLATED_PATHS[locale];
  if (list === "all" || listed(list, path)) return true;
  return PREVIEW_DRAFTS && isDraft(locale, path);
}

/**
 * Metadata for a draft page, which is noindex even in preview. Spread into
 * a page's generateMetadata result: `...draftRobots(lang, "/about")`.
 */
export function draftRobots(locale: Locale, path: string) {
  return isDraft(locale, path) ? { robots: { index: false, follow: false } } : {};
}

/** Languages that have at least one published page. */
export const PUBLISHED_LOCALES: Locale[] = LOCALES.filter((l) => {
  const list = TRANSLATED_PATHS[l];
  return list === "all" || list.length > 0 || (PREVIEW_DRAFTS && DRAFT_PATHS[l].length > 0);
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
