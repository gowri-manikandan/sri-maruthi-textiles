import type { Metadata } from "next";
import {
  Fraunces,
  Noto_Sans,
  Noto_Sans_Malayalam,
  Noto_Sans_Tamil,
} from "next/font/google";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import LateFonts from "@/components/LateFonts";
import Reveal from "@/components/Reveal";
import SiteFooter from "@/components/SiteFooter";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import EnquiryBar from "@/components/enquiry/EnquiryBar";
import { dictionaryFor } from "@/lib/i18n";
import { htmlLang, isLocale, PUBLISHED_LOCALES } from "@/lib/locales";
import { site, SITE_URL } from "@/lib/site";
import "../globals.css";

/* Self-hosted at build time by next/font. Fraunces and Noto Sans are
   variable fonts, so "variable" ships one file per style covering the 400,
   500 and 600 the spec uses. */
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: "normal",
  axes: ["opsz"],
  display: "swap",
  variable: "--font-fraunces",
});

/* Italic is only used by the marquee and the founder quote. It is a separate,
   non-preloaded face, and those elements only switch to italic after the page
   has loaded (see .serif-italic in globals.css), so its 80 KB stays off the
   critical path. */
const frauncesItalic = Fraunces({
  subsets: ["latin"],
  weight: "variable",
  style: "italic",
  axes: ["opsz"],
  display: "swap",
  preload: false,
  variable: "--font-fraunces-italic",
});

const notoSans = Noto_Sans({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-noto-sans",
});

/* Tamil and Malayalam sit after Noto Sans in the stack. Their variables are
   declared on every locale so the font-family stays valid, but with
   preload off the browser only downloads them when a page actually renders
   Tamil or Malayalam glyphs, i.e. on /ta and /ml. */
const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: "variable",
  display: "swap",
  preload: false,
  variable: "--font-noto-tamil",
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: "variable",
  display: "swap",
  preload: false,
  variable: "--font-noto-malayalam",
});

/* Only languages with at least one published page are built; see
   TRANSLATED_PATHS in lib/locales.ts. */
export function generateStaticParams() {
  return PUBLISHED_LOCALES.map((lang) => ({ lang }));
}

/* Anything else is a 404, not a fourth language. */
export const dynamicParams = false;

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.meta.title,
      template: `%s | ${site.name}`,
    },
    description: t.meta.description,
    applicationName: site.name,
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: lang === "en" ? "en_IN" : `${lang}_IN`,
    },
    twitter: { card: "summary_large_image" },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    verification: {
      google: "J4RaBwAs3MeLchS8XCyTfvCVAZekP3GPAzWeL1BDMWE",
    },
    formatDetection: { telephone: true },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "32x32" },
      ],
      apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    },
  };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = dictionaryFor(lang);

  return (
    <html
      lang={htmlLang(lang)}
      /* globals.css scrolls smoothly for in-page anchors; this tells Next to
         switch it off during page-to-page navigation, as Next 16 expects. */
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${frauncesItalic.variable} ${notoSans.variable} ${notoTamil.variable} ${notoMalayalam.variable}`}
    >
      <body>
        <EnquiryProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-pill focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
          >
            {t.header.skip}
          </a>

          <Navbar lang={lang} t={t.header} />

          <main id="main">{children}</main>

          <SiteFooter lang={lang} t={t.footer} nav={t.header.nav} />

          <EnquiryBar t={t.enquiry} />
          <Reveal />
          <LateFonts />
        </EnquiryProvider>
      </body>
    </html>
  );
}
