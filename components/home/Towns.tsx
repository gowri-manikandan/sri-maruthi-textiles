import type { Dictionary } from "@/lib/i18n";

/**
 * "Where our towels go" — spec section 9. Town pills only. Customer names and
 * quotes stay out until permission is given.
 */
export default function Towns({ t }: { t: Dictionary["towns"] }) {
  return (
    <section className="wrap py-24">
      <div className="reveal grid grid-cols-1 items-center gap-10 min-[960px]:grid-cols-2 min-[960px]:gap-12">
        <h2 className="font-serif m-0 text-[32px] font-medium leading-[1.15] text-ink min-[560px]:text-[40px]">{t.heading}</h2>
        <div>
          <p className="mb-5 mt-0 text-lg text-text-soft">{t.sub}</p>
          <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
            {t.list.map((town) => (
              <li
                key={town}
                className="font-serif rounded-pill border-[1.5px] border-ink px-[18px] py-2 text-lg text-ink"
              >
                {town}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
