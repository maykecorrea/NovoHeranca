import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import { TrackedCta } from '@/components/landing/tracked-cta';
import { SEO_GUIDES } from '@/lib/seo-guides';
import { ArrowRight, BookOpen, Clock, Sparkles } from 'lucide-react';

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br'
).replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Guias sobre Herança Digital, Avatar IA e Legado Familiar no Brasil',
  description:
    'Respostas claras e baseadas em fatos reais sobre herança digital no Brasil, Dead Man’s Switch, preservação da voz com IA, proteção de senhas/cripto e comparativo de aplicativos.',
  alternates: {
    canonical: '/guias',
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
    { '@type': 'ListItem', position: 2, name: 'Guias', item: `${siteUrl}/guias` },
  ],
};

export default function GuiasIndexPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <LandingHeader />

      <main className="flex-1 pt-24 pb-20">
        <section className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold text-primary">
              <BookOpen className="w-3.5 h-3.5" />
              Central de Conhecimento • Minha Herança Digital
            </span>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
              Guias práticos sobre herança digital e legado afetivo no Brasil
            </h1>
            <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
              Respostas diretas, transparentes e baseadas em fatos reais para ajudar você a
              preservar a voz, as histórias, as raízes familiares e o patrimônio de quem você ama.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEO_GUIDES.map((guide) => (
              <Link
                key={guide.slug}
                href={`/guias/${guide.slug}`}
                className="group rounded-3xl border border-border/70 bg-card/40 p-6 sm:p-7 flex flex-col justify-between gap-5 hover:border-primary/50 hover:bg-card/70 transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/25 text-primary font-semibold">
                      {guide.category}
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted-foreground">
                      <Clock className="w-3.5 h-3.5" />
                      {guide.readTime}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                    {guide.title}
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {guide.directAnswer}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  <span>Ler guia completo</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-primary/25 bg-card/50 p-8 sm:p-10 text-center space-y-4">
            <Sparkles className="w-7 h-7 text-amber-300 mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-bold">
              Pronto para começar o legado da sua família hoje?
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto">
              Experimente gratuitamente por 14 dias sem cartão de crédito — com Avatar Digital,
              Árvore Genealógica 3D e cofre criptografado AES-256.
            </p>
            <div className="pt-2">
              <TrackedCta
                href="/signup?plan=mensal"
                eventName="guides_index_cta"
                location="guides_index"
                className="rounded-xl px-7 font-semibold"
              >
                Começar 14 Dias Grátis
                <ArrowRight className="ml-2 h-4 w-4" />
              </TrackedCta>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
