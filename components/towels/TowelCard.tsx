"use client";

import Image from "next/image";
import Link from "next/link";
import { EnquiryButton } from "@/components/towels/EnquiryButton";
import { towelPath, typeInfo, type Towel } from "@/data/products";
import { fill } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";

/** Grid used wherever towel cards are listed: 1 / 2 / 4 columns. */
export const TOWEL_GRID_CLASS =
  "m-0 grid list-none grid-cols-1 gap-6 p-0 min-[560px]:grid-cols-2 min-[960px]:grid-cols-4";

/** Compact grid for "More … towels": 2 per row on phones too. */
export const TOWEL_GRID_COMPACT_CLASS =
  "m-0 grid list-none grid-cols-2 gap-3 p-0 min-[560px]:gap-6 min-[960px]:grid-cols-4";

type CardText = { size: string; add: string; added: string; photoAlt?: string };

/**
 * One towel card — spec section 5: photo, type badge, name, "Size: …", blend
 * and the "Add to enquiry" / "Added to enquiry" toggle. The photo and name
 * link to the towel's own page. Shared by the homepage, the collection pages
 * and the related towels on a towel page.
 *
 * `compact` is for two cards per row on phones: smaller text, and the badge
 * and blend are hidden below 560px.
 */
export function TowelCard({
  towel,
  t,
  headingLevel = "h3",
  compact = false,
  eager = false,
  typeLabel,
  lang = "en",
}: {
  towel: Towel;
  t: CardText;
  /** h3 under a section heading (homepage); h2 directly under the page h1. */
  headingLevel?: "h2" | "h3";
  compact?: boolean;
  /** Load the photo straight away: only for the first card above the fold. */
  eager?: boolean;
  /** The type badge in the page's language; English from the data otherwise. */
  typeLabel?: string;
  /** Page language: the card links to the towel page in it once published. */
  lang?: Locale;
}) {
  const Heading = headingLevel;
  const type = typeInfo(towel.type);
  const href = pageHref(lang, towelPath(towel));

  return (
    <article className="card zoom flex h-full flex-col overflow-hidden rounded-card-sm border border-border bg-white">
      <div className={`relative overflow-hidden ${compact ? "px-3 pb-1 pt-3 min-[560px]:px-5 min-[560px]:pt-5" : "px-5 pb-1 pt-5"}`}>
        {/* The name link below is the accessible one; this duplicate photo
            link is skipped by keyboard and screen readers. */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="block">
          <Image
            src={towel.images.folded}
            alt={fill(t.photoAlt ?? "{name}, folded", { name: towel.name })}
            width={400}
            height={500}
            sizes={
              compact
                ? "(min-width: 1240px) 250px, (min-width: 960px) 22vw, 45vw"
                : "(min-width: 1240px) 250px, (min-width: 960px) 22vw, (min-width: 560px) 45vw, 90vw"
            }
            className="block aspect-[4/5] w-full object-contain"
            {...(eager && { loading: "eager" as const, fetchPriority: "high" as const })}
          />
        </Link>
        <span
          className={`absolute left-4 top-4 rounded-pill bg-cream px-2.5 py-1 text-xs font-semibold text-ink ${
            compact ? "hidden min-[560px]:inline-block" : ""
          }`}
        >
          {typeLabel ?? type.label}
        </span>
      </div>
      <div className={`flex grow flex-col gap-1 ${compact ? "px-3 pb-3 pt-2 min-[560px]:px-5 min-[560px]:pb-5 min-[560px]:pt-3" : "px-5 pb-5 pt-3"}`}>
        <Heading className={`font-serif m-0 font-medium leading-[1.3] text-ink ${compact ? "text-base min-[560px]:text-xl" : "text-xl"}`}>
          <Link href={href} className="no-underline hover:text-gold">
            {towel.name}
          </Link>
        </Heading>
        <span className={`text-text ${compact ? "text-[13px] min-[560px]:text-[15px]" : "text-[15px]"}`}>{fill(t.size, { size: towel.size })}</span>
        <span className={`text-[13px] text-muted ${compact ? "hidden min-[560px]:block" : ""}`}>{towel.blend}</span>
        <div className="min-h-3.5 grow" />
        <EnquiryButton
          towel={towel}
          t={t}
          className={`w-full rounded-input py-2.5 ${compact ? "min-h-11 px-2 text-[13px] min-[560px]:min-h-[46px] min-[560px]:text-[15px]" : "min-h-[46px] text-[15px]"}`}
        />
      </div>
    </article>
  );
}
