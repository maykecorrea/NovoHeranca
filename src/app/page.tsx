import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LandingHeader } from "@/components/landing/header";
import { LandingFooter } from "@/components/landing/footer";
import { TrackedCta } from "@/components/landing/tracked-cta";
import {
  AvatarDigitalPreview,
  GenealogicalTreePreview,
  HomeFaqAccordion,
  type HomeFaqItem,
} from "@/components/landing/home-interactive-showcases";
import { MOCK_SUBSCRIPTION_PLANS } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowRight,
  CalendarHeart,
  Check,
  Clock,
  FileKey2,
  Gem,
  Heart,
  HeartHandshake,
  KeyRound,
  Lock,
  MessageCircle,
  Mic,
  PlayCircle,
  Rocket,
  Shield,
  ShieldCheck,
  Sparkles,
  TreePine,
  Users,
} from "lucide-react";

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://minhaherancadigital.com.br"
).replace(/\/+$/, "");

export const metadata: Metadata = {
  title:
    "Minha Herança Digital — Preserve Vozes, Memórias, Avatar Digital e Árvore Genealógica 3D",
  description:
    "Eternize o amor, a voz, as histórias e o cuidado de quem você ama. Crie um Avatar Digital com clonagem de personalidade e voz, construa sua Árvore Genealógica 3D e proteja cartas, documentos e patrimônio com entrega automática. 14 dias grátis sem cartão.",
  alternates: {
    canonical: "/",
  },
};

const REAL_FACTS = [
  {
    metric: "3 gerações",
    eyebrow: "História Oral & Genealogia",
    title: "A memória de uma família se apaga rápido quando não é registrada",
    description:
      "Pesquisas em história oral mostram que, sem registro, o timbre de voz, as histórias de origem e os aprendizados de avós e bisavós quase desaparecem em apenas três gerações.",
  },
  {
    metric: "+R$ 8 bilhões",
    eyebrow: "Banco Central do Brasil (SVR)",
    title: "Bilhões permanecem esquecidos em instituições financeiras no Brasil",
    description:
      "Segundo o Sistema de Valores a Receber do Banco Central, grande parte dos recursos esquecidos pertence a pessoas falecidas cujas famílias nunca souberam onde estavam contas, seguros ou documentos.",
  },
  {
    metric: "Vínculo vivo",
    eyebrow: "Psicologia do Luto",
    title: "Ouvir a voz e ler cartas de quem amamos traz conforto real",
    description:
      "Estudos clínicos sobre continuidade de vínculos comprovam que preservar áudios, vídeos e orientações ajuda filhos e familiares a atravessarem datas decisivas — como casamentos, formaturas e nascimentos.",
  },
];

const VAULT_PILLARS = [
  {
    icon: CalendarHeart,
    title: "Cartas e Vídeos para o Futuro",
    description:
      "Deixe mensagens emocionantes agendadas para o aniversário de 18 anos de um filho, o dia do casamento ou qualquer data marcante que você queira estar presente.",
  },
  {
    icon: Clock,
    title: "Entrega Automática com Carinho",
    description:
      "Nosso protocolo de check-ins simples e verificação dupla com pessoas de confiança garante que cada lembrança chegue à pessoa certa, sem risco de envio acidental.",
  },
  {
    icon: FileKey2,
    title: "Cuidado Prático com a Família",
    description:
      "Além do afeto, organize em paz documentos, apólices, orientações financeiras e acessos importantes — evitando burocracia e perdas no momento em que sua família mais precisa de amparo.",
  },
  {
    icon: Lock,
    title: "Privacidade Zero-Knowledge & LGPD",
    description:
      "Criptografia ponta a ponta AES-256, modo discreto de calculadora opcional e conformidade total com a LGPD. Apenas você e quem você autorizar têm a chave.",
  },
];

