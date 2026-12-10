"use client";

import { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import {
  MessageCircle,
  Send,
  Volume2,
  Loader2,
  BookMarked,
  Plus,
  Bot,
  PlusCircle,
  Sliders,
  TreePine,
} from 'lucide-react';
import { useLegacyData } from '@/hooks/use-legacy-data';
import { useToast } from '@/hooks/use-toast';
import { BetaBadge } from '@/components/ui/beta-badge';
import type { CloneChatMessage, DigitalClone } from '@/lib/types';

function AvatarChatContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const {
    clones,
    settings,
    isLoading,
    saveDigitalClone,
    addCloneExtraMemory,
    uploadLegacyMedia,
  } = useLegacyData();

  const [activeCloneId, setActiveCloneId] = useState<string | null>(null);
  const [inputText, setInputText] = useState('');
  const [sending, setSending] = useState(false);

  // Baú Biográfico do Avatar
  const [memCategory, setMemCategory] = useState('História de Família');
  const [memContent, setMemContent] = useState('');
  const [memFile, setMemFile] = useState<File | null>(null);
  const [savingMemory, setSavingMemory] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const paramId = searchParams.get('clone');
    if (paramId && clones.some((c) => c.id === paramId)) {
      setActiveCloneId(paramId);
    } else if (!activeCloneId && clones.length > 0) {
      setActiveCloneId(clones[0].id);
    }
  }, [searchParams, clones, activeCloneId]);

  const activeClone: DigitalClone | null = clones.find((c) => c.id === activeCloneId) || null;

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeClone?.messages?.length]);

  const playAudio = (msg: CloneChatMessage) => {
    if (msg.audioUrl) {
      const a = new Audio(msg.audioUrl);
      a.play().catch(() => {});
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(msg.text);
      u.lang = 'pt-BR';
      u.rate = 0.96;
      u.pitch = activeClone?.genderHint === 'female' ? 1.1 : 0.88;
      window.speechSynthesis.speak(u);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClone || !inputText.trim() || sending) return;

    const text = inputText.trim();
    setInputText('');
    setSending(true);

    const userMsg: CloneChatMessage = {
      id: `msg_${Date.now()}_u`,
      sender: 'user',
      text,
      source: 'webchat',
      timestamp: new Date().toISOString(),
    };

    const currentHistory = [...(activeClone.messages || []), userMsg];

    try {
      await saveDigitalClone({ ...activeClone, messages: currentHistory });

      const res = await fetch('/api/legacy/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          relative: { ...activeClone, messages: currentHistory },
          message: text,
          settings,
          source: 'webchat',
        }),
      });
      const data = await res.json();
      if (data.reply) {
        const finalMessages = [...currentHistory, data.reply];
        await saveDigitalClone({
          ...activeClone,
          messages: finalMessages,
          conversationSummary: data.conversationSummary || activeClone.conversationSummary || '',
          compiledSeed: data.compiledSeed || activeClone.compiledSeed,
        });
      }
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao conversar', description: err?.message });
    } finally {
      setSending(false);
    }
  };

  const handleAddMemoryToVault = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeClone) return;
    if (!memContent.trim() && !memFile) {
      toast({ variant: 'destructive', title: 'Informe a memória', description: 'Escreva um relato ou anexe foto/áudio.' });
      return;
    }

    setSavingMemory(true);
    try {
      let finalContent = memContent.trim();
      let mediaUrl: string | null = null;

      if (memFile) {
        try {
          mediaUrl = await uploadLegacyMedia(memFile, 'capsules');
        } catch {
          // Continue without blocking
        }

        if (memFile.type.startsWith('audio/') || memFile.type.startsWith('video/')) {
          const fd = new FormData();
          fd.append('audio', memFile);
          if (settings.groqKey) fd.append('groqKey', settings.groqKey);
          const res = await fetch('/api/legacy/transcribe', { method: 'POST', body: fd });
          if (res.ok) {
            const data = await res.json();
            if (data.text) {
              finalContent = finalContent ? `${finalContent} — [Transcrição]: "${data.text}"` : `[Áudio Transcrito]: "${data.text}"`;
            }
          }
        } else if (memFile.type.startsWith('image/')) {
          const fd = new FormData();
          fd.append('image', memFile);
          const res = await fetch('/api/legacy/vision-analyze', { method: 'POST', body: fd });
          if (res.ok) {
            const data = await res.json();
            if (data.analysis?.descricao_visual) {
              finalContent = finalContent
                ? `${finalContent} — [Cena da Foto]: ${data.analysis.descricao_visual}`
                : `[Fotografia]: ${data.analysis.descricao_visual}`;
            }
          }
        }
      }

      await addCloneExtraMemory(activeClone, {
        category: memCategory,
        content: finalContent || 'Registro multimídia adicionado ao cérebro biográfico.',
        mediaUrl,
      });

      setMemContent('');
      setMemFile(null);
      toast({
        title: 'Memória absorvida!',
        description: `${activeClone.name} já se lembra deste novo relato nas próximas conversas.`,
      });
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao salvar memória', description: err?.message });
    } finally {
      setSavingMemory(false);
    }
  };

  if (isLoading) {
    return (
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        <Skeleton className="h-[560px] w-full rounded-2xl" />
      </main>
    );
  }

  if (clones.length === 0) {
    return (
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        <Card className="card-glow border-dashed">
          <CardContent className="py-16 text-center space-y-4">
            <Bot className="w-12 h-12 text-primary mx-auto" />
            <h2 className="text-2xl font-bold">Crie um Avatar Digital para conversar</h2>
            <p className="text-sm text-muted-foreground max-w-md mx-auto">
              Você ainda não possui nenhum Avatar Digital configurado. Crie o primeiro em 5 passos rápidos.
            </p>
            <Button onClick={() => router.push('/dashboard/avatar-digital?new=1')} className="button-glow font-bold">
              <PlusCircle className="w-4 h-4 mr-2" />
              Criar Avatar Digital
            </Button>
          </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-black tracking-tighter text-glow">Chat com Avatares & Baú Biográfico</h1>
            <BetaBadge size="sm" />
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Converse por texto e voz com seus Avatares Digitais e alimente continuamente o cérebro biográfico com novas histórias.
          </p>
        </div>
        <Button onClick={() => router.push('/dashboard/avatar-digital?new=1')} variant="outline">
          <PlusCircle className="w-4 h-4 mr-2" />
          Novo Avatar
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Lista de Avatares */}
        <Card className="lg:col-span-4 h-fit">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm uppercase tracking-wider text-primary">Seus Avatares Digitais</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {clones.map((c) => {
              const selected = c.id === activeClone?.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCloneId(c.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                    selected
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/40 bg-card'
                  }`}
                >
                  <Avatar className="w-11 h-11 border border-primary/50 shrink-0">
                    <AvatarImage src={c.avatarUrl || undefined} />
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {c.name.slice(0, 2).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1">
                    <div className="font-bold text-sm truncate">{c.name}</div>
                    <div className="text-xs text-muted-foreground truncate">
                      {c.relationship} • {c.voiceId ? 'Voz ElevenLabs' : 'Voz Neural'}
                    </div>
                  </div>
                  <Badge variant={c.status === 'approved' ? 'default' : 'secondary'} className="text-[10px]">
                    {c.status === 'approved' ? 'Ativo' : 'Rascunho'}
                  </Badge>
                </button>
              );
            })}
          </CardContent>
        </Card>

        {/* Área Principal: WebChat + Baú Biográfico */}
        {activeClone && (
          <div className="lg:col-span-8">
            <Tabs defaultValue="chat" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <TabsList>
                  <TabsTrigger value="chat">
                    <MessageCircle className="w-4 h-4 mr-1.5" />
                    Conversa ao Vivo
                  </TabsTrigger>
                  <TabsTrigger value="vault">
                    <BookMarked className="w-4 h-4 mr-1.5" />
                    Baú Biográfico ({activeClone.extraMemories?.length || 0})
                  </TabsTrigger>
                </TabsList>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => router.push(`/dashboard/avatar-digital?edit=${activeClone.id}`)}
                  >
                    <Sliders className="w-3.5 h-3.5 mr-1" />
                    Calibrar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => router.push(`/dashboard/arvore-genealogica?focus=${activeClone.id}`)}
                  >
                    <TreePine className="w-3.5 h-3.5 mr-1" />
                    Ver na Árvore
                  </Button>
                </div>
              </div>

              <TabsContent value="chat">
                <div className="rounded-2xl border border-border overflow-hidden bg-[#0b141a] text-white flex flex-col h-[560px] shadow-xl">
                  <div className="bg-[#202c33] px-5 py-3.5 flex items-center justify-between border-b border-white/10">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-10 h-10 border border-primary">
                        <AvatarImage src={activeClone.avatarUrl || undefined} />
                        <AvatarFallback className="bg-primary/20 text-primary font-bold">
                          {activeClone.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h4 className="font-bold text-sm leading-tight">{activeClone.name}</h4>
                        <span className="text-[11px] text-emerald-400">
                          {sending ? 'digitando / gravando áudio...' : 'online • Memória & Voz Ativas'}
                        </span>
                      </div>
                    </div>
                    {activeClone.conversationSummary && (
                      <Badge variant="outline" className="border-emerald-400/40 text-emerald-300 text-[10px] hidden sm:inline-flex">
                        Memória Evolutiva Ativa
                      </Badge>
                    )}
                  </div>

                  <div className="flex-1 p-4 overflow-y-auto space-y-3">
                    {(activeClone.messages || []).length === 0 ? (
                      <div className="h-full flex flex-col items-center justify-center text-center text-slate-400 text-xs px-6">
                        <MessageCircle className="w-10 h-10 mb-2 text-emerald-400/60" />
                        <p>Envie a primeira mensagem para conversar com {activeClone.name}.</p>
                      </div>
                    ) : (
                      (activeClone.messages || []).map((msg) => {
                        const isUser = msg.sender === 'user';
                        return (
                          <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                            <div
                              className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm space-y-2 ${
                                isUser
                                  ? 'bg-[#005c4b] text-white rounded-tr-sm'
                                  : 'bg-[#202c33] text-slate-100 rounded-tl-sm'
                              }`}
                            >
                              <p className="leading-relaxed">{msg.text}</p>
                              {!isUser && (
                                <div className="flex items-center justify-between gap-3 pt-1 border-t border-white/10">
                                  <button
                                    type="button"
                                    onClick={() => playAudio(msg)}
                                    className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" />
                                    {msg.audioUrl ? 'Ouvir Voz Clonada' : 'Ouvir Áudio'}
                                  </button>
                                  <span className="text-[10px] text-slate-400">
                                    {new Date(msg.timestamp).toLocaleTimeString('pt-BR', {
                                      hour: '2-digit',
                                      minute: '2-digit',
                                    })}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        );
                      })
                    )}
                    {sending && (
                      <div className="flex justify-start">
                        <div className="px-3.5 py-2 rounded-2xl bg-[#202c33] text-xs text-slate-300 flex items-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                          {activeClone.name} está respondendo...
                        </div>
                      </div>
                    )}
                    <div ref={endRef} />
                  </div>

                  <form onSubmit={handleSendMessage} className="bg-[#202c33] p-3 flex items-center gap-2">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder={`Escreva sua mensagem para ${activeClone.name}...`}
                      className="flex-1 bg-[#2a3942] text-sm text-white placeholder-slate-400 px-4 py-2.5 rounded-full outline-none"
                    />
                    <Button type="submit" size="icon" disabled={sending || !inputText.trim()} className="rounded-full button-glow">
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>
              </TabsContent>

              <TabsContent value="vault" className="space-y-4">
                <Card className="card-glow">
                  <CardHeader>
                    <CardTitle className="text-lg">Adicionar Lembrança ao Cérebro de {activeClone.name}</CardTitle>
                    <CardDescription>
                      Lembrou de uma história, piada interna, receita ou conselho? Adicione aqui e o Avatar passa a recordar imediatamente.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleAddMemoryToVault} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label>Categoria da Memória</Label>
                          <Select value={memCategory} onValueChange={setMemCategory}>
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="História de Família">História de Família / Infância</SelectItem>
                              <SelectItem value="Conselho / Sabedoria">Conselho ou Lição de Vida</SelectItem>
                              <SelectItem value="Receita / Gosto Pessoal">Receita ou Gosto Pessoal</SelectItem>
                              <SelectItem value="Data Especial">Data Especial / Fato Marcante</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <Label>Anexar Foto, Áudio ou Vídeo (Opcional)</Label>
                          <Input
                            type="file"
                            accept="image/*,audio/*,video/*"
                            onChange={(e) => setMemFile(e.target.files?.[0] || null)}
                          />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <Label>Descreva a memória em detalhes</Label>
                        <Textarea
                          rows={3}
                          value={memContent}
                          onChange={(e) => setMemContent(e.target.value)}
                          placeholder="Ex: Em 1998 viajamos todos para a praia em um Fusca azul e rimos a viagem inteira..."
                        />
                      </div>

                      <Button type="submit" disabled={savingMemory} className="button-glow font-bold">
                        {savingMemory ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                        Guardar no Cérebro Biográfico
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Memórias Registradas ({activeClone.extraMemories?.length || 0})</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {(activeClone.extraMemories || []).length === 0 ? (
                      <p className="text-xs text-muted-foreground">Nenhuma memória extra registrada ainda.</p>
                    ) : (
                      (activeClone.extraMemories || []).map((m) => (
                        <div key={m.id} className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="secondary" className="text-[10px]">{m.category}</Badge>
                            <span className="text-[10px] text-muted-foreground">
                              {new Date(m.createdAt).toLocaleDateString('pt-BR')}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm leading-relaxed">{m.content}</p>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        )}
      </div>
    </main>
  );
}

export default function AvatarChatPage() {
  return (
    <Suspense fallback={<div className="p-6"><Skeleton className="h-[560px] w-full" /></div>}>
      <AvatarChatContent />
    </Suspense>
  );
}
