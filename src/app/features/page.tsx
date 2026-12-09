import type { Metadata } from "next";
import Link from "next/link";
import { LandingHeader } from "@/components/landing/header";
import { LandingFooter } from "@/components/landing/footer";
import { Button } from "@/components/ui/button";
import {
  ShieldCheck,
  Zap,
  Lock,
  EyeOff,
  KeyRound,
  Server,
  Sparkles,
  TreePine,
  HeartHandshake,
  MessageCircle,
  Mic,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Recursos — Avatar Digital, Árvore Genealógica 3D e Cofre Afetivo",
  description:
    "Conheça todos os recursos do Minha Herança Digital: clonagem de personalidade e voz com IA, Árvore Genealógica 3D em 6 gerações, Círculo Familiar, cartas para o futuro e cofre criptografado AES-256.",
  alternates: {
    canonical: "/features",
  },
};

const features = [
  {
    badge: "Avatar Digital (Clone)",
    icon: Sparkles,
    title: "Clonagem de Personalidade e Voz com Entrevista Fluida por IA",
    description:
      "Mais do que armazenar arquivos: preserve o jeito de falar, o humor, os bordões, os valores e o timbre real da voz de quem você ama. Nossa IA entrevista você em uma conversa natural e monta uma matriz fiel de 9 dimensões comportamentais.",
    points: [
      {
        icon: MessageCircle,
        title: "Entrevista Fluida com Groq AI",
        text: "Basta conversar naturalmente por texto ou microfone enquanto o sistema preenche os traços de personalidade ao vivo.",
      },
      {
        icon: Mic,
        title: "Voz Biométrica ElevenLabs",
        text: "Clone o timbre real da voz a partir de áudios simples para que respostas e conselhos sejam ouvidos com emoção autêntica.",
      },
      {
        icon: HeartHandshake,
        title: "Conversa no Painel e WhatsApp",
        text: "Permita que filhos e familiares conversem com o Avatar e revisitem histórias no Baú Biográfico a qualquer momento.",
      },
    ],
  },
  {
    badge: "Árvore Genealógica 3D",
    icon: TreePine,
    title: "Árvore Genealógica 3D Interativa e O Fio da Vida em 6 Gerações",
    description:
      "Transforme a história da sua família em um monumento vivo. Navegue em 3D por até 6 gerações, abra retratos interativos, escute cápsulas de voz deixadas por avós e pais e veja claramente quem veio antes e depois em O Fio da Vida.",
    points: [
      {
        icon: TreePine,
        title: "Visualização 3D Viva",
        text: "Explore retratos em alta definição com busca instantânea, foco suave e integração automática com seus Avatares e Herdeiros.",
      },
      {
        icon: HeartHandshake,
        title: "Círculo Familiar e Cápsulas",
        text: "Anexe fotos, cartas e áudios em cada membro da árvore para que nenhuma história familiar se perca com o tempo.",
      },
      {
        icon: KeyRound,
        title: "Guardião da Chave",
        text: "Nomeie oficialmente quem cuidará da continuidade do legado afetivo e digital da família.",
      },
    ],
  },
  {
    badge: "Entrega Automática",
    icon: Zap,
    title: "Cartas para o Futuro e Entrega Inteligente (Dead Man's Switch)",
    description:
      "Agende mensagens para datas especiais — como os 18 anos de um filho ou o dia de um casamento — e conte com nosso protocolo inteligente de check-in e verificação para garantir que seu legado chegue às pessoas certas na hora certa.",
    points: [
      {
        icon: Zap,
        title: "Check-ins Simples e Personalizáveis",
        text: "Defina seu intervalo de verificação (7, 15, 30, 60 ou 90 dias) com lembretes gentis e múltiplas camadas contra falsos alarmes.",
      },
      {
        icon: ShieldCheck,
        title: "Entrega Personalizada por Pessoa",
        text: "Cada familiar recebe apenas o que foi dedicado a ele — vídeos e cartas aos filhos, documentos e acessos ao cônjuge.",
      },
      {
        icon: EyeOff,
        title: "Discrição com Modo Calculadora",
        text: "Interface camuflada opcional para privacidade absoluta no dia a dia, sem ícones ou notificações indiscretas.",
      },
    ],
  },
  {
    badge: "Segurança & LGPD",
    icon: Lock,
    title: "Criptografia de Nível Militar (AES-256) e Privacidade Zero-Knowledge",
    description:
      "A privacidade da sua família é inegociável. Documentos, senhas, cartas e gravações são criptografados com padrão AES-256 e protegidos sob total conformidade com a LGPD.",
    points: [
      {
        icon: KeyRound,
        title: "Criptografia de Ponta a Ponta",
        text: "Apenas você e os destinatários autorizados têm acesso ao conteúdo do seu cofre.",
      },
      {
        icon: Server,
        title: "Infraestrutura de Alta Disponibilidade",
        text: "Armazenamento redundante em nuvem de classe mundial para preservar suas memórias por décadas.",
      },
      {
        icon: ShieldCheck,
        title: "Controle Total e 2FA",
        text: "Autenticação em dois fatores, edição livre a qualquer momento e direito total de exportação ou exclusão.",
      },
    ],
  },
];

export default function FeaturesPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <LandingHeader />
      <main className="flex-1 pt-20">
        <section className="w-full py-20 md:py-28 border-b border-border/60 bg-gradient-to-b from-card/60 to-background">
          <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-semibold text-primary mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              Ecossistema Completo de Legado Afetivo &amp; Digital
            </span>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl md:text-6xl">
              Tecnologia feita com sensibilidade para eternizar o que mais importa
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-muted-foreground text-base md:text-lg leading-relaxed">
              Do timbre real da sua voz na IA à Árvore Genealógica 3D e ao cofre criptografado para sua família — tudo integrado em um único lugar simples e acolhedor.
            </p>
          </div>
        </section>

        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 max-w-6xl space-y-12">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-3xl border border-border/70 bg-card/50 p-6 sm:p-10 shadow-sm"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                    <div className="lg:w-5/12 space-y-4">
                      <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/25 px-3 py-1 text-xs font-semibold text-primary">
                        <Icon className="h-3.5 w-3.5" />
                        {feature.badge}
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                        {feature.title}
                      </h2>
                      <p className="text-muted-foreground text-sm sm:text-base leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                    <div className="lg:w-7/12 grid sm:grid-cols-1 gap-4">
                      {feature.points.map((point) => {
                        const PointIcon = point.icon;
                        return (
                          <div
                            key={point.title}
                            className="flex items-start gap-4 rounded-2xl border border-border/60 bg-background/60 p-4"
                          >
                            <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-0.5">
                              <PointIcon className="h-4 w-4" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm sm:text-base">
                                {point.title}
                              </h3>
                              <p className="text-xs sm:text-sm text-muted-foreground mt-1 leading-relaxed">
                                {point.text}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="text-center pt-6">
              <Button asChild size="lg" className="rounded-xl px-8 font-semibold">
                <Link href="/signup?plan=mensal">
                  Experimentar Grátis por 14 Dias
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-xs text-muted-foreground mt-3">
                Sem cartão de crédito • Configure em menos de 5 minutos
              </p>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
