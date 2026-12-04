import { notFound } from "next/navigation";

/**
 * Catch-all for URLs that match no page. With the root layout under
 * app/[lang], Next would otherwise show its own unstyled 404; sending them
 * through notFound() here renders app/[lang]/not-found.tsx inside the site
 * layout instead.
 */
export default function Missing() {
  notFound();
}
