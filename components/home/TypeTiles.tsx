import Image from "next/image";
import Link from "next/link";
import { countByType, getTowel, TOWEL_COUNT, TOWEL_TYPES } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";

type Props = { lang: Locale; t: Dictionary["types"]; typeText: Dictionary["towelTypes"] };

/**
 * "What we make" — spec section 4. Four tiles whose counts come from the
 * data. Each tile links to its type page (/collection/plain …), which lists
 * every towel of that type; the homepage list below only shows the popular
 * ones, so filtering it would not match the count on the tile.
 */
export default function TypeTiles({ lang, t, typeText }: Props) {
  const counts = countByType();

  return (
    <section id="types" className="wrap pb-10 pt-28">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-serif m-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">{t.heading}</h2>
        <p className="m-0 max-w-[420px] text-[17px] text-muted">
          {fill(t.sub, { count: TOWEL_COUNT })}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 min-[560px]:grid-cols-2 min-[960px]:grid-cols-4">
        {TOWEL_TYPES.filter((type) => counts[type.key] > 0).map((type) => {
          const cover = getTowel(type.coverId)!;
          return (
            <Link
              key={type.key}
              href={pageHref(lang, `/collection/${type.key}`)}
              className="card zoom reveal flex flex-col overflow-hidden rounded-card border border-border bg-white text-text no-underline"
            >
              <div className="overflow-hidden bg-white px-6 pb-2 pt-6">
                <Image
                  src={cover.images.folded}
                  alt={fill(t.photoAlt, { name: cover.name })}
                  width={400}
                  height={500}
                  sizes="(min-width: 1240px) 250px, (min-width: 960px) 22vw, (min-width: 560px) 45vw, 90vw"
                  className="block aspect-[4/5] w-full object-contain"
                />
              </div>
              <div
                className="flex flex-col gap-1.5 border-t-4 px-6 pb-6 pt-2"
                style={{ borderTopColor: type.band }}
              >
                <span className="font-serif mt-3 text-2xl text-ink">{typeText[type.key].plural}</span>
                <span className="text-[15px] text-muted">{typeText[type.key].description}</span>
                <span className="mt-1.5 text-sm font-semibold text-gold">
                  {fill(t.count, { count: counts[type.key] })} →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
