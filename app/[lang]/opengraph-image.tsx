import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { dictionaryFor } from "@/lib/i18n";
import { isLocale } from "@/lib/locales";
import { site } from "@/lib/site";

/**
 * Open Graph / Twitter card. WhatsApp sharing is a primary referral path for
 * this audience, so the card matters. A typographic card in the new palette
 * until a real hero photograph exists.
 *
 * Satori supports a narrow slice of CSS: flexbox only, every element
 * display:flex, no CSS variables. The hex values are the spec tokens.
 */
export const alt = "Sri Maruthi Textiles, cotton towel manufacturer in Tiruppur";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(file: string): Promise<ArrayBuffer | null> {
  try {
    const data = await readFile(path.join(process.cwd(), "assets", "fonts", file));
    return Uint8Array.from(data).buffer;
  } catch {
    return null;
  }
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = dictionaryFor(isLocale(lang) ? lang : "en");

  const [serifFont, sansFont] = await Promise.all([
    loadFont("fraunces-display.ttf"),
    loadFont("inter-semibold.ttf"),
  ]);
  const serif = serifFont ? "Fraunces" : "serif";
  const sans = sansFont ? "Inter" : "sans-serif";
  const fonts = [
    serifFont && { name: "Fraunces", data: serifFont, style: "normal" as const, weight: 400 as const },
    sansFont && { name: "Inter", data: sansFont, style: "normal" as const, weight: 600 as const },
  ].filter(Boolean) as NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"];

  /* Fraunces has no Tamil or Malayalam glyphs, so the card keeps the English
     headline for every locale. */
  const en = dictionaryFor("en");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Zari stripe */}
        <div style={{ display: "flex", height: 3, backgroundColor: "#1A1714" }} />
        <div style={{ display: "flex", height: 3, backgroundColor: "#FFFFFF" }} />
        <div style={{ display: "flex", height: 12, backgroundColor: "#C9A14A" }} />
        <div style={{ display: "flex", height: 3, backgroundColor: "#FFFFFF" }} />
        <div style={{ display: "flex", height: 3, backgroundColor: "#1A1714" }} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flexGrow: 1,
            padding: 64,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: sans,
                fontSize: 22,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: "#7A5712",
                fontWeight: 600,
              }}
            >
              {en.hero.eyebrow}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 32,
                fontFamily: serif,
                fontSize: 76,
                lineHeight: 1.08,
                color: "#1A1714",
                maxWidth: 980,
              }}
            >
              {en.hero.title}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid #ECE5D7",
              paddingTop: 32,
            }}
          >
            <div style={{ display: "flex", fontFamily: serif, fontSize: 36, color: "#1A1714" }}>
              {site.name}
            </div>
            <div style={{ display: "flex", fontFamily: sans, fontSize: 26, color: "#5C554B" }}>
              {t.types.heading}: Plain · Checked · White · Kora
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts },
  );
}
