import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { ConsentDefaultsScript } from "@/components/consent/ConsentDefaultsScript";
import { ConsentRoot } from "@/components/consent/ConsentRoot";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { biography } from "@/data/biography";
import { defaultOgImage } from "@/lib/seo";
import {
  absoluteUrl,
  artistImage,
  defaultDescription,
  defaultTitle,
  keywords,
  siteName,
  siteUrl,
  socialProfiles,
} from "@/lib/site";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: defaultTitle,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  applicationName: siteName,
  keywords,
  authors: [{ name: biography.fullName }],
  creator: biography.fullName,
  publisher: siteName,
  category: "arte",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [defaultOgImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

const personId = `${siteUrl}/#artista`;

/** Dados estruturados do site e do artista (schema.org). */
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: siteUrl,
      name: siteName,
      alternateName: biography.fullName,
      description: defaultDescription,
      inLanguage: "pt-BR",
      publisher: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: biography.fullName,
      alternateName: [biography.shortName, "Nobre"],
      url: siteUrl,
      image: absoluteUrl(artistImage),
      jobTitle: "Artista plástico e escultor",
      description: biography.footerBlurb,
      email: `mailto:${biography.email}`,
      birthPlace: {
        "@type": "Place",
        name: biography.birthplace,
      },
      homeLocation: {
        "@type": "Place",
        name: "Sobradinho, Brasília (DF)",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Brasília",
          addressRegion: "DF",
          addressCountry: "BR",
        },
      },
      knowsAbout: [
        "Escultura",
        "Escultura em bronze",
        "Escultura em concreto",
        "Escultura em sucata",
        "Pintura",
        "Desenho",
        "Arte contemporânea",
        "Arte pública",
      ],
      sameAs: socialProfiles,
    },
  ],
};

/**
 * Layout raiz: Consent Mode defaults → app com analytics condicionais ao consentimento.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${body.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased">
        <ConsentDefaultsScript />
        <ConsentRoot>
          <JsonLd data={siteJsonLd} />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </ConsentRoot>
      </body>
    </html>
  );
}
