import type { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GalleryHeader } from "@/components/GalleryHeader";
import { artworks, getContemporaryArtworks } from "@/data/artworks";
import { getCategoryById } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Galeria de obras — esculturas, pinturas e desenhos",
  description:
    "Galeria de Emicles Nogueira Nobre, artista plástico e escultor em Brasília (DF): esculturas em bronze, cobre, concreto e sucata, pinturas e desenhos.",
  path: "/galeria",
});

/**
 * Galeria completa (ou seleção contemporânea), renderizada no servidor para indexação.
 */
export default async function GaleriaPage({ searchParams }: PageProps<"/galeria">) {
  const params = await searchParams;
  const categoria = typeof params.categoria === "string" ? params.categoria : undefined;
  if (categoria && getCategoryById(categoria)) {
    permanentRedirect(`/galeria/${categoria}`);
  }

  const isContemporary = params.destaque === "contemporaneas";
  const list = isContemporary ? getContemporaryArtworks(60) : artworks;

  return (
    <div className="pb-16 md:pb-24">
      <GalleryHeader
        eyebrow={isContemporary ? "Apriore" : "Modalidades"}
        title={isContemporary ? "Obras contemporâneas" : "Galeria de obras"}
        lead={
          isContemporary
            ? "Seleção que abre o diálogo com o público — as peças contemporâneas do ateliê de Emicles Nogueira Nobre, em Brasília (DF)."
            : "Esculturas em bronze, cobre, concreto e sucata, pinturas e desenhos do artista plástico e escultor Emicles Nogueira Nobre, de Brasília (DF). Toque nas obras para ampliar."
        }
        active={isContemporary ? "contemporaneas" : "all"}
      />

      <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
        <GalleryGrid key={isContemporary ? "contemp" : "all"} artworks={list} />
      </div>
    </div>
  );
}
