import Link from "next/link";
import Breadcrumb from "@/components/collection/Breadcrumb";
import Contact from "@/components/home/Contact";
import HowToOrder from "@/components/home/HowToOrder";
import JsonLd from "@/components/JsonLd";
import { fill, type Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

/**
 * /how-to-order — step 3 of the redesign plan. The three ordering steps from
 * the homepage, then the order terms, a pointer to the enquiry list, and the
 * contact section.
 *
 * Every number (minimum order, dispatch time, working hours) comes from
 * `terms` in messages/en.json, confirmed by the user on 2026-12-04, so the
 * homepage, towel pages and this page can never disagree.
 *
 * Each term has its own id, so staff can share one answer directly, e.g.
 * /how-to-order#samples, and the card is highlighted when opened that way.
 */
export default function HowToOrderPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const p = t.howToOrderPage;
  const crumbs = [{ label: p.home, href: "/" }, { label: p.heading }];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: p.home, item: SITE_URL },
            { "@type": "ListItem", position: 2, name: p.heading, item: `${SITE_URL}/how-to-order` },
          ],
        }}
      />

      <section className="wrap pb-14 pt-10">
        <Breadcrumb items={crumbs} label={p.breadcrumb} />
        <h1 className="font-serif mb-0 mt-3 text-[40px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[56px]">
          {p.heading}
        </h1>
        <p className="mb-0 mt-4 max-w-[600px] text-lg text-text-soft">{p.intro}</p>
      </section>

      <HowToOrder lang={lang} t={t.order} terms={t.terms} showLink={false} />

      <section id="terms" className="wrap py-24" aria-labelledby="terms-heading">
        <div className="mb-10 max-w-[640px]">
          <h2 id="terms-heading" className="font-serif m-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">
            {p.termsHeading}
          </h2>
          <p className="mb-0 mt-3 text-[17px] text-muted">{p.termsSub}</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[560px]:grid-cols-2 min-[960px]:grid-cols-3">
          {p.terms.map((term) => (
            /* "larger-orders": TODO(confirm, Sridevi) the old site's 1,000-piece
               custom-order figure; until confirmed the card only says "ask us". */
            <li
              key={term.id}
              id={term.id}
              className="term scroll-mt-28 rounded-card border border-border bg-white p-6"
            >
              <h3 className="font-serif m-0 text-[22px] font-medium text-ink">{term.title}</h3>
              <p className="mb-0 mt-2 text-text-soft">{fill(term.body, t.terms)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap pb-24">
        <div className="flex flex-col items-start gap-4 rounded-panel bg-band p-8 min-[960px]:flex-row min-[960px]:items-center min-[960px]:justify-between min-[960px]:p-10">
          <div className="max-w-[620px]">
            <h2 className="font-serif m-0 text-[30px] font-medium leading-[1.15] text-ink">{p.buildHeading}</h2>
            <p className="mb-0 mt-2 text-text-soft">{p.buildBody}</p>
          </div>
          <Link href="/collection" className="btn btn-ink shrink-0">
            {p.buildCta} →
          </Link>
        </div>
      </section>

      <Contact t={t.contact} />
    </>
  );
}
