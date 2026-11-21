"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { CordelImage } from "@/data/joaninha";

type Props = {
  images: CordelImage[];
};

/** Miniaturas carregadas de imediato. */
const EAGER_COUNT = 4;

/**
 * Galeria das ilustrações do cordel, com lightbox e navegação por teclado.
 */
export function JoaninhaGallery({ images }: Props) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const open = activeIndex !== null;
  const current = activeIndex !== null ? images[activeIndex] : null;

  const go = useCallback(
    (delta: number) => {
      if (activeIndex === null || images.length === 0) return;
      setActiveIndex((activeIndex + delta + images.length) % images.length);
    },
    [activeIndex, images.length],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveIndex(null);
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  return (
    <>
      <ul className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {images.map((image, index) => (
          <li key={image.id} className="mb-4 break-inside-avoid">
            <button
              type="button"
              className="group block w-full text-left"
              onClick={() => setActiveIndex(index)}
              aria-label={`Ampliar: ${image.title}`}
            >
              <span className="relative block overflow-hidden border border-[#2a2218]/15 bg-[#cfc8bc]/25">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  loading={index < EAGER_COUNT ? "eager" : "lazy"}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open && current && (
          <motion.div
            className="fixed inset-0 z-[80] flex flex-col bg-black/92 text-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-label={current.title}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 md:px-6">
              <div className="min-w-0">
                <p
                  className="truncate text-lg"
                  style={{ fontFamily: "var(--font-display), serif" }}
                >
                  {current.title}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-white/55">
                  Cordel · Joaninha
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                className="rounded-full border border-white/25 px-3 py-1.5 text-sm"
              >
                Fechar
              </button>
            </div>

            <div className="relative mx-auto flex min-h-0 w-full max-w-5xl flex-1 items-center justify-center px-4 pb-8">
              <Image
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className="max-h-[78vh] w-auto object-contain"
                sizes="(max-width: 1024px) 100vw, 1024px"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            <div className="flex items-center justify-between gap-3 px-4 pb-5 md:px-6">
              <button
                type="button"
                onClick={() => go(-1)}
                className="border border-white/25 px-4 py-2 text-sm"
              >
                Anterior
              </button>
              <p className="text-xs text-white/55">
                {(activeIndex ?? 0) + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={() => go(1)}
                className="border border-white/25 px-4 py-2 text-sm"
              >
                Próxima
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
