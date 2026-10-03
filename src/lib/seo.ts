import type { Metadata } from "next";
import { siteName } from "./site";

type OgImage = { url: string; width?: number; height?: number; alt: string };

type PageMetadataInput = {
  /** Título da página (sem o sufixo do site, aplicado pelo template). */
  title: string;
  description: string;
  /** Caminho canônico da página, ex.: "/galeria". */
  path: string;
  /** Imagem de compartilhamento; usa a padrão do site quando omitida. */
  image?: OgImage;
  /** Usa o título sem o sufixo "| Nobre Arts". */
  absoluteTitle?: boolean;
  type?: "website" | "article" | "profile";
};

export const defaultOgImage: OgImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Painel em pintura de Emicles Nogueira Nobre, artista plástico e escultor em Brasília (DF)",
};

/**
 * Monta os metadados completos de uma página (title, canonical, Open Graph e Twitter).
 * Necessário porque openGraph/twitter das páginas substituem integralmente os do layout.
 */
export function buildPageMetadata({
  title,
  description,
  path,
  image = defaultOgImage,
  absoluteTitle = false,
  type = "website",
}: PageMetadataInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${siteName}`;
  const url = encodeURI(image.url);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "pt_BR",
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: [{ ...image, url }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [url],
    },
  };
}
