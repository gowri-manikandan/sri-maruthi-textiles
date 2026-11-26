import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CollectionPage from "@/components/collection/CollectionPage";
import { typeListText } from "@/data/products";
import { alternatesFor, dictionaryFor, fill } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";

/** /collection — every active towel. Old /products links redirect here. */
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = dictionaryFor(lang).collectionPage;
  const types = typeListText();
  const title = fill(c.metaTitle, { types });
  const description = fill(c.metaDescription, { types });
  return {
    title,
    description,
    alternates: alternatesFor(lang, "/collection"),
    openGraph: { title, description, url: "/collection" },
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <CollectionPage type={null} t={dictionaryFor(lang)} />;
}
