import type { Metadata } from "next";
import StructuredData from "@/components/StructuredData";
import Collection from "@/components/home/Collection";
import { CollectionFilterProvider } from "@/components/home/CollectionFilter";
import Contact from "@/components/home/Contact";
import Hero from "@/components/home/Hero";
import HowToOrder from "@/components/home/HowToOrder";
import LookClosely from "@/components/home/LookClosely";
import Marquee from "@/components/home/Marquee";
import Story from "@/components/home/Story";
import { FOUNDER_PHOTO } from "@/data/about";
import Towns from "@/components/home/Towns";
import TypeTiles from "@/components/home/TypeTiles";
import { alternatesFor, dictionaryFor } from "@/lib/i18n";
import { isDraft, isLocale, localePath } from "@/lib/locales";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);
  return {
    title: { absolute: t.meta.title },
    description: t.meta.description,
    alternates: alternatesFor(lang, "/"),
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: localePath(lang, "/"),
    },
    twitter: { title: t.meta.title, description: t.meta.description },
    /* A draft translation shown in preview must never be indexed. */
    ...(isDraft(lang, "/") && { robots: { index: false, follow: false } }),
  };
}

export default async function HomePage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);

  return (
    <>
      <StructuredData description={t.meta.description} />
      <Hero lang={lang} t={t.hero} terms={t.terms} />
      <Marquee names={t.marquee} />
      <TypeTiles lang={lang} t={t.types} typeText={t.towelTypes} />
      <CollectionFilterProvider>
        <Collection lang={lang} t={t.collection} typeText={t.towelTypes} />
      </CollectionFilterProvider>
      <LookClosely t={t.close} />
      <Story lang={lang} t={t.story} photoAlt={t.aboutPage.photos[FOUNDER_PHOTO.captionKey]} />
      <HowToOrder lang={lang} t={t.order} terms={t.terms} />
      <Towns t={t.towns} />
      <Contact t={t.contact} />
    </>
  );
}
