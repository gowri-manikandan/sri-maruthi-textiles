/**
 * Single source of truth for the towel range — docs/redesign/REDESIGN-SPEC.md,
 * "Product data".
 *
 * Rules that shaped this file:
 * - Every `name` is the trade name as it has always been shown. The name is
 *   not the size; `size` is shown on its own line.
 * - The spec's example ids ("888") are not unique here: 888 and 222 each have
 *   a black and a white towel, 10001 has two designs, and 18001 is a plain, a
 *   checked and two kora towels. `id` therefore follows the image code and
 *   is unique; `slug` is the readable URL-safe form.
 * - `description` is "Size · one sentence on how it looks · blend", built from
 *   `look` so the three parts can never drift apart.
 * - `active` lets a towel be hidden if the legal reservation check requires
 *   it, without deleting its record.
 *
 * TODO (Sridevi to confirm): which models are `popular`, the colour list per
 * model, and the two black-check photos (3060 and 70 X 140) that were shot on
 * a grey background and need reshooting on white.
 */

export type TowelType = "plain" | "checked" | "white" | "kora";

export type Towel = {
  id: string;
  slug: string;
  name: string;
  type: TowelType;
  size: string;
  blend: string;
  colours: string[];
  /**
   * Set to true once Sridevi confirms this model's colour list. Until then
   * the towel page does not show colours (decided 2026-11-22).
   */
  coloursConfirmed?: boolean;
  images: { folded: string; flat?: string; closeUp?: string };
  /** One sentence on how the towel looks; feeds `description`. */
  look: string;
  description: string;
  popular?: boolean;
  active: boolean;
};

export type TowelTypeInfo = {
  key: TowelType;
  label: string;
  plural: string;
  description: string;
  /** The towel whose photo represents the type on the homepage tiles. */
  coverId: string;
  /** Decorative band colour under the tile photo. */
  band: string;
};

export const TOWEL_TYPES: TowelTypeInfo[] = [
  {
    key: "plain",
    label: "Plain",
    plural: "Plain towels",
    description: "Solid colours with woven stripe borders.",
    coverId: "pl-73146",
    band: "#7A5712",
  },
  {
    key: "checked",
    label: "Checked",
    plural: "Checked towels",
    description: "Bright checks in many colour combinations.",
    coverId: "ck-888-white",
    band: "#1A1714",
  },
  {
    key: "white",
    label: "White",
    plural: "White towels",
    description:
      "Clean white with a coloured stripe, for lodges, salons and daily use.",
    coverId: "wh-2346",
    band: "#C9A14A",
  },
  {
    key: "kora",
    label: "Kora",
    plural: "Kora towels",
    description: "Natural unbleached cotton, in the colour cotton comes in.",
    coverId: "kr-18001-printed",
    band: "#8C7B62",
  },
];

const BLEND_80_20 = "80% cotton · 20% polyester";
const BLEND_85_15 = "85% cotton · 15% polyester";

/* TODO: colours per model still to be confirmed. These are the lists the old
   catalogue carried. */
const SIX = ["Red", "Maroon", "Olive Green", "Navy Blue", "Cyan", "Blue"];
const SEVEN = [...SIX, "Violet"];
const FIVE = ["Red", "Maroon", "Olive Green", "Navy Blue", "Cyan"];

type TowelInput = Omit<Towel, "description" | "active"> & { active?: boolean };

