import Link from "next/link";

export type Crumb = { label: string; href?: string };

/** Small breadcrumb trail above a page heading. The last item is the page. */
export default function Breadcrumb({ items, label }: { items: Crumb[]; label: string }) {
  return (
    <nav aria-label={label}>
      <ol className="m-0 flex list-none flex-wrap items-center gap-x-2 p-0 text-sm text-muted">
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-x-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className="inline-flex min-h-11 items-center no-underline hover:text-gold">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-semibold text-gold">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
