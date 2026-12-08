/**
 * One-off: give every product photo a consistent 4:5 frame on white.
 *
 * Usage:  node scripts/frame-product-images.mjs
 *
 * - Reads  public/images/products/*.webp  (and the four new photos in
 *   docs/redesign/images, which replace their older counterparts).
 * - Trims the white margin already baked into each photo, then pads the
 *   towel onto a 4:5 white canvas with an even margin, so object-fit:contain
 *   never letterboxes and every card shows the towel at the same scale.
 * - Writes WebP back to public/images/products at 1000x1250. next/image
 *   serves AVIF/WebP at the sizes the page asks for.
 */
import { readdir, rename } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const OUT_DIR = "public/images/products";
const W = 1000;
const H = 1250;
const MARGIN = 0.07; // fraction of the frame kept clear around the towel

/** New photos from the redesign handoff replace these files. */
const REPLACEMENTS = {
  "smt-ck-888-white.webp": "docs/redesign/images/checked-888.webp",
  "smt-pl-73146.webp": "docs/redesign/images/plain-73x146.webp",
  "smt-wh-2346.webp": "docs/redesign/images/white-23x46.webp",
  "smt-kr-18001p.webp": "docs/redesign/images/kora-18001.webp",
};

async function frame(src, dest) {
  // Trim near-white background so the towel fills the frame consistently.
  const trimmed = await sharp(src)
    .flatten({ background: "#ffffff" })
    .trim({ background: "#ffffff", threshold: 18 })
    .toBuffer();

  const innerW = Math.round(W * (1 - MARGIN * 2));
  const innerH = Math.round(H * (1 - MARGIN * 2));

  const towel = await sharp(trimmed)
    .resize(innerW, innerH, { fit: "inside", withoutEnlargement: false })
    .toBuffer();

  await sharp({
    create: { width: W, height: H, channels: 3, background: "#ffffff" },
  })
    .composite([{ input: towel, gravity: "centre" }])
    .webp({ quality: 86 })
    .toFile(dest);
}

const files = (await readdir(OUT_DIR)).filter((f) => f.endsWith(".webp"));
let done = 0;
for (const file of files) {
  const dest = path.join(OUT_DIR, file);
  const src = REPLACEMENTS[file] ?? dest;
  // Write beside the original first: sharp cannot read and write one path.
  await frame(src, dest + ".new");
  await rename(dest + ".new", dest);
  done++;
}
console.log(`framed ${done} images at ${W}x${H}`);
