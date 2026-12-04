import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivacyPage from "@/components/privacy/PrivacyPage";
import { alternatesFor, dictionaryFor } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";

/** /privacy — what we keep and how to have it deleted. English only for now. */
type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);
  const title = t.privacyPage.metaTitle;
  const description = t.privacyPage.metaDescription;
  return {
    title,
    description,
    alternates: alternatesFor(lang, "/privacy"),
    openGraph: { title, description, url: "/privacy" },
  };
}

export default async function Page({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return <PrivacyPage t={dictionaryFor(lang)} />;
}
