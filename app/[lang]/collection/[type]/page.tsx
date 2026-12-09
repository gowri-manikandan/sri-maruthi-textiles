import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionPage from "@/components/collection/CollectionPage";
import { countByType, isTowelType, TOWEL_TYPES } from "@/data/products";
import { alternatesFor, dictionaryFor, fill } from "@/lib/i18n";
import { draftRobots, isLocale, PUBLISHED_LOCALES } from "@/lib/locales";

/**
 * /collection/[type] — one towel type. Target of the old
 * /products?category=…-towels and /checked-cotton-towels URLs. All four types
 * are always built, so a shared link never 404s; a type with no active
 * towels shows an empty state and is kept out of search results.
 */
type Props = { params: Promise<{ lang: string; type: string }> };

export function generateStaticParams() {
  return PUBLISHED_LOCALES.flatMap((lang) => TOWEL_TYPES.map((t) => ({ lang, type: t.key })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, type } = await params;
  if (!isLocale(lang) || !isTowelType(type)) notFound();
  const t = dictionaryFor(lang);
  const c = t.collectionPage;
  const info = t.towelTypes[type];
  const count = countByType()[type];
  const title = fill(c.typeMetaTitle, { type: info.plural });
  const counted =
    count === 1
      ? fill(c.typeCountOne, { label: info.label.toLowerCase() })
      : fill(c.typeCountMany, { count, plural: info.plural.toLowerCase() });
  const description = fill(c.typeMetaDescription, { count: counted, description: info.description });
  return {
    title,
    description,
    alternates: alternatesFor(lang, `/collection/${type}`),
    openGraph: { title, description, url: `/collection/${type}` },
    ...draftRobots(lang, `/collection/${type}`),
    ...(count === 0 && { robots: { index: false, follow: true } }),
  };
}

export default async function Page({ params }: Props) {
  const { lang, type } = await params;
  if (!isLocale(lang) || !isTowelType(type)) notFound();
  return <CollectionPage lang={lang} type={type} t={dictionaryFor(lang)} />;
}