const HUMAN_STORIES = [
  {
    image: "/img/historia-voz.jpg",
    tag: "Voz & Presença",
    title: "“Eu daria tudo para ouvir o conselho da minha mãe no dia do meu casamento.”",
    person: "Amanda, 28 anos • Belo Horizonte",
    body: "Quando a despedida chega sem aviso, o que mais dói não são os bens materiais — é a falta de um último abraço, de uma carta guardada ou do som da voz de quem sempre soube o que dizer nas horas mais difíceis.",
    takeaway: "Com cartas futuras e Avatar Digital, sua voz continua acolhendo.",
  },
  {
    image: "/img/historia-raizes.jpg",
    tag: "Raízes & Gerações",
    title: "“Meus filhos perguntam sobre o bisavô e eu não sei responder.”",
    person: "Carlos, 52 anos • Rio de Janeiro",
    body: "“Um dia eu te conto tudo com calma”, dizia o pai. Esse dia acabou não chegando. Quando uma história familiar se perde, os netos crescem sem saber a força e a coragem de quem veio antes deles.",
    takeaway: "Na Árvore Genealógica 3D, cada geração permanece viva em fotos e voz.",
  },
  {
    image: "/img/historia-cuidado.jpg",
    tag: "Proteção & Paz",
    title: "“Ele trabalhou a vida toda pela família, mas ninguém sabia onde nada estava.”",
    person: "Júlia, 34 anos • São Paulo",
    body: "No meio da dor do luto, muitas famílias ainda enfrentam contas bloqueadas, seguros desconhecidos e senhas inacessíveis. Organizar tudo em 5 minutos hoje é um dos maiores gestos de amor e responsabilidade.",
    takeaway: "No Cofre Digital, cada herdeiro recebe exatamente o que você definiu.",
  },
];

const MEMBER_NOTES = [
  {
    initials: "MC",
    name: "Mariana C.",
    context: "Avó de 5 netos • 68 anos",
    quote:
      "Gravei histórias da minha infância e montei a árvore da família inteira. Saber que meus netos vão ouvir minha voz quando forem adultos me trouxe uma paz que não tem preço.",
  },
  {
    initials: "AP",
    name: "Ana Paula S.",
    context: "Mãe e Arquiteta • 34 anos",
    quote:
      "Deixei cartas para os 18 anos da minha filha e organizei todos os documentos da casa. Fiz tudo em uma tarde tranquila, sem peso, só pensando no cuidado com eles.",
  },
  {
    initials: "CE",
    name: "Carlos Eduardo R.",
    context: "Empresário e Pai • 47 anos",
    quote:
      "A entrevista com a IA para criar meu Avatar Digital captou até minhas gírias. Além de proteger os acessos do negócio, deixei 25 anos de aprendizados para meus filhos.",
  },
];

const HOME_FAQ_ITEMS: HomeFaqItem[] = [
  {
    question: "Como funciona a clonagem de personalidade e voz do Avatar Digital?",
    answer:
      "Você conversa naturalmente por texto ou microfone com nossa inteligência artificial no Estúdio de Avatar Digital. Aos poucos, a conversa preenche uma matriz com 9 dimensões reais — apelidos, humor, bordões, valores e memórias. Se desejar, você também envia uma pequena amostra de áudio para clonar o timbre real da voz com ElevenLabs, permitindo conversas acolhedoras no painel ou pelo WhatsApp.",
  },
  {
    question: "A Árvore Genealógica 3D já está incluída na mesma plataforma?",
    answer:
      "Sim! Tudo funciona unificado no Minha Herança Digital. Sua Árvore Genealógica 3D exibe até 6 gerações com retratos interativos, linha do tempo (O Fio da Vida), cápsulas de foto/voz/carta por familiar e nomeação do Guardião da Chave — conectando automaticamente seus Avatares Digitais e Herdeiros.",
  },
  {
    question: "Como vocês garantem que minhas memórias e documentos são privados?",
    answer:
      "Utilizamos criptografia ponta a ponta AES-256 sob arquitetura Zero-Knowledge e total conformidade com a LGPD. Apenas você e os destinatários que você escolher possuem acesso ao conteúdo. Você também pode ativar autenticação em dois fatores (2FA) e a interface discreta de calculadora.",
  },
  {
    question: "Como funciona a entrega automática sem risco de envio acidental?",
    answer:
      "Você escolhe o intervalo de check-in (7, 15, 30, 60 ou 90 dias). Basta acessar sua conta ou clicar no lembrete de e-mail para renovar o ciclo. Se houver inatividade prolongada, o sistema dispara múltiplos alertas e confirmações de segurança antes de liberar qualquer entrega — e você pode cancelar a qualquer segundo.",
  },
  {
    question: "Preciso cadastrar cartão de crédito para testar por 14 dias?",
    answer:
      "Não! Você cria sua conta gratuitamente e testa toda a plataforma por 14 dias sem cadastrar cartão. Só decide assinar via Cartão ou PIX depois de experimentar e sentir que faz sentido para a sua família.",
  },
  {
    question: "Posso editar, adicionar novas memórias ou cancelar quando quiser?",
    answer:
      "Totalmente. Seu legado evolui com você: adicione novas cartas, fotos, áudios, familiares na árvore ou calibre seu Avatar Digital sempre que desejar, e cancele a assinatura com 1 clique se algum dia precisar.",
  },
];

