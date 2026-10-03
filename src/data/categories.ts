/**
 * Modalidades oficiais — pastas em public/modalidades/.
 * (carrousel/, abertura/ e mosaico/ são apoio visual, não filtros da galeria.)
 */
export type CategoryId =
  | "bronze-e-cobre"
  | "concreto"
  | "desenho-e-pintura"
  | "escultura"
  | "sucata";

export type Category = {
  id: CategoryId;
  label: string;
  /** Nome da pasta em public/modalidades/ */
  folder: string;
  description: string;
  /** Título da página da modalidade (title e h1). */
  seoTitle: string;
  /** Meta description da página da modalidade. */
  seoDescription: string;
  /** Texto introdutório visível na página da modalidade. */
  intro: string;
  /** Nome genérico de cada obra (ex.: "Escultura em bronze e cobre"). */
  artworkNoun: string;
  /** Material/técnica para dados estruturados. */
  material: string;
  /** Tipo de obra para dados estruturados (schema.org artform). */
  artform: string;
};

export const categories: Category[] = [
  {
    id: "bronze-e-cobre",
    folder: "Bronze_e_Cobre",
    label: "Bronze e Cobre",
    description: "Esculturas, relevos e a série zodiacal em bronze e cobre.",
    seoTitle: "Esculturas em bronze e cobre em Brasília (DF)",
    seoDescription:
      "Esculturas e relevos em bronze e cobre de Emicles Nogueira Nobre, escultor em Brasília (DF). Inclui a série zodiacal. Peças para coleções e ambientes.",
    intro:
      "Esculturas, relevos e a série zodiacal em bronze e cobre, criados por Emicles Nogueira Nobre em seu ateliê no Distrito Federal. Peças de metal que dialogam com a arquitetura de Brasília e valorizam coleções particulares, escritórios e ambientes residenciais.",
    artworkNoun: "Escultura em bronze e cobre",
    material: "Bronze e cobre",
    artform: "Escultura",
  },
  {
    id: "concreto",
    folder: "Concreto",
    label: "Concreto",
    description: "Formas e relevos trabalhados em concreto.",
    seoTitle: "Esculturas em concreto e arte pública no DF",
    seoDescription:
      "Esculturas monumentais, relevos e arte pública em concreto de Emicles Nogueira Nobre, autor da escultura Vida, de 12 metros, na entrada de Sobradinho (DF).",
    intro:
      "Formas, relevos e esculturas monumentais em concreto. Emicles Nogueira Nobre é autor da escultura Vida, com 12 metros de ferro e concreto, na entrada de Sobradinho (DF), e de centenas de metros quadrados de arte em concreto para espaços públicos e privados.",
    artworkNoun: "Escultura em concreto",
    material: "Concreto",
    artform: "Escultura",
  },
  {
    id: "desenho-e-pintura",
    folder: "Desenho_e_Pintura",
    label: "Desenho e Pintura",
    description: "Desenhos, grafites, telas e composições em pintura.",
    seoTitle: "Pinturas e desenhos — arte contemporânea em Brasília",
    seoDescription:
      "Pinturas a óleo e acrílico, aquarelas e desenhos de Emicles Nogueira Nobre, artista plástico em Brasília (DF). Arte contemporânea para coleções e decoração.",
    intro:
      "Telas a óleo e acrílico, aquarelas, desenhos e estudos do artista plástico Emicles Nogueira Nobre. Uma produção de mais de cinco décadas, exposta em Brasília, no Nordeste e no exterior, que hoje segue em pesquisa contemporânea no ateliê em Sobradinho (DF).",
    artworkNoun: "Pintura",
    material: "Óleo, acrílico e técnica mista",
    artform: "Pintura",
  },
  {
    id: "escultura",
    folder: "Escultura",
    label: "Escultura",
    description: "Esculturas e formas em volume, incluindo argila.",
    seoTitle: "Esculturas em argila e volume — escultor em Brasília",
    seoDescription:
      "Esculturas em argila, ferro e técnica mista de Emicles Nogueira Nobre, escultor em Brasília (DF). Obras para coleções, jardins e ambientes internos.",
    intro:
      "Esculturas e formas em volume — argila, ferro e técnica mista — do escultor Emicles Nogueira Nobre. De peças de mesa a obras de quatro e cinco metros, a produção atende coleções, jardins, áreas externas e ambientes internos.",
    artworkNoun: "Escultura",
    material: "Argila e técnica mista",
    artform: "Escultura",
  },
  {
    id: "sucata",
    folder: "Sucata",
    label: "Sucata",
    description: "Esculturas e montagens em metal reciclado.",
    seoTitle: "Esculturas em sucata e metal reciclado no DF",
    seoDescription:
      "Esculturas e montagens em sucata e metal reciclado de Emicles Nogueira Nobre, artista plástico em Brasília (DF). Arte sustentável e contemporânea.",
    intro:
      "Esculturas e montagens em sucata e metal reciclado. Desde a exposição no Museu do Lixo (SLU), em 1995, Emicles Nogueira Nobre transforma peças descartadas em arte contemporânea com mensagem ecológica.",
    artworkNoun: "Escultura em sucata",
    material: "Sucata e metal reciclado",
    artform: "Escultura",
  },
];

/**
 * Retorna o rótulo de uma categoria a partir do id.
 */
export function getCategoryLabel(id: CategoryId): string {
  return categories.find((c) => c.id === id)?.label ?? id;
}

/**
 * Busca uma categoria pelo id.
 */
export function getCategoryById(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}
