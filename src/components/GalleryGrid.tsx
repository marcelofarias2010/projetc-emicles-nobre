"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, type MouseEvent } from "react";
import type { Artwork } from "@/data/artworks";
import { categories, type CategoryId } from "@/data/categories";
import { ArtworkLightbox } from "./ArtworkLightbox";
import { CategoryFilter } from "./CategoryFilter";

type Props = {
  artworks: Artwork[];
  initialCategory?: CategoryId | "all";
  showFilters?: boolean;
  limit?: number;
};

/** Quantidade de miniaturas carregadas de imediato (acima da dobra). */
const EAGER_COUNT = 3;

/**
 * Grade de galeria com filtros por categoria e lightbox.
 * Cada miniatura é um link rastreável para a página da obra; o clique simples abre o lightbox.
 */
export function GalleryGrid({
  artworks,
  initialCategory = "all",
  showFilters = true,
  limit,
}: Props) {
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(() => {
    const list =
      category === "all" ? artworks : artworks.filter((a) => a.category === category);
    return typeof limit === "number" ? list.slice(0, limit) : list;
  }, [artworks, category, limit]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: artworks.length };
    for (const c of categories) {
      map[c.id] = artworks.filter((a) => a.category === c.id).length;
    }
    return map;
  }, [artworks]);

  /**
   * Filtra a grade pela modalidade escolhida.
   */
  function handleCategoryChange(next: CategoryId | "all") {
    setCategory(next);
    setActiveIndex(null);
  }

  /**
   * Abre o lightbox no clique simples; mantém nova aba/janela com Ctrl, Shift ou botão do meio.
   */
  function handleOpen(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setActiveIndex(index);
  }

  return (
    <div>
      {showFilters && (
        <CategoryFilter value={category} counts={counts} onChange={handleCategoryChange} />
      )}

      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {filtered.map((artwork, index) => (
          <li key={artwork.id} className="mb-4 break-inside-avoid">
            <Link
              href={`/obra/${artwork.slug}`}
              className="group block w-full text-left"
              onClick={(event) => handleOpen(event, index)}
              title={artwork.title}
            >
              <span className="relative block overflow-hidden bg-[#cfc8bc]/40">
                <Image
                  src={encodeURI(artwork.src)}
                  alt={artwork.alt}
                  width={artwork.width}
                  height={artwork.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  loading={index < EAGER_COUNT ? "eager" : "lazy"}
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <p className="py-12 text-center text-[#5c574f]">Nenhuma obra nesta categoria.</p>
      )}

      <ArtworkLightbox
        items={filtered}
        index={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChange={setActiveIndex}
      />
    </div>
  );
}
