import path from "node:path";
import type { NextConfig } from "next";
import { TOWELS } from "./data/products";

const nextConfig: NextConfig = {
  /* Pin the workspace root — a stray package-lock.json in the user's home
     directory otherwise makes Turbopack infer the wrong root. */
  turbopack: {
    root: path.resolve(import.meta.dirname),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80, 85, 90],
  },

  /**
   * Old URLs — docs/redesign/REDESIGN-SPEC.md, "SEO / 301 redirects".
   * Next sends 308 for `permanent: true`; browsers and search engines treat
   * it exactly like a 301 for GET requests.
   *
   * The query-matched rule must come before the plain /products rule.
   */
  async redirects() {
    return [
      {
        source: "/products",
        has: [
          {
            type: "query",
            key: "category",
            value: "(?<type>plain|checked|white|kora)-towels",
          },
        ],
        destination: "/collection/:type",
        permanent: true,
      },
      { source: "/products", destination: "/collection", permanent: true },
      {
        source: "/checked-cotton-towels",
        destination: "/collection/checked",
        permanent: true,
      },
      {
        source: "/wholesale-cotton-towels",
        destination: "/how-to-order",
        permanent: true,
      },
      { source: "/about-us", destination: "/about", permanent: true },

      /* Renamed towels: the old page address keeps working. "3060 NIS" was
         renamed "30 X 60 NIS" on 2026-12-08. */
      {
        source: "/towels/3060-nis-checked",
        destination: "/towels/30x60-nis-checked",
        permanent: true,
      },

      /* Switched-off towels (active: false in data/products.ts): links the
         team already shared go to the towel's type page instead of a "not
         found" page (decided 2026-12-02). Temporary, so it lifts as soon as
         the towel is switched back on. */
      ...TOWELS.filter((t) => !t.active).map((t) => ({
        source: `/towels/${t.slug}`,
        destination: `/collection/${t.type}`,
        permanent: false,
      })),
    ];
  },
};

export default nextConfig;
