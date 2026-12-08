import en from "@/messages/en.json";
import ta from "@/messages/ta.json";
import ml from "@/messages/ml.json";
import { localePath, localesFor, type Locale } from "@/lib/locales";

/* This module is imported by client components too, so it must stay free of
   server-only APIs such as next/root-params. Pages read `lang` from params
   and call dictionaryFor(). */
export type Dictionary = typeof en;

type DeepPartial<T> = { [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K] };

/**
 * Only `en` is complete. `ta` and `ml` carry the hero lines from the mockup
 * and fall back to English for everything else, so a missing key can never
 * render as undefined. Both need a native speaker's review before launch.
 */
function merge<T extends object>(base: T, over: DeepPartial<T> | undefined): T {
  if (!over) return base;
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
  for (const [key, value] of Object.entries(over)) {
    const current = (base as Record<string, unknown>)[key];
    /* Arrays (marquee, steps, stats…) are replaced whole: merging them key by
       key would turn them into plain objects. */
    out[key] =
      value && typeof value === "object" && !Array.isArray(value) && current && typeof current === "object"
        ? merge(current as object, value as object)
        : value;
  }
  return out as T;
}

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  ta: merge(en, ta as DeepPartial<Dictionary>),
  ml: merge(en, ml as DeepPartial<Dictionary>),
};

export function dictionaryFor(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}

/** Fill `{name}` placeholders. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}

/**
 * `alternates` for the Metadata API: canonical, plus hreflang tags for the
 * languages this page is actually published in. A page that only exists in
 * English gets no hreflang tags at all.
 */
export function alternatesFor(locale: Locale, path: string = "/") {
  const canonical = localePath(locale, path);
  const published = localesFor(path);
  if (published.length < 2) return { canonical };
  const languages: Record<string, string> = {};
  for (const l of published) languages[l] = localePath(l, path);
  languages["x-default"] = localePath("en", path);
  return { canonical, languages };
}
