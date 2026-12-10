import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { HomeLocaleProvider } from "@/context/home-locale-context";
import { HomePageContent } from "@/components/landing/home-page-content";
import {
  detectLocaleFromHeaders,
  LOCALE_COOKIE_NAME,
  LOCALE_META,
  type SupportedLocale,
} from "@/lib/i18n/geo-locale";
import { HOME_TRANSLATIONS } from "@/lib/i18n/home-translations";

export const dynamic = "force-dynamic";

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://minhaherancadigital.com.br"
).replace(/\/+$/, "");

interface LandingPageProps {
  searchParams?: { lang?: string | string[] };
}

function getQueryLang(searchParams?: {
  lang?: string | string[];
}): string | null {
  const raw = searchParams?.lang;
  if (typeof raw === "string") return raw;
  if (Array.isArray(raw) && raw.length > 0) return raw[0];
  return null;
}

export async function generateMetadata({
  searchParams,
}: LandingPageProps): Promise<Metadata> {
  const headersList = headers();
  const cookieStore = cookies();
  const detected = await detectLocaleFromHeaders(headersList, {
    queryLang: getQueryLang(searchParams),
    cookieLang: cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? null,
  });
  const t = HOME_TRANSLATIONS[detected.locale];
  const meta = LOCALE_META[detected.locale];

  return {
    title: t.meta.title,
    description: t.meta.description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: t.meta.title,
      description: t.meta.description,
      url: siteUrl,
      siteName: "Minha Herança Digital",
      locale: meta.ogLocale,
      type: "website",
    },
  };
}

function buildHomeJsonLd(locale: SupportedLocale) {
  const t = HOME_TRANSLATIONS[locale];
  const meta = LOCALE_META[locale];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: "Minha Herança Digital",
        applicationCategory: "LifestyleApplication",
        operatingSystem: "Web",
        url: siteUrl,
        inLanguage: meta.htmlLang,
        description: t.meta.description,
        offers: [
          {
            "@type": "Offer",
            name: t.plans.items[0].displayName,
            price: "0",
            priceCurrency: "BRL",
          },
          {
            "@type": "Offer",
            name: t.plans.items[1].displayName,
            price: "24.90",
            priceCurrency: "BRL",
          },
          {
            "@type": "Offer",
            name: t.plans.items[2].displayName,
            price: "209.30",
            priceCurrency: "BRL",
          },
        ],
      },
      {
        "@type": "VideoObject",
        name: t.howItWorks.title,
        description: t.howItWorks.videoCaption,
        thumbnailUrl: `${siteUrl}/img/hero-legado.jpg`,
        uploadDate: "2026-06-01T00:00:00-03:00",
        contentUrl: `${siteUrl}/videos/video1.mp4`,
        inLanguage: meta.htmlLang,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
      {
        "@type": "HowTo",
        name: t.howItWorks.title,
        description: t.howItWorks.subtitle,
        step: t.howItWorks.steps.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.desc,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };
}

export default async function LandingPage({ searchParams }: LandingPageProps) {
  const headersList = headers();
  const cookieStore = cookies();

  const detected = await detectLocaleFromHeaders(headersList, {
    queryLang: getQueryLang(searchParams),
    cookieLang: cookieStore.get(LOCALE_COOKIE_NAME)?.value ?? null,
  });

  const homeJsonLd = buildHomeJsonLd(detected.locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomeLocaleProvider
        initialLocale={detected.locale}
        initialCountry={detected.country}
        initialSource={detected.source}
        initialIpDetected={detected.ipDetected}
      >
        <HomePageContent />
      </HomeLocaleProvider>
    </>
  );
}
