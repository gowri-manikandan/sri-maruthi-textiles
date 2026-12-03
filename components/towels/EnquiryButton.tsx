"use client";

import { CheckIcon, PlusIcon } from "@/components/Icons";
import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import type { Towel } from "@/data/products";

/**
 * "Add to enquiry" / "Added to enquiry" toggle for one towel, tied to the
 * shared enquiry list. Used on towel cards and on the towel page.
 */
export function EnquiryButton({
  towel,
  t,
  className = "",
}: {
  towel: Towel;
  t: { add: string; added: string };
  className?: string;
}) {
  const { has, toggle } = useEnquiry();
  const added = has(towel.id);
  return (
    <button
      type="button"
      aria-pressed={added}
      onClick={() => toggle(towel.id)}
      className={`btn ${added ? "btn-ink" : "btn-outline bg-white"} ${className}`}
    >
      {added ? <CheckIcon size={16} className="pop" /> : <PlusIcon size={16} />}
      {added ? t.added : t.add}
    </button>
  );
}
