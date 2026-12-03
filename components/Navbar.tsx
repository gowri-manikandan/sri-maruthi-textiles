"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "@/components/Icons";
import type { Dictionary } from "@/lib/i18n";
import { localePath, localesFor, pageHref, type Locale } from "@/lib/locales";
import { contact, logo, whatsappHref } from "@/lib/site";

const LANGUAGE_LABELS: Record<Locale, string> = {
  en: "EN",
  ta: "தமிழ்",
  ml: "മലയാളം",
};

type Props = { lang: Locale; t: Dictionary["header"] };

/**
 * Strip a leading locale segment so the switcher can re-prefix the same page.
 * "/en" must be stripped too: proxy.ts rewrites "/" to "/en", and in a
 * production build usePathname reports that internal "/en" path, which made
 * the switcher link to "/ta/en" (a 404) and the homepage miss its anchors.
 */
function pathWithoutLocale(pathname: string): string {
  const match = pathname.match(/^\/(?:en|ta|ml)(?=\/|$)(.*)$/);
  return match ? match[1] || "/" : pathname;
}

/**
 * Sticky header — spec section 1. White at 94% with a blur, wordmark and
 * emblem, four links, the language switch and a WhatsApp button. Under 960px
 * the links fold into a menu button; under 560px the language switch and the
 * WhatsApp button move into that menu too, because they cannot fit beside
 * the wordmark at 44px touch sizes. The language switch only shows on pages
 * published in more than one language (lib/locales.ts).
 *
 * On the homepage the four links are in-page anchors; elsewhere they go to
 * the pages themselves.
 */
export default function Navbar({ lang, t }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const basePath = pathWithoutLocale(pathname);
  const isHome = basePath === "/";
  const home = pageHref(lang, "/");
  /* The switch only appears on pages that exist in more than one language
     (decided 2026-11-22); today that is none, so it is hidden everywhere. */
  const languages = localesFor(basePath);
  const showSwitch = languages.length > 1;

  const links = [
    { label: t.nav.collection, href: isHome ? "#collection" : pageHref(lang, "/collection") },
    { label: t.nav.about, href: isHome ? "#about" : pageHref(lang, "/about") },
    { label: t.nav.order, href: isHome ? "#order" : pageHref(lang, "/how-to-order") },
    { label: t.nav.contact, href: isHome ? "#contact" : `${home}#contact` },
  ];

  /* Close the menu on navigation and on Escape. */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const wa = whatsappHref(contact.whatsapp.e164);

  return (
    <header className="sticky top-0 z-20 bg-white/[0.94] backdrop-blur-[10px]">
      <div className="wrap flex items-center justify-between gap-6 py-4">
        {/* No aria-label: the accessible name is the visible wordmark and
            tagline, so speech-input users can say what they see. */}
        <Link href={home} className="flex items-center gap-3 no-underline text-ink">
          {logo.emblem ? (
            <Image
              src={logo.emblem}
              alt=""
              width={50}
              height={44}
              loading="eager"
              style={{ height: 44, width: "auto" }}
            />
          ) : (
            <span className="font-serif flex size-11 items-center justify-center rounded-full bg-ink text-lg font-medium text-cream">
              SM
            </span>
          )}
          <span className="flex flex-col leading-[1.15]">
            <span className="font-serif whitespace-nowrap text-[17px] font-semibold min-[560px]:text-[21px]">
              {t.wordmark}
            </span>
            <span className="whitespace-nowrap text-[10px] tracking-[0.16em] text-muted min-[560px]:text-[11px]">
              {t.tagline}
            </span>
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[15px] font-medium min-[960px]:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="no-underline hover:text-gold">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Under 560px the switch lives in the menu panel: the logo,
              wordmark, three language chips and menu button cannot all fit
              in 390px at 44px touch sizes. */}
          {showSwitch && (
            <div className="hidden min-[560px]:block">
              <LanguageSwitch lang={lang} languages={languages} basePath={basePath} label={t.language} />
            </div>
          )}

          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp hidden min-h-11 px-[18px] py-[11px] text-sm min-[560px]:inline-flex"
          >
            <WhatsAppIcon />
            <span>{t.whatsapp}</span>
          </a>

          <button
            type="button"
            className="flex size-11 items-center justify-center rounded-full border border-border-strong text-ink min-[960px]:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      <div className="stripe stripe-draw" aria-hidden="true" />

      {open && (
        <div id="mobile-menu" className="border-b border-border bg-white min-[960px]:hidden">
          <nav aria-label="Main" className="wrap flex flex-col py-2">
            {showSwitch && (
              <div className="flex py-3 min-[560px]:hidden">
                <LanguageSwitch lang={lang} languages={languages} basePath={basePath} label={t.language} />
              </div>
            )}
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-b border-border text-[17px] font-medium no-underline last:border-b-0 hover:text-gold"
              >
                {l.label}
              </a>
            ))}
            <a
              href={wa}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp my-4 self-start min-[560px]:hidden"
            >
              <WhatsAppIcon />
              <span>{t.whatsapp}</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

function LanguageSwitch({
  lang,
  languages,
  basePath,
  label,
}: {
  lang: Locale;
  languages: Locale[];
  basePath: string;
  label: string;
}) {
  return (
    <nav aria-label={label} className="flex rounded-pill border border-border-strong p-[3px]">
      {languages.map((l) => (
        <Link
          key={l}
          href={localePath(l, basePath)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "page" : undefined}
          className="chip font-system min-h-11 border-0 px-3 py-1 text-[13px] no-underline"
        >
          {LANGUAGE_LABELS[l]}
        </Link>
      ))}
    </nav>
  );
}
