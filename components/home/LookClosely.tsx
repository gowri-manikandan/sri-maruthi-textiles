import Image from "next/image";
import { getTowel, HERO_TOWEL_IDS } from "@/data/products";
import type { Dictionary } from "@/lib/i18n";

/* Which part of each product photo to zoom into, in the mockup's order:
   checked weave, plain stripe border, white towel stripe, kora motif.
   TODO: replace with real close-up shots when Sridevi supplies them. */
const CROPS = [
  { towelId: HERO_TOWEL_IDS[3], origin: "46% 38%" },
  { towelId: HERO_TOWEL_IDS[2], origin: "30% 60%" },
  { towelId: HERO_TOWEL_IDS[1], origin: "52% 55%" },
  { towelId: HERO_TOWEL_IDS[0], origin: "80% 81%" },
];

/** "Look closely" — spec section 6. Four zoomed crops that zoom further on hover. */
export default function LookClosely({ t }: { t: Dictionary["close"] }) {
  return (
    <section id="close" className="bg-band pb-28 pt-[104px]">
      <div className="wrap">
        <div className="reveal mb-12 max-w-[640px]">
          <h2 className="font-serif m-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">{t.heading}</h2>
          <p className="mb-0 mt-3.5 text-lg text-text-soft">{t.sub}</p>
        </div>
        <div className="grid grid-cols-1 gap-6 min-[560px]:grid-cols-2 min-[960px]:grid-cols-4">
          {t.items.map((item, i) => {
            const towel = getTowel(CROPS[i].towelId)!;
            return (
              <figure key={item.title} className="reveal m-0">
                <div className="crop relative aspect-square overflow-hidden rounded-2xl bg-white">
                  <Image
                    src={towel.images.folded}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1240px) 280px, (min-width: 960px) 23vw, (min-width: 560px) 45vw, 90vw"
                    className="object-cover"
                    style={{ transformOrigin: CROPS[i].origin }}
                  />
                </div>
                <figcaption className="mt-4">
                  <div className="font-serif text-[21px] text-ink">{item.title}</div>
                  <div className="text-[15px] text-text-soft">{item.body}</div>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
