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
import { useHomeLocale } from "@/context/home-locale-context";

export function AvatarDigitalPreview() {
  const { t } = useHomeLocale();
  const scenarios = t.avatarPreview.scenarios;
  const [activeId, setActiveId] = useState(scenarios[0].id);
  const [playingAudio, setPlayingAudio] = useState(false);

  const active = scenarios.find((s) => s.id === activeId) || scenarios[0];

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
                {t.avatarPreview.studioTitle}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                {t.avatarPreview.traitsBadge}
              </span>
            </div>
            <p className="text-xs text-slate-400">{t.avatarPreview.subtitle}</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-400/25 px-2.5 py-1 rounded-full">
          <MessageCircle className="w-3 h-3" />
          {t.avatarPreview.channelsBadge}
        </div>
      </div>

      {/* Scenario switcher */}
      <div className="flex flex-wrap gap-1.5">
        {scenarios.map((s) => (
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
                    ? t.avatarPreview.playingAudio
                    : `${t.avatarPreview.playAudioPrefix} (${active.audioDuration})`}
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
          {active.traits.map((trait) => (
            <span
              key={trait}
              className="px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-200"
            >
              {trait}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1 text-emerald-300/90">
          <Mic className="w-3 h-3" /> {t.avatarPreview.interviewMode}
        </span>
      </div>
    </div>
  );
}

export function GenealogicalTreePreview() {
  const { t } = useHomeLocale();
  const nodes = t.treePreview.nodes;
  const [selectedId, setSelectedId] = useState("pai");
  const selectedIdx = nodes.findIndex((n) => n.id === selectedId);
  const selected = nodes[selectedIdx] || nodes[2];
  const before = selectedIdx > 0 ? nodes[selectedIdx - 1] : null;
  const after = selectedIdx < nodes.length - 1 ? nodes[selectedIdx + 1] : null;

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
              {t.treePreview.title}
            </div>
            <p className="text-[11px] text-slate-400">
              {t.treePreview.subtitle}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-400/30 px-2.5 py-0.5 text-[10px] font-semibold text-amber-200">
          {t.treePreview.generationsBadge}
        </span>
      </div>

      {/* Interactive Lineage Chain */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {nodes.map((node) => {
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
            <span>{t.treePreview.beforeLabel}</span>
            <strong className="text-slate-200">
              {before ? before.name : t.treePreview.beforeRootFallback}
            </strong>
          </div>
          <ChevronRight className="w-3.5 h-3.5 text-amber-400/70 hidden sm:block" />
          <div className="flex items-center gap-1.5 text-slate-400">
            <span>{t.treePreview.afterLabel}</span>
            <strong className="text-slate-200">
              {after ? after.name : t.treePreview.afterNextFallback}
            </strong>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <Heart className="w-3.5 h-3.5 text-rose-400" />
          {t.treePreview.capsulesFooter}
        </span>
        <span className="inline-flex items-center gap-1 text-emerald-300/90">
          <ShieldCheck className="w-3.5 h-3.5" />
          {t.treePreview.guardianFooter}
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
