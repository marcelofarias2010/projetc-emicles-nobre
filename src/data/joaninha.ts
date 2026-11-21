/**
 * Homenagem a Joaninha: cordel poético e ilustrações em estilo de literatura de cordel.
 */

export type CordelStanza = {
  id: string;
  lines: string[];
};

export type CordelImage = {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  title: string;
};

export const joaninha = {
  fullName: "Joana Nogueira Nobre Sardinha",
  shortName: "Joaninha",
  birthdayLabel: "12 de maio de 2027",
  ageAtTribute: 112,
  path: "/joaninha",
  title: "Joaninha, a Mãe de Fé e de Luz",
  subtitle: "Cordel poético em homenagem a Joana Nogueira Sardinha",
  author: "Emicles Nobre",
  heroImage: "/cordel/cordel1.jpeg",
  inviteImage: "/cordel/cordel1.jpeg",
  seoDescription:
    "Cordel e ilustrações de Emicles Nogueira Nobre em homenagem a Joaninha (Joana Nogueira Sardinha), mãe franciscana que completa 112 anos em 12 de maio de 2027.",
  intro:
    "Emicles Nogueira Nobre dedicou à mãe, Joana Nogueira Sardinha — a Joaninha —, um cordel de fé e memória. Nas imagens em estilo de xilogravura, a vida dela se encontra com a devoção a São Francisco: trabalho, maternidade, superação e amor ao próximo.",
  inviteEyebrow: "Homenagem",
  inviteTitle: "Conheça a Joaninha",
  inviteLead:
    "Cordel e imagens em homenagem aos 112 anos de Joana Nogueira Sardinha, mãe do artista e devota de São Francisco.",
  inviteCta: "Conhecer a Joaninha",
  galleryTitle: "Ilustrações em estilo cordel",
  galleryLead:
    "Trinta e quatro imagens criadas pelo artista para celebrar a fé, a vida e o aniversário de Joaninha.",
} as const;

