"use client";

import { useEffect, useState } from "react";
import { heroCarousel } from "@/data/heroMedia";

const SLIDE_MS = 3000;

/**
 * Hero full-bleed: carrossel automático das obras (3s).
 * No celular a área segue 16:9 para a obra inteira caber; no desktop ocupa a tela.
 * Só monta a imagem do slide atual, do próximo e dos já exibidos, para não baixar tudo de uma vez.
 */
export function HomeHero() {
  const [slide, setSlide] = useState(0);
  const [maxSeen, setMaxSeen] = useState(0);
  const loadedUpTo = Math.max(maxSeen, slide) + 1;

  /**
   * Troca o slide e registra até onde as imagens já foram carregadas.
   */
  function goTo(index: number) {
    setSlide(index);
    setMaxSeen((current) => Math.max(current, index));
  }

  useEffect(() => {
    if (heroCarousel.length === 0) return;
    const timer = window.setInterval(() => {
      const nextIndex = (slide + 1) % heroCarousel.length;
      setSlide(nextIndex);
      setMaxSeen((current) => Math.max(current, nextIndex));
    }, SLIDE_MS);
    return () => window.clearInterval(timer);
  }, [slide]);

  if (heroCarousel.length === 0) {
    return (
      <section
        className="hero-carousel relative bg-[#1a1714]"
        aria-label="Destaque"
      />
    );
  }

  return (
    <section
      className="hero-carousel relative overflow-hidden bg-[#1a1714]"
      aria-labelledby="home-title"
    >
      <div className="absolute inset-0 z-0">
        {heroCarousel.map((item, index) => (
          <div
            key={item.src}
            className="hero-slide absolute inset-0 transition-opacity duration-500 ease-in-out"
            style={{
              opacity: index === slide ? 1 : 0,
              zIndex: index === slide ? 1 : 0,
            }}
            aria-hidden={index !== slide}
          >
            {index <= loadedUpTo && (
              <picture>
                <source media="(max-width: 768px)" srcSet={item.srcMobile} />
                <img
                  src={item.src}
                  alt={item.alt}
                  width={2560}
                  height={1440}
                  decoding="async"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "low"}
                />
              </picture>
            )}
          </div>
        ))}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-28 bg-gradient-to-b from-black/50 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-32 bg-gradient-to-t from-black/60 to-transparent"
        aria-hidden
      />

      <div className="absolute inset-x-0 bottom-0 z-10 px-4 pb-4 md:px-8 md:pb-8">
        <h1
          id="home-title"
          className="max-w-3xl text-sm leading-snug text-white drop-shadow md:text-xl"
          style={{ fontFamily: "var(--font-display), serif" }}
        >
          Emicles Nogueira Nobre — artista plástico e escultor em Brasília (DF)
        </h1>
        <div className="mt-3 flex items-end justify-between gap-4">
          <div className="flex max-w-[70%] flex-wrap items-center gap-1.5">
            {heroCarousel.map((item, index) => (
              <button
                key={item.src}
                type="button"
                aria-label={`Ir para foto ${index + 1}`}
                aria-current={index === slide}
                onClick={() => goTo(index)}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  index === slide ? "w-6 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
          <span className="shrink-0 text-xs uppercase tracking-[0.16em] text-white/80 drop-shadow">
            {String(slide + 1).padStart(2, "0")} / {String(heroCarousel.length).padStart(2, "0")}
          </span>
        </div>
      </div>
    </section>
  );
}
