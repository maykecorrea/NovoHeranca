"use client";

import { useState } from "react";
import {
  Sparkles,
  Volume2,
  Mic,
  TreePine,
  ShieldCheck,
  Heart,
  MessageCircle,
  KeyRound,
  ChevronRight,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

const AVATAR_SCENARIOS = [
  {
    id: "casamento",
    label: "No dia do casamento",
    userPrompt: "Pai, hoje eu vou casar... tô com o coração disparado. O que o senhor me diria agora?",
    avatarReply:
      "Ô minha campeã, respira fundo e endireita essa postura! Lembra do que eu sempre te falei tomando café na varanda: amor de verdade não é dia perfeito, é escolher caminhar junto nos dias de chuva. Eu tô transbordando de orgulho de você hoje. Vai lá e brilha.",
    audioDuration: "0:24",
    traits: ["Carinhoso", "Conselheiro", "Bordão: 'minha campeã'"],
  },
  {
    id: "saudade",
    label: "Saudade no domingo",
    userPrompt: "Mãe, o domingo ficou quieto demais sem seu almoço. Como faço aquele molho que só a senhora acertava?",
    avatarReply:
      "Ah meu bem, o segredo nunca foi o tomate caro, não! É paciência no fogo baixinho, um fio bom de azeite, folha de manjericão fresco só no final e uma pitadinha de açúcar pra tirar a acidez. Faz com calma, coloca uma música boa e sente que eu tô aí na cozinha com você.",
    audioDuration: "0:29",
    traits: ["Acolhedora", "Receita de família", "Tom sereno"],
  },
  {
    id: "decisao",
    label: "Decisão difícil",
    userPrompt: "Vô, recebi uma proposta pra mudar de cidade e começar um negócio próprio, mas tô com medo de errar.",
    avatarReply:
      "Olha aqui, meu neto: medo todo homem de juízo tem. Quem não tem medo é imprudente. Faz as contas no papel sem pressa, guarda uma reserva pra seis meses e vai com coragem. Eu vim pro interior só com uma mala e deu certo — e você tem muito mais preparo do que eu tive.",
    audioDuration: "0:26",
    traits: ["Sábio", "Pé no chão", "Memória real preservada"],
  },
];

export function AvatarDigitalPreview() {
  const [activeId, setActiveId] = useState(AVATAR_SCENARIOS[0].id);
  const [playingAudio, setPlayingAudio] = useState(false);

  const active =
    AVATAR_SCENARIOS.find((s) => s.id === activeId) || AVATAR_SCENARIOS[0];

  return (
    <div className="rounded-3xl border border-white/10 bg-[#0b1322]/90 backdrop-blur-xl p-5 sm:p-6 shadow-2xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500/30 to-amber-500/30 border border-amber-400/30 flex items-center justify-center text-amber-200 font-bold text-sm">
            AD
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">
                Estúdio de Avatar Digital
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                9/9 Traços
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Personalidade IA (Groq) + Voz Biométrica (ElevenLabs)
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
          <MessageCircle className="w-3 h-3" />
          Painel &amp; WhatsApp
        </div>
      </div>

      {/* Scenario switcher */}
      <div className="flex flex-wrap gap-1.5">
        {AVATAR_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => {
              setActiveId(s.id);
              setPlayingAudio(false);
            }}
            className={cn(
              "text-xs px-3 py-1.5 rounded-full border transition-all font-medium",
              activeId === s.id
                ? "bg-primary/20 border-primary/60 text-white"
                : "bg-white/5 border-white/10 text-slate-300 hover:bg-white/10"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* Chat bubbles */}
      <div className="space-y-3.5">
        <div className="flex justify-end">
          <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-primary/90 text-primary-foreground px-4 py-3 text-xs sm:text-sm leading-relaxed shadow">
            {active.userPrompt}
          </div>
        </div>

        <div className="flex justify-start">
          <div className="max-w-[92%] rounded-2xl rounded-tl-sm bg-white/[0.06] border border-white/10 text-slate-100 px-4 py-3.5 text-xs sm:text-sm space-y-3">
            <p className="leading-relaxed">{active.avatarReply}</p>

            {/* Voice bar */}
            <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-white/10">
              <button
                type="button"
                onClick={() => setPlayingAudio((v) => !v)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-amber-400/15 border border-amber-400/40 flex items-center justify-center">
                  <Volume2 className="w-3.5 h-3.5" />
                </span>
                <span>
                  {playingAudio
                    ? "Reproduzindo amostra neural..."
                    : `Ouvir no timbre real (${active.audioDuration})`}
                </span>
              </button>
              <div className="hidden sm:flex items-center gap-0.5 h-4">
                {[35, 70, 50, 95, 60, 85, 45, 75, 40].map((h, i) => (
                  <span
                    key={i}
                    className={cn(
                      "w-0.5 rounded-full bg-amber-300/70 transition-all",
                      playingAudio ? "animate-pulse" : "opacity-60"
                    )}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Captured personality pills */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-[11px] text-slate-400">
        <div className="flex flex-wrap items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          {active.traits.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-200"
            >
              {t}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-emerald-300/90">
          <Mic className="w-3 h-3" /> Entrevista por voz ou texto
        </span>
      </div>
    </div>
  );
}

const LINEAGE_NODES = [
  {
    id: "bisavo",
    initials: "AS",
    name: "Antônio Silva",
    generation: "1ª Geração • Bisavô",
    years: "1928 — 2004",
    role: "Raiz da Família",
    memory:
      "Chegou ao interior de Minas em 1951 com uma oficina de marcenaria e construiu a casa onde três gerações cresceram.",
    capsules: "4 fotos restauradas • 1 carta histórica",
    isGuardian: false,
    tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
  },
  {
    id: "avo",
    initials: "CS",
    name: "Clara Silva",
    generation: "2ª Geração • Avó",
    years: "1954 — Presente",
    role: "Avatar Digital Ativo",
    memory:
      "Caderno de receitas, 18 histórias de infância gravadas em áudio e conselhos deixados para cada neto.",
    capsules: "12 áudios de voz • Avatar calibrado",
    isGuardian: false,
    tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
  },
  {
    id: "pai",
    initials: "RS",
    name: "Roberto Silva",
    generation: "3ª Geração • Titular",
    years: "1980 — Presente",
    role: "Guardião do Legado",
    memory:
      "Cartas agendadas para os 18 anos da filha, vídeos de conselhos e cofre patrimonial protegido para a esposa.",
    capsules: "9 cartas futuras • Cofre criptografado",
    isGuardian: true,
    tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
  },
  {
    id: "filha",
    initials: "SS",
    name: "Sofia Silva",
    generation: "4ª Geração • Filha",
    years: "2014 — Presente",
    role: "Herdeira do Fio da Vida",
    memory:
      "Vai crescer podendo ouvir a voz dos avós, conhecer suas origens em 3D e receber mensagens de amor em cada fase da vida.",
    capsules: "Cápsula 18 anos • Cápsula Casamento",
    isGuardian: false,
    tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
  },
];

export function GenealogicalTreePreview() {
  const [selectedId, setSelectedId] = useState("pai");
  const selectedIdx = LINEAGE_NODES.findIndex((n) => n.id === selectedId);
  const selected = LINEAGE_NODES[selectedIdx] || LINEAGE_NODES[2];
  const before = selectedIdx > 0 ? LINEAGE_NODES[selectedIdx - 1] : null;
  const after =
    selectedIdx < LINEAGE_NODES.length - 1
      ? LINEAGE_NODES[selectedIdx + 1]
      : null;

  return (
    <div
      className="rounded-3xl border border-white/10 p-5 sm:p-6 shadow-2xl space-y-5 overflow-hidden relative"
      style={{
        background:
          "radial-gradient(ellipse 80% 70% at 50% 25%, #13283a 0%, #0b1624 55%, #070e18 100%)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-300">
            <TreePine className="w-4 h-4" />
          </div>
          <div>
            <div className="text-sm font-bold text-white">
              Árvore Genealógica 3D • O Fio da Vida
            </div>
            <p className="text-[11px] text-slate-400">
              Toque em uma geração para explorar quem veio antes e depois
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
          Até 6 gerações
        </span>
      </div>

      {/* Interactive Lineage Chain */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {LINEAGE_NODES.map((node) => {
          const isSelected = node.id === selected.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "text-left rounded-2xl p-3 border transition-all",
                isSelected
                  ? "bg-white/10 border-amber-400/60 shadow-lg scale-[1.02]"
                  : "bg-white/[0.03] border-white/10 hover:bg-white/[0.07]"
              )}
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={cn(
                    "w-8 h-8 rounded-xl bg-gradient-to-br border flex items-center justify-center text-xs font-bold",
                    node.tone
                  )}
                >
                  {node.initials}
                </span>
                {node.isGuardian && (
                  <KeyRound className="w-3.5 h-3.5 text-amber-300" />
                )}
              </div>
              <div className="text-xs font-bold text-white truncate">
                {node.name}
              </div>
              <div className="text-[10px] text-slate-400 truncate mt-0.5">
                {node.generation}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Elo Detail Card */}
      <div className="rounded-2xl bg-[#09111e]/90 border border-white/10 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white">
                {selected.name}
              </span>
              <span className="text-[11px] text-amber-300 font-medium">
                ({selected.years})
              </span>
            </div>
            <p className="text-[11px] text-emerald-300/90 font-medium">
              {selected.role}
            </p>
          </div>
          <span className="text-[11px] px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300">
            {selected.capsules}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
          &ldquo;{selected.memory}&rdquo;
        </p>

        {/* Before / After lineage indicator */}
        <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Quem veio antes:</span>
            <strong className="text-slate-200">
              {before ? before.name : "Raiz Ancestral"}
            </strong>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-amber-400/70 hidden sm:block" />
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>Quem veio depois:</span>
            <strong className="text-slate-200">
              {after ? after.name : "Próximas gerações"}
            </strong>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          Cápsulas de voz, foto e carta por familiar
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-300/90">
          <ShieldCheck className="w-3.5 h-3.5" />
          Guardião da Chave
        </span>
      </div>
    </div>
  );
}

export interface HomeFaqItem {
  question: string;
  answer: string;
}

export function HomeFaqAccordion({ items }: { items: HomeFaqItem[] }) {
  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {items.map((item, idx) => (
        <AccordionItem
          key={item.question}
          value={`faq-${idx}`}
          className="rounded-2xl border border-border/70 bg-card/50 px-5 data-[state=open]:border-primary/40 transition-colors"
        >
          <AccordionTrigger className="text-left text-sm sm:text-base font-semibold hover:no-underline py-4">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
