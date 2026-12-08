import Image from "next/image";
import Link from "next/link";
import { FOUNDER_PHOTO } from "@/data/about";
import type { Dictionary } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";

type Props = {
  lang: Locale;
  t: Dictionary["story"];
  /** Alt text for the founder-slot photo (aboutPage.photos). */
  photoAlt: string;
  /** False on /about itself, where "Read our story" would link to the same page. */
  showLink?: boolean;
};

/**
 * "Our story" — spec section 7. Used on the homepage and on /about.
 * The founder-slot photo comes from data/about.ts and is a temporary
 * stand-in until Sridevi uploads Maruthachala Moorthy's photo. Figures
 * (2005, more than 80 looms, 15 to 20 weavers) confirmed 2026-12-04.
 */
export default function Story({ lang, t, photoAlt, showLink = true }: Props) {
  return (
    <section
      id="about"
      className="wrap grid grid-cols-1 items-center gap-10 py-[120px] min-[960px]:grid-cols-2 min-[960px]:gap-16"
    >
      <div className="reveal relative">
        {FOUNDER_PHOTO.src ? (
          <div className="relative aspect-[4/5] overflow-hidden rounded-panel bg-band">
            <Image
              src={FOUNDER_PHOTO.src}
              alt={photoAlt}
              fill
              sizes="(min-width: 960px) 560px, 92vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="ph box-border flex aspect-[4/5] items-end rounded-panel p-7">
            <span className="rounded-[10px] bg-cream/[0.92] px-3.5 py-2 text-sm font-semibold text-ink">
              {t.photoLabel}
            </span>
          </div>
        )}
        <div className="absolute right-0 top-10 rounded-2xl bg-white px-[22px] py-[18px] shadow-float min-[960px]:-right-5">
          <div className="font-serif text-[34px] leading-none text-gold">{t.looms}</div>
          <div className="text-sm text-text-soft">{t.loomsLabel}</div>
        </div>
      </div>

      <div className="reveal flex flex-col gap-6">
        <p className="m-0 text-sm font-semibold tracking-[0.04em] text-gold">{t.eyebrow}</p>
        <h2 className="font-serif m-0 break-words text-[34px] font-medium leading-[1.12] text-ink min-[560px]:text-[46px]">{t.heading}</h2>
        <blockquote className="serif-italic m-0 border-0 p-0 text-[23px] leading-[1.55] text-text">
          {t.quote}
        </blockquote>
        <div className="flex items-center gap-3.5">
          <span className="h-0.5 w-10 bg-zari" aria-hidden="true" />
          <span className="font-semibold text-ink">{t.signature}</span>
        </div>
        <dl className="m-0 flex flex-wrap gap-9 border-t border-rule pt-5">
          {t.stats.map((s) => (
            <div key={s.label}>
              <dd className="font-serif m-0 text-[28px] text-ink">{s.value}</dd>
              <dt className="text-sm text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
        {showLink && (
        <Link href={pageHref(lang, "/about")} className="inline-flex min-h-11 items-center self-start font-semibold text-ink hover:text-gold">
          {t.link} →
        </Link>
        )}
      </div>
    </section>
  );
}
