import type { Metadata } from "next";
import { notFound } from "next/navigation";
import HowToOrderPage from "@/components/howto/HowToOrderPage";
import { alternatesFor, dictionaryFor, fill } from "@/lib/i18n";
import { draftRobots, isLocale } from "@/lib/locales";

/**
 * /how-to-order — ordering steps and terms. Each published language. The old
 * /wholesale-cotton-towels URL redirects here (next.config.ts).
 */
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);
  const title = t.howToOrderPage.metaTitle;
  const description = fill(t.howToOrderPage.metaDescription, t.terms);
  return {
    title,
    description,
    alternates: alternatesFor(lang, "/how-to-order"),
    openGraph: { title, description, url: "/how-to-order" },
    ...draftRobots(lang, "/how-to-order"),
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <HowToOrderPage lang={lang} t={dictionaryFor(lang)} />;
}