const INPUT: TowelInput[] = [
  // ---------------------------------------------------------------- Plain
  {
    id: "pl-73146",
    slug: "73x146-plain",
    name: "73 X 146 Plain Bath Towel",
    type: "plain",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-pl-73146.webp" },
    look: "Solid colour with a narrow white stripe border at each end.",
    popular: true, // TODO confirm
  },
  {
    id: "pl-4590",
    slug: "45x90-plain",
    name: "45 X 90 Plain Utility Towel",
    type: "plain",
    size: "22 × 44 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-pl-4590.webp" },
    look: "A compact solid-colour towel with a white stripe border.",
  },
  {
    id: "pl-70",
    slug: "70-plain",
    name: "70 Plain Bath Towel",
    type: "plain",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: SEVEN,
    images: { folded: "/images/products/smt-pl-70.webp" },
    look: "Solid colour with flat woven borders at both ends.",
  },
  {
    id: "pl-90",
    slug: "90-plain",
    name: "90 Plain Bath Towel",
    type: "plain",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: SEVEN,
    images: { folded: "/images/products/smt-pl-90.webp" },
    look: "Solid colour with a double white stripe at each end.",
    popular: true, // TODO confirm
  },
  {
    id: "pl-16001",
    slug: "16001-plain",
    name: "16001 High-Density Plain Bath Towel",
    type: "plain",
    size: "27 × 54 in",
    blend: BLEND_80_20,
    colours: SEVEN,
    images: { folded: "/images/products/smt-pl-16001.webp" },
    look: "A larger solid-colour towel with a closely woven surface.",
  },
  {
    id: "pl-18001",
    slug: "18001-plain",
    name: "18001 Heavyweight Plain Bath Sheet",
    type: "plain",
    size: "31 × 62 in",
    blend: BLEND_80_20,
    colours: FIVE,
    images: { folded: "/images/products/smt-pl-18001.webp" },
    look: "Our largest solid-colour towel, with a thick woven border.",
  },
  {
    id: "pl-190",
    slug: "190-plain",
    name: "190 Dual-Tone Contrast Plain Bath Towel",
    type: "plain",
    size: "31 × 62 in",
    blend: BLEND_80_20,
    colours: FIVE,
    images: { folded: "/images/products/smt-pl-190.webp" },
    look: "Two contrasting colours woven together, with a striped border.",
  },

  // -------------------------------------------------------------- Checked
  {
    id: "ck-222-white",
    slug: "222-white-checked",
    name: "222 White Checked Bath Towel",
    type: "checked",
    size: "22 × 44 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-222.webp" },
    look: "Small checks on a white ground with a bold striped border.",
  },
  {
    id: "ck-222-black",
    slug: "222-black-checked",
    name: "222 Black Checked Bath Towel",
    type: "checked",
    size: "22 × 44 in",
    blend: BLEND_80_20,
    colours: ["Black", "Red", "Maroon", "Olive Green", "Navy Blue"],
    images: { folded: "/images/products/smt-ck-222-black.webp" },
    look: "Small checks with black lines and a striped border.",
  },
  {
    id: "ck-888-black",
    slug: "888-black-checked",
    name: "888 Black Checked Bath Towel",
    type: "checked",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-888.webp" },
    look: "Large checks in two colours, outlined in black, with a striped border.",
    popular: true, // TODO confirm
  },
  {
    id: "ck-888-white",
    slug: "888-white-checked",
    name: "888 White Checked Bath Towel",
    type: "checked",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-888-white.webp" },
    look: "Large checks in two colours, outlined in white, with a striped border.",
    popular: true, // TODO confirm
  },
  {
    id: "ck-555",
    slug: "555-checked",
    name: "555 Four-Color Checked Bath Towel",
    type: "checked",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: ["Red", "Maroon", "Olive Green", "Navy Blue"],
    images: { folded: "/images/products/smt-ck-555.webp" },
    look: "Checks woven from four colours, with a matching border.",
  },
  {
    id: "ck-10001-d1",
    slug: "10001-checked-design-1",
    name: "10001 Checked Bath Towel (Design 1)",
    type: "checked",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-10001.webp" },
    look: "Fine checks with a wide striped border.",
  },
  {
    id: "ck-10001-d2",
    slug: "10001-checked-design-2",
    name: "10001 Checked Bath Towel (Design 2)",
    type: "checked",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-10001-d2.webp" },
    look: "Fine checks in a second colour arrangement, with a striped border.",
  },
  {
    id: "ck-175",
    slug: "175-checked",
    name: "175 Checked Bath Towel",
    type: "checked",
    size: "27 × 54 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-175.webp" },
    look: "A larger checked towel with a wide woven end border.",
  },
  {
    id: "ck-15001",
    slug: "15001-checked",
    name: "15001 Dense Checked Bath Towel",
    type: "checked",
    size: "28 × 56 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-15001.webp" },
    look: "Closely set checks with a striped border on a larger towel.",
  },
  {
    id: "ck-120",
    slug: "120-checked",
    name: "120 Checked Bath Towel",
    type: "checked",
    size: "27 × 54 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-120.webp" },
    look: "Even square checks with a neat striped border.",
  },
  {
    id: "ck-150",
    slug: "150-checked",
    name: "150 Checked Bath Towel",
    type: "checked",
    size: "27 × 54 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-150.webp" },
    look: "Bright checks with a striped border and stitched ends.",
  },
  {
    id: "ck-12001",
    slug: "12001-checked",
    name: "12001 Checked Bath Towel",
    type: "checked",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-12001.webp" },
    look: "Medium checks with a plain band at each end.",
  },
  {
    id: "ck-3060-nis",
    slug: "3060-nis-checked",
    name: "3060 NIS Checked Bath Towel",
    type: "checked",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-3060nis.webp" },
    look: "A patterned check with woven border bands.",
  },
  {
    id: "ck-18001",
    slug: "18001-checked",
    name: "18001 Checked Bath Towel",
    type: "checked",
    size: "31 × 62 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-18001.webp" },
    look: "Our largest checked towel, with a wide striped border.",
  },
  {
    id: "ck-3060-black",
    slug: "30x60-black-checked",
    name: "30 X 60 Black Checked Bath Towel",
    type: "checked",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-3060bk.webp" }, // TODO reshoot on white
    look: "Checks framed by a black border along the sides.",
  },
  {
    id: "ck-70140-black",
    slug: "70x140-black-checked",
    name: "70 X 140 Black Checked Bath Towel",
    type: "checked",
    size: "28 × 56 in",
    blend: BLEND_80_20,
    colours: SIX,
    images: { folded: "/images/products/smt-ck-70140bk.webp" }, // TODO reshoot on white
    look: "A wide checked towel with black side borders.",
  },

  // ---------------------------------------------------------------- White
  {
    id: "wh-2040",
    slug: "20x40-white",
    name: "20 X 40 White Utility Towel",
    type: "white",
    size: "20 × 40 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-2040.webp" },
    look: "Our smallest white towel, with a single coloured stripe at each end.",
  },
  {
    id: "wh-2346",
    slug: "23x46-white",
    name: "23 X 46 White Bath Towel",
    type: "white",
    size: "22 × 44 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-2346.webp" },
    look: "Plain white with a single red stripe near each end.",
    popular: true, // TODO confirm
  },
  {
    id: "wh-2550",
    slug: "25x50-white",
    name: "25 X 50 Hospitality White Towel",
    type: "white",
    size: "24 × 48 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-2550.webp" },
    look: "Plain white with a coloured stripe at each end.",
  },
  {
    id: "wh-2754",
    slug: "27x54-white",
    name: "27 X 54 White Bath Towel",
    type: "white",
    size: "26 × 52 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-2754.webp" },
    look: "Plain white with a coloured stripe and a flat woven hem.",
  },
  {
    id: "wh-2001",
    slug: "2001-white",
    name: "2001 White Bath Towel",
    type: "white",
    size: "24 × 50 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-2001.webp" },
    look: "Crisp white with a single coloured stripe at each end.",
  },
  {
    id: "wh-4001",
    slug: "4001-white",
    name: "4001 White Towel",
    type: "white",
    size: "28 × 56 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-4001.webp" },
    look: "A larger white towel with a coloured stripe at each end.",
  },
  {
    id: "wh-3060",
    slug: "30x60-white",
    name: "30 X 60 White Bath Towel",
    type: "white",
    size: "28 × 56 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-3060.webp" },
    look: "A larger white towel with a single coloured stripe.",
  },
  {
    id: "wh-3468",
    slug: "34x68-white",
    name: "34 X 68 White Bath Sheet",
    type: "white",
    size: "31 × 62 in",
    blend: BLEND_80_20,
    colours: ["White"],
    images: { folded: "/images/products/smt-wh-3468.webp" },
    look: "Our largest white towel, with a coloured stripe at each end.",
  },

  // ----------------------------------------------------------------- Kora
  {
    id: "kr-18001-printed",
    slug: "18001-printed-kora",
    name: "18001 Printed Kora Cotton Bath Towel",
    type: "kora",
    size: "33 × 66 in",
    blend: BLEND_85_15,
    colours: ["Natural Kora"],
    images: { folded: "/images/products/smt-kr-18001p.webp" },
    look: "Natural unbleached cotton with a small printed motif in one corner.",
    popular: true, // TODO confirm
  },
  {
    id: "kr-18001",
    slug: "18001-kora",
    name: "18001 Kora Cotton Bath Towel",
    type: "kora",
    size: "33 × 66 in",
    blend: BLEND_85_15,
    colours: ["Natural Kora"],
    images: { folded: "/images/products/smt-kr-18001n.webp" },
    look: "Natural unbleached cotton, plain, in the colour cotton comes in.",
  },
];

