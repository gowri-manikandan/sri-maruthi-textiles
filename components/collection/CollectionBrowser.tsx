"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { TOWEL_GRID_CLASS, TowelCard } from "@/components/towels/TowelCard";
import { matchesTowelSearch, TOWELS_BY_POPULARITY, type TowelType } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";

type Props = {
  lang: Locale;
  /** Limit to one type (type pages), or null for every active towel. */
  type: TowelType | null;
  t: Dictionary["collectionPage"];
  cardT: { size: string; add: string; added: string; photoAlt?: string };
  /** Type names in the page's language, for the card badges and search. */
  typeText: Dictionary["towelTypes"];
};

/**
 * Search box plus towel grid for /collection and /collection/[type].
 *
 * Every card is rendered on the server, so the full list is in the HTML for
 * search engines, slow connections and visitors without JavaScript.
 * Searching only hides cards. The search box is disabled until the page is
 * interactive, so it never looks usable when it is not.
 */
export default function CollectionBrowser({ lang, type, t, cardT, typeText }: Props) {
  const id = useId();
  const [query, setQuery] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const towels = useMemo(
    () => (type ? TOWELS_BY_POPULARITY.filter((towel) => towel.type === type) : TOWELS_BY_POPULARITY),
    [type],
  );
  const shown = useMemo(
    () =>
      new Set(
        towels
          .filter((towel) =>
            matchesTowelSearch(towel, query, [typeText[towel.type].label, typeText[towel.type].plural]),
          )
          .map((towel) => towel.id),
      ),
    [towels, query, typeText],
  );
  const trimmed = query.trim();

  return (
    <>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="mb-8 max-w-[480px]">
        <label htmlFor={`${id}-q`} className="mb-1.5 block text-sm font-semibold text-ink">
          {t.searchLabel}
        </label>
        <div className="flex gap-2">
          <input
            id={`${id}-q`}
            type="search"
            inputMode="search"
            autoComplete="off"
            enterKeyHint="search"
            placeholder={t.searchPlaceholder}
            className="field disabled:opacity-60"
            value={query}
            disabled={!ready}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="btn btn-outline min-h-12 shrink-0 rounded-input px-4 py-2 text-[15px]"
            >
              {t.clear}
            </button>
          )}
        </div>
        <p aria-live="polite" className="mb-0 mt-2 min-h-6 text-sm text-muted">
          {trimmed && shown.size > 0
            ? fill(shown.size === 1 ? t.searchResultsOne : t.searchResultsMany, {
                count: shown.size,
                query: trimmed,
              })
            : ""}
        </p>
      </form>

      {trimmed && shown.size === 0 && (
        <div className="mb-10 rounded-card border border-border bg-band p-6">
          <p className="m-0 text-text">{fill(t.noMatch, { query: trimmed })}</p>
          <button
            type="button"
            onClick={() => setQuery("")}
            className="btn btn-outline mt-4 min-h-11 rounded-input px-4 py-2 text-[15px]"
          >
            {t.clear}
          </button>
        </div>
      )}

      <ul className={TOWEL_GRID_CLASS}>
        {towels.map((towel) => (
          <li key={towel.id} hidden={!shown.has(towel.id)}>
            <TowelCard
              towel={towel}
              t={cardT}
              headingLevel="h2"
              typeLabel={typeText[towel.type].label}
              lang={lang}
            />
          </li>
        ))}
      </ul>
    </>
  );
}
