"use client";

import { useEnquiry } from "@/components/enquiry/EnquiryProvider";
import { enquiryMessage, shortName } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { contact, whatsappHref } from "@/lib/site";

/**
 * The black bar that slides up when at least one towel is in the enquiry.
 * Shows the count, short names, Clear and "Send on WhatsApp".
 *
 * Centred with left/right insets and mx-auto rather than left: 50%, which
 * capped its width at half the screen and wrapped the count at 768px. Under
 * 560px it is full width on two rows: the count and Clear, then the send
 * button across the bottom, so the count never breaks word by word.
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
      className="bar-up on-ink fixed inset-x-4 z-30 mx-auto box-border flex max-w-[min(760px,calc(100%-32px))] flex-wrap items-center gap-x-[18px] gap-y-2.5 rounded-card-sm bg-ink py-3.5 pl-[22px] pr-3.5 text-cream shadow-bar min-[560px]:w-fit min-[560px]:flex-nowrap"
      style={{ bottom: "max(24px, env(safe-area-inset-bottom, 0px))" }}
    >
      <span className="flex min-w-0 flex-1 flex-col leading-[1.3] min-[560px]:flex-initial">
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
        className="btn btn-whatsapp min-h-11 w-full whitespace-nowrap rounded-input px-5 py-3 text-[15px] min-[560px]:w-auto"
      >
        {t.send}
      </a>
    </div>
  );
}
