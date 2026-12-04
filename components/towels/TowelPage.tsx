import Link from "next/link";
import Breadcrumb from "@/components/collection/Breadcrumb";
import Contact from "@/components/home/Contact";
import { WhatsAppIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import { EnquiryButton } from "@/components/towels/EnquiryButton";
import ShareButton from "@/components/towels/ShareButton";
import { TOWEL_GRID_COMPACT_CLASS, TowelCard } from "@/components/towels/TowelCard";
import TowelGallery from "@/components/towels/TowelGallery";
import {
  enquiryMessage,
  relatedTowels,
  towelPath,
  towelPhotos,
  typeInfo,
  type Towel,
} from "@/data/products";
import { fill, type Dictionary } from "@/lib/i18n";
import { contact, SITE_URL, whatsappHref } from "@/lib/site";

/**
 * A towel's own page, /towels/<slug> — step 2, decided 2026-11-22 and
 * 2026-12-02. Kept lean: photo, name, size, blend, the look sentence,
 * "Add to enquiry", "Ask about this towel on WhatsApp" and "Share this
 * towel". Colours appear only once confirmed, extra photos only once added,
 * related towels only when the type has others. English only for now.
 */
export default function TowelPage({ towel, t }: { towel: Towel; t: Dictionary }) {
  const p = t.towelPage;
  const c = t.collectionPage;
  const info = typeInfo(towel.type);
  const path = towelPath(towel);
  const typePath = `/collection/${towel.type}`;
  const related = relatedTowels(towel);
  const photoLabel = { folded: p.photoFolded, flat: p.photoFlat, closeUp: p.photoCloseUp };
  const photos = towelPhotos(towel).map((ph) => ({ src: ph.src, label: photoLabel[ph.kind] }));
  const size = fill(t.collection.size, { size: towel.size });

  const crumbs = [
    { label: c.home, href: "/" },
    { label: c.heading, href: "/collection" },
    { label: info.plural, href: typePath },
    { label: towel.name },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((crumb, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: crumb.label,
            item: `${SITE_URL}${crumb.href ?? path}`,
          })),
        }}
      />

      <div className="wrap pb-24 pt-8">
        <Breadcrumb items={crumbs} label={c.breadcrumb} />

        <div className="mt-4 grid grid-cols-1 items-start gap-8 min-[960px]:grid-cols-[1.05fr_.95fr] min-[960px]:gap-14">
          <TowelGallery photos={photos} name={towel.name} badge={info.label} t={p} />

          <div>
            <Link
              href={typePath}
              className="inline-flex min-h-11 items-center gap-2.5 text-sm font-semibold tracking-[0.04em] text-gold no-underline hover:underline"
            >
              <span className="h-0.5 w-7 bg-zari" aria-hidden="true" />
              {fill(p.typeEyebrow, { type: info.label })}
            </Link>
            <h1 className="font-serif mb-0 mt-2 text-[36px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[52px]">
              {towel.name}
            </h1>
            <p className="mb-0 mt-4 text-[21px] font-medium text-ink">{size}</p>
            <p className="m-0 text-[15px] text-muted">{towel.blend}</p>
            <p className="mb-0 mt-5 max-w-[500px] text-lg text-text-soft">{towel.look}</p>

            {towel.coloursConfirmed && towel.colours.length > 0 && (
              <div className="mt-5">
                <p className="m-0 text-sm font-semibold text-ink">{p.colours}</p>
                <ul className="mb-0 mt-2 flex list-none flex-wrap gap-2 p-0">
                  {towel.colours.map((colour) => (
                    <li key={colour} className="rounded-pill border border-border-strong px-3 py-1 text-sm">
                      {colour}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-8 flex max-w-[460px] flex-col gap-3">
              <EnquiryButton
                towel={towel}
                t={t.collection}
                className="min-h-12 w-full rounded-input py-3 text-base"
              />
              <a
                href={whatsappHref(contact.whatsapp.e164, enquiryMessage([towel]))}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp min-h-12 w-full rounded-input py-3 text-base"
              >
                <WhatsAppIcon />
                {p.askWhatsApp}
              </a>
            </div>
            <ShareButton path={path} title={towel.name} text={`${towel.name}, ${towel.size}`} t={p} />

            <div className="my-6 border-t border-rule" />
            <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
              {t.order.pills.map((pill) => (
                <li key={pill} className="rounded-pill border border-[#E3DACA] bg-white px-[18px] py-2.5 text-[15px] font-medium">
                  {fill(pill, t.terms)}
                </li>
              ))}
            </ul>
            <Link
              href="/how-to-order"
              className="mt-2 inline-flex min-h-11 items-center text-[15px] font-semibold text-ink hover:text-gold"
            >
              {t.order.link} →
            </Link>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="bg-band pb-24 pt-16" aria-labelledby="related-heading">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="related-heading" className="font-serif m-0 text-[32px] font-medium leading-[1.1] text-ink min-[560px]:text-[40px]">
                {fill(p.related, { type: info.plural.toLowerCase() })}
              </h2>
              <Link href={typePath} className="inline-flex min-h-11 items-center text-[15px] font-semibold text-ink hover:text-gold">
                {fill(p.seeAllType, { type: info.plural.toLowerCase() })} →
              </Link>
            </div>
            <ul className={TOWEL_GRID_COMPACT_CLASS}>
              {related.map((other) => (
                <li key={other.id}>
                  <TowelCard towel={other} t={t.collection} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <Contact t={t.contact} />
    </>
  );
}
