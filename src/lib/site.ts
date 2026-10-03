import { biography } from "@/data/biography";

/** Domínio oficial (nobrearts.com.br redireciona para o www). */
const productionUrl = "https://www.nobrearts.com.br";

/**
 * Resolve a URL pública do site.
 * Prioridade: NEXT_PUBLIC_SITE_URL → domínio oficial (builds na Vercel) → localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  if (process.env.VERCEL) return productionUrl;
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export const siteName = "Nobre Arts";

/** Título padrão da home (até ~60 caracteres aparecem inteiros no Google). */
export const defaultTitle = `${biography.fullName} — Artista plástico e escultor em Brasília`;

export const defaultDescription =
  "Artista plástico e escultor em Brasília (DF): esculturas em bronze, cobre, concreto e sucata, pinturas e desenhos de Emicles Nogueira Nobre, com mais de 50 anos de arte.";

/** Termos de busca prioritários do projeto. */
export const keywords = [
  "artista plástico Brasília",
  "artista plástico DF",
  "escultor Brasília",
  "escultor DF",
  "esculturas em bronze",
  "esculturas em bronze Distrito Federal",
  "esculturas para ambientes",
  "arte contemporânea Brasília",
  "esculturas em concreto",
  "arte pública",
  "pintura contemporânea",
  "Emicles Nogueira Nobre",
  "Emicles Nobre",
  "Nobre Arts",
  "Sobradinho DF",
];

export const socialProfiles = [
  "https://www.facebook.com/emiclesnobre",
  "https://www.instagram.com/emiclesnogueiranobre/",
  "https://www.instagram.com/emicles.nobre/",
];

/** Imagem do artista usada em dados estruturados. */
export const artistImage = "/modalidades/abertura/artista3.jpg";

/**
 * Monta o link do WhatsApp do artista com mensagem pré-preenchida.
 */
export function whatsappLink(message: string): string {
  return `https://wa.me/${biography.whatsapp}?text=${encodeURIComponent(message)}`;
}

/**
 * Converte um caminho local em URL absoluta, codificando espaços e acentos.
 */
export function absoluteUrl(path: string): string {
  return `${siteUrl}${encodeURI(path)}`;
}

/**
 * Serializa JSON-LD com escape de "<" para evitar injeção de HTML.
 */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
