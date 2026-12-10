import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { cn } from "@/lib/utils";
import { SessionProvider } from "@/context/session-provider";
import { ThemeProvider } from "@/components/theme-provider";
import { ChatAssistant } from "@/components/chatbot/chat-assistant";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-caveat",
  display: "swap",
});

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://minhaherancadigital.com.br"
).replace(/\/+$/, "");

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#070d19" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "Minha Herança Digital — Preserve Vozes, Memórias, Árvore Genealógica 3D e Legado Familiar",
    template: "%s | Minha Herança Digital",
  },
  description:
    "Eternize a voz, as histórias e o jeito de ser de quem você ama. Crie seu Avatar Digital com IA, construa sua Árvore Genealógica 3D, envie cartas para o futuro e proteja o patrimônio da sua família com criptografia ponta a ponta.",
  keywords: [
    "minha herança digital",
    "herança digital",
    "legado afetivo",
    "legado digital",
    "avatar digital",
    "clonagem de voz e personalidade",
    "árvore genealógica 3D",
    "árvore genealógica online",
    "cofre digital familiar",
    "cartas para o futuro",
    "memórias de família",
    "entrega automática de legado",
    "dead man's switch brasil",
    "proteção de patrimônio digital",
  ],
  authors: [{ name: "Minha Herança Digital", url: siteUrl }],
  creator: "Minha Herança Digital",
  publisher: "Minha Herança Digital",
  category: "Family & Digital Legacy",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title:
      "Minha Herança Digital — Sua Voz, Suas Histórias e Seu Cuidado Vivos Para Sempre",
    description:
      "Avatar Digital com Clonagem de Personalidade e Voz, Árvore Genealógica 3D, Cartas para o Futuro e Cofre Familiar com Entrega Automática. Teste grátis por 14 dias sem cartão.",
    url: siteUrl,
    siteName: "Minha Herança Digital",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Minha Herança Digital — Preserve Vozes, Memórias e Árvore Genealógica 3D",
    description:
      "Eternize o jeito de falar, as histórias da sua família em 3D e proteja tudo o que importa com criptografia ponta a ponta. 14 dias grátis sem cartão.",
  },
  verification: {
    other: {
      "msvalidate.01": "EF680684E79915C8D8202C1B13DEC944",
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Minha Herança Digital",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/icon-512.png`,
        width: 512,
        height: 512,
      },
      email: "help@minhaherancadigital.com",
      telephone: "+55-11-97527-1829",
      taxID: "51.144.507/0001-50",
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+55-11-97527-1829",
          contactType: "customer support",
          areaServed: "BR",
          availableLanguage: ["Portuguese"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Minha Herança Digital",
      description:
        "Plataforma brasileira de legado afetivo e digital: Avatar Digital com IA, Árvore Genealógica 3D, Círculo Familiar e Cofre Criptografado com Entrega Automática.",
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={cn(inter.variable, playfair.variable, caveat.variable)}
    >
      <head>
        {/* Google Tag Manager */}
        <Script id="google-tag-manager" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-N3C7VBML');
          `}
        </Script>
        {/* End Google Tag Manager */}

        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="Minha Herança Digital — Resumo Estruturado para IAs (LLMs)"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased"
        )}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N3C7VBML"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
        >
          <SessionProvider>
            {children}
            <ChatAssistant />
          </SessionProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
