import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArtworkPageViewTracker } from "@/components/analytics/ArtworkPageViewTracker";
import { TrackedOutboundLink } from "@/components/analytics/TrackedOutboundLink";
import { JsonLd } from "@/components/JsonLd";
import { artworks, getArtworkBySlug, getArtworksByCategory } from "@/data/artworks";
import { biography } from "@/data/biography";
import { getCategoryById } from "@/data/categories";
import { buildPageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName, siteUrl, whatsappLink } from "@/lib/site";

export const dynamicParams = false;

const RELATED_COUNT = 6;

/**
 * Gera uma página estática por obra.
 */
export function generateStaticParams() {
  return artworks.map((artwork) => ({ slug: artwork.slug }));
}

/**
 * Metadados da obra, usando a própria imagem como prévia de compartilhamento.
 */
export async function generateMetadata({ params }: PageProps<"/obra/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) return {};
  return buildPageMetadata({
    title: `${artwork.title} | Emicles Nogueira Nobre`,
    absoluteTitle: true,
    description: artwork.description,
    path: `/obra/${artwork.slug}`,
    type: "article",
    image: {
      url: artwork.src,
      width: artwork.width,
      height: artwork.height,
      alt: artwork.alt,
    },
  });
}

/**
 * Página de uma obra: imagem, ficha técnica, contato e obras relacionadas.
 */
export default async function ArtworkPage({ params }: PageProps<"/obra/[slug]">) {
  const { slug } = await params;
  const artwork = getArtworkBySlug(slug);
  if (!artwork) notFound();

  const category = getCategoryById(artwork.category);
  const siblings = getArtworksByCategory(artwork.category);
  const position = siblings.findIndex((item) => item.id === artwork.id);
  const previous = siblings[(position - 1 + siblings.length) % siblings.length];
  const next = siblings[(position + 1) % siblings.length];
  const related = Array.from(
    { length: Math.min(RELATED_COUNT, siblings.length - 1) },
    (_, i) => siblings[(position + 1 + i) % siblings.length],
  );

  const pageUrl = `${siteUrl}/obra/${artwork.slug}`;
  const imageUrl = absoluteUrl(artwork.src);
  const categoryPath = `/galeria/${artwork.category}`;
  const copyright = `© ${biography.fullName}. ${biography.copyrightNote}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VisualArtwork",
        "@id": `${pageUrl}#obra`,
        url: pageUrl,
        name: artwork.title,
        description: artwork.description,
        artform: artwork.artform,
        artMedium: artwork.material,
        inLanguage: "pt-BR",
        creator: { "@id": `${siteUrl}/#artista` },
        locationCreated: {
          "@type": "Place",
          name: "Ateliê em Sobradinho, Brasília (DF)",
        },
        image: {
          "@type": "ImageObject",
          contentUrl: imageUrl,
          url: imageUrl,
          width: artwork.width,
          height: artwork.height,
          caption: artwork.alt,
          creator: {
            "@type": "Person",
            name: biography.fullName,
            url: siteUrl,
          },
          creditText: biography.fullName,
          copyrightNotice: copyright,
          copyrightHolder: { "@id": `${siteUrl}/#artista` },
          acquireLicensePage: `${siteUrl}/contato`,
        },
        isPartOf: { "@id": `${siteUrl}/#site` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Galeria", item: `${siteUrl}/galeria` },
          {
            "@type": "ListItem",
            position: 3,
            name: category?.label ?? "Modalidade",
            item: `${siteUrl}${categoryPath}`,
          },
          { "@type": "ListItem", position: 4, name: artwork.title, item: pageUrl },
        ],
      },
    ],
  };

  const interestHref = whatsappLink(
    `Olá, Emicles! Vi a obra "${artwork.title}" no site ${siteName} e gostaria de mais informações. ${pageUrl}`,
  );

  return (
    <article className="pb-16 pt-24 md:pb-24 md:pt-28">
      <JsonLd data={jsonLd} />
      <ArtworkPageViewTracker
        artworkName={artwork.title}
        artworkCategory={category?.label ?? artwork.category}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <nav aria-label="Caminho" className="text-xs uppercase tracking-[0.16em] text-ink-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-ink">
                Início
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/galeria" className="hover:text-ink">
                Galeria
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href={categoryPath} className="hover:text-ink">
                {category?.label}
              </Link>
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-14">
          <figure className="bg-[#cfc8bc]/30">
            <Image
              src={encodeURI(artwork.src)}
              alt={artwork.alt}
              width={artwork.width}
              height={artwork.height}
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="mx-auto h-auto max-h-[80vh] w-auto max-w-full object-contain"
              preload
            />
            <figcaption className="sr-only">{artwork.alt}</figcaption>
          </figure>

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-copper">{category?.label}</p>
            <h1
              className="mt-3 text-3xl tracking-tight md:text-5xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {artwork.title}
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted md:text-lg">
              {artwork.description}
            </p>

            <dl className="mt-8 grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-line pt-6 text-sm">
              <dt className="text-ink-muted">Artista</dt>
              <dd>
                <Link href="/trajetoria" className="underline-offset-4 hover:underline">
                  {biography.fullName}
                </Link>
              </dd>
              <dt className="text-ink-muted">Modalidade</dt>
              <dd>
                <Link href={categoryPath} className="underline-offset-4 hover:underline">
                  {category?.label}
                </Link>
              </dd>
              <dt className="text-ink-muted">Técnica</dt>
              <dd>{artwork.material}</dd>
              {artwork.year && (
                <>
                  <dt className="text-ink-muted">Ano</dt>
                  <dd>{artwork.year}</dd>
                </>
              )}
              <dt className="text-ink-muted">Ateliê</dt>
              <dd>Sobradinho, Brasília (DF)</dd>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <TrackedOutboundLink
                href={interestHref}
                target="_blank"
                rel="noreferrer"
                className="btn-solid-dark"
                eventName="whatsapp_click"
                linkLocation="artwork"
              >
                Tenho interesse nesta obra
              </TrackedOutboundLink>
              <Link href="/contato" className="btn-outline-dark">
                Outras formas de contato
              </Link>
            </div>

            <div className="mt-10 flex justify-between gap-4 border-t border-line pt-6 text-sm">
              <Link href={`/obra/${previous.slug}`} className="hover:underline">
                ‹ {previous.title}
              </Link>
              <Link href={`/obra/${next.slug}`} className="text-right hover:underline">
                {next.title} ›
              </Link>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <section className="mt-16 border-t border-line pt-10" aria-labelledby="related-title">
            <h2
              id="related-title"
              className="text-2xl tracking-tight md:text-3xl"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Mais obras de {category?.label.toLowerCase()}
            </h2>
            <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {related.map((item) => (
                <li key={item.id}>
                  <Link href={`/obra/${item.slug}`} className="group block">
                    <span className="relative block aspect-square overflow-hidden bg-[#cfc8bc]/40">
                      <Image
                        src={encodeURI(item.src)}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
                        className="object-cover transition duration-500 group-hover:scale-105"
                      />
                    </span>
                    <span className="mt-2 block text-sm text-ink-muted group-hover:text-ink">
                      {item.title}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={categoryPath} className="btn-outline-dark mt-8">
              Ver todas as obras de {category?.label.toLowerCase()}
            </Link>
          </section>
        )}
      </div>
    </article>
  );
}
