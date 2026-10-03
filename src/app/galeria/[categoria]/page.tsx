import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GalleryHeader } from "@/components/GalleryHeader";
import { JsonLd } from "@/components/JsonLd";
import { getArtworksByCategory, modalityCovers } from "@/data/artworks";
import { categories, getCategoryById } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const dynamicParams = false;

/**
 * Gera uma página estática por modalidade.
 */
export function generateStaticParams() {
  return categories.map((category) => ({ categoria: category.id }));
}

/**
 * Metadados da modalidade (title, description, canonical e imagem de capa).
 */
export async function generateMetadata({
  params,
}: PageProps<"/galeria/[categoria]">): Promise<Metadata> {
  const { categoria } = await params;
  const category = getCategoryById(categoria);
  if (!category) return {};
  const cover = modalityCovers[category.id];
  return buildPageMetadata({
    title: category.seoTitle,
    description: category.seoDescription,
    path: `/galeria/${category.id}`,
    image: cover ? { url: cover, alt: `${category.seoTitle} — Emicles Nogueira Nobre` } : undefined,
  });
}

/**
 * Página de uma modalidade: texto introdutório, obras e links para as demais modalidades.
 */
export default async function CategoryPage({ params }: PageProps<"/galeria/[categoria]">) {
  const { categoria } = await params;
  const category = getCategoryById(categoria);
  if (!category) notFound();

  const list = getArtworksByCategory(category.id);
  const path = `/galeria/${category.id}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${siteUrl}${path}`,
        url: `${siteUrl}${path}`,
        name: category.seoTitle,
        description: category.seoDescription,
        inLanguage: "pt-BR",
        about: { "@id": `${siteUrl}/#artista` },
        isPartOf: { "@id": `${siteUrl}/#site` },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: list.length,
          itemListElement: list.map((artwork, index) => ({
            "@type": "ListItem",
            position: index + 1,
            url: `${siteUrl}/obra/${artwork.slug}`,
            name: artwork.title,
            image: absoluteUrl(artwork.src),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Galeria", item: `${siteUrl}/galeria` },
          { "@type": "ListItem", position: 3, name: category.label, item: `${siteUrl}${path}` },
        ],
      },
    ],
  };

  return (
    <div className="pb-16 md:pb-24">
      <JsonLd data={jsonLd} />
      <GalleryHeader
        eyebrow={`Modalidade · ${list.length} obras`}
        title={category.seoTitle}
        lead={category.intro}
        active={category.id}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
        <GalleryGrid key={category.id} artworks={list} showFilters={false} />

        <aside className="mt-14 border-t border-line pt-10">
          <h2
            className="text-2xl tracking-tight md:text-3xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Interesse em uma obra de {category.label.toLowerCase()}?
          </h2>
          <p className="mt-3 max-w-2xl text-ink-muted">
            Fale diretamente com o artista sobre disponibilidade, visitas ao ateliê em Sobradinho
            (DF) e projetos para coleções, arquitetura e ambientes.
          </p>
          <Link href="/contato" className="btn-outline-dark mt-6">
            Entrar em contato
          </Link>
        </aside>
      </div>
    </div>
  );
}
