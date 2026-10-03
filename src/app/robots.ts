import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

/**
 * Regras para robôs de busca: tudo liberado, exceto a API interna.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