export const TOWELS: Towel[] = INPUT.map((t) => ({
  ...t,
  active: t.active ?? true,
  /* The look sentence ends with a full stop; drop it here so the joined line
     does not read "border. · 80% cotton". */
  description: `Size: ${t.size} · ${t.look.replace(/\.$/, "")} · ${t.blend}`,
}));

/* Guard against the id collisions this file exists to avoid. */
if (process.env.NODE_ENV !== "production") {
  const seen = new Set<string>();
  for (const t of TOWELS) {
    if (seen.has(t.id) || seen.has(t.slug)) {
      throw new Error(`data/products.ts: duplicate id or slug "${t.id}"`);
    }
    seen.add(t.id);
    seen.add(t.slug);
  }
}

/** Towels that may be shown on the site. */
export const ACTIVE_TOWELS = TOWELS.filter((t) => t.active);

export const TOWEL_COUNT = ACTIVE_TOWELS.length;

export function towelsOfType(type: TowelType): Towel[] {
  return ACTIVE_TOWELS.filter((t) => t.type === type);
}

export function countByType(): Record<TowelType, number> {
  const counts: Record<TowelType, number> = {
    plain: 0,
    checked: 0,
    white: 0,
    kora: 0,
  };
  for (const t of ACTIVE_TOWELS) counts[t.type]++;
  return counts;
}

