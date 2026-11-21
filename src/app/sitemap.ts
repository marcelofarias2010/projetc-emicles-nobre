import type { MetadataRoute } from "next";
import { artworks } from "@/data/artworks";
import { categories } from "@/data/categories";
import { joaninha, joaninhaImages } from "@/data/joaninha";
import { absoluteUrl, artistImage, siteUrl } from "@/lib/site";

/**
 * Sitemap com páginas institucionais, modalidades e uma página por obra (com imagem original).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: now, changeFrequency: "weekly", priority: 1 },
    {
      url: `${siteUrl}/galeria`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/trajetoria`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [absoluteUrl(artistImage)],
    },
    {
      url: `${siteUrl}/contato`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${siteUrl}${joaninha.path}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
      images: joaninhaImages.map((image) => absoluteUrl(image.src)),
    },
  ];

  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: `${siteUrl}/galeria/${category.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const artworkPages: MetadataRoute.Sitemap = artworks.map((artwork) => ({
    url: `${siteUrl}/obra/${artwork.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
    images: [absoluteUrl(artwork.src)],
  }));

  return [...pages, ...categoryPages, ...artworkPages];
}