const planIcons: Record<string, React.ElementType> = {
  Teste: Rocket,
  Mensal: Shield,
  Anual: Gem,
};

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      name: "Minha Herança Digital",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      url: siteUrl,
      inLanguage: "pt-BR",
      description:
        "Plataforma de legado afetivo e digital com Avatar Digital (clonagem de personalidade e voz), Árvore Genealógica 3D, cartas para o futuro e cofre criptografado AES-256 com entrega automática.",
      offers: [
        {
          "@type": "Offer",
          name: "Teste Gratuito 14 Dias",
          price: "0",
          priceCurrency: "BRL",
        },
        {
          "@type": "Offer",
          name: "Plano Mensal",
          price: "24.90",
          priceCurrency: "BRL",
        },
        {
          "@type": "Offer",
          name: "Plano Anual",
          price: "209.30",
          priceCurrency: "BRL",
        },
      ],
    },
    {
      "@type": "VideoObject",
      name: "Como funciona o Minha Herança Digital em menos de 5 minutos",
      description:
        "Tour rápido pela plataforma brasileira de legado afetivo e digital: Avatar Digital com IA, Árvore Genealógica 3D, cartas para o futuro e cofre criptografado.",
      thumbnailUrl: `${siteUrl}/img/hero-legado.jpg`,
      uploadDate: "2026-06-01T00:00:00-03:00",
      contentUrl: `${siteUrl}/videos/video1.mp4`,
      inLanguage: "pt-BR",
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "HowTo",
      name: "Como preparar sua herança afetiva e digital em 3 passos",
      description:
        "Preserve sua voz, sua Árvore Genealógica 3D e documentos essenciais para sua família em menos de 5 minutos.",
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Guarde sua história e sua voz",
          text: "Grave vídeos, escreva cartas para datas futuras, converse com a IA para criar seu Avatar Digital e organize documentos com criptografia AES-256.",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Monte sua Árvore 3D e escolha seus Guardiões",
          text: "Adicione sua família na Árvore Genealógica 3D e defina exatamente quem recebe cada lembrança, conselho ou documento.",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Ative a entrega automática segura",
          text: "Com check-ins simples e dupla verificação de segurança, suas memórias são entregues com carinho somente no momento certo.",
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: HOME_FAQ_ITEMS.map((item) => ({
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

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground selection:bg-primary/25">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />

      <LandingHeader />

      <main className="flex-1">
        {/* ================================================================
            1. HERO AFETIVO & CLEAN
           ================================================================ */}
        <section className="relative w-full min-h-[88vh] flex items-center justify-center overflow-hidden pt-28 pb-20 sm:pt-32 sm:pb-24">
          <Image
            src="/img/hero-legado.jpg"
            alt="Família reunida representando afeto, memória e legado entre gerações"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-35 scale-105"
          />
          <div
            className="absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 50% 35%, rgba(16, 36, 62, 0.55) 0%, rgba(7, 13, 25, 0.88) 62%, rgba(5, 9, 17, 0.98) 100%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 z-10"
            style={{
              background:
                "radial-gradient(circle at 50% 28%, rgba(251, 191, 36, 0.14) 0%, rgba(56, 189, 248, 0.08) 38%, rgba(0,0,0,0) 70%)",
            }}
          />

          <div className="relative z-20 container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-white/[0.06] backdrop-blur-md px-4 py-1.5 text-xs font-medium text-amber-200">
              <Heart className="w-3.5 h-3.5 text-amber-300 fill-amber-300/30" />
              <span>Legado Afetivo • Avatar Digital • Árvore Genealógica 3D</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[64px] font-black tracking-tight text-white leading-[1.08]">
              Um dia, quem você ama vai dar tudo para{" "}
              <span
                className="font-normal italic text-amber-200"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                ouvir sua voz mais uma vez.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-base sm:text-lg md:text-xl text-slate-200/90 leading-relaxed font-normal">
              Preserve suas histórias, seus conselhos, sua{" "}
              <strong className="text-white font-semibold">
                Árvore Genealógica em 3D
              </strong>{" "}
              e até um{" "}
              <strong className="text-white font-semibold">
                Avatar Digital com a sua personalidade e voz real
              </strong>{" "}
              — além de proteger com segurança tudo o que sua família precisa
              para seguir em paz.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <TrackedCta
                href="/signup?plan=mensal"
                eventName="hero_cta"
                location="hero"
                size="lg"
                className="w-full sm:w-auto rounded-2xl px-8 h-12 text-base font-bold shadow-xl shadow-primary/25"
              >
                <span>Começar 14 Dias Grátis</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </TrackedCta>

              <Link
                href="#como-funciona"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl h-12 px-6 text-sm font-semibold text-white/90 hover:text-white bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 backdrop-blur-md transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-amber-300" />
                <span>Ver como funciona</span>
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-2 text-xs sm:text-sm text-slate-300/85">
              <span className="inline-flex items-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-400" />
                Sem cartão de crédito
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                Criptografia ponta a ponta AES-256
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-300" />
                Pronto em menos de 5 minutos
              </span>
            </div>
          </div>
        </section>

        {/* ================================================================
            2. FATOS REAIS QUE CONVENCEM PELA VERDADE
           ================================================================ */}
        <section className="w-full py-20 md:py-24 border-y border-border/50 bg-card/30">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Por que preparar hoje é um ato de amor
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Fatos reais que mostram o valor de preservar o seu legado
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                Não se trata de medo. Trata-se de cuidado consciente com a
                história, o afeto e a tranquilidade de quem você mais ama.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REAL_FACTS.map((fact) => (
                <div
                  key={fact.metric}
                  className="rounded-3xl border border-border/70 bg-background/70 p-7 flex flex-col justify-between space-y-4 hover:border-primary/40 transition-colors"
                >
                  <div className="space-y-3">
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-amber-500 dark:text-amber-300">
                      {fact.eyebrow}
                    </span>
                    <div
                      className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {fact.metric}
                    </div>
                    <h3 className="text-base sm:text-lg font-bold leading-snug">
                      {fact.title}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {fact.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            3. VITRINE 1: AVATAR DIGITAL (CLONAGEM DE PERSONALIDADE & VOZ)
           ================================================================ */}
        <section id="avatar-digital" className="w-full py-20 md:py-28 scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/25 px-3.5 py-1 text-xs font-semibold text-primary">
                  <Sparkles className="w-3.5 h-3.5" />
                  Avatar Digital • Clonagem de Personalidade &amp; Voz
                </div>

                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                  Não é um robô genérico. É o seu jeito de amar, aconselhar e
                  falar.
                </h2>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Por meio de uma conversa leve e natural com nossa IA, você
                  registra seus bordões, seu senso de humor, suas histórias
                  marcantes e até o timbre real da sua voz — para que sua
                  família possa revisitar seus conselhos quando mais precisar de
                  colo.
                </p>

                <div className="space-y-3.5 pt-1">
                  {[
                    {
                      icon: MessageCircle,
                      title: "Entrevista fluida por conversa (Groq AI)",
                      desc: "Sem formulários frios: converse por texto ou microfone enquanto a IA preenche os 9 pilares da personalidade ao vivo.",
                    },
                    {
                      icon: Mic,
                      title: "Clonagem biométrica da voz real",
                      desc: "Envie ou grave uma breve amostra de áudio e eternize o timbre e a cadência autêntica com ElevenLabs.",
                    },
                    {
                      icon: HeartHandshake,
                      title: "Conversa no Painel e pelo WhatsApp",
                      desc: "Seus familiares podem conversar com o Avatar e consultar memórias no Baú Biográfico com total respeito e controle.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <TrackedCta
                    href="/signup?plan=mensal"
                    eventName="avatar_showcase_cta"
                    location="avatar_section"
                    className="rounded-xl px-6 font-semibold"
                  >
                    <span>Criar Meu Avatar Digital</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </TrackedCta>
                  <Link
                    href="/avatar-digital"
                    className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-primary underline-offset-4 hover:underline"
                  >
                    Saiba como funciona →
                  </Link>
                </div>
              </div>

              {/* Right Interactive Preview */}
              <div className="lg:col-span-7">
                <AvatarDigitalPreview />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            4. VITRINE 2: ÁRVORE GENEALÓGICA 3D & O FIO DA VIDA
           ================================================================ */}
        <section
          id="arvore-genealogica"
          className="w-full py-20 md:py-28 bg-card/30 border-y border-border/50 scroll-mt-20"
        >
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Interactive Tree Preview */}
              <div className="lg:col-span-7 order-2 lg:order-1">
                <GenealogicalTreePreview />
              </div>

              {/* Right Copy */}
              <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 text-xs font-semibold text-emerald-500">
                  <TreePine className="w-3.5 h-3.5" />
                  Árvore Genealógica 3D &amp; O Fio da Vida
                </div>

                <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                  Para que seus filhos e netos nunca percam suas raízes.
                </h2>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                  Transforme a história da sua família em uma Árvore Genealógica
                  3D viva e interativa. Cada retrato guarda fotos, áudios,
                  cartas e o vínculo exato entre quem veio antes e quem virá
                  depois.
                </p>

                <div className="space-y-3.5 pt-1">
                  {[
                    {
                      icon: TreePine,
                      title: "Até 6 gerações em 3D interativo",
                      desc: "Navegue pelos galhos, busque qualquer familiar e aproxime cada retrato com suavidade.",
                    },
                    {
                      icon: Users,
                      title: "Círculo Familiar e Cápsulas de Memória",
                      desc: "Anexe fotos antigas, receitas, áudios e cartas diretamente no perfil de avós, pais, filhos e netos.",
                    },
                    {
                      icon: KeyRound,
                      title: "Guardião da Chave",
                      desc: "Nomeie oficialmente quem cuidará da continuidade do legado afetivo da família através das gerações.",
                    },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.title} className="flex items-start gap-3.5">
                        <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-foreground">
                            {item.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5 leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <TrackedCta
                    href="/signup?plan=mensal"
                    eventName="tree_showcase_cta"
                    location="tree_section"
                    variant="outline"
                    className="rounded-xl px-6 font-semibold border-emerald-500/40 hover:bg-emerald-500/10"
                  >
                    <span>Montar Minha Árvore 3D</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </TrackedCta>
                  <Link
                    href="/arvore-genealogica-3d"
                    className="text-xs sm:text-sm font-medium text-muted-foreground hover:text-emerald-500 underline-offset-4 hover:underline"
                  >
                    Explorar detalhes da Árvore 3D →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. VITRINE 3: COFRE AFETIVO, CARTAS FUTURAS & PROTEÇÃO PRÁTICA
           ================================================================ */}
        <section className="w-full py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Afeto e cuidado prático no mesmo lugar
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Tudo o que protege o coração — e a tranquilidade da sua família
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Da carta para o dia do casamento ao cofre seguro com documentos
                e acessos que evitam dores de cabeça no futuro.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {VAULT_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="rounded-3xl border border-border/70 bg-card/40 p-7 flex items-start gap-5 hover:border-primary/40 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold tracking-tight">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            6. COMO FUNCIONA (3 PASSOS CALMOS) + VÍDEO DEMONSTRATIVO
           ================================================================ */}
        <section
          id="como-funciona"
          className="w-full py-20 md:py-28 bg-card/30 border-y border-border/50 scroll-mt-20"
        >
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Simples, sereno e sem burocracia
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Como funciona em 3 passos tranquilos
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Você configura no seu ritmo, em poucos minutos, e vive leve
                sabendo que tudo está bem guardado.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
              {[
                {
                  num: "01",
                  time: "2 minutos",
                  title: "Guarde sua história e sua voz",
                  desc: "Grave vídeos, escreva cartas para datas futuras, converse com a IA para criar seu Avatar Digital e organize documentos importantes com criptografia ponta a ponta.",
                },
                {
                  num: "02",
                  time: "2 minutos",
                  title: "Monte sua Árvore e seus Guardiões",
                  desc: "Adicione sua família na Árvore Genealógica 3D e escolha exatamente quem recebe cada lembrança, conselho ou documento.",
                },
                {
                  num: "03",
                  time: "Automático e seguro",
                  title: "Viva tranquilo — nós cuidamos da entrega",
                  desc: "Com check-ins simples e dupla verificação de segurança, suas memórias são entregues com carinho somente no momento certo.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl border border-border/70 bg-background/70 p-7 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-3xl font-bold text-primary/90"
                      style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                    >
                      {step.num}
                    </span>
                    <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                      {step.time}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Clean video container with preload="none" for fast LCP */}
            <div className="max-w-3xl mx-auto space-y-4 text-center">
              <div className="rounded-3xl overflow-hidden border border-border/70 bg-black shadow-2xl aspect-video">
                <video
                  controls
                  preload="none"
                  poster="/img/hero-legado.jpg"
                  className="w-full h-full object-cover"
                >
                  <source src="/videos/video1.mp4" type="video/mp4" />
                  Seu navegador não suporta a reprodução de vídeo.
                </video>
              </div>
              <p className="text-xs text-muted-foreground">
                Assista ao tour rápido e veja como é simples começar sua herança
                afetiva e digital.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================
            7. HISTÓRIAS HUMANAS & VOZES DE QUEM JÁ PRESERVOU SEU LEGADO
           ================================================================ */}
        <section className="w-full py-20 md:py-28">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-16">
            <div>
              <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  A diferença que um gesto hoje faz amanhã
                </span>
                <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                  O que fica para sempre quando você decide preservar
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {HUMAN_STORIES.map((story) => (
                  <Card
                    key={story.person}
                    className="overflow-hidden rounded-3xl border-border/70 bg-card/40 flex flex-col"
                  >
                    <div className="relative h-52 w-full overflow-hidden">
                      <Image
                        src={story.image}
                        alt={story.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                      <span className="absolute top-3 left-3 text-[11px] font-semibold px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-amber-200 border border-white/15">
                        {story.tag}
                      </span>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg leading-snug">
                        {story.title}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {story.person}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col justify-between gap-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {story.body}
                      </p>
                      <p className="text-xs font-semibold text-primary pt-3 border-t border-border/60 flex items-center gap-1.5">
                        <Heart className="w-3.5 h-3.5 shrink-0" />
                        <span>{story.takeaway}</span>
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Clean editorial member notes (no fake stock headshot URLs) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {MEMBER_NOTES.map((note) => (
                <div
                  key={note.name}
                  className="rounded-3xl border border-border/70 bg-card/30 p-6 flex flex-col justify-between gap-5"
                >
                  <p className="text-sm text-foreground/90 leading-relaxed italic">
                    &ldquo;{note.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-3 border-t border-border/50">
                    <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/30 text-primary font-bold text-xs flex items-center justify-center shrink-0">
                      {note.initials}
                    </div>
                    <div>
                      <div className="text-sm font-bold">{note.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {note.context}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================
            8. PLANOS TRANSPARENTES
           ================================================================ */}
        <section
          id="planos"
          className="w-full py-20 md:py-28 bg-card/30 border-y border-border/50 scroll-mt-20"
        >
          <div className="container mx-auto px-4 md:px-6 max-w-6xl">
            <div className="max-w-2xl mx-auto text-center mb-14 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Comece sem compromisso
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Planos transparentes para cuidar da sua família
              </h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                Experimente gratuitamente por 14 dias sem cadastrar cartão de
                crédito. Escolha continuar apenas se amar.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl items-stretch gap-6 md:grid-cols-3">
              {MOCK_SUBSCRIPTION_PLANS.map((plan) => {
                const isRecommended = plan.name === "Mensal";
                const Icon = planIcons[plan.name] || Rocket;
                const linkHref = `/signup?plan=${plan.name.toLowerCase()}`;
                return (
                  <Card
                    key={plan.name}
                    className={cn(
                      "relative flex flex-col rounded-3xl border transition-all",
                      isRecommended
                        ? "border-primary ring-2 ring-primary/30 shadow-2xl bg-card"
                        : "border-border/70 bg-background/70"
                    )}
                  >
                    {plan.discount && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3.5 py-1 text-xs font-semibold text-primary-foreground shadow">
                        {plan.discount}
                      </div>
                    )}
                    <CardHeader
                      className={cn(
                        "items-center pb-4 text-center",
                        plan.discount && "pt-8"
                      )}
                    >
                      <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-2">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle className="text-xl font-bold">
                        {plan.name}
                      </CardTitle>
                      <CardDescription className="pt-1">
                        {plan.priceYearly !== "N/A" ? (
                          <span className="text-4xl font-black tracking-tight text-foreground">
                            {plan.priceYearly}
                            <span className="text-sm font-normal text-muted-foreground">
                              /ano
                            </span>
                          </span>
                        ) : (
                          <span className="text-4xl font-black tracking-tight text-foreground">
                            {plan.priceMonthly}
                            <span className="text-sm font-normal text-muted-foreground">
                              /mês
                            </span>
                          </span>
                        )}
                      </CardDescription>
                      {plan.name === "Anual" && (
                        <p className="text-xs text-emerald-500 font-medium">
                          Equivalente a R$ 17,44/mês
                        </p>
                      )}
                    </CardHeader>
                    <CardContent className="flex-1">
                      <ul className="space-y-2.5 text-sm text-muted-foreground">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-2.5">
                            <Check className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                    <CardFooter className="flex-col gap-2 pt-4">
                      <TrackedCta
                        href={linkHref}
                        eventName="plan_cta"
                        location="plans_section"
                        planSelected={plan.name}
                        variant={isRecommended ? "default" : "outline"}
                        className="w-full rounded-xl font-semibold"
                      >
                        {plan.name === "Mensal"
                          ? "Começar 14 Dias Grátis"
                          : plan.name === "Teste"
                            ? "Testar Gratuitamente"
                            : "Assinar Plano Anual"}
                      </TrackedCta>
                      <p className="text-[11px] text-muted-foreground">
                        {plan.name === "Anual"
                          ? "Cancele quando quiser • Cartão ou PIX"
                          : "Sem cartão necessário no teste"}
                      </p>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* ================================================================
            9. FAQ ESSENCIAL + CTA FINAL AFETIVO & ACOLHEDOR
           ================================================================ */}
        <section id="duvidas" className="w-full py-20 md:py-24 scroll-mt-20">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-12 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                Perguntas Frequentes
              </span>
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight">
                Tudo explicado com transparência
              </h2>
            </div>

            <HomeFaqAccordion items={HOME_FAQ_ITEMS} />

            <div className="text-center mt-8">
              <Link
                href="/pricing#faq"
                className="text-sm font-medium text-primary hover:underline underline-offset-4"
              >
                Ver todas as perguntas sobre segurança, LGPD e planos →
              </Link>
            </div>
          </div>
        </section>

        {/* Final Emotional Sanctuary CTA */}
        <section className="w-full py-20 md:py-24 px-4">
          <div
            className="container mx-auto max-w-5xl rounded-[2rem] border border-white/10 p-8 sm:p-14 text-center text-white shadow-2xl relative overflow-hidden"
            style={{
              background:
                "radial-gradient(ellipse 80% 70% at 50% 20%, rgba(251, 191, 36, 0.16) 0%, rgba(37, 99, 235, 0.22) 45%, rgba(7, 13, 25, 0.98) 100%)",
            }}
          >
            <div className="max-w-2xl mx-auto space-y-6 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center mx-auto">
                <Heart className="w-6 h-6 text-amber-300 fill-amber-300/25" />
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                O maior presente que você pode deixar cabe na sua voz e no seu{" "}
                <span
                  className="font-normal italic text-amber-200"
                  style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                >
                  cuidado hoje.
                </span>
              </h2>

              <p className="text-slate-200/85 text-sm sm:text-base md:text-lg leading-relaxed">
                Em menos de 5 minutos você abre seu cofre, planta o primeiro
                retrato da sua Árvore Genealógica 3D e começa a eternizar suas
                palavras para quem você ama.
              </p>

              <div className="pt-2 flex flex-col items-center gap-3">
                <TrackedCta
                  href="/signup?plan=mensal"
                  eventName="final_cta"
                  location="footer_section"
                  size="lg"
                  className="rounded-2xl px-8 h-12 text-base font-bold bg-white text-slate-950 hover:bg-slate-100 shadow-xl"
                >
                  <span>Preparar Minha Herança Digital Grátis</span>
                  <ArrowRight className="ml-2 h-4 w-4" />
                </TrackedCta>
                <p className="text-xs text-slate-300/85">
                  14 dias grátis • Sem cartão de crédito • Privacidade
                  criptografada AES-256
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
