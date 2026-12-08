/**
 * Structured data for search engines. JSON.stringify output cannot break out
 * of the script tag; the `<` escape guards against a literal "</script>" in
 * any field.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
