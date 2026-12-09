import Image from "next/image";
import Breadcrumb from "@/components/collection/Breadcrumb";
import Contact from "@/components/home/Contact";
import Story from "@/components/home/Story";
import Towns from "@/components/home/Towns";
import TypeTiles from "@/components/home/TypeTiles";
import JsonLd from "@/components/JsonLd";
import { FOUNDER_PHOTO, MILL_PHOTOS } from "@/data/about";
import { fill, type Dictionary } from "@/lib/i18n";
import { localePath, pageHref, type Locale } from "@/lib/locales";
import { SITE_URL } from "@/lib/site";

/**
 * /about — step 4 of the redesign plan. The founder's story (the homepage
 * section, without its link back here), how the mill works, a small photo
 * gallery, the four towel types, where the towels go, and the contact
 * section (address, GSTIN, email, phone).
 *
 * Figures (2005, more than 80 looms, 15 to 20 weavers, over 20 years)
 * confirmed 2026-12-04. Photos are temporary stand-ins: see data/about.ts.
 */
export default function AboutPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const p = t.aboutPage;
  const crumbs = [{ label: p.home, href: pageHref(lang, "/") }, { label: p.metaTitle }];

  return (
    <>
      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            name: p.heading,
            description: p.metaDescription,
            url: `${SITE_URL}${localePath(lang, "/about")}`,
            about: { "@id": `${SITE_URL}/#business` },
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: p.home, item: `${SITE_URL}${pageHref(lang, "/")}` },
              { "@type": "ListItem", position: 2, name: p.metaTitle, item: `${SITE_URL}${localePath(lang, "/about")}` },
            ],
          },
        ]}
      />

      <section className="wrap pt-10">
        <Breadcrumb items={crumbs} label={p.breadcrumb} />
        <h1 className="font-serif mb-0 mt-3 text-[40px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[56px]">
          {p.heading}
        </h1>
        <p className="mb-0 mt-4 max-w-[640px] text-lg text-text-soft">{p.intro}</p>
      </section>

      <Story lang={lang} t={t.story} photoAlt={p.photos[FOUNDER_PHOTO.captionKey]} showLink={false} />

      <section className="bg-band py-24" aria-labelledby="how-heading">
        <div className="wrap">
          <h2 id="how-heading" className="font-serif mb-10 mt-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">
            {p.howHeading}
          </h2>
          <ol className="m-0 grid list-none grid-cols-1 gap-5 p-0 min-[560px]:grid-cols-2 min-[960px]:grid-cols-3">
            {p.how.map((item, i) => (
              <li key={item.title} className="rounded-card border border-border bg-white p-6">
                <span className="font-serif text-[28px] leading-none text-gold" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif mb-0 mt-3 text-[22px] font-medium text-ink">{item.title}</h3>
                <p className="mb-0 mt-2 text-text-soft">{fill(item.body, t.terms)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {MILL_PHOTOS.length > 0 && (
        <section className="wrap pt-24" aria-labelledby="gallery-heading">
          <h2 id="gallery-heading" className="font-serif mb-10 mt-0 text-[36px] font-medium leading-[1.1] text-ink min-[560px]:text-5xl">
            {p.galleryHeading}
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 min-[560px]:grid-cols-3">
            {MILL_PHOTOS.map((photo) => (
              <li key={photo.src}>
                <figure className="m-0">
                  <div className="overflow-hidden rounded-card border border-border bg-white p-4">
                    {/* Empty alt: the visible caption below describes the photo,
                        so screen readers would otherwise hear it twice. */}
                    <Image
                      src={photo.src}
                      alt=""
                      width={photo.width}
                      height={photo.height}
                      sizes="(min-width: 1240px) 380px, (min-width: 560px) 30vw, 92vw"
                      className="block aspect-[4/5] w-full object-contain"
                    />
                  </div>
                  <figcaption className="mt-3 text-[15px] text-text-soft">{p.photos[photo.captionKey]}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}

      <TypeTiles lang={lang} t={t.types} typeText={t.towelTypes} />
      <Towns t={t.towns} />
      <Contact t={t.contact} />
    </>
  );
}
