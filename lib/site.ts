/**
 * Company details, contact helpers and logo assets.
 *
 * Page wording lives in messages/en.json (and ta.json / ml.json); towel data
 * lives in data/products.ts. This file keeps only facts that are not page
 * copy: name, address, GSTIN, phone and email. The old homepage content
 * blocks (FAQ, commitments, hero, story …) were removed on 2026-12-04: no
 * page used them, and they still carried the old "10 to 20 pieces" and
 * "1 to 2 days" terms.
 */
/**
 * Logo assets — DESIGN_BRIEF.md §4.1, §4.13.
 *
 * Two separate files on purpose. The supplied lockup is a square stack: emblem
 * on top, "SRI MARUTHI TEXTILES" below, then two lines of strapline. At the
 * navbar's 48px that wordmark is unreadable, so the navbar gets the emblem
 * alone and the footer gets the whole thing.
 *
 * Export the emblem from the ORIGINAL artwork rather than cropping the shared
 * PNG — a crop of a raster export is soft at 2x and 3x device pixel ratios.
 * SVG is best; failing that a PNG at 400px square or larger.
 *
 * `full` needs a TRANSPARENT background. The supplied lockup sits on a cream
 * field, which on the deep-ink footer would render as a pale rectangle pasted
 * onto the dark band.
 *
 * Both undefined → the site falls back to the type wordmark it uses today, so
 * nothing breaks while these are missing.
 */
export const logo: {
  emblem?: string;
  emblemSize?: { width: number; height: number };
  full?: string;
  fullSize?: { width: number; height: number };
} = {
  /* Supplied 2026-09-22 as WebP with transparent backgrounds, converted to PNG
     and trimmed of their transparent margin (692x613 and 899x944 after trim).
     Sizes are the trimmed intrinsic dimensions, so next/image reserves the
     right box and nothing shifts on load. Source resolution is far above what
     either slot needs — the emblem is ~17x a 40px navbar mark — so no crop of
     a flat export was involved. */
  emblem: "/images/logo-emblem.png",
  emblemSize: { width: 692, height: 613 },
  full: "/images/logo-full.png",
  fullSize: { width: 899, height: 944 },
};

/**
 * Absolute origin, needed for canonical URLs, Open Graph and the sitemap.
 * Production URL is https://sri-maruthi-textiles.vercel.app.
 * Can be overridden via NEXT_PUBLIC_SITE_URL if a custom domain is assigned.
 * Fallback guarantees production builds and crawlers never see localhost URLs.
 */
export const PRODUCTION_SITE_URL = "https://sri-maruthi-textiles.vercel.app";

const RAW_SITE_URL = process.env.NEXT_PUBLIC_SITE_URL?.trim();

/* `??` is not enough here. An env var declared but left blank — exactly what
   copying .env.example gives you — is an empty STRING, not undefined, so `??`
   passes it straight through and `new URL("")` throws, taking down every page
   that reads metadataBase. Treat blank as absent.
   Prevent localhost URLs in production or when NEXT_PUBLIC_SITE_URL is unset. */
export const SITE_URL = (
  RAW_SITE_URL && RAW_SITE_URL.length > 0 && !RAW_SITE_URL.includes("localhost")
    ? RAW_SITE_URL
    : PRODUCTION_SITE_URL
).replace(/\/$/, "");

export const site = {
  name: "Sri Maruthi Textiles",

  address: {
    street: "1/37, Gandhi Nagar",
    area: "Pallagoundenpalayam",
    taluk: "Uttukuli (Tk)",
    district: "Tiruppur (Dt)",
    state: "Tamil Nadu",
    pincode: "638056",
    country: "India",
    display: "1/37, Gandhi Nagar, Pallagoundenpalayam, Tamil Nadu 638056",
    mapsUrl:
      "https://maps.google.com/?q=1/37+Gandhi+Nagar,+Pallagoundenpalayam,+Tamil+Nadu+-+638056",
  },
  gstin: "33BNZPM4235L2ZC",
} as const;

/**
 * Contact details (DESIGN_BRIEF.md §4.3, §4.12, §4.13).
 *
 * Real as of 2026-09-11: one number serves both calls and WhatsApp.
 * `e164` must stay in +CC format — whatsappHref strips it to digits itself.
 * If an `e164` is ever blanked, the helpers below fall back to the enquiry
 * form rather than dialling a guess.
 */
export const contact = {
  phone: { display: "+91 93446 06026", e164: "+919344606026" },
  whatsapp: { display: "+91 93446 06026", e164: "+919344606026" },
  email: "srimaruthitexthoorathu@gmail.com",
  address: {
    display: "1/37, Gandhi Nagar, Pallagoundenpalayam, Tamil Nadu 638056",
    line1: "1/37, Gandhi Nagar,",
    line2: "Pallagoundenpalayam, Tamil Nadu 638056",
    mapsUrl:
      "https://maps.google.com/?q=1/37+Gandhi+Nagar,+Pallagoundenpalayam,+Tamil+Nadu+-+638056",
  },
  gstin: "33BNZPM4235L2ZC",
} as const;

/** Fallback link target when a phone number is missing: the contact section. */
export const ENQUIRY_HREF = "#contact";

/** `tel:` link, or the enquiry form while the number is still a placeholder. */
export function telHref(e164: string): string {
  return e164 ? `tel:${e164}` : ENQUIRY_HREF;
}

/**
 * `wa.me` link, or the enquiry form while the number is still a placeholder.
 *
 * An optional prefilled message is worth having: it saves the buyer typing and
 * means the first message that arrives already says what it is about, instead
 * of a bare "hi" that has to be chased.
 */
export function whatsappHref(e164: string, message?: string): string {
  if (!e164) return ENQUIRY_HREF;
  const base = `https://wa.me/${e164.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
