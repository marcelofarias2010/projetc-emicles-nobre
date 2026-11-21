import type { Metadata } from "next";
import Link from "next/link";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { HomeHero } from "@/components/HomeHero";
import { HomeInvite } from "@/components/HomeInvite";
import { HomeJoaninhaInvite } from "@/components/HomeJoaninhaInvite";
import { HomeTrajectoryTeaser } from "@/components/HomeTrajectoryTeaser";
import { buildPageMetadata } from "@/lib/seo";
import { defaultDescription, defaultTitle } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: defaultTitle,
  description: defaultDescription,
  path: "/",
  absoluteTitle: true,
});

/**
 * Home: carrossel, convite 2026/2027, andanças e modalidades.
 */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeJoaninhaInvite />
      <HomeInvite />
      <HomeTrajectoryTeaser />

      <section className="border-t border-line" aria-labelledby="home-modalities-title">
        <div className="mx-auto max-w-7xl px-4 py-12 md:px-8 md:py-16">
          <div className="mb-8 max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-copper">Modalidades</p>
            <h2
              id="home-modalities-title"
              className="mt-3 text-3xl tracking-tight md:text-5xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Pelas quais o artista se identifica
            </h2>
            <p className="mt-3 text-ink-muted">
              Esculturas em bronze e cobre, concreto e sucata, além de pinturas e desenhos.
              Obras de um artista plástico e escultor de Brasília para coleções, arquitetura,
              decoração e ambientes internos e externos.
            </p>
          </div>
          <CategoryShowcase />
        </div>
      </section>

      <section className="border-t border-line bg-bg-elevated" aria-labelledby="home-about-title">
        <div className="mx-auto max-w-4xl px-4 py-12 md:px-8 md:py-16">
          <h2
            id="home-about-title"
            className="text-2xl tracking-tight md:text-4xl"
            style={{ fontFamily: "var(--font-display), serif" }}
          >
            Artista plástico e escultor no Distrito Federal
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
            Emicles Nogueira Nobre é artista plástico e escultor radicado em Sobradinho, Brasília
            (DF), com mais de cinquenta anos de produção. Suas esculturas em bronze, cobre,
            concreto e sucata, suas pinturas e seus desenhos passaram por exposições em Brasília
            — do Memorial JK ao Palácio do Buriti —, por diversas capitais do país e pelo exterior.
          </p>
          <p className="mt-4 text-base leading-relaxed text-ink-muted md:text-lg">
            É autor da escultura Vida, com 12 metros, na entrada de Sobradinho, e de obras de arte
            contemporânea pensadas para colecionadores, arquitetos, decoradores e espaços públicos.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/galeria" className="btn-outline-dark">
              Ver a galeria
            </Link>
            <Link href="/galeria/bronze-e-cobre" className="btn-outline-dark">
              Esculturas em bronze
            </Link>
            <Link href="/contato" className="btn-outline-dark">
              Falar com o artista
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
