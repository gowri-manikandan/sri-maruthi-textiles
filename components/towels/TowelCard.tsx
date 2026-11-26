"use client";

import Image from "next/image";
import { CheckIcon, PlusIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { typeInfo, type Towel } from "@/data/products";
import { fill } from "@/lib/i18n";

/** Grid used wherever towel cards are listed: 1 / 2 / 4 columns. */
export const TOWEL_GRID_CLASS =
  "m-0 grid list-none grid-cols-1 gap-6 p-0 min-[560px]:grid-cols-2 min-[960px]:grid-cols-4";

type CardText = { size: string; add: string; added: string };

/**
 * One towel card — spec section 5: photo, type badge, name, "Size: …", blend
 * and the "Add to enquiry" / "Added to enquiry" toggle. Shared by the
 * homepage and the collection pages.
 */
export function TowelCard({
  towel,
  t,
  headingLevel = "h3",
}: {
  towel: Towel;
  t: CardText;
  /** h3 under a section heading (homepage); h2 directly under the page h1. */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { has, toggle } = useEnquiry();
  const added = has(towel.id);
  const type = typeInfo(towel.type);

  return (
    <article className="card zoom flex h-full flex-col overflow-hidden rounded-card-sm border border-border bg-white">
      <div className="relative overflow-hidden px-5 pb-1 pt-5">
        <Image
          src={towel.images.folded}
          alt={`${towel.name}, folded`}
          width={400}
          height={500}
          sizes="(min-width: 1240px) 250px, (min-width: 960px) 22vw, (min-width: 560px) 45vw, 90vw"
          className="block aspect-[4/5] w-full object-contain"
        />
        <span className="absolute left-4 top-4 rounded-pill bg-cream px-2.5 py-1 text-xs font-semibold text-ink">
          {type.label}
        </span>
      </div>
      <div className="flex grow flex-col gap-1 px-5 pb-5 pt-3">
        <Heading className="font-serif m-0 text-xl font-medium leading-[1.3] text-ink">{towel.name}</Heading>
        <span className="text-[15px] text-text">{fill(t.size, { size: towel.size })}</span>
        <span className="text-[13px] text-muted">{towel.blend}</span>
        <div className="min-h-3.5 grow" />
        <button
          type="button"
          aria-pressed={added}
          onClick={() => toggle(towel.id)}
          className={`btn min-h-[46px] w-full rounded-input py-2.5 text-[15px] ${
            added ? "btn-ink" : "btn-outline bg-white"
          }`}
        >
          {added ? <CheckIcon size={16} className="pop" /> : <PlusIcon size={16} />}
          {added ? t.added : t.add}
        </button>
      </div>
    </article>
  );
}