/** Sextilhas do cordel, na ordem do texto original. */
export const joaninhaStanzas: CordelStanza[] = [
  {
    id: "s01",
    lines: [
      "Vou cantar num cordel",
      "Com amor e com carinho",
      "a vida de uma mulher",
      "que é flor do meu caminho",
      "Joana Nogueira Sardinha",
      "é luz, é fé, é ninho.",
    ],
  },
  {
    id: "s02",
    lines: [
      "Nasceu na terra de Iracema",
      "e de José de Alencar",
      "deles herdou o dom",
      "de sonhar e poetar",
      "o gosto pela poesia",
      "que não cansa de encantar.",
    ],
  },
  {
    id: "s03",
    lines: [
      "Joana, cearense de Crato",
      "filha de camponeses",
      "de pai e mãe tão simples",
      "humildes, bons, corteses",
      "que na lavoura labutavam",
      "de sol a sol, sem revezes.",
    ],
  },
  {
    id: "s04",
    lines: [
      "Trabalhavam no roçado",
      "pra família sustentar",
      "com suor no rosto aflito",
      "sem nunca se cansar",
      "era o pão de cada dia",
      "que vinham a plantar.",
    ],
  },
  {
    id: "s05",
    lines: [
      "Joana, desde menina",
      "aprendeu a trabalhar",
      "no pesado, no roçado",
      "ajudando a semear",
      "não teve tempo pra escola",
      "o estudo foi labutar.",
    ],
  },
  {
    id: "s06",
    lines: [
      "Aos quatorze anos, flor",
      "arranjou um namorado",
      "logo casou, formou lar",
      "com amor abençoado",
      "cinco filhos lhe nasceram",
      "desse amor sagrado.",
    ],
  },
  {
    id: "s07",
    lines: [
      "Mas o destino, traiçoeiro",
      "veio e lhe pregou peça",
      "levou seu bem-amado",
      "sua alma, sua cabeça",
      "ficou a dor, a tristeza",
      "e o pranto que não cessa.",
    ],
  },
  {
    id: "s08",
    lines: [
      "Marido de fé casada",
      "companheiro de valor",
      "partiu e deixou saudade",
      "deixou o peito com dor",
      "cinco filhos pra criar",
      "sem saber do amanhã, Senhor.",
    ],
  },
  {
    id: "s09",
    lines: [
      "Pairava a incerteza",
      "do que iria acontecer",
      "como criar cinco filhos",
      "sem ter o que comer?",
      "mas Joana era forte",
      "não pensava em esmorecer.",
    ],
  },
  {
    id: "s10",
    lines: [
      "Fez-se então costureira",
      "ofício de profissão",
      "costurava noite e dia",
      "com agulha na mão",
      "pra garantir o sustento",
      "da família, do seu pão.",
    ],
  },
  {
    id: "s11",
    lines: [
      "Viúva, jovem e bonita",
      "Deus lhe deu outro amor",
      "sem querer... querendo, sim",
      "veio um novo esplendor",
      "casou-se a segunda vez",
      "com a bênção do Senhor.",
    ],
  },
  {
    id: "s12",
    lines: [
      "Desse amor nasceram três",
      "três anjos, três paixões",
      "somando com os cinco",
      "formou oito corações",
      "oito amores, oito vidas",
      "oito lindas orações.",
    ],
  },
  {
    id: "s13",
    lines: [
      "Era um time de oito",
      "oito filhos pra amar",
      "oito bênçãos do céu",
      "pra vida abrilhantar",
      "com um único propósito:",
      "criar, educar, amar.",
    ],
  },
  {
    id: "s14",
    lines: [
      "Feliz era Joaninha",
      "só queria ser feliz",
      "criar seus filhos queridos",
      "como a flor cria a raiz",
      "era mãe, era rainha",
      "era o sol do seu país.",
    ],
  },
  {
    id: "s15",
    lines: [
      "Mas o infortúnio voltou",
      "bateu de novo em sua porta",
      "levou o segundo marido",
      "de forma trágica, morta",
      "deixou Joana sem saber",
      "o que fazer, tão absorta.",
    ],
  },
  {
    id: "s16",
    lines: [
      "Dúvidas, muitas dúvidas",
      "tomaram conta do seu ser",
      "o não saber... Como fazer?",
      "Pra onde ir? O que comer?",
      "era noite sem estrela",
      "sem luz pra amanhecer.",
    ],
  },
  {
    id: "s17",
    lines: [
      "Mas Deus sabe de tudo",
      "Deus não desampara, não",
      "preparou sua filha Joana",
      "pra cumprir sua missão",
      "gerenciar o destino",
      "dos filhos, com o coração.",
    ],
  },
  {
    id: "s18",
    lines: [
      "E garantiu o sucesso",
      "de todos, com louvor",
      "formou duas professoras",
      "com saber e com amor",
      "uma contabilista fina",
      "e homens de valor.",
    ],
  },
  {
    id: "s19",
    lines: [
      "Homens comerciantes",
      "trabalhadores do bem",
      "todos filhos de Joana",
      "criados sem desdém",
      "com amor, com luta e fé",
      "como só mãe sabe, amém.",
    ],
  },
  {
    id: "s20",
    lines: [
      "Daí pra frente, tudo mudou",
      "a fé virou gratidão",
      "amor ao próximo, sim",
      "segundo a religião",
      "ensinamento de Cristo",
      "que mora no coração.",
    ],
  },
  {
    id: "s21",
    lines: [
      "Deus sempre em primeiro lugar",
      "ela se inspirou em São Francisco",
      "o mestre protetor dos pobres",
      "seu exemplo, seu aprisco",
      "imagino que a história dele",
      "tem a ver com a dela, nisso.",
    ],
  },
  {
    id: "s22",
    lines: [
      "Proteger os necessitados",
      "e amar a natureza",
      "era sua devoção",
      "sua fé, sua pureza",
      "Joana, mulher franciscana",
      "de amor e de beleza.",
    ],
  },
  {
    id: "s23",
    lines: [
      "Joana Nogueira Nobre Sardinha",
      "mulher, mãe franciscana",
      "da Ordem Terceira, sim",
      "no comando, soberana",
      "da fé e da prosperidade",
      "sua vida é bacana.",
    ],
  },
  {
    id: "s24",
    lines: [
      "Cento e onze anos de vida",
      "intensa, de puro amor",
      "completa cento e doze",
      "no dia doze, com louvor",
      "de maio de vinte e sete",
      "um feito de esplendor.",
    ],
  },
  {
    id: "s25",
    lines: [
      "Honrada homenagem",
      "ao Dia das Mães, com fé",
      "querida por toda a família",
      "filhos, netos, como é",
      "e bisnetos, celebração",
      "impecável, como se vê.",
    ],
  },
  {
    id: "s26",
    lines: [
      "Afinal, cento e doze anos",
      "poucos podem comemorar",
      "no planeta Terra, aqui",
      "poucos chegam a contar",
      "é uma vida de santa",
      "que veio pra abençoar.",
    ],
  },
  {
    id: "s27",
    lines: [
      "Amo você, vovó",
      "mãe Joana, Joaninha",
      "como assim eu lhe chamo",
      "minha flor, minha rainha",
      "és a mais linda, mais querida",
      "minha santa mãezinha.",
    ],
  },
];

