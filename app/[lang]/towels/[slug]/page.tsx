import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TowelPage from "@/components/towels/TowelPage";
import { ACTIVE_TOWELS, getTowelBySlug, towelPath } from "@/data/products";
import { alternatesFor, dictionaryFor } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";

/**
 * /towels/<slug> — one page per active towel, English only for now.
 * Switched-off towels are redirected to their type page in next.config.ts;
 * any other unknown slug is a 404.
 */
type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return ACTIVE_TOWELS.map((towel) => ({ lang: "en", slug: towel.slug }));
}

export const dynamicParams = false;

function find(lang: string, slug: string) {
  const towel = getTowelBySlug(slug);
  if (!isLocale(lang) || !towel || !towel.active) notFound();
  return { towel, t: dictionaryFor(lang) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const { towel, t } = find(lang, slug);
  const path = towelPath(towel);
  const description = `${towel.description}. ${t.towelPage.metaSuffix}`;
  const shareDescription = `Size: ${towel.size} · ${towel.blend}. ${t.towelPage.metaSuffix}`;
  return {
    title: `${towel.name}, ${towel.size}`,
    description,
    /* English only for now, so canonical without hreflang alternates. */
    alternates: alternatesFor("en", path),
    openGraph: {
      type: "website",
      title: `${towel.name} | Sri Maruthi Textiles`,
      description: shareDescription,
      url: path,
    },
    twitter: { card: "summary_large_image", title: towel.name, description: shareDescription },
  };
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  const { towel, t } = find(lang, slug);
  return <TowelPage towel={towel} t={t} />;
}
