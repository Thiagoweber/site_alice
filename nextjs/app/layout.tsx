import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope, JetBrains_Mono } from "next/font/google";
import { SITE, legalServiceJsonLd, faqJsonLd } from "@/lib/site";
import "./globals.css";

// ============================================================================
// FONTES
// ----------------------------------------------------------------------------
// next/font carrega as fontes localmente (self-hosted), com tree-shaking
// automático e CSS variables. Isso melhora performance e Core Web Vitals.
// ============================================================================
const fontSerif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const fontSans = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

// ============================================================================
// METADATA (SEO)
// ----------------------------------------------------------------------------
// Tudo o que Google, redes sociais e WhatsApp leem para indexar e exibir
// o link do site. metadataBase resolve URLs absolutas para OG/Twitter cards.
// ============================================================================
export const metadata: Metadata = {
  metadataBase: new URL(SITE.seo.url),

  title: {
    default: `${SITE.brand.name} — ${SITE.brand.practice}`,
    template: `%s | ${SITE.brand.name}`,
  },
  description: `Advocacia dedicada ao ${SITE.brand.practice}. Divórcio, pensão alimentícia, guarda, inventário e planejamento sucessório com escuta, técnica e respeito. Atendimento presencial ou online.`,

  // Palavras-chave (peso pequeno no Google, mas ajudam Bing e ferramentas internas)
  keywords: [
    "advogada de família",
    "direito de família",
    "direito sucessório",
    "divórcio",
    "pensão alimentícia",
    "guarda compartilhada",
    "inventário extrajudicial",
    "planejamento sucessório",
    "união estável",
    "advogada divórcio",
    "advogada inventário",
    SITE.brand.lawyer,
    SITE.address.city,
  ],

  authors: [{ name: SITE.brand.lawyer }],
  creator: SITE.brand.lawyer,
  publisher: SITE.brand.name,

  // Robots — permite indexar, mas restringe snippet padrão
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },

  // Open Graph (Facebook, LinkedIn, WhatsApp)
  openGraph: {
    type: "website",
    locale: SITE.seo.locale,
    url: SITE.seo.url,
    siteName: SITE.brand.name,
    title: `${SITE.brand.name} — ${SITE.brand.practice}`,
    description: `Advocacia humanizada em ${SITE.brand.practice}. Divórcio, pensão, inventário e planejamento sucessório.`,
    images: [
      {
        url: SITE.seo.ogImage,
        width: 1200,
        height: 630,
        alt: `${SITE.brand.name} — ${SITE.brand.lawyer}`,
      },
    ],
  },

  // Twitter / X
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand.name} — ${SITE.brand.practice}`,
    description: `Advocacia em ${SITE.brand.practice}. Atendimento presencial ou online.`,
    images: [SITE.seo.ogImage],
    creator: SITE.seo.twitterHandle || undefined,
  },

  // Canonical
  alternates: {
    canonical: "/",
  },

  // Verificação (preencher após criar a conta no Search Console)
  // verification: {
  //   google: "seu-código-aqui",
  // },

  // PWA / Apple
  applicationName: SITE.brand.name,
  appleWebApp: {
    title: SITE.brand.short,
    capable: true,
    statusBarStyle: "default",
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-touch-icon.png",
  },

  category: "legal",
};

// Viewport separado (Next 14 recomendação)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#F6F0E6",
  colorScheme: "light",
};

// ============================================================================
// ROOT LAYOUT
// ============================================================================
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fontSerif.variable} ${fontSans.variable} ${fontMono.variable}`}>
      <body>
        {/* JSON-LD: LegalService + FAQPage — ajudam o Google a entender o negócio
            e podem gerar rich snippets (caixa de FAQ, painel local, etc.) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(legalServiceJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd()) }}
        />
        {children}
      </body>
    </html>
  );
}
