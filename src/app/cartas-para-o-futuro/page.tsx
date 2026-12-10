import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import { TrackedCta } from '@/components/landing/tracked-cta';
import { HomeFaqAccordion } from '@/components/landing/home-interactive-showcases';
import {
  ArrowRight,
  CalendarHeart,
  Clock,
  FileKey2,
  Heart,
  Lock,
  ShieldCheck,
  Video,
} from 'lucide-react';

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br'
).replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Cartas e Vídeos para o Futuro — Entrega Automática Segura no Brasil',
  description:
    'Deixe cartas, vídeos e áudios agendados para os 18 anos dos filhos, casamento ou datas especiais, com entrega automática por inatividade (Dead Man’s Switch) e criptografia AES-256.',
  keywords: [
    'cartas para o futuro',
    'enviar mensagem agendada para filhos',
    'vídeo para aniversário de 18 anos',
    "dead man's switch brasil",
    'entrega automática após falecimento',
  ],
  alternates: {
    canonical: '/cartas-para-o-futuro',
  },
};

const LETTERS_FAQS = [
  {
    question: 'Posso agendar uma carta ou vídeo para uma data exata no futuro?',
    answer:
      'Sim! No módulo de Agendamentos você escolhe o dia exato — como o aniversário de 18 anos do seu filho, um aniversário de casamento ou uma formatura — e sua mensagem será entregue automaticamente.',
  },
  {
    question: 'E se eu quiser que certas mensagens só sejam entregues se eu partir?',
    answer:
      'Para isso existe nosso protocolo inteligente de Entrega por Inatividade (Dead Man’s Switch): você define seu intervalo de check-in (7 a 90 dias) e o sistema só libera as entregas após múltiplos alertas e confirmação segura.',
  },
  {
    question: 'Quem recebe precisa ter conta paga no site?',
    answer:
      'Não. Cada herdeiro recebe um link exclusivo e seguro por e-mail com acesso permanente às cartas, vídeos e documentos que você separou especificamente para ele.',
  },
];

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Início', item: `${siteUrl}/` },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Cartas para o Futuro',
          item: `${siteUrl}/cartas-para-o-futuro`,
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: LETTERS_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function CartasParaOFuturoPillarPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingHeader />

      <main className="flex-1 pt-24 pb-20">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 max-w-4xl py-10 md:py-16 text-center space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/10 px-4 py-1 text-xs font-semibold text-amber-400">
            <CalendarHeart className="w-3.5 h-3.5" />
            Cartas para o Futuro &amp; Entrega Automática
          </span>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Esteja presente nos dias mais importantes de quem você ama — hoje e no futuro.
          </h1>
          <p className="text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Escreva cartas, grave vídeos com a sua voz e organize orientações essenciais para
            serem entregues em datas marcantes ou automaticamente quando sua família mais precisar.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <TrackedCta
              href="/signup?plan=mensal"
              eventName="letters_pillar_hero_cta"
              location="letters_pillar"
              className="rounded-xl px-7 font-semibold"
            >
              Escrever Minha Primeira Carta Grátis
              <ArrowRight className="ml-2 h-4 w-4" />
            </TrackedCta>
            <Link
              href="/guias/como-funciona-dead-mans-switch-entrega-automatica"
              className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:bg-muted transition-colors"
            >
              Como funciona o Dead Man&apos;s Switch
            </Link>
          </div>
        </section>

        {/* Milestones */}
        <section className="w-full py-16 border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center mb-10">
              Momentos em que uma mensagem sua muda tudo
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: CalendarHeart,
                  title: 'Aniversário de 18 Anos',
                  desc: 'Um vídeo cheio de orgulho e conselhos gravado hoje para abrir quando seu filho entrar na vida adulta.',
                },
                {
                  icon: Heart,
                  title: 'Dia do Casamento',
                  desc: 'Uma carta escrita com calma abençoando a nova família nos momentos em que o coração mais aperta de saudade.',
                },
                {
                  icon: Video,
                  title: 'Gravação Direta no App',
                  desc: 'Grave vídeos ou áudios diretamente pelo navegador ou celular sem precisar instalar programas complicados.',
                },
                {
                  icon: FileKey2,
                  title: 'Paz Prática e Documentos',
                  desc: 'Combine afeto com cuidado: deixe seguros, contas e documentos organizados em cofre criptografado AES-256.',
                },
              ].map((m) => {
                const Icon = m.icon;
                return (
                  <div
                    key={m.title}
                    className="rounded-2xl border border-border/70 bg-background/70 p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base">{m.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Safety strip */}
        <section className="container mx-auto px-4 md:px-6 max-w-4xl py-14">
          <div className="rounded-3xl border border-primary/25 bg-card/50 p-7 sm:p-9 grid sm:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <Clock className="w-6 h-6 text-primary mx-auto" />
              <h3 className="font-bold text-sm">Check-in Flexível</h3>
              <p className="text-xs text-muted-foreground">
                Você escolhe ciclos de 7 a 90 dias + 15 dias extras de confirmação.
              </p>
            </div>
            <div className="space-y-2">
              <Lock className="w-6 h-6 text-primary mx-auto" />
              <h3 className="font-bold text-sm">Criptografia AES-256</h3>
              <p className="text-xs text-muted-foreground">
                Privacidade Zero-Knowledge: só você e o destinatário têm acesso.
              </p>
            </div>
            <div className="space-y-2">
              <ShieldCheck className="w-6 h-6 text-primary mx-auto" />
              <h3 className="font-bold text-sm">Conformidade LGPD</h3>
              <p className="text-xs text-muted-foreground">
                Edite, adicione ou exclua suas cartas e vídeos a qualquer instante.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-4 md:px-6 max-w-3xl py-6 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-black text-center">
            Perguntas Frequentes
          </h2>
          <HomeFaqAccordion items={LETTERS_FAQS} />
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
