import type { MetadataRoute } from "next";
import { ACTIVE_TOWELS, activeTypes, towelPath } from "@/data/products";
import { localePath, localesFor } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

/**
 * Served at /sitemap.xml. One entry per page per published language, with
 * hreflang alternates when a page exists in more than one. Update the dates
 * when a page's content changes meaningfully.
 */
const PAGES: { path: string; lastModified: string; priority: number }[] = [
  { path: "/", lastModified: "2026-12-04", priority: 1 },
  { path: "/collection", lastModified: "2026-11-22", priority: 0.9 },
  /* Types with no active towels are left out: their pages are noindex. */
  ...activeTypes().map((t) => ({
    path: `/collection/${t.key}`,
    lastModified: "2026-11-22",
    priority: 0.8,
  })),
  /* One page per active towel (English only for now). */
  ...ACTIVE_TOWELS.map((towel) => ({
    path: towelPath(towel),
    lastModified: "2026-12-04",
    priority: 0.6,
  })),
  { path: "/how-to-order", lastModified: "2026-12-04", priority: 0.8 },
  { path: "/about", lastModified: "2026-12-04", priority: 0.7 },
  { path: "/privacy", lastModified: "2026-12-04", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap((page) => {
    /* Only languages this page is published in (lib/locales.ts). */
    const locales = localesFor(page.path);
    return locales.map((locale) => ({
      url: `${SITE_URL}${localePath(locale, page.path)}`,
      lastModified: new Date(page.lastModified),
      changeFrequency: "monthly" as const,
      priority: locale === "en" ? page.priority : page.priority - 0.2,
      ...(locales.length > 1 && {
        alternates: {
          languages: Object.fromEntries(
            locales.map((l) => [l, `${SITE_URL}${localePath(l, page.path)}`]),
          ),
        },
      }),
    }));
  });
}
