import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { ACTIVE_TOWELS, getTowelBySlug, typeInfo } from "@/data/products";
import { PUBLISHED_LOCALES } from "@/lib/locales";

/**
 * Share image for a towel page — what WhatsApp shows when someone pastes the
 * link: the towel photo, its name, size and blend, and the brand line.
 *
 * Built once per towel at build time. Rendered with next/og, then converted
 * to JPEG with sharp: next/og only outputs PNG, and a photo-heavy PNG is
 * several times larger than a JPEG, which slows or blocks link previews.
 * next/og cannot read WebP either, so the photo is handed over as PNG.
 */
export const alt = "Towel photo with its name, size and blend";
export const size = { width: 1200, height: 630 };
export const contentType = "image/jpeg";

export function generateStaticParams() {
  /* The image is the same in every language: towel names, sizes and blends
     are English on purpose. */
  return PUBLISHED_LOCALES.flatMap((lang) => ACTIVE_TOWELS.map((towel) => ({ lang, slug: towel.slug })));
}

async function font(file: string): Promise<ArrayBuffer | null> {
  try {
    return Uint8Array.from(await readFile(path.join(process.cwd(), "assets", "fonts", file))).buffer;
  } catch {
    return null;
  }
}

export default async function Image({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { slug } = await params;
  const towel = getTowelBySlug(slug) ?? ACTIVE_TOWELS[0];
  const info = typeInfo(towel.type);

  const photo = await sharp(path.join(process.cwd(), "public", towel.images.folded))
    .resize({ height: 560 })
    .png()
    .toBuffer();
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  const [serif, sans] = await Promise.all([font("fraunces-display.ttf"), font("inter-semibold.ttf")]);
  const fonts = [
    serif && { name: "Fraunces", data: serif, style: "normal" as const, weight: 400 as const },
    sans && { name: "Inter", data: sans, style: "normal" as const, weight: 600 as const },
  ].filter(Boolean) as NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"];
  const serifFamily = serif ? "Fraunces" : "serif";
  const sansFamily = sans ? "Inter" : "sans-serif";
  const nameSize = towel.name.length > 30 ? 52 : 62;

  const png = new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", backgroundColor: "#FFFFFF" }}>
        <div style={{ display: "flex", flexGrow: 1 }}>
          <div
            style={{
              display: "flex",
              width: 520,
              alignItems: "center",
              justifyContent: "center",
              borderRight: "1px solid #ECE5D7",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photoSrc} height={560} alt="" style={{ objectFit: "contain" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, padding: "60px 60px 0" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", fontFamily: sansFamily, fontSize: 24, color: "#7A5712" }}>
                <div style={{ display: "flex", width: 40, height: 3, backgroundColor: "#C9A14A", marginRight: 14 }} />
                {`${info.label} towel`}
              </div>
              <div style={{ display: "flex", marginTop: 22, fontFamily: serifFamily, fontSize: nameSize, lineHeight: 1.06, color: "#1A1714" }}>
                {towel.name}
              </div>
              <div style={{ display: "flex", marginTop: 26, fontFamily: sansFamily, fontSize: 32, color: "#1A1714" }}>
                {`Size: ${towel.size}`}
              </div>
              <div style={{ display: "flex", marginTop: 4, fontFamily: sansFamily, fontSize: 24, color: "#5C554B" }}>
                {towel.blend}
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                borderTop: "1px solid #ECE5D7",
                padding: "24px 0 28px",
              }}
            >
              <div style={{ display: "flex", fontFamily: serifFamily, fontSize: 30, color: "#1A1714" }}>Sri Maruthi Textiles</div>
              <div style={{ display: "flex", fontFamily: sansFamily, fontSize: 17, letterSpacing: 2, color: "#5C554B" }}>
                TIRUPPUR · SINCE 2005
              </div>
            </div>
          </div>
        </div>
        {/* Zari stripe */}
        <div style={{ display: "flex", height: 2, backgroundColor: "#1A1714" }} />
        <div style={{ display: "flex", height: 2, backgroundColor: "#FFFFFF" }} />
        <div style={{ display: "flex", height: 8, backgroundColor: "#C9A14A" }} />
        <div style={{ display: "flex", height: 2, backgroundColor: "#FFFFFF" }} />
        <div style={{ display: "flex", height: 2, backgroundColor: "#1A1714" }} />
      </div>
    ),
    { ...size, fonts },
  );

  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000, immutable" },
  });
}
