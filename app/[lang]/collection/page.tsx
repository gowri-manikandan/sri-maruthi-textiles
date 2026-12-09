import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionPage from "@/components/collection/CollectionPage";
import { typeListText } from "@/data/products";
import { alternatesFor, dictionaryFor, fill } from "@/lib/i18n";
import { draftRobots, isLocale } from "@/lib/locales";

/** /collection — every active towel. Old /products links redirect here. */
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);
  const c = t.collectionPage;
  const labels = Object.fromEntries(
    Object.entries(t.towelTypes).map(([key, info]) => [key, info.label.toLowerCase()]),
  ) as Parameters<typeof typeListText>[0];
  const types = typeListText(labels, c.listJoin);
  const title = fill(c.metaTitle, { types });
  const description = fill(c.metaDescription, { types });
  return {
    title,
    description,
    alternates: alternatesFor(lang, "/collection"),
    openGraph: { title, description, url: "/collection" },
    ...draftRobots(lang, "/collection"),
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <CollectionPage lang={lang} type={null} t={dictionaryFor(lang)} />;
}
