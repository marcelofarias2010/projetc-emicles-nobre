import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JoaninhaGallery } from "@/components/JoaninhaGallery";
import { JsonLd } from "@/components/JsonLd";
import {
  joaninha,
  joaninhaImages,
  joaninhaStanzas,
} from "@/data/joaninha";
import { biography } from "@/data/biography";
import { buildPageMetadata } from "@/lib/seo";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const metadata: Metadata = buildPageMetadata({
  title: "Joaninha — Cordel em homenagem a Joana Nogueira Sardinha",
  description: joaninha.seoDescription,
  path: joaninha.path,
  image: {
    url: joaninha.heroImage,
    width: 1599,
    height: 1066,
    alt: "Joaninha em oração diante da imagem de São Francisco — ilustração em estilo cordel",
  },
  type: "article",
});

/**
 * Página de homenagem a Joaninha: cordel, fé franciscana e galeria de ilustrações.
 */
export default function JoaninhaPage() {
  const midImage = joaninhaImages.find((image) => image.id === "cordel-25");
  const poemId = `${siteUrl}/joaninha#cordel`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Joaninha",
            item: absoluteUrl(joaninha.path),
          },
        ],
      },
      {
        "@type": "CreativeWork",
        "@id": poemId,
        name: joaninha.title,
        alternateName: joaninha.subtitle,
        genre: "Literatura de cordel",
        inLanguage: "pt-BR",
        creator: {
          "@type": "Person",
          name: biography.fullName,
        },
        about: {
          "@type": "Person",
          name: joaninha.fullName,
          alternateName: joaninha.shortName,
        },
        description: joaninha.seoDescription,
        image: joaninhaImages.map((image) => absoluteUrl(image.src)),
        dateCreated: "2026",
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      <article>
        <header className="relative isolate min-h-[72vh] overflow-hidden bg-[#1a1410] text-[#f3ebe0]">
          <Image
            src={joaninha.heroImage}
            alt="Joaninha em oração diante da imagem de São Francisco — ilustração em estilo cordel de Emicles Nogueira Nobre"
            fill
            preload
            className="object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1410] via-[#1a1410]/55 to-[#1a1410]/25" />
          <div className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-28 md:px-8 md:pb-20">
            <p className="text-xs uppercase tracking-[0.28em] text-[#d4a574]">
              Homenagem · São Francisco · Cordel
            </p>
            <h1
              className="mt-4 max-w-4xl text-4xl tracking-tight md:text-6xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {joaninha.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base text-[#f3ebe0]/82 md:text-xl">
              {joaninha.subtitle}. Em {joaninha.birthdayLabel}, Joaninha completa{" "}
              {joaninha.ageAtTribute} anos.
            </p>
          </div>
        </header>

        <section
          className="border-b border-line bg-[#f4efe6]"
          aria-labelledby="joaninha-intro-title"
        >
          <div className="mx-auto max-w-3xl px-4 py-14 md:px-8 md:py-20">
            <h2
              id="joaninha-intro-title"
              className="text-2xl tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Uma vida de fé e de luz
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
              {joaninha.intro}
            </p>
          </div>
        </section>

        <section
          id="cordel"
          className="border-b border-line bg-[#f7f3ea]"
          aria-labelledby="joaninha-cordel-title"
        >
          <div className="mx-auto max-w-3xl px-4 py-14 md:px-8 md:py-20">
            <p className="text-xs uppercase tracking-[0.28em] text-copper">
              Cordel poético
            </p>
            <h2
              id="joaninha-cordel-title"
              className="mt-3 text-3xl tracking-tight md:text-5xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {joaninha.title}
            </h2>
            <p className="mt-3 text-ink-muted">{joaninha.subtitle}</p>

            <div className="mt-12 space-y-12 md:space-y-14">
              {joaninhaStanzas.map((stanza, index) => (
                <div key={stanza.id}>
                  {index === 14 && midImage && (
                    <figure className="mb-12 overflow-hidden border border-[#2a2218]/15">
                      <Image
                        src={midImage.src}
                        alt={midImage.alt}
                        width={midImage.width}
                        height={midImage.height}
                        className="h-auto w-full"
                        sizes="(max-width: 768px) 100vw, 720px"
                      />
                      <figcaption className="bg-[#1a1410] px-4 py-3 text-sm text-[#f3ebe0]/75">
                        {midImage.title}
                      </figcaption>
                    </figure>
                  )}
                  <p
                    className="text-center text-[1.25rem] font-semibold leading-[2] tracking-[0.01em] text-[#12100e] sm:text-[1.35rem] md:text-[1.5rem] md:leading-[2.05]"
                    style={{ fontFamily: "var(--font-display), serif" }}
                  >
                    {stanza.lines.map((line, lineIndex) => (
                      <span key={`${stanza.id}-${lineIndex}`} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>

            <p
              className="mt-14 text-right text-xl font-semibold text-[#12100e] md:text-2xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              — {joaninha.author}
            </p>
          </div>
        </section>

        <section
          className="bg-bg"
          aria-labelledby="joaninha-gallery-title"
        >
          <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
            <div className="mb-10 max-w-3xl">
              <p className="text-xs uppercase tracking-[0.28em] text-copper">
                Galeria
              </p>
              <h2
                id="joaninha-gallery-title"
                className="mt-3 text-3xl tracking-tight md:text-5xl"
                style={{ fontFamily: "var(--font-display), serif" }}
              >
                {joaninha.galleryTitle}
              </h2>
              <p className="mt-3 text-ink-muted">{joaninha.galleryLead}</p>
            </div>
            <JoaninhaGallery images={joaninhaImages} />
          </div>
        </section>

        <section className="border-t border-line bg-[#1a1410] text-[#f3ebe0]">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center md:px-8 md:py-20">
            <p className="text-xs uppercase tracking-[0.28em] text-[#d4a574]">
              12 · 05 · 2027
            </p>
            <h2
              className="mt-4 text-3xl tracking-tight md:text-4xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Cento e doze anos de Joaninha
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#f3ebe0]/75 md:text-lg">
              Esta página registra o cordel e as imagens criadas por Emicles Nogueira
              Nobre para celebrar a mãe, a fé franciscana e uma vida que abençoa a
              família.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                href="/trajetoria"
                className="inline-flex border border-[#f3ebe0]/45 px-5 py-3 text-sm tracking-wide transition hover:border-[#d4a574] hover:bg-[#d4a574] hover:text-[#1a1410]"
              >
                Trajetória do artista
              </Link>
              <Link
                href="/contato"
                className="inline-flex border border-[#f3ebe0]/45 px-5 py-3 text-sm tracking-wide transition hover:border-[#d4a574] hover:bg-[#d4a574] hover:text-[#1a1410]"
              >
                Contato
              </Link>
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
