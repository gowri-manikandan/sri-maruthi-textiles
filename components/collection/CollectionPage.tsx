import Link from "next/link";
import Breadcrumb from "@/components/collection/Breadcrumb";
import CollectionBrowser from "@/components/collection/CollectionBrowser";
import TypeChips from "@/components/collection/TypeChips";
import Contact from "@/components/home/Contact";
import JsonLd from "@/components/JsonLd";
import { activeTypes, ACTIVE_TOWELS, countByType, towelDescription, towelPath, type TowelType } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { localePath, pageHref, type Locale } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

type Props = {
  lang: Locale;
  /** null for /collection, a type for /collection/[type]. */
  type: TowelType | null;
  t: Dictionary;
};

/** "1 towel" / "33 towels", always generated from the active data. */
export function countText(t: Dictionary["collectionPage"], count: number): string {
  return count === 1 ? t.countOne : fill(t.countMany, { count });
}

/**
 * Body of /collection and the four /collection/[type] pages: breadcrumb,
 * heading, intro, generated count, type chips, search and the towel grid,
 * then the contact section. Type names, links and the towel cards follow the
 * page's language; towel names, sizes and blends stay English on purpose.
 */
export default function CollectionPage({ lang, type, t }: Props) {
  const c = t.collectionPage;
  const info = type ? t.towelTypes[type] : null;
  const count = type ? countByType()[type] : ACTIVE_TOWELS.length;
  const path = type ? `/collection/${type}` : "/collection";
  const towels = type ? ACTIVE_TOWELS.filter((towel) => towel.type === type) : ACTIVE_TOWELS;

  const crumbs = info
    ? [
        { label: c.home, href: pageHref(lang, "/") },
        { label: c.heading, href: pageHref(lang, "/collection") },
        { label: info.plural },
      ]
    : [{ label: c.home, href: pageHref(lang, "/") }, { label: c.heading }];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: info ? info.plural : c.heading,
      description: info ? info.description : c.intro,
      url: `${SITE_URL}${localePath(lang, path)}`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: towels.length,
        itemListElement: towels.map((towel, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: towel.name,
          url: `${SITE_URL}${pageHref(lang, towelPath(towel))}`,
          description: towelDescription(towel, t.towelLooks[towel.id as keyof Dictionary["towelLooks"]], t.collection.size),
          image: `${SITE_URL}${towel.images.folded}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.label,
        item: `${SITE_URL}${crumb.href ?? localePath(lang, path)}`,
      })),
    },
  ];

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="wrap pb-28 pt-10">
        <Breadcrumb items={crumbs} label={c.breadcrumb} />
        <h1 className="font-serif mb-0 mt-3 text-[40px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[56px]">
          {info ? info.plural : c.heading}
        </h1>
        <p className="mb-0 mt-4 max-w-[560px] text-lg text-text-soft">
          {info ? info.description : c.intro}
        </p>
        <p className="mb-8 mt-3 text-[15px] font-semibold text-gold">{countText(c, count)}</p>

        <TypeChips
          lang={lang}
          current={type ?? "all"}
          allLabel={t.collection.all}
          label={c.typesLabel}
          typeText={t.towelTypes}
        />

        {count === 0 && info ? (
          <div className="rounded-card border border-border bg-band p-6">
            <p className="m-0 text-text">{fill(c.emptyType, { type: info.plural.toLowerCase() })}</p>
            <ul className="mb-0 mt-4 flex list-none flex-wrap gap-2.5 p-0">
              {activeTypes().map((other) => (
                <li key={other.key}>
                  <Link href={pageHref(lang, `/collection/${other.key}`)} className="chip no-underline">
                    {t.towelTypes[other.key].plural}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <CollectionBrowser lang={lang} type={type} t={c} cardT={t.collection} typeText={t.towelTypes} />
        )}
      </section>
      <Contact t={t.contact} />
    </>
  );
}
