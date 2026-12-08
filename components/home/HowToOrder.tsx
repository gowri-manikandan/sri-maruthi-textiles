import Link from "next/link";
import { BaleIcon, CalendarCheckIcon, WhatsAppIcon } from "@/components/Icons";
import { fill, type Dictionary } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";

type Props = {
  lang: Locale;
  t: Dictionary["order"];
  terms: Dictionary["terms"];
  /** False on /how-to-order itself, where a link to the same page makes no sense. */
  showLink?: boolean;
};

const STEP_STYLE = [
  { bg: "#1A1714", fg: "#F8F4EA", Icon: WhatsAppIcon },
  { bg: "#7A5712", fg: "#F8F4EA", Icon: CalendarCheckIcon },
  { bg: "#C9A14A", fg: "#1A1714", Icon: BaleIcon },
];

/**
 * "Ordering is simple" — spec section 8. Three steps joined by an animated
 * dashed gold thread, info pills, and a link to the full page.
 * Minimum order and dispatch time come from `terms` in messages/en.json
 * (confirmed 2026-12-04), so every page states the same numbers.
 */
export default function HowToOrder({ lang, t, terms, showLink = true }: Props) {
  return (
    <section id="order" className="bg-band py-[104px]">
      <div className="wrap">
        <h2 className="font-serif reveal mb-14 mt-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">
          {t.heading}
        </h2>
        <div className="relative">
          <svg
            aria-hidden="true"
            width="100%"
            height="4"
            className="absolute left-0 top-[31px] hidden overflow-visible min-[560px]:block"
          >
            <line
              className="thread"
              x1="6%"
              y1="2"
              x2="94%"
              y2="2"
              stroke="#C9A14A"
              strokeWidth="2"
              strokeDasharray="6 8"
            />
          </svg>
          <ol className="relative m-0 grid list-none grid-cols-1 gap-10 p-0 min-[960px]:grid-cols-3 min-[960px]:gap-8">
            {t.steps.map((step, i) => {
              const { bg, fg, Icon } = STEP_STYLE[i];
              return (
                <li key={step.title} className="reveal flex flex-col gap-3.5">
                  <span
                    className="flex size-16 items-center justify-center rounded-full"
                    style={{ background: bg, color: fg }}
                  >
                    <Icon size={26} />
                  </span>
                  <h3 className="font-serif mb-0 mt-1.5 text-2xl font-medium text-ink">{step.title}</h3>
                  <p className="m-0 text-text-soft">{fill(step.body, terms)}</p>
                </li>
              );
            })}
          </ol>
        </div>
        <div className="reveal mt-14 flex flex-wrap items-center gap-3">
          {t.pills.map((pill) => (
            <span
              key={pill}
              className="rounded-pill border border-[#E3DACA] bg-white px-[18px] py-2.5 text-[15px] font-medium"
            >
              {fill(pill, terms)}
            </span>
          ))}
          {showLink && (
          <Link
            href={pageHref(lang, "/how-to-order")}
            className="inline-flex min-h-11 items-center px-1.5 text-[15px] font-semibold text-ink hover:text-gold"
          >
            {t.link} →
          </Link>
          )}
        </div>
      </div>
    </section>
  );
}
