import type { Metadata } from 'next';
import Link from 'next/link';
import { LandingHeader } from '@/components/landing/header';
import { LandingFooter } from '@/components/landing/footer';
import { TrackedCta } from '@/components/landing/tracked-cta';
import {
  AvatarDigitalPreview,
  HomeFaqAccordion,
} from '@/components/landing/home-interactive-showcases';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  HeartHandshake,
  MessageCircle,
  Mic,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br'
).replace(/\/+$/, '');

export const metadata: Metadata = {
  title: 'Avatar Digital com IA — Clonagem de Personalidade e Voz no Brasil',
  description:
    'Crie um Avatar Digital fiel com entrevista fluida por IA (Groq) e clonagem biométrica de voz (ElevenLabs). Preserve o jeito de falar, bordões, conselhos e o timbre real de quem você ama no painel e WhatsApp.',
  keywords: [
    'avatar digital ia brasil',
    'clonagem de voz e personalidade',
    'clonar voz de ente querido',
    'avatar digital póstumo',
    'preservar voz dos pais com ia',
    'chatbot personalidade familiar',
  ],
  alternates: {
    canonical: '/avatar-digital',
  },
};

const AVATAR_FAQS = [
  {
    question: 'Como a IA aprende o jeito real da pessoa falar?',
    answer:
      'No Estúdio de Avatar Digital você conversa livremente (por texto ou microfone via Whisper) com a IA Groq. Conforme a conversa flui, o sistema preenche 9 dimensões reais: apelidos, tom emocional, gírias, bordões, opiniões, valores de vida, frases marcantes e memórias biográficas.',
  },
  {
    question: 'Preciso de horas de áudio para clonar a voz?',
    answer:
      'Não! Com amostras limpas e curtas de voz (áudios gravados em vida ou mensagens de voz já existentes), nossa integração com ElevenLabs recria o timbre e a cadência natural da voz em português.',
  },
  {
    question: 'O Avatar Digital funciona no WhatsApp?',
    answer:
      'Sim. Além do Chat com Avatares e Baú Biográfico dentro da plataforma, você pode conectar o WhatsApp (Cloud API ou Evolution API) definindo exatamente quais números da família têm permissão para conversar.',
  },
  {
    question: 'Posso criar meu próprio Avatar Digital ainda em vida?',
    answer:
      'Sim — esse é inclusive o uso mais bonito. Muitos pais e avós criam seu "Legado em Vida", respondendo à entrevista com a própria voz para deixar conselhos e histórias eternizados para filhos e netos.',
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
          name: 'Avatar Digital',
          item: `${siteUrl}/avatar-digital`,
        },
      ],
    },
    {
      '@type': 'HowTo',
      name: 'Como criar um Avatar Digital com personalidade e voz no Minha Herança Digital',
      description:
        'Passo a passo simples para eternizar o jeito de falar, os conselhos e a voz de quem você ama.',
      step: [
        {
          '@type': 'HowToStep',
          position: 1,
          name: 'Defina identidade e propósito',
          text: 'Escolha nome carinhoso, foto, parentesco e se o avatar será criado em vida ou em memória.',
        },
        {
          '@type': 'HowToStep',
          position: 2,
          name: 'Converse com a IA para preencher os 9 pilares',
          text: 'Bata um papo fluido por texto ou voz com nossa IA Groq enquanto os 9 traços de personalidade são preenchidos automaticamente.',
        },
        {
          '@type': 'HowToStep',
          position: 3,
          name: 'Clone a voz biométrica e teste no laboratório',
          text: 'Envie ou grave um áudio curto para síntese neural ElevenLabs, teste respostas no Laboratório de Teste e ative o WhatsApp familiar.',
        },
      ],
    },
    {
      '@type': 'FAQPage',
      mainEntity: AVATAR_FAQS.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer },
      })),
    },
  ],
};

export default function AvatarDigitalPillarPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <LandingHeader />

      <main className="flex-1 pt-24 pb-20">
        {/* Hero */}
        <section className="container mx-auto px-4 md:px-6 max-w-6xl py-10 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                Avatar Digital • Personalidade &amp; Voz IA
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
                Preserve o jeito de falar, os conselhos e o timbre real da voz de quem você ama.
              </h1>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                O Estúdio de Avatar Digital do <strong className="text-foreground">Minha Herança Digital</strong>{' '}
                transforma conversas reais, memórias de família e amostras de voz em um arquivo vivo
                de acolhimento — disponível no painel e no WhatsApp.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <TrackedCta
                  href="/signup?plan=mensal"
                  eventName="avatar_pillar_hero_cta"
                  location="avatar_pillar"
                  className="rounded-xl px-6 font-semibold"
                >
                  Criar Meu Avatar Grátis (14 Dias)
                  <ArrowRight className="ml-2 h-4 w-4" />
                </TrackedCta>
                <Link
                  href="/guias/como-preservar-voz-e-personalidade-com-ia"
                  className="inline-flex items-center justify-center rounded-xl border border-border px-4 py-2 text-xs font-semibold hover:bg-muted transition-colors"
                >
                  Ler guia completo
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AvatarDigitalPreview />
            </div>
          </div>
        </section>

        {/* 4 Pillars */}
        <section className="w-full py-16 border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center mb-10">
              Por que o Avatar Digital do Minha Herança Digital soa verdadeiramente humano
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  icon: Brain,
                  title: 'Matriz de 9 Dimensões',
                  desc: 'Capta apelidos, tom emocional, ritmo, bordões, valores, opiniões, histórias e frases reais.',
                },
                {
                  icon: MessageCircle,
                  title: 'Entrevista Fluida com IA',
                  desc: 'Sem formulários cansativos: basta conversar por texto ou microfone enquanto a IA preenche tudo ao vivo.',
                },
                {
                  icon: Mic,
                  title: 'Voz Biométrica Real',
                  desc: 'Clonagem neural via ElevenLabs para ouvir respostas e conselhos no timbre verdadeiro.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Privado e Ético',
                  desc: 'Acesso exclusivo à sua família, criptografia ponta a ponta e controle total sobre o que o avatar sabe.',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border/70 bg-background/70 p-6 space-y-3"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-base">{card.title}</h3>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3 Steps */}
        <section className="container mx-auto px-4 md:px-6 max-w-4xl py-16 space-y-8">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-center">
            Como criar em menos de 10 minutos
          </h2>
          <div className="space-y-4">
            {[
              '1. Identidade e foto — Escolha nome carinhoso, grau de parentesco e propósito (Legado em Vida ou Em Memória).',
              '2. Conversa fluida com a IA — Conte histórias e responda por texto ou voz enquanto os 9 campos da personalidade se completam.',
              '3. Voz biométrica, teste e WhatsApp — Envie ou grave um áudio curto, calibre no Laboratório de Teste e libere para sua família.',
            ].map((step) => (
              <div
                key={step}
                className="flex items-start gap-3 rounded-2xl border border-border/70 bg-card/40 p-5"
              >
                <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <p className="text-sm sm:text-base text-foreground/90">{step}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="container mx-auto px-4 md:px-6 max-w-3xl py-8 space-y-6">
          <div className="text-center space-y-2">
            <HeartHandshake className="w-6 h-6 text-primary mx-auto" />
            <h2 className="text-2xl sm:text-3xl font-black">Dúvidas sobre o Avatar Digital</h2>
          </div>
          <HomeFaqAccordion items={AVATAR_FAQS} />
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
