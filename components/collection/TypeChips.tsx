import Link from "next/link";
import { activeTypes, type TowelType } from "@/data/products";

/**
 * Type chips on the collection pages. Real links (decided 2026-11-22): each
 * type has its own URL to share, search engines can index it, and it works
 * without JavaScript. Types with no active towels are left out.
 */
export default function TypeChips({
  current,
  allLabel,
  label,
}: {
  current: TowelType | "all";
  allLabel: string;
  label: string;
}) {
  const chips = [
    { key: "all", label: allLabel, href: "/collection" },
    ...activeTypes().map((t) => ({ key: t.key, label: t.label, href: `/collection/${t.key}` })),
  ];
  return (
    <nav aria-label={label} className="mb-9 flex flex-wrap gap-2.5">
      {chips.map((chip) => (
        <Link
          key={chip.key}
          href={chip.href}
          aria-current={chip.key === current ? "page" : undefined}
          className="chip no-underline"
        >
          {chip.label}
        </Link>
      ))}
    </nav>
  );
}
