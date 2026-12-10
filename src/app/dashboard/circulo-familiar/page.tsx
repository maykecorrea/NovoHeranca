"use client";

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import {
  LockKeyhole,
  ScrollText,
  UserPlus,
  Users,
  Sparkles,
  BookOpen,
  MessageCircle,
  TreePine,
  Bot,
} from 'lucide-react';
import { useLegacyData } from '@/hooks/use-legacy-data';
import { FamilyMemberModal } from '@/components/legacy/family-member-modal';
import { FamilyInspectorDrawer } from '@/components/legacy/family-inspector-drawer';
import { GuardianAgreementModal } from '@/components/legacy/guardian-agreement-modal';
import { useToast } from '@/hooks/use-toast';
import { BetaBadge } from '@/components/ui/beta-badge';
import type { FamilyMember, UnifiedTreeMember } from '@/lib/types';

export default function CirculoFamiliarPage() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    clones,
    familyCircle,
    unifiedMembers,
    settings,
    isLoading,
    uploadLegacyMedia,
    saveFamilyMember,
    deleteFamilyMember,
    addFamilyCapsule,
    setGuardianKeyHolder,
    acceptGuardianTerms,
  } = useLegacyData();

  const [filter, setFilter] = useState<'all' | 'voice' | 'guardian'>('all');
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [drawerMemberId, setDrawerMemberId] = useState<string | null>(null);
  const [agreementOpen, setAgreementOpen] = useState(false);

  const nonSelfMembers = useMemo(
    () => unifiedMembers.filter((m) => !m.isSelfUser),
    [unifiedMembers]
  );

  const guardianMember = useMemo(
    () => nonSelfMembers.find((m) => m.id === settings.guardianKeyId) || null,
    [nonSelfMembers, settings.guardianKeyId]
  );

  const filteredMembers = useMemo(() => {
    if (filter === 'voice') return nonSelfMembers.filter((m) => m.isDigitalRelative);
    if (filter === 'guardian') return nonSelfMembers.filter((m) => m.id === settings.guardianKeyId);
    return nonSelfMembers;
  }, [nonSelfMembers, filter, settings.guardianKeyId]);

  const drawerMember = familyCircle.find((f) => f.id === drawerMemberId) || null;

  const handleOpenMemberDrawer = async (item: UnifiedTreeMember) => {
    const existing = familyCircle.find((f) => f.id === item.id);
    if (existing) {
      setDrawerMemberId(existing.id);
      return;
    }
    if (item.isDigitalRelative) {
      router.push(`/dashboard/avatar-chat?clone=${item.id}`);
      return;
    }
    const created = await saveFamilyMember({
      name: item.name,
      relationship: item.relationship,
      whyTheyMatter: item.poeticSummary || '',
      avatarUrl: item.avatarUrl || '',
    });
    setDrawerMemberId(created.id);
  };

  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-3xl font-black tracking-tighter text-glow">Círculo Familiar & Guardiões</h1>
            <BetaBadge size="sm" />
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Suas pessoas queridas, cápsulas afetivas dedicadas e a custódia do seu legado no Minha Herança Digital.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => router.push('/dashboard/arvore-genealogica')}>
            <TreePine className="w-4 h-4 mr-2" />
            Ver Árvore 3D
          </Button>
          <Button
            onClick={() => {
              setEditingMember(null);
              setAddModalOpen(true);
            }}
            className="button-glow font-bold"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Adicionar Familiar
          </Button>
        </div>
      </div>

      {/* GUARDIÃO DA CHAVE BAR */}
      <Card className="card-glow border-emerald-500/30">
        <CardContent className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-500 flex items-center justify-center shrink-0">
              <LockKeyhole className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-bold text-sm sm:text-base">
                  Guardião da Chave Minha Herança Digital —{' '}
                  {guardianMember ? (
                    <span className="text-emerald-500">{guardianMember.name}</span>
                  ) : (
                    <span className="text-muted-foreground">Ainda ninguém guarda a chave</span>
                  )}
                </h3>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-500 text-[10px]">
                  Protocolo de Custódia
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                Quando chegar a hora, a pessoa escolhida do seu círculo poderá destravar e compartilhar seu legado com o restante da família.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Button variant="outline" size="sm" onClick={() => setAgreementOpen(true)}>
              <ScrollText className="w-4 h-4 mr-1.5 text-primary" />
              {settings.guardianTermsAccepted ? 'Acordo Assinado' : 'Ver Acordo'}
            </Button>

            <Select
              value={settings.guardianKeyId || '__none__'}
              onValueChange={async (val) => {
                const nextId = val === '__none__' ? null : val;
                await setGuardianKeyHolder(nextId);
                toast({
                  title: nextId ? 'Guardião da Chave atualizado!' : 'Guardião removido',
                  description: nextId
                    ? 'O selo de Guardião já está sincronizado na Árvore Genealógica 3D.'
                    : 'Você pode escolher um novo guardião quando quiser.',
                });
              }}
            >
              <SelectTrigger className="w-full sm:w-56">
                <SelectValue placeholder="Escolha seu Guardião" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__none__">Nenhum Guardião selecionado</SelectItem>
                {nonSelfMembers.map((m) => (
                  <SelectItem key={m.id} value={m.id}>
                    {m.name} ({m.relationship})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Filtros */}
      <div className="flex flex-wrap items-center gap-2 border-b border-border pb-3">
        <Button
          size="sm"
          variant={filter === 'all' ? 'default' : 'outline'}
          onClick={() => setFilter('all')}
        >
          <Users className="w-3.5 h-3.5 mr-1.5" />
          Todos ({nonSelfMembers.length})
        </Button>
        <Button
          size="sm"
          variant={filter === 'voice' ? 'default' : 'outline'}
          onClick={() => setFilter('voice')}
        >
          <Sparkles className="w-3.5 h-3.5 mr-1.5 text-emerald-500" />
          Avatares com Voz & IA ({clones.length})
        </Button>
        <Button
          size="sm"
          variant={filter === 'guardian' ? 'default' : 'outline'}
          onClick={() => setFilter('guardian')}
        >
          <LockKeyhole className="w-3.5 h-3.5 mr-1.5 text-amber-500" />
          Guardião da Chave ({guardianMember ? 1 : 0})
        </Button>
      </div>

      {/* Grid de Familiares */}
      {isLoading ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-52 w-full rounded-2xl" />
          <Skeleton className="h-52 w-full rounded-2xl" />
        </div>
      ) : filteredMembers.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="py-12 text-center space-y-3">
            <Users className="w-10 h-10 text-muted-foreground mx-auto" />
            <h3 className="font-bold text-lg">Nenhum familiar neste filtro</h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              Adicione familiares ao Círculo Familiar ou crie um Avatar Digital para preencher sua Árvore Genealógica 3D.
            </p>
            <div className="flex justify-center gap-2 pt-2">
              <Button onClick={() => setAddModalOpen(true)} className="button-glow">
                <UserPlus className="w-4 h-4 mr-1.5" />
                Adicionar Familiar
              </Button>
              <Button variant="outline" onClick={() => router.push('/dashboard/avatar-digital?new=1')}>
                <Bot className="w-4 h-4 mr-1.5" />
                Criar Avatar Digital
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredMembers.map((member) => {
            const isG = settings.guardianKeyId === member.id;
            const famObj = familyCircle.find((f) => f.id === member.id);
            return (
              <Card
                key={member.id}
                className={`card-glow flex flex-col justify-between transition-all hover:border-primary/60 ${
                  isG ? 'border-emerald-500/60' : ''
                }`}
              >
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <Avatar className={`w-14 h-14 border-2 shrink-0 overflow-hidden ${isG ? 'border-emerald-500' : 'border-primary/60'}`}>
                        <AvatarImage src={member.avatarUrl || undefined} className="object-cover" />
                        <AvatarFallback className="bg-primary/10 text-primary font-bold">
                          {member.name.slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <CardTitle className="text-base truncate">{member.name}</CardTitle>
                        <CardDescription className="truncate">
                          {member.relationship}
                          {member.age ? ` • ${member.age} anos` : ''}
                        </CardDescription>
                      </div>
                    </div>
                    {isG && (
                      <Badge className="bg-emerald-500 text-white shrink-0 text-[10px]">
                        <LockKeyhole className="w-3 h-3 mr-1" />
                        Guardião
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-2.5 text-xs flex-1">
                  <div className="flex flex-wrap gap-1.5">
                    {member.isDigitalRelative && (
                      <Badge variant="outline" className="border-primary/40 text-primary text-[10px]">
                        Avatar Digital (Clone)
                      </Badge>
                    )}
                    {member.isRecipient && (
                      <Badge variant="secondary" className="text-[10px]">
                        Herdeiro Digital
                      </Badge>
                    )}
                    {famObj && (
                      <Badge variant="outline" className="text-[10px]">
                        {famObj.memories?.length || 0} cápsula(s)
                      </Badge>
                    )}
                  </div>
                  {member.poeticSummary && (
                    <p className="text-muted-foreground italic line-clamp-3 leading-relaxed">
                      &ldquo;{member.poeticSummary}&rdquo;
                    </p>
                  )}
                </CardContent>

                <CardFooter className="pt-3 border-t border-border flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    variant={member.isDigitalRelative ? 'default' : 'secondary'}
                    onClick={() => handleOpenMemberDrawer(member)}
                  >
                    {member.isDigitalRelative ? (
                      <>
                        <MessageCircle className="w-3.5 h-3.5 mr-1.5" />
                        Conversar
                      </>
                    ) : (
                      <>
                        <BookOpen className="w-3.5 h-3.5 mr-1.5" />
                        Linha do Tempo & Cápsulas
                      </>
                    )}
                  </Button>
                  <Button
                    size="icon"
                    variant="outline"
                    className="h-8 w-8"
                    title="Ver na Árvore Genealógica 3D"
                    onClick={() => router.push(`/dashboard/arvore-genealogica?focus=${member.id}`)}
                  >
                    <TreePine className="w-3.5 h-3.5" />
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}

      <FamilyMemberModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        editingMember={editingMember}
        settings={settings}
        onUploadPhoto={(file) => uploadLegacyMedia(file, 'avatars')}
        onSave={async (data) => {
          const saved = await saveFamilyMember(data);
          toast({
            title: editingMember ? 'Familiar atualizado!' : 'Familiar adicionado!',
            description: `${saved.name} já aparece no Círculo Familiar e na Árvore Genealógica 3D.`,
          });
        }}
      />

      <FamilyInspectorDrawer
        open={Boolean(drawerMember)}
        onOpenChange={(open) => {
          if (!open) setDrawerMemberId(null);
        }}
        member={drawerMember}
        isGuardian={Boolean(drawerMember && settings.guardianKeyId === drawerMember.id)}
        settings={settings}
        onToggleGuardian={async (id) => {
          await setGuardianKeyHolder(id);
          toast({ title: id ? 'Guardião da Chave definido!' : 'Guardião removido' });
        }}
        onEdit={(m) => {
          setDrawerMemberId(null);
          setEditingMember(m);
          setAddModalOpen(true);
        }}
        onDelete={async (id) => {
          await deleteFamilyMember(id);
          toast({ title: 'Familiar removido' });
        }}
        onUploadMedia={(file) => uploadLegacyMedia(file, 'capsules')}
        onAddCapsule={async (m, cap) => {
          await addFamilyCapsule(m, cap);
        }}
      />

      <GuardianAgreementModal
        open={agreementOpen}
        onOpenChange={setAgreementOpen}
        accepted={Boolean(settings.guardianTermsAccepted)}
        acceptedAt={settings.guardianTermsAcceptedAt}
        onAccept={async () => {
          await acceptGuardianTerms();
          toast({ title: 'Acordo de Custódia assinado!', description: 'Registro salvo na sua conta.' });
        }}
      />
    </main>
  );
}
