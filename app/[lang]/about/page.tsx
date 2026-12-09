import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AboutPage from "@/components/about/AboutPage";
import { alternatesFor, dictionaryFor } from "@/lib/i18n";
import { draftRobots, isLocale } from "@/lib/locales";

/** /about — the mill and the family behind it. The old /about-us URL redirects here. */
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const p = dictionaryFor(lang).aboutPage;
  return {
    title: p.metaTitle,
    description: p.metaDescription,
    alternates: alternatesFor(lang, "/about"),
    openGraph: { title: p.heading, description: p.metaDescription, url: "/about" },
    ...draftRobots(lang, "/about"),
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <AboutPage lang={lang} t={dictionaryFor(lang)} />;
}
