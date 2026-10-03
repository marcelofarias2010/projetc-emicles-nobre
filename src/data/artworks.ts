import { categories, type Category, type CategoryId } from "./categories";
import scans from "./gallery-from-modalidades.json";
import modalityCoverMap from "./modality-covers.json";

export type Artwork = {
  id: string;
  /** Trecho de URL estável, derivado do nome do arquivo (/obra/[slug]). */
  slug: string;
  title: string;
  /** Texto alternativo descritivo para leitores de tela e Google Imagens. */
  alt: string;
  category: CategoryId;
  src: string;
  width: number;
  height: number;
  year: number | null;
  /** Material/técnica (dados estruturados). */
  material: string;
  /** Tipo de obra (dados estruturados). */
  artform: string;
  description: string;
};

type ScanItem = {
  id: string;
  title: string;
  category: string;
  src: string;
  width: number;
  height: number;
  year: number | null;
};

/** Série zodiacal em bronze e cobre (nome do arquivo → signo). */
const ZODIAC_SIGNS: Record<string, string> = {
  aquario: "Aquário",
  aries: "Áries",
  cancer: "Câncer",
  capricornio: "Capricórnio",
  escorpiao: "Escorpião",
  gemeos: "Gêmeos",
  leao: "Leão",
  libra: "Libra",
  peixes: "Peixes",
  sagitario: "Sagitário",
  touro: "Touro",
  virgem: "Virgem",
};

/** Obras com título próprio conhecido (caminho → título). */
const NAMED_ARTWORKS: Record<string, string> = {
  "/modalidades/Concreto/concreto (5).JPG":
    "Vida — escultura em concreto na entrada de Sobradinho (DF)",
};

/**
 * Converte texto em trecho de URL sem acentos.
 */
function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Extrai o nome do arquivo sem extensão.
 */
function fileStem(src: string): string {
  const name = src.split("/").pop() ?? src;
  return name.replace(/\.[^.]+$/, "");
}

/**
 * Monta título, material e papel do artista a partir do arquivo e da modalidade.
 */
function describe(item: ScanItem, category: Category) {
  const stem = fileStem(item.src).toLowerCase();
  const number = stem.match(/\d+/)?.[0];
  const isDrawing = category.id === "desenho-e-pintura" && stem.includes("desenho");
  const noun = isDrawing ? "Desenho" : category.artworkNoun;
  const material = isDrawing ? "Desenho sobre papel" : category.material;
  const artform = isDrawing ? "Desenho" : category.artform;
  const role = category.artform === "Escultura" ? "escultor" : "artista plástico";

  const named = NAMED_ARTWORKS[item.src];
  if (named) return { title: named, slugBase: named, material, artform, role };

  const sign = ZODIAC_SIGNS[stem];
  if (sign) {
    const title = `${sign} — série zodiacal em bronze e cobre`;
    return { title, slugBase: `${sign} escultura em bronze e cobre`, material, artform, role };
  }
  if (stem === "zodiacal") {
    const title = "Série zodiacal em bronze e cobre";
    return { title, slugBase: title, material, artform, role };
  }

  const title = number ? `${noun} nº ${number}` : noun;
  return { title, slugBase: number ? `${noun} ${number}` : noun, material, artform, role };
}

/**
 * Converte os itens do JSON em obras com textos de SEO e slugs únicos.
 */
function buildArtworks(items: ScanItem[]): Artwork[] {
  const usedSlugs = new Map<string, number>();

  return items.map((item) => {
    const category =
      categories.find((c) => c.id === item.category) ?? categories[0];
    const { title, slugBase, material, artform, role } = describe(item, category);

    const base = slugify(slugBase);
    const seen = usedSlugs.get(base) ?? 0;
    usedSlugs.set(base, seen + 1);
    const slug = seen === 0 ? base : `${base}-${seen + 1}`;

    return {
      id: item.id,
      slug,
      title,
      alt: `${title} — obra de Emicles Nogueira Nobre, ${role} em Brasília (DF)`,
      category: category.id,
      src: item.src,
      width: item.width,
      height: item.height,
      year: item.year,
      material,
      artform,
      description: `${title}, obra de Emicles Nogueira Nobre (${material.toLowerCase()}). Integra a modalidade ${category.label} do acervo do artista, produzido em seu ateliê em Sobradinho, Brasília (DF).`,
    };
  });
}

/**
 * Catálogo principal: somente arquivos em public/modalidades/.
 */
export const artworks: Artwork[] = buildArtworks(scans as ScanItem[]);

/**
 * Filtra obras por categoria.
 */
export function getArtworksByCategory(category: CategoryId | "all"): Artwork[] {
  if (category === "all") return artworks;
  return artworks.filter((a) => a.category === category);
}

/**
 * Busca uma obra pelo id.
 */
export function getArtworkById(id: string): Artwork | undefined {
  return artworks.find((a) => a.id === id);
}

/**
 * Busca uma obra pelo slug da URL.
 */
export function getArtworkBySlug(slug: string): Artwork | undefined {
  return artworks.find((a) => a.slug === slug);
}

/** Capas por modalidade (geradas a partir das pastas). */
export const modalityCovers = modalityCoverMap as Record<CategoryId, string>;

/** Destaques de apoio — somente public/modalidades/. */
export const featured = {
  artist: "/modalidades/abertura/artista3.jpg",
  artistAlt: "/modalidades/abertura/nobreComEstatua.JPG",
  banner: "/modalidades/abertura/banner.JPG",
  communication: "/modalidades/abertura/comunicacao.png",
};

const CONTEMPORARY_TARGET = 60;

/**
 * Seleciona até 60 obras, equilibrando as modalidades.
 */
export function getContemporaryArtworks(limit = CONTEMPORARY_TARGET): Artwork[] {
  const byCategory = new Map<CategoryId, Artwork[]>();
  for (const artwork of artworks) {
    const list = byCategory.get(artwork.category) ?? [];
    list.push(artwork);
    byCategory.set(artwork.category, list);
  }

  const buckets = [...byCategory.values()];
  const selected: Artwork[] = [];
  let index = 0;

  while (selected.length < limit) {
    let added = false;
    for (const bucket of buckets) {
      if (index < bucket.length && selected.length < limit) {
        selected.push(bucket[index]);
        added = true;
      }
    }
    if (!added) break;
    index += 1;
  }

  return selected;
}
