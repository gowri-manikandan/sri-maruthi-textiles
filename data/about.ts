/**
 * Photos for the founder slot (homepage "Our story" and /about) and the
 * About page gallery.
 *
 * ALL OF THESE ARE TEMPORARY (decided 2026-12-04): Sridevi will upload the
 * real founder and mill photos. To swap one, put the new file in
 * public/images/about/ and change its `src` (and `caption` key if the
 * subject changes); set `placeholder: false`. Captions describe what each
 * photo actually shows, so a stand-in never claims to be something it is
 * not: there is deliberately no stand-in photo of a person, because visitors
 * would take it for Maruthachala Moorthy.
 */
export type AboutPhoto = {
  src: string;
  width: number;
  height: number;
  /** Key into messages: aboutPage.photos.<captionKey> */
  captionKey: "yarn" | "checked" | "plain" | "white";
  placeholder: boolean;
};

/** Founder slot. TODO(Sridevi): replace with Maruthachala Moorthy at the mill. */
export const FOUNDER_PHOTO: AboutPhoto = {
  src: "/images/about/yarn-cones.jpg",
  width: 1024,
  height: 684,
  captionKey: "yarn",
  placeholder: true,
};

/**
 * "From our weavers" gallery. TODO(Sridevi): replace with real photos, for
 * example the weaving, towels being checked and bales packed for dispatch.
 */
export const MILL_PHOTOS: AboutPhoto[] = [
  { src: "/images/products/smt-ck-888-white.webp", width: 1000, height: 1250, captionKey: "checked", placeholder: true },
  { src: "/images/products/smt-pl-73146.webp", width: 1000, height: 1250, captionKey: "plain", placeholder: true },
  { src: "/images/products/smt-wh-2346.webp", width: 1000, height: 1250, captionKey: "white", placeholder: true },
];
