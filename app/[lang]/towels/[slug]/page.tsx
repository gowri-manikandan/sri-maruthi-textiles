import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TowelPage from "@/components/towels/TowelPage";
import { ACTIVE_TOWELS, getTowelBySlug, towelDescription, towelPath } from "@/data/products";
import { alternatesFor, dictionaryFor, fill, type Dictionary } from "@/lib/i18n";
import { draftRobots, isLocale, PUBLISHED_LOCALES } from "@/lib/locales";

/**
 * /towels/<slug> — one page per active towel, in each published language.
 * Towel names, sizes, blends and colours stay English on purpose.
 * Switched-off towels are redirected to their type page in next.config.ts;
 * any other unknown slug is a 404.
 */
type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return PUBLISHED_LOCALES.flatMap((lang) => ACTIVE_TOWELS.map((towel) => ({ lang, slug: towel.slug })));
}

export const dynamicParams = false;

function find(lang: string, slug: string) {
  const towel = getTowelBySlug(slug);
  if (!isLocale(lang) || !towel || !towel.active) notFound();
  return { locale: lang, towel, t: dictionaryFor(lang) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const { locale, towel, t } = find(lang, slug);
  const p = t.towelPage;
  const path = towelPath(towel);
  const look = t.towelLooks[towel.id as keyof Dictionary["towelLooks"]];
  const description = `${towelDescription(towel, look, t.collection.size)}. ${p.metaSuffix}`;
  const shareDescription = `${fill(t.collection.size, { size: towel.size })} · ${towel.blend}. ${p.metaSuffix}`;
  return {
    title: fill(p.metaTitle, { name: towel.name, size: towel.size }),
    description,
    alternates: alternatesFor(locale, path),
    openGraph: {
      type: "website",
      title: fill(p.ogTitle, { name: towel.name }),
      description: shareDescription,
      url: path,
    },
    twitter: { card: "summary_large_image", title: towel.name, description: shareDescription },
    ...draftRobots(locale, path),
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const { locale, towel, t } = find(lang, slug);
  return <TowelPage lang={locale} towel={towel} t={t} />;
}
