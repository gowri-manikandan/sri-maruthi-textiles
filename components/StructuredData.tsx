import { contact, site, SITE_URL } from "@/lib/site";

/**
 * LocalBusiness JSON-LD — spec "SEO / Structured data".
 * Name, full address, phone, email and GSTIN. No claims beyond those.
 */
export default function StructuredData({ description }: { description: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#business`,
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/images/logo-full.png`,
    image: `${SITE_URL}/images/products/smt-ck-888-white.webp`,
    description,
    telephone: contact.phone.e164,
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.address.street}, ${site.address.area}, ${site.address.taluk}`,
      addressLocality: "Tiruppur",
      addressRegion: site.address.state,
      postalCode: site.address.pincode,
      addressCountry: "IN",
    },
    taxID: contact.gstin,
    areaServed: [
      { "@type": "State", name: "Tamil Nadu" },
      { "@type": "State", name: "Kerala" },
    ],
    knowsLanguage: ["en", "ta", "ml"],
  };

  return (
    <script
      type="application/ld+json"
      /* JSON.stringify output cannot break out of the tag; the `<` escape
         guards against a literal "</script>" ever appearing in a field. */
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
