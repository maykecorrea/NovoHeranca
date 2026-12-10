import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import { TrackedCta } from '@/components/landing/tracked-cta';
import { HomeFaqAccordion } from '@/components/landing/home-interactive-showcases';
import { SEO_GUIDES, getSeoGuideBySlug } from '@/lib/seo-guides';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Sparkles } from 'lucide-react';

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br'
).replace(/\/+$/, '');

export function generateStaticParams() {
  return SEO_GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const guide = getSeoGuideBySlug(params.slug);
  if (!guide) return {};
  return {
    title: guide.metaTitle,
    description: guide.description,
    keywords: guide.keywords,
    alternates: {
      canonical: `/guias/${guide.slug}`,
    },
    openGraph: {
      title: `${guide.metaTitle} | Minha Herança Digital`,
      description: guide.description,
      url: `${siteUrl}/guias/${guide.slug}`,
      type: 'article',
      publishedTime: guide.publishedAt,
      modifiedTime: guide.updatedAt,
      locale: 'pt_BR',
    },
  };
}

export default function GuiaArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const guide = getSeoGuideBySlug(params.slug);
  if (!guide) notFound();

  const otherGuides = SEO_GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: guide.title,
        description: guide.description,
        datePublished: guide.publishedAt,
        dateModified: guide.updatedAt,
        inLanguage: 'pt-BR',
        mainEntityOfPage: `${siteUrl}/guias/${guide.slug}`,
        author: {
          '@type': 'Organization',
          name: 'Minha Herança Digital',
          url: siteUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Minha Herança Digital',
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/icon-512.png`,
          },
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
          { '@type': 'ListItem', position: 2, name: 'Guias', item: `${siteUrl}/guias` },
          {
            '@type': 'ListItem',
            position: 3,
            name: guide.metaTitle,
            item: `${siteUrl}/guias/${guide.slug}`,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: guide.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <LandingHeader />

      <main className="flex-1 pt-24 pb-20">
        <article className="container mx-auto px-4 md:px-6 max-w-3xl space-y-10">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Link href="/guias" className="inline-flex items-center gap-1 hover:text-foreground">
              <ArrowLeft className="w-3.5 h-3.5" />
              Todos os guias
            </Link>
            <span>/</span>
            <span className="text-primary font-medium">{guide.category}</span>
          </div>

          {/* Header */}
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary font-semibold">
                {guide.category}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {guide.readTime}
              </span>
              <span>Atualizado em {guide.updatedAt.split('-').reverse().join('/')}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              {guide.title}
            </h1>
          </header>

          {/* Direct Answer Box (AEO / GEO Gold Standard) */}
          <section
            aria-label="Resumo direto"
            className="rounded-3xl border border-primary/35 bg-primary/[0.06] p-6 space-y-2"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Resposta Direta
            </span>
            <p className="text-sm sm:text-base text-foreground leading-relaxed font-medium">
              {guide.directAnswer}
            </p>
          </section>

          {/* Body Sections */}
          <div className="space-y-9">
            {guide.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-2xl font-bold tracking-tight">{section.heading}</h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base text-muted-foreground leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2.5 pt-1">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-foreground/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Optional Comparison Table */}
          {guide.comparisonTable && (
            <div className="overflow-x-auto rounded-2xl border border-border/70">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-muted/60 text-foreground">
                  <tr>
                    <th className="p-3.5 font-bold">Critério</th>
                    <th className="p-3.5 font-bold text-primary">Minha Herança Digital</th>
                    <th className="p-3.5 font-bold">Cofres Estrangeiros</th>
                    <th className="p-3.5 font-bold">Apps de Genealogia</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {guide.comparisonTable.map((row) => (
                    <tr key={row.criterion} className="bg-card/30">
                      <td className="p-3.5 font-semibold text-foreground">{row.criterion}</td>
                      <td className="p-3.5 font-medium text-emerald-500">{row.minhaHeranca}</td>
                      <td className="p-3.5 text-muted-foreground">{row.foreignVaults}</td>
                      <td className="p-3.5 text-muted-foreground">{row.genealogyApps}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* FAQs */}
          <section className="space-y-4 pt-2">
            <h2 className="text-2xl font-bold tracking-tight">Perguntas Frequentes</h2>
            <HomeFaqAccordion items={guide.faqs} />
          </section>

          {/* CTA Box */}
          <section className="rounded-3xl border border-primary/30 bg-card/60 p-7 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="text-xl font-bold">Experimente na prática por 14 dias grátis</h2>
              <p className="text-sm text-muted-foreground">
                Sem cartão de crédito. Crie seu Avatar Digital, sua Árvore 3D e proteja sua família.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 shrink-0">
              <TrackedCta
                href="/signup?plan=mensal"
                eventName={`guide_${guide.slug}_cta`}
                location="guide_article"
                size="default"
                className="rounded-xl font-semibold"
              >
                Começar Grátis
                <ArrowRight className="ml-1.5 w-4 h-4" />
              </TrackedCta>
              <Link
                href={guide.relatedPath.href}
                className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:bg-muted transition-colors"
              >
                {guide.relatedPath.label}
              </Link>
            </div>
          </section>

          {/* Related guides */}
          <section className="pt-4 border-t border-border/60 space-y-4">
            <h3 className="text-lg font-bold">Outros guias recomendados</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {otherGuides.map((og) => (
                <Link
                  key={og.slug}
                  href={`/guias/${og.slug}`}
                  className="rounded-2xl border border-border/70 bg-card/30 p-4 hover:border-primary/40 transition-colors space-y-2"
                >
                  <span className="text-[10px] font-semibold uppercase text-primary">
                    {og.category}
                  </span>
                  <div className="text-sm font-bold leading-snug line-clamp-3">{og.title}</div>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <LandingFooter />
    </div>
  );
}
