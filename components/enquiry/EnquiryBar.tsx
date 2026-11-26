"use client";

import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { enquiryMessage, shortName } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { contact, whatsappHref } from "@/lib/site";

/**
 * The black bar that slides up when at least one towel is in the enquiry.
 * Shows the count, short names, Clear and "Send on WhatsApp".
 */
export default function EnquiryBar({ t }: { t: Dictionary["enquiry"] }) {
  const { towels, clear, hydrated } = useEnquiry();
  if (!hydrated || towels.length === 0) return null;

  const n = towels.length;
  const label = n === 1 ? t.one : fill(t.many, { count: n });
  const href = whatsappHref(contact.whatsapp.e164, enquiryMessage(towels));

  return (
    <div
      role="status"
      aria-live="polite"
      className="bar-up on-ink fixed left-1/2 z-30 box-border flex max-w-[calc(100%-32px)] items-center gap-[18px] rounded-card-sm bg-ink py-3.5 pl-[22px] pr-3.5 text-cream shadow-bar"
      style={{ bottom: "max(24px, env(safe-area-inset-bottom, 0px))" }}
    >
      <span className="flex min-w-0 flex-col leading-[1.3]">
        <span className="font-semibold">{label}</span>
        <span className="hidden truncate text-[13px] text-cream-dim min-[560px]:block">
          {towels.map(shortName).join(" · ")}
        </span>
      </span>
      <button
        type="button"
        onClick={clear}
        className="min-h-11 cursor-pointer border-0 bg-transparent px-1.5 text-sm text-cream-dim hover:text-cream"
      >
        {t.clear}
      </button>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp min-h-11 whitespace-nowrap rounded-input px-5 py-3 text-[15px]"
      >
        {t.send}
      </a>
    </div>
  );
}
