import Breadcrumb from "@/components/collection/Breadcrumb";
import { WhatsAppIcon } from "@/components/Icons";
import JsonLd from "@/components/JsonLd";
import type { Dictionary } from "@/lib/i18n";
import { localePath, pageHref, type Locale } from "@/lib/locales";
import { contact, SITE_URL, whatsappHref } from "@/lib/site";

/**
 * /privacy — step 5 of the redesign plan. A short note in plain words, not a
 * legal policy. What it says was given by the user on 2026-12-04: enquiries
 * and one-time orders are deleted once done, regular customers' details are
 * kept, invoice details live in the billing software, and deletion requests
 * come in on WhatsApp. Change `privacyPage` in messages/en.json (and the
 * "updated" date) if any of that changes.
 *
 * The WhatsApp delete request (deleteMessage) stays in English in every
 * language, like the enquiry message, because it is read by staff.
 */
export default function PrivacyPage({ lang, t }: { lang: Locale; t: Dictionary }) {
  const p = t.privacyPage;
  const crumbs = [{ label: p.home, href: pageHref(lang, "/") }, { label: p.heading }];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: p.home, item: `${SITE_URL}${pageHref(lang, "/")}` },
            { "@type": "ListItem", position: 2, name: p.heading, item: `${SITE_URL}${localePath(lang, "/privacy")}` },
          ],
        }}
      />

      <section className="wrap pb-24 pt-10">
        <Breadcrumb items={crumbs} label={p.breadcrumb} />
        <h1 className="font-serif mb-0 mt-3 text-[40px] font-medium leading-[1.08] tracking-[-0.01em] text-ink min-[560px]:text-[56px]">
          {p.heading}
        </h1>
        <p className="mb-0 mt-4 max-w-[600px] text-lg text-text-soft">{p.intro}</p>
        <p className="mb-0 mt-2 text-sm text-muted">{p.updated}</p>

        <div className="mt-12 flex max-w-[720px] flex-col gap-8">
          {p.sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-serif m-0 text-[26px] font-medium text-ink">{s.title}</h2>
              <p className="mb-0 mt-2 text-[17px] text-text-soft">{s.body}</p>
            </section>
          ))}
        </div>

        <a
          href={whatsappHref(contact.whatsapp.e164, p.deleteMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp mt-10"
        >
          <WhatsAppIcon />
          {p.deleteCta}
        </a>
      </section>
    </>
  );
}
