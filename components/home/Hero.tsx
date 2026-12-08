import Image from "next/image";
import { ArrowIcon } from "@/components/Icons";
import { getTowel, HERO_TOWEL_IDS, TOWEL_COUNT } from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import { contact, whatsappHref } from "@/lib/site";

type Props = { lang: Locale; t: Dictionary["hero"]; terms: Dictionary["terms"] };

/* Position of each fanned card, in the mockup's order: kora, white, plain,
   checked. `r` is the resting rotation; the delays stagger the deal-in and
   desynchronise the drift. */
const FAN = [
  { r: "-9deg", style: { left: "0%", top: "70px", width: "40%" }, delay: ".2s, 1.3s" },
  { r: "4deg", style: { left: "27%", top: "0px", width: "40%" }, delay: ".35s, 2.1s" },
  { r: "10deg", style: { right: "0%", top: "96px", width: "40%" }, delay: ".5s, .6s" },
  { r: "-2deg", style: { left: "22%", top: "170px", width: "46%" }, delay: ".65s, 1.7s" },
];

/** Hero — spec section 2. The page's only H1 lives here. */
export default function Hero({ lang, t, terms }: Props) {
  const towels = HERO_TOWEL_IDS.map((id) => getTowel(id)!);
  const titleSize =
    lang === "en" ? "clamp(42px, 5.2vw, 68px)" : "clamp(32px, 3.8vw, 48px)";

  return (
    <section
      id="top"
      className="wrap grid items-center gap-10 overflow-x-clip pb-24 pt-[72px] min-[960px]:grid-cols-[1.05fr_.95fr] min-[960px]:gap-14"
    >
      <div className="flex flex-col gap-7">
        <p className="rise d1 m-0 flex items-center gap-2.5 text-sm font-semibold tracking-[0.04em] text-gold">
          <span className="h-0.5 w-7 bg-zari" aria-hidden="true" />
          <span>{t.eyebrow}</span>
        </p>
        <h1
          className="rise d2 m-0 font-medium leading-[1.08] tracking-[-0.01em] text-ink"
          style={{ fontSize: titleSize }}
        >
          {t.title}
        </h1>
        <p className="rise d3 m-0 max-w-[520px] text-[19px] leading-[1.6] text-text-soft">
          {t.sub}
        </p>
        <div className="rise d4 flex flex-wrap gap-3.5">
          <a href="#collection" className="btn btn-ink px-7 py-[15px]">
            {t.cta1}
            <ArrowIcon />
          </a>
          <a
            href={whatsappHref(contact.whatsapp.e164)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            {t.cta2}
          </a>
        </div>
        {/* Every fact has a divider on its left, and the list is pulled left
            by one divider plus padding inside a clipping box. Whichever fact
            starts a row, on any width, has its divider clipped away, so a
            wrapped row never shows a stray line. */}
        <div className="rise d5 mt-3 overflow-hidden border-t border-rule pt-6">
          <dl className="m-0 -ml-[17px] flex flex-wrap gap-x-4 gap-y-4 min-[560px]:-ml-[29px] min-[560px]:gap-x-7">
            <Fact value={String(TOWEL_COUNT)} label={t.facts.designs} />
            <Fact value={fill(t.facts.minimum, terms)} label={t.facts.minimumLabel} />
            <Fact value={fill(t.facts.dispatch, terms)} label={t.facts.dispatchLabel} />
          </dl>
        </div>
      </div>

      <div
        className="relative h-[360px] min-[560px]:h-[440px] min-[960px]:h-[560px]"
        role="img"
        aria-label={t.fanLabel}
      >
        {towels.map((towel, i) => (
          <div
            key={towel.id}
            className="towel"
            style={{ ...FAN[i].style, ["--r" as string]: FAN[i].r, animationDelay: FAN[i].delay }}
          >
            <Image
              src={towel.images.folded}
              alt={t.fanAlt[i]}
              width={400}
              height={500}
              sizes="(min-width: 1240px) 260px, (min-width: 960px) 20vw, 42vw"
              className="block aspect-[4/5] w-full object-contain"
            />
            {i === 3 && (
              <span className="absolute bottom-3.5 left-3.5 rounded-pill bg-ink px-2.5 py-[5px] text-xs font-semibold text-cream">
                {t.badge}
              </span>
            )}
          </div>
        ))}

        <Stamp text={t.stamp} />
      </div>
    </section>
  );
}

/* dt comes first, as HTML requires; flex-col-reverse shows the number on top. */
function Fact({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col-reverse border-l border-rule pl-4 min-[560px]:pl-7">
      <dt className="mt-1.5 text-sm text-muted">{label}</dt>
      <dd className="font-serif m-0 text-[30px] leading-none text-ink min-[560px]:text-[34px]">{value}</dd>
    </div>
  );
}

/** The slowly rotating black-and-gold stamp. Decorative; hidden under 560px. */
function Stamp({ text }: { text: string }) {
  return (
    <svg
      className="stamp absolute -bottom-2.5 right-[2%] hidden min-[560px]:block"
      width="132"
      height="132"
      viewBox="0 0 132 132"
      aria-hidden="true"
    >
      <defs>
        <path id="stamp-ring" d="M66,66 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
      </defs>
      <circle cx="66" cy="66" r="64" fill="#1A1714" />
      <text
        fill="#C9A14A"
        fontSize="10.5"
        fontWeight="600"
        letterSpacing="2.4"
        fontFamily="var(--font-noto-sans), sans-serif"
      >
        <textPath href="#stamp-ring" textLength="300">
          {text}
        </textPath>
      </text>
      <circle cx="66" cy="66" r="24" fill="none" stroke="#C9A14A" strokeWidth="1.5" />
      <path
        d="M54 60h24M54 66h24M54 72h24M60 54v24M66 54v24M72 54v24"
        stroke="#C9A14A"
        strokeWidth="1.4"
        opacity=".9"
      />
    </svg>
  );
}
