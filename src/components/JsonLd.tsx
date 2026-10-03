import { toJsonLd } from "@/lib/site";

/**
 * Insere dados estruturados (schema.org) em JSON-LD na página.
 */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: toJsonLd(data) }}
    />
  );
}