const IMAGE_META: Record<number, { title: string; alt: string }> = {
  1: {
    title: "Joaninha e São Francisco",
    alt: "Joaninha em oração diante da imagem de São Francisco — ilustração em estilo cordel de Emicles Nogueira Nobre",
  },
  8: {
    title: "Joaninha e São Francisco na ciranda",
    alt: "Joaninha e São Francisco sobre uma ciranda de fiéis — ilustração em estilo cordel de Emicles Nogueira Nobre",
  },
  15: {
    title: "112 anos da Joaninha",
    alt: "Celebração dos 112 anos da Joaninha com bolo e família — ilustração em estilo cordel de Emicles Nogueira Nobre",
  },
  25: {
    title: "Joaninha franciscana",
    alt: "Joaninha em hábito franciscano entre animais — ilustração em estilo cordel de Emicles Nogueira Nobre",
  },
  34: {
    title: "Joaninha coroada com São Francisco",
    alt: "Joaninha coroada e São Francisco em gesto protetor — ilustração em estilo cordel de Emicles Nogueira Nobre",
  },
};

const IMAGE_SIZES: Record<number, [number, number]> = {
  1: [1599, 1066],
  2: [1066, 1599],
  3: [1600, 1600],
  4: [1599, 1066],
  5: [1066, 1599],
  6: [1019, 1600],
  7: [1599, 1066],
  8: [1600, 1600],
  9: [1599, 1066],
  10: [1600, 1600],
  11: [1019, 1600],
  12: [1066, 1599],
  13: [1600, 1600],
  14: [488, 1296],
  15: [1019, 1600],
  16: [1019, 1600],
  17: [1019, 1600],
  18: [1599, 1066],
  19: [1599, 1066],
  20: [1066, 1599],
  21: [1599, 1066],
  22: [1600, 1600],
  23: [1066, 1599],
  24: [1599, 1066],
  25: [1019, 1600],
  26: [1599, 1066],
  27: [1599, 1066],
  28: [1066, 1599],
  29: [1019, 1600],
  30: [1207, 1600],
  31: [1066, 1599],
  32: [1019, 1600],
  33: [1019, 1600],
  34: [1600, 1600],
};

/**
 * Monta o catálogo das ilustrações do cordel.
 */
function buildJoaninhaImages(): CordelImage[] {
  return Object.entries(IMAGE_SIZES).map(([key, [width, height]]) => {
    const n = Number(key);
    const meta = IMAGE_META[n] ?? {
      title: `Ilustração cordel ${n}`,
      alt: `Joaninha — ilustração em estilo cordel de Emicles Nogueira Nobre (${n})`,
    };
    return {
      id: `cordel-${n}`,
      src: `/cordel/cordel${n}.jpeg`,
      width,
      height,
      title: meta.title,
      alt: meta.alt,
    };
  });
}

export const joaninhaImages = buildJoaninhaImages();
