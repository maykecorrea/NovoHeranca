"use client";

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';
import { useLegacyData } from '@/hooks/use-legacy-data';
import { GenealogicalTree3D } from '@/components/legacy/genealogical-tree-3d';
import { FamilyMemberModal } from '@/components/legacy/family-member-modal';
import { FamilyInspectorDrawer } from '@/components/legacy/family-inspector-drawer';
import { useToast } from '@/hooks/use-toast';
import type { FamilyMember, UnifiedTreeMember } from '@/lib/types';

function ArvoreGenealogicaContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const focusId = searchParams.get('focus');
  const { toast } = useToast();

  const {
    unifiedMembers,
    familyCircle,
    settings,
    isLoading,
    uploadLegacyMedia,
    saveFamilyMember,
    deleteFamilyMember,
    addFamilyCapsule,
    setGuardianKeyHolder,
  } = useLegacyData();

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<FamilyMember | null>(null);
  const [drawerMemberId, setDrawerMemberId] = useState<string | null>(null);

  const drawerMember = familyCircle.find((f) => f.id === drawerMemberId) || null;

  const handleOpenTimeline = async (treeMember: UnifiedTreeMember) => {
    const existingFamily = familyCircle.find((f) => f.id === treeMember.id);
    if (existingFamily) {
      setDrawerMemberId(existingFamily.id);
      return;
    }

    if (treeMember.isDigitalRelative) {
      router.push(`/dashboard/avatar-chat?clone=${treeMember.id}`);
      return;
    }

    // Para titular ou herdeiro digital ainda sem cápsulas no círculo familiar, cria registro vinculado
    if (treeMember.sourceType === 'recipient' || treeMember.sourceType === 'self') {
      try {
        const created = await saveFamilyMember({
          name: treeMember.name,
          relationship: treeMember.relationship,
          whyTheyMatter: treeMember.poeticSummary || '',
          avatarUrl: treeMember.avatarUrl || '',
        });
        setDrawerMemberId(created.id);
      } catch {
        toast({ title: treeMember.name, description: treeMember.poeticSummary || treeMember.relationship });
      }
    }
  };

  const handleOpenChat = (treeMember: UnifiedTreeMember) => {
    if (treeMember.isDigitalRelative) {
      router.push(`/dashboard/avatar-chat?clone=${treeMember.id}`);
    } else {
      router.push('/dashboard/avatar-digital?new=1');
    }
  };

  if (isLoading) {
    return (
      <main className="flex flex-1 min-w-0 overflow-x-hidden flex-col gap-4 p-3 md:p-4">
        <Skeleton className="h-[calc(100vh-120px)] min-h-[540px] w-full rounded-3xl" />
      </main>
    );
  }

  return (
    <main className="flex flex-1 min-w-0 overflow-x-hidden flex-col gap-5 p-3 md:p-4">
      <GenealogicalTree3D
        members={unifiedMembers}
        guardianKeyId={settings.guardianKeyId || null}
        initialFocusMemberId={focusId}
        onAddMember={() => {
          setEditingMember(null);
          setAddModalOpen(true);
        }}
        onOpenTimeline={handleOpenTimeline}
        onOpenChat={handleOpenChat}
      />

      <FamilyMemberModal
        open={addModalOpen}
        onOpenChange={setAddModalOpen}
        editingMember={editingMember}
        settings={settings}
        onUploadPhoto={(file) => uploadLegacyMedia(file, 'avatars')}
        onSave={async (data) => {
          const saved = await saveFamilyMember(data);
          toast({
            title: editingMember ? 'Familiar atualizado!' : 'Familiar adicionado à Árvore 3D!',
            description: `${saved.name} já aparece na sua Árvore Genealógica e no Fio da Vida.`,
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
          toast({
            title: id ? 'Guardião da Chave definido!' : 'Guardião removido',
            description: id ? 'A Árvore 3D foi atualizada com o selo de Guardião.' : 'Nenhum guardião selecionado.',
          });
        }}
        onEdit={(m) => {
          setDrawerMemberId(null);
          setEditingMember(m);
          setAddModalOpen(true);
        }}
        onDelete={async (id) => {
          await deleteFamilyMember(id);
          toast({ title: 'Familiar removido da árvore' });
        }}
        onUploadMedia={(file) => uploadLegacyMedia(file, 'capsules')}
        onAddCapsule={async (m, cap) => {
          await addFamilyCapsule(m, cap);
        }}
      />
    </main>
  );
}

export default function ArvoreGenealogicaPage() {
  return (
    <Suspense fallback={<div className="p-6"><Skeleton className="h-[620px] w-full rounded-3xl" /></div>}>
      <ArvoreGenealogicaContent />
    </Suspense>
  );
}