export function getTowel(id: string): Towel | undefined {
  return TOWELS.find((t) => t.id === id);
}

export function getTowelBySlug(slug: string): Towel | undefined {
  return TOWELS.find((t) => t.slug === slug);
}

export function isTowelType(value: string): value is TowelType {
  return TOWEL_TYPES.some((t) => t.key === value);
}

export function typeInfo(type: TowelType): TowelTypeInfo {
  return TOWEL_TYPES.find((t) => t.key === type)!;
}

/** Popular first, then the file order, which groups by type. */
export const TOWELS_BY_POPULARITY = [...ACTIVE_TOWELS].sort(
  (a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)),
);

/** How many towels the homepage shows if none are marked `popular`. */
const HOMEPAGE_FALLBACK_COUNT = 8;

/**
 * Towels for the homepage section "Towels our buyers reorder most": active
 * towels marked `popular` (decided 2026-11-26: the homepage shows only
 * these; the full range lives on /collection). If none are marked, or all of
 * them are switched off, the first eight active towels are shown so the
 * section is never empty.
 */
export const HOMEPAGE_TOWELS: Towel[] = (() => {
  const popular = ACTIVE_TOWELS.filter((t) => t.popular);
  return popular.length > 0 ? popular : ACTIVE_TOWELS.slice(0, HOMEPAGE_FALLBACK_COUNT);
})();

