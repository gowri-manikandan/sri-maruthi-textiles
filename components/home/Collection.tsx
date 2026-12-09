"use client";

import Link from "next/link";
import { useCollectionFilter, type Filter } from "@/components/home/CollectionFilter";
import { TOWEL_GRID_CLASS, TowelCard } from "@/components/towels/TowelCard";
import { HOMEPAGE_TOWELS, TOWEL_COUNT, TOWEL_TYPES, type Towel } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";

type Props = { lang: Locale; t: Dictionary["collection"]; typeText: Dictionary["towelTypes"] };

/**
 * "Towels our buyers reorder most" — spec section 5. Shows only the towels
 * marked `popular` (HOMEPAGE_TOWELS in data/products.ts); "See all" leads to
 * /collection for the full range. Filter chips are client-side and keep the
 * selected type in the URL as `?type=checked` so a filtered view can be
 * shared. Chips only appear for types that have a towel in this list.
 *
 * Every card is always rendered, so the list is in the server HTML for search
 * engines and slow connections. Filtering only hides the ones that do not
 * match. The filter state lives in CollectionFilter.tsx.
 */
export default function Collection({ lang, t, typeText }: Props) {
  const { filter, setFilter } = useCollectionFilter();
  const matches = (towel: Towel) => filter === "all" || towel.type === filter;
  const shownCount = HOMEPAGE_TOWELS.filter(matches).length;
  const presentTypes = TOWEL_TYPES.filter((type) => HOMEPAGE_TOWELS.some((tw) => tw.type === type.key));

  const chips: { key: Filter; label: string }[] = [
    { key: "all", label: t.all },
    ...presentTypes.map((type) => ({ key: type.key, label: typeText[type.key].label })),
  ];

  return (
    <section id="collection" className="wrap pb-28 pt-[88px]">
      <div className="reveal mb-8 flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 className="font-serif m-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">{t.heading}</h2>
          <p className="mb-0 mt-3 text-[17px] text-muted">{t.sub}</p>
        </div>
        <Link
          href={pageHref(lang, "/collection")}
          className="inline-flex min-h-11 items-center text-[15px] font-semibold text-ink hover:text-gold"
        >
          {fill(t.seeAll, { count: TOWEL_COUNT })} →
        </Link>
      </div>

      <div role="group" aria-label={t.filterLabel} className="mb-9 flex flex-wrap gap-2.5">
        {chips.map((chip) => (
          <button
            key={chip.key}
            type="button"
            className="chip"
            aria-pressed={filter === chip.key}
            onClick={() => setFilter(chip.key)}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Only reachable from a shared ?type= link for a type with no towel in
          this list: point to that type's full page instead of an empty grid. */}
      {shownCount === 0 && filter !== "all" && (
        <p className="text-muted">
          {fill(t.emptyType, { type: typeText[filter].plural.toLowerCase() })}{" "}
          <Link href={pageHref(lang, `/collection/${filter}`)} className="font-semibold text-ink hover:text-gold">
            {fill(t.seeType, { type: typeText[filter].plural.toLowerCase() })} →
          </Link>
        </p>
      )}
      <ul className={TOWEL_GRID_CLASS}>
        {HOMEPAGE_TOWELS.map((towel) => (
          <li key={towel.id} data-type={towel.type} hidden={!matches(towel)}>
            <TowelCard towel={towel} t={t} typeLabel={typeText[towel.type].label} lang={lang} />
          </li>
        ))}
      </ul>
    </section>
  );
}
