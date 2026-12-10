"use client";

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Bot,
  PlusCircle,
  MessageCircle,
  Sliders,
  TreePine,
  Trash2,
  Mic,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useLegacyData } from '@/hooks/use-legacy-data';
import { AvatarWizard } from '@/components/legacy/avatar-wizard';
import { useToast } from '@/hooks/use-toast';
import { BetaBadge } from '@/components/ui/beta-badge';
import type { DigitalClone } from '@/lib/types';

function AvatarDigitalContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  const {
    clones,
    settings,
    isLoading,
    saveDigitalClone,
    deleteDigitalClone,
    saveLegacySettings,
    uploadLegacyMedia,
  } = useLegacyData();

  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingClone, setEditingClone] = useState<DigitalClone | null>(null);

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditingClone(null);
      setWizardOpen(true);
    } else {
      const editId = searchParams.get('edit');
      if (editId && clones.length > 0) {
        const found = clones.find((c) => c.id === editId);
        if (found) {
          setEditingClone(found);
          setWizardOpen(true);
        }
      }
    }
  }, [searchParams, clones]);

  if (wizardOpen) {
    return (
      <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
        <AvatarWizard
          initialClone={editingClone}
          settings={settings}
          onSaveClone={saveDigitalClone}
          onSaveSettings={saveLegacySettings}
          onUploadMedia={uploadLegacyMedia}
          onClose={() => {
            setWizardOpen(false);
            setEditingClone(null);
            router.replace('/dashboard/avatar-digital');
          }}
          onCompleted={() => {
            setWizardOpen(false);
            setEditingClone(null);
            router.replace('/dashboard/avatar-digital');
          }}
        />
      </main>
    );
  }

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="outline" className="border-primary/40 text-primary mb-1.5">
            <Sparkles className="w-3 h-3 mr-1" />
            Clonagem Comportamental & Biométrica Vocal
          </Badge>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-black tracking-tighter text-glow">Avatar Digital (Clone)</h1>
            <BetaBadge size="sm" />
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Crie e calibre Avatares Digitais com a voz real, o jeito de falar, memórias e opiniões de quem você ama — ou do seu próprio legado.
          </p>
        </div>

        <Button
          onClick={() => {
            setEditingClone(null);
            setWizardOpen(true);
          }}
          className="button-glow font-bold shrink-0"
        >
          <PlusCircle className="w-4 h-4 mr-2" />
          Criar Novo Avatar Digital
        </Button>
      </div>

      {/* Resumo Rápido */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Avatares Criados</CardTitle>
            <Bot className="w-4 h-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clones.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Avatares Ativos</CardTitle>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clones.filter((c) => c.status === 'approved').length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium">Vozes Clonadas (ElevenLabs)</CardTitle>
            <Mic className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clones.filter((c) => Boolean(c.voiceId)).length}</div>
          </CardContent>
        </Card>
      </div>

      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64 w-full rounded-2xl" />
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      ) : clones.length === 0 ? (
        <Card className="card-glow border-dashed">
          <CardContent className="py-14 text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 text-primary flex items-center justify-center mx-auto">
              <Bot className="w-8 h-8" />
            </div>
            <div className="max-w-md mx-auto space-y-1.5">
              <h3 className="text-xl font-bold">Nenhum Avatar Digital criado ainda</h3>
              <p className="text-sm text-muted-foreground">
                Comece agora em 5 passos guiados: defina identidade, DNA comportamental com auditoria IFC, clonagem de voz ElevenLabs, teste ao vivo e integração com WhatsApp.
              </p>
            </div>
            <Button
              onClick={() => {
                setEditingClone(null);
                setWizardOpen(true);
              }}
              size="lg"
              className="button-glow font-bold"
            >
              <PlusCircle className="w-4 h-4 mr-2" />
              Criar Meu Primeiro Avatar Digital
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {clones.map((clone) => (
            <Card key={clone.id} className="card-glow flex flex-col justify-between overflow-hidden">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar className="w-14 h-14 border-2 border-primary shrink-0">
                      <AvatarImage src={clone.avatarUrl || undefined} />
                      <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                        {clone.name.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <CardTitle className="text-lg truncate">{clone.name}</CardTitle>
                      <CardDescription className="truncate">
                        {clone.relationship} • {clone.purpose === 'in_memoriam' ? 'Em Memória' : 'Em Vida'}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge variant={clone.status === 'approved' ? 'default' : 'secondary'} className="shrink-0">
                    {clone.status === 'approved' ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Ativo
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 mr-1" />
                        Rascunho
                      </>
                    )}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-3 text-xs flex-1">
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="outline" className={clone.voiceId ? 'border-emerald-500/40 text-emerald-500' : ''}>
                    <Mic className="w-3 h-3 mr-1" />
                    {clone.voiceId ? 'Voz ElevenLabs HD' : 'Voz Neural'}
                  </Badge>
                  {clone.readinessEvaluation && (
                    <Badge variant="outline">
                      IFC {clone.readinessEvaluation.score}/100
                    </Badge>
                  )}
                  <Badge variant="outline">
                    {(clone.extraMemories?.length || 0) + (clone.memoriesText ? 1 : 0)} memória(s)
                  </Badge>
                </div>

                {clone.tone && (
                  <p className="text-muted-foreground line-clamp-2">
                    <strong className="text-foreground">Jeito de ser:</strong> {clone.tone}
                  </p>
                )}

                {clone.memoriesText && (
                  <p className="text-muted-foreground italic line-clamp-2">
                    &ldquo;{clone.memoriesText}&rdquo;
                  </p>
                )}
              </CardContent>

              <CardFooter className="pt-3 border-t border-border flex flex-wrap gap-2">
                <Button
                  size="sm"
                  className="flex-1 button-glow font-bold"
                  onClick={() => router.push(`/dashboard/avatar-chat?clone=${clone.id}`)}
                >
                  <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                  Conversar
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setEditingClone(clone);
                    setWizardOpen(true);
                  }}
                >
                  <Sliders className="w-3.5 h-3.5 mr-1" />
                  Calibrar
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="h-8 w-8"
                  title="Ver na Árvore Genealógica 3D"
                  onClick={() => router.push(`/dashboard/arvore-genealogica?focus=${clone.id}`)}
                >
                  <TreePine className="w-3.5 h-3.5" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-destructive hover:text-destructive"
                  title="Excluir Avatar"
                  onClick={async () => {
                    if (!window.confirm(`Deseja remover o Avatar Digital "${clone.name}"?`)) return;
                    await deleteDigitalClone(clone.id);
                    toast({ title: 'Avatar removido', description: `${clone.name} foi excluído.` });
                  }}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}

export default function AvatarDigitalPage() {
  return (
    <Suspense fallback={<div className="p-6"><Skeleton className="h-96 w-full" /></div>}>
      <AvatarDigitalContent />
    </Suspense>
  );
}