/** The four towels fanned in the hero, in the mockup's order. */
export const HERO_TOWEL_IDS = [
  "kr-18001-printed",
  "wh-2346",
  "pl-73146",
  "ck-888-white",
] as const;

/** Short form for the enquiry bar: first three words of the trade name. */
export function shortName(t: Towel): string {
  return t.name.split(" ").slice(0, 3).join(" ");
}

/**
 * The WhatsApp text, exactly as the spec gives it. `encodeURIComponent` is
 * applied by the caller when building the wa.me link.
 */
export function enquiryMessage(towels: Towel[]): string {
  const lines = towels.map((t) => `- ${t.name} (${t.size}) - qty: `);
  return [
    "Hello Sri Maruthi Textiles, I would like rates for:",
    ...lines,
    "My shop and town: ",
  ].join("\n");
}

/** Towel types with at least one active towel, in display order. */
export function activeTypes(): TowelTypeInfo[] {
  const counts = countByType();
  return TOWEL_TYPES.filter((t) => counts[t.key] > 0);
}

/**
 * The active types as words, e.g. "plain, checked, white and kora". Built
 * from the data so copy never claims a type that has been switched off.
 */
export function typeListText(): string {
  const words = activeTypes().map((t) => t.label.toLowerCase());
  if (words.length <= 1) return words.join("");
  return `${words.slice(0, -1).join(", ")} and ${words[words.length - 1]}`;
}

function normaliseSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/×/g, "x")
    .replace(/\bchecks?\b|\bchequered\b/g, "checked")
    .replace(/\btowels\b/g, "towel")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

/**
 * Search for the collection pages: model number, trade name, size or type.
 * Every word of the query must appear; spaces are ignored when matching, so
 * "30x60", "30 X 60" and "3060" all find "30 X 60 White Bath Towel".
 * Colours are left out on purpose until they are confirmed per model.
 */
export function matchesTowelSearch(towel: Towel, rawQuery: string): boolean {
  const query = normaliseSearch(rawQuery);
  if (!query) return true;
  const info = typeInfo(towel.type);
  const compact = normaliseSearch(
    [towel.name, towel.size, towel.slug, towel.id, info.label, info.plural].join(" "),
  ).replace(/ /g, "");
  /* Also match sizes typed without the "x": "3060" for "30x60". */
  const haystack = `${compact} ${compact.replace(/(\d)x(\d)/g, "$1$2")}`;
  return query.split(" ").every((word) => haystack.includes(word));
}

/** Public path of a towel's own page. */
export function towelPath(towel: Towel): string {
  return `/towels/${towel.slug}`;
}

/**
 * Other active towels of the same type for "More … towels", popular ones
 * first. Empty when the towel is the only one of its type.
 */
export function relatedTowels(towel: Towel, limit = 4): Towel[] {
  return TOWELS_BY_POPULARITY.filter((t) => t.type === towel.type && t.id !== towel.id).slice(0, limit);
}

/** Photos to show on a towel page, folded first; extra shots only if added. */
export function towelPhotos(towel: Towel): { src: string; kind: "folded" | "flat" | "closeUp" }[] {
  const photos: { src: string; kind: "folded" | "flat" | "closeUp" }[] = [
    { src: towel.images.folded, kind: "folded" },
  ];
  if (towel.images.flat) photos.push({ src: towel.images.flat, kind: "flat" });
  if (towel.images.closeUp) photos.push({ src: towel.images.closeUp, kind: "closeUp" });
  return photos;
}

