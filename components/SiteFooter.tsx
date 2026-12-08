import type { Dictionary } from "@/lib/i18n";
import { fill } from "@/lib/i18n";
import { pageHref, type Locale } from "@/lib/locales";
import { contact } from "@/lib/site";

type Props = {
  lang: Locale;
  t: Dictionary["footer"];
  nav: Dictionary["header"]["nav"];
};

/** Footer — spec section 11: stripe, one line about the mill, links, legal. */
export default function SiteFooter({ lang, t, nav }: Props) {
  const links = [
    { label: nav.collection, href: pageHref(lang, "/collection") },
    { label: nav.about, href: pageHref(lang, "/about") },
    { label: nav.order, href: pageHref(lang, "/how-to-order") },
    { label: nav.contact, href: `${pageHref(lang, "/")}#contact` },
    { label: t.privacy, href: pageHref(lang, "/privacy") },
  ];

  return (
    <footer className="bg-white">
      <div className="stripe" aria-hidden="true" />
      <div className="wrap flex flex-wrap justify-between gap-6 py-10 text-sm text-muted">
        <p className="m-0">
          <span className="font-serif text-lg text-ink">{t.name}</span> {t.line}
        </p>
        <nav aria-label={t.navLabel} className="flex flex-wrap gap-x-6">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="inline-flex min-h-11 min-w-11 items-center justify-center no-underline hover:text-gold">
              {l.label}
            </a>
          ))}
        </nav>
        <p className="m-0 w-full">
          {fill(t.legal, { gstin: contact.gstin, year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
}
