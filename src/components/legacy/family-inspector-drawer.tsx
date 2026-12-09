"use client";

import { useState, useRef } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Image as ImageIcon,
  Mic,
  Mail,
  LockKeyhole,
  Trash2,
  Loader2,
  Square,
  X,
  Pencil,
  Calendar,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { FamilyMember, LegacyAISettings } from '@/lib/types';

interface FamilyInspectorDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  member: FamilyMember | null;
  isGuardian: boolean;
  settings?: LegacyAISettings;
  onToggleGuardian: (memberId: string | null) => Promise<void>;
  onEdit: (member: FamilyMember) => void;
  onDelete: (memberId: string) => Promise<void>;
  onUploadMedia: (file: File) => Promise<string>;
  onAddCapsule: (
    member: FamilyMember,
    capsule: { type: 'letter' | 'voice' | 'photo'; content: string; tags?: string[]; mediaUrl?: string | null }
  ) => Promise<void>;
}

export function FamilyInspectorDrawer({
  open,
  onOpenChange,
  member,
  isGuardian,
  settings,
  onToggleGuardian,
  onEdit,
  onDelete,
  onUploadMedia,
  onAddCapsule,
}: FamilyInspectorDrawerProps) {
  const { toast } = useToast();
  const [composerType, setComposerType] = useState<'letter' | 'voice' | 'photo' | null>(null);
  const [capsuleText, setCapsuleText] = useState('');
  const [capsuleTags, setCapsuleTags] = useState('');
  const [capsuleFile, setCapsuleFile] = useState<File | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [savingCapsule, setSavingCapsule] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  if (!member) return null;

  const startVoiceRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      mr.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: mr.mimeType || 'audio/webm' });
        setRecordedBlob(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      mediaRecorderRef.current = mr;
      mr.start();
      setIsRecording(true);
    } catch {
      toast({
        variant: 'destructive',
        title: 'Microfone indisponível',
        description: 'Permita o acesso ao microfone no navegador ou anexe um arquivo de áudio.',
      });
    }
  };

  const stopVoiceRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleSaveCapsule = async () => {
    if (!composerType) return;
    if (!capsuleText.trim() && !capsuleFile && !recordedBlob) {
      toast({ variant: 'destructive', title: 'Conteúdo vazio', description: 'Escreva uma mensagem ou anexe uma mídia.' });
      return;
    }

    setSavingCapsule(true);
    try {
      let mediaUrl: string | null = null;
      let finalContent = capsuleText.trim();

      const fileToProcess =
        capsuleFile ||
        (recordedBlob ? new File([recordedBlob], `capsula_${Date.now()}.webm`, { type: recordedBlob.type || 'audio/webm' }) : null);

      if (fileToProcess) {
        try {
          mediaUrl = await onUploadMedia(fileToProcess);
        } catch {
          // Continue even if storage upload fails
        }

        if (composerType === 'voice' || fileToProcess.type.startsWith('audio/')) {
          try {
            const fd = new FormData();
            fd.append('audio', fileToProcess);
            if (settings?.groqKey) fd.append('groqKey', settings.groqKey);
            const res = await fetch('/api/legacy/transcribe', { method: 'POST', body: fd });
            if (res.ok) {
              const data = await res.json();
              if (data.text) {
                finalContent = finalContent ? `${finalContent} — [Voz]: "${data.text}"` : `"${data.text}"`;
              }
            }
          } catch {
            // Non-blocking transcription
          }
        }
      }

      const tags = capsuleTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean);

      await onAddCapsule(member, {
        type: composerType,
        content:
          finalContent ||
          (composerType === 'voice'
            ? 'Cápsula de voz gravada diretamente para o cofre.'
            : composerType === 'photo'
              ? 'Fotografia preservada na linha do tempo.'
              : 'Registro afetivo dedicado.'),
        tags,
        mediaUrl,
      });

      toast({ title: 'Cápsula salva!', description: `Adicionada à linha do tempo de ${member.name}.` });
      setComposerType(null);
      setCapsuleText('');
      setCapsuleTags('');
      setCapsuleFile(null);
      setRecordedBlob(null);
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao salvar', description: err?.message || 'Tente novamente.' });
    } finally {
      setSavingCapsule(false);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-[460px] flex flex-col p-0">
        <ScrollArea className="flex-1 p-6">
          <SheetHeader className="text-left pb-4 border-b border-border">
            <div className="flex items-center gap-3.5">
              <Avatar className="w-14 h-14 border-2 border-primary">
                <AvatarImage src={member.avatarUrl || undefined} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">
                  {member.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <SheetTitle className="text-2xl font-black truncate">{member.name}</SheetTitle>
                <SheetDescription className="flex items-center gap-2 flex-wrap mt-0.5">
                  <span>{member.relationship}</span>
                  {member.age ? <span>• {member.age} anos</span> : null}
                </SheetDescription>
                {member.inviteDateLabel && (
                  <p className="text-[11px] text-primary mt-1 font-medium">{member.inviteDateLabel}</p>
                )}
              </div>
            </div>
          </SheetHeader>

          <div className="space-y-5 py-5">
            {/* Guardião da Chave */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0">
                  <LockKeyhole className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold">Guardião da Chave — Minha Herança Digital</h4>
                  <p className="text-[11px] text-muted-foreground mt-0.5 leading-relaxed">
                    {isGuardian
                      ? `${member.name} é atualmente o(a) Guardião da Chave do seu legado digital.`
                      : 'A pessoa escolhida poderá destravar e compartilhar seu legado com os demais herdeiros.'}
                  </p>
                </div>
              </div>
              <Button
                type="button"
                size="sm"
                variant={isGuardian ? 'default' : 'outline'}
                className="w-full"
                onClick={() => onToggleGuardian(isGuardian ? null : member.id)}
              >
                {isGuardian ? '✓ Guardião da Chave Ativo (Clique para remover)' : 'Tornar Guardião da Chave'}
              </Button>
            </div>

            {/* Ações rápidas */}
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <Button size="sm" variant="outline" onClick={() => onEdit(member)} className="flex-1">
                <Pencil className="w-3.5 h-3.5 mr-1.5" />
                Editar Dados
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="text-destructive hover:text-destructive"
                onClick={async () => {
                  await onDelete(member.id);
                  onOpenChange(false);
                }}
              >
                <Trash2 className="w-3.5 h-3.5 mr-1.5" />
                Remover
              </Button>
            </div>

            {/* Reflexão / Destaque */}
            {(member.poeticSummary || member.whyTheyMatter) && (
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm italic text-foreground leading-relaxed">
                  &ldquo;{member.poeticSummary || member.whyTheyMatter}&rdquo;
                </p>
              </div>
            )}

            {/* Composer de Cápsula */}
            {composerType && (
              <div className="p-4 rounded-xl bg-card border-2 border-primary/40 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {composerType === 'photo'
                      ? 'Nova Fotografia'
                      : composerType === 'voice'
                        ? 'Nova Cápsula de Voz'
                        : 'Nova Carta / Lembrança'}
                  </span>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6"
                    onClick={() => {
                      setComposerType(null);
                      setCapsuleFile(null);
                      setRecordedBlob(null);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                {composerType === 'photo' && (
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setCapsuleFile(e.target.files?.[0] || null)}
                  />
                )}

                {composerType === 'voice' && (
                  <div className="flex flex-col items-center gap-2 py-2">
                    <Button
                      type="button"
                      size="icon"
                      className={`w-12 h-12 rounded-full ${isRecording ? 'bg-destructive hover:bg-destructive/90 animate-pulse' : 'button-glow'}`}
                      onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                    >
                      {isRecording ? <Square className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
                    </Button>
                    <span className="text-xs text-muted-foreground">
                      {isRecording
                        ? 'Gravando... toque para parar'
                        : recordedBlob
                          ? 'Áudio gravado pronto para salvar!'
                          : 'Toque para gravar ou anexe um áudio abaixo'}
                    </span>
                    <Input
                      type="file"
                      accept="audio/*"
                      onChange={(e) => setCapsuleFile(e.target.files?.[0] || null)}
                    />
                  </div>
                )}

                <Textarea
                  rows={3}
                  value={capsuleText}
                  onChange={(e) => setCapsuleText(e.target.value)}
                  placeholder="Escreva a lembrança, carta ou legenda para a linha do tempo..."
                />

                <Input
                  value={capsuleTags}
                  onChange={(e) => setCapsuleTags(e.target.value)}
                  placeholder="Tags separadas por vírgula (ex: Família, Infância, Conselho)"
                />

                <Button
                  type="button"
                  onClick={handleSaveCapsule}
                  disabled={savingCapsule}
                  className="w-full button-glow font-bold"
                >
                  {savingCapsule && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Guardar na Linha do Tempo
                </Button>
              </div>
            )}

            {/* Linha do Tempo */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                Linha do Tempo ({member.memories?.length || 0})
              </h4>
              {(member.memories || []).map((item) => (
                <div key={item.id} className="p-4 rounded-xl bg-muted/30 border border-border space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-primary">{item.dateLabel}</span>
                    <div className="flex flex-wrap gap-1">
                      {(item.tags || []).map((t, i) => (
                        <Badge key={i} variant="secondary" className="text-[10px]">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {item.mediaUrl && item.type === 'photo' && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={item.mediaUrl}
                      alt="Memória"
                      className="w-full max-h-48 object-cover rounded-lg border border-border"
                    />
                  )}
                  {item.mediaUrl && item.type === 'voice' && (
                    <audio controls src={item.mediaUrl} className="w-full h-9" />
                  )}
                  <p className="text-xs sm:text-sm text-foreground leading-relaxed">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollArea>

        {/* Dock Inferior de Gravação Direta */}
        <div className="p-4 border-t border-border bg-card text-center">
          <span className="text-xs italic text-muted-foreground block mb-2.5">
            Nova cápsula para {member.name}
          </span>
          <div className="flex items-center justify-center gap-4">
            <Button
              type="button"
              variant={composerType === 'photo' ? 'default' : 'outline'}
              size="icon"
              className="w-11 h-11 rounded-full"
              title="Guardar Fotografia"
              onClick={() => setComposerType('photo')}
            >
              <ImageIcon className="w-5 h-5" />
            </Button>
            <Button
              type="button"
              size="icon"
              className="w-14 h-14 rounded-full button-glow"
              title="Gravar Cápsula de Voz"
              onClick={() => setComposerType('voice')}
            >
              <Mic className="w-6 h-6" />
            </Button>
            <Button
              type="button"
              variant={composerType === 'letter' ? 'default' : 'outline'}
              size="icon"
              className="w-11 h-11 rounded-full"
              title="Escrever Carta ou Lembrança"
              onClick={() => setComposerType('letter')}
            >
              <Mail className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
