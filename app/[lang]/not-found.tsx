import type { Metadata } from "next";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/Icons";
import TypeTiles from "@/components/home/TypeTiles";
import { dictionaryFor } from "@/lib/i18n";
import { contact, whatsappHref } from "@/lib/site";

/**
 * Branded 404, rendered inside the site layout so the header, footer and
 * enquiry bar stay. Used for unknown towels and types (notFound() in their
 * pages) and, through app/[lang]/[...missing], for any URL that matches no
 * page. not-found files get no params, so it is in English; Tamil and
 * Malayalam paths that are not published redirect to English first anyway.
 */
export const metadata: Metadata = { title: dictionaryFor("en").notFound.metaTitle };

export default function NotFound() {
  const t = dictionaryFor("en");
  const n = t.notFound;

  return (
    <>
      <section className="wrap pb-6 pt-16">
        <p className="m-0 text-sm font-semibold uppercase tracking-[0.12em] text-gold">{n.eyebrow}</p>
        <h1 className="font-serif mb-0 mt-3 text-[40px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[56px]">
          {n.heading}
        </h1>
        <p className="mb-0 mt-4 max-w-[600px] text-lg text-text-soft">{n.body}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/collection" className="btn btn-ink">
            {n.collection} →
          </Link>
          <a
            href={whatsappHref(contact.whatsapp.e164)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
          >
            <WhatsAppIcon />
            {n.whatsapp}
          </a>
          <Link href="/" className="btn btn-outline">
            {n.home}
          </Link>
        </div>
      </section>

      <TypeTiles lang="en" t={t.types} typeText={t.towelTypes} />
    </>
  );
}
