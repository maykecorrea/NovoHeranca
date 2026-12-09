"use client";

import { useState, useEffect, useCallback, useMemo } from 'react';
import { ref, onValue, set, update, remove } from 'firebase/database';
import { ref as storageRef, uploadBytes, getDownloadURL } from 'firebase/storage';
import { database, storage } from '@/firebase/config';
import { useSession } from '@/context/session-provider';
import { buildUnifiedFamilyMembers } from '@/lib/legacy/genealogy-utils';
import type {
  CloneExtraMemory,
  DigitalClone,
  FamilyCapsule,
  FamilyMember,
  LegacyAISettings,
  Recipient,
} from '@/lib/types';

function stripUndefined<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

export function useLegacyData() {
  const { session } = useSession();
  const uid = session?.uid;

  const [clones, setClones] = useState<DigitalClone[]>([]);
  const [familyCircle, setFamilyCircle] = useState<FamilyMember[]>([]);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [settings, setSettings] = useState<LegacyAISettings>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      setClones([]);
      setFamilyCircle([]);
      setRecipients([]);
      setSettings({});
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    let loadedCount = 0;
    const markLoaded = () => {
      loadedCount += 1;
      if (loadedCount >= 3) setIsLoading(false);
    };

    const clonesUnsub = onValue(
      ref(database, `users/${uid}/digitalClones`),
      (snap) => {
        const val = snap.val();
        if (val && typeof val === 'object') {
          const list: DigitalClone[] = Object.entries(val).map(([key, item]: [string, any]) => ({
            ...item,
            id: item?.id || key,
          }));
          list.sort((a, b) => (b.updatedAt || b.createdAt || '').localeCompare(a.updatedAt || a.createdAt || ''));
          setClones(list);
        } else {
          setClones([]);
        }
        markLoaded();
      },
      () => markLoaded()
    );

    const familyUnsub = onValue(
      ref(database, `users/${uid}/familyCircle`),
      (snap) => {
        const val = snap.val();
        if (val && typeof val === 'object') {
          const list: FamilyMember[] = Object.entries(val).map(([key, item]: [string, any]) => ({
            ...item,
            id: item?.id || key,
          }));
          list.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
          setFamilyCircle(list);
        } else {
          setFamilyCircle([]);
        }
        markLoaded();
      },
      () => markLoaded()
    );

    const settingsUnsub = onValue(
      ref(database, `users/${uid}/legacySettings`),
      (snap) => {
        const val = snap.val();
        setSettings(val && typeof val === 'object' ? val : {});
        markLoaded();
      },
      () => markLoaded()
    );

    const recipientsUnsub = onValue(
      ref(database, `users/${uid}/recipients`),
      (snap) => {
        const val = snap.val();
        if (val && typeof val === 'object') {
          const list: Recipient[] = Object.entries(val).map(([key, item]: [string, any]) => ({
            ...item,
            id: item?.id || key,
          }));
          setRecipients(list);
        } else {
          setRecipients([]);
        }
      },
      () => {}
    );

    return () => {
      clonesUnsub();
      familyUnsub();
      settingsUnsub();
      recipientsUnsub();
    };
  }, [uid]);

  const unifiedMembers = useMemo(
    () =>
      buildUnifiedFamilyMembers({
        user: session,
        clones,
        familyCircle,
        recipients,
        guardianKeyId: settings.guardianKeyId || null,
      }),
    [session, clones, familyCircle, recipients, settings.guardianKeyId]
  );

  const uploadLegacyMedia = useCallback(
    async (file: File, folder: 'avatars' | 'voices' | 'capsules'): Promise<string> => {
      if (!uid) throw new Error('Usuário não autenticado.');
      try {
        const ext = file.name.split('.').pop() || 'bin';
        const filename = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}.${ext}`;
        const path = `users/${uid}/legacy/${folder}/${filename}`;
        const fileRef = storageRef(storage, path);
        await uploadBytes(fileRef, file, {
          contentType: file.type || 'application/octet-stream',
        });
        return await getDownloadURL(fileRef);
      } catch (err) {
        // Fallback para imagem pequena em base64 se o Storage rejeitar
        if (folder === 'avatars' && file.size <= 1_500_000) {
          return await new Promise<string>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(String(reader.result || ''));
            reader.onerror = () => reject(err);
            reader.readAsDataURL(file);
          });
        }
        throw err;
      }
    },
    [uid]
  );

  const saveDigitalClone = useCallback(
    async (clone: DigitalClone): Promise<DigitalClone> => {
      if (!uid) throw new Error('Usuário não autenticado.');
      const id = clone.id || `clone_${Date.now()}`;
      const now = new Date().toISOString();
      const payload: DigitalClone = stripUndefined({
        ...clone,
        id,
        userId: uid,
        createdAt: clone.createdAt || now,
        updatedAt: now,
      });
      await set(ref(database, `users/${uid}/digitalClones/${id}`), payload);
      return payload;
    },
    [uid]
  );

  const deleteDigitalClone = useCallback(
    async (cloneId: string) => {
      if (!uid) return;
      await remove(ref(database, `users/${uid}/digitalClones/${cloneId}`));
      if (settings.guardianKeyId === cloneId) {
        await update(ref(database, `users/${uid}/legacySettings`), { guardianKeyId: null });
      }
    },
    [uid, settings.guardianKeyId]
  );

  const addCloneExtraMemory = useCallback(
    async (clone: DigitalClone, memory: Omit<CloneExtraMemory, 'id' | 'createdAt'>) => {
      if (!uid) throw new Error('Usuário não autenticado.');
      const newMem: CloneExtraMemory = {
        id: `cmem_${Date.now()}`,
        category: memory.category || 'História de Família',
        content: memory.content,
        mediaUrl: memory.mediaUrl || null,
        createdAt: new Date().toISOString(),
      };
      const updatedList = [newMem, ...(clone.extraMemories || [])];
      const updatedClone: DigitalClone = {
        ...clone,
        extraMemories: updatedList,
        updatedAt: new Date().toISOString(),
      };
      await saveDigitalClone(updatedClone);
      return { memory: newMem, clone: updatedClone };
    },
    [uid, saveDigitalClone]
  );

  const saveFamilyMember = useCallback(
    async (member: Partial<FamilyMember> & { name: string; relationship: string }): Promise<FamilyMember> => {
      if (!uid) throw new Error('Usuário não autenticado.');
      const now = new Date();
      const months = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
      const formattedDate = `${now.getDate()} de ${months[now.getMonth()]}`;
      const id = member.id || `fam_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;

      const existing = familyCircle.find((f) => f.id === id);
      const defaultMemories: FamilyCapsule[] = existing?.memories || member.memories || [
        {
          id: `cap_${Date.now()}`,
          type: 'origin',
          dateLabel: `Hoje  ${now.getDate()} ${months[now.getMonth()]}`,
          tags: [member.relationship || 'Família', 'Vínculo Eterno'],
          content:
            member.whyTheyMatter ||
            `Incluído(a) no Círculo Familiar do Minha Herança Digital como ${member.relationship || 'Familiar'}.`,
          createdAt: now.toISOString(),
        },
      ];

      const payload: FamilyMember = stripUndefined({
        id,
        userId: uid,
        name: member.name.trim(),
        age: member.age || '',
        relationship: member.relationship || 'Familiar',
        whyTheyMatter: member.whyTheyMatter || '',
        contactInfo: member.contactInfo || '',
        avatarUrl: member.avatarUrl || existing?.avatarUrl || '',
        poeticSummary: member.poeticSummary || existing?.poeticSummary || member.whyTheyMatter || '',
        inviteDateLabel: existing?.inviteDateLabel || `Adicionado em ${formattedDate}`,
        memories: defaultMemories,
        createdAt: existing?.createdAt || now.toISOString(),
        updatedAt: now.toISOString(),
      });

      await set(ref(database, `users/${uid}/familyCircle/${id}`), payload);
      return payload;
    },
    [uid, familyCircle]
  );

  const deleteFamilyMember = useCallback(
    async (memberId: string) => {
      if (!uid) return;
      await remove(ref(database, `users/${uid}/familyCircle/${memberId}`));
      if (settings.guardianKeyId === memberId) {
        await update(ref(database, `users/${uid}/legacySettings`), { guardianKeyId: null });
      }
    },
    [uid, settings.guardianKeyId]
  );

  const addFamilyCapsule = useCallback(
    async (
      member: FamilyMember,
      capsuleInput: { type: 'letter' | 'voice' | 'photo'; content: string; tags?: string[]; mediaUrl?: string | null }
    ) => {
      if (!uid) throw new Error('Usuário não autenticado.');
      const now = new Date();
      const months = ['jan.', 'fev.', 'mar.', 'abr.', 'mai.', 'jun.', 'jul.', 'ago.', 'set.', 'out.', 'nov.', 'dez.'];
      const newCap: FamilyCapsule = {
        id: `cap_${Date.now()}`,
        type: capsuleInput.type,
        dateLabel: `Hoje  ${now.getDate()} ${months[now.getMonth()]}`,
        tags:
          capsuleInput.tags && capsuleInput.tags.length > 0
            ? capsuleInput.tags
            : [
                member.relationship || 'Família',
                capsuleInput.type === 'photo'
                  ? 'Fotografia'
                  : capsuleInput.type === 'voice'
                    ? 'Cápsula de Voz'
                    : 'Carta Afetiva',
              ],
        content: capsuleInput.content,
        mediaUrl: capsuleInput.mediaUrl || null,
        createdAt: now.toISOString(),
      };

      const updatedMember: FamilyMember = stripUndefined({
        ...member,
        memories: [newCap, ...(member.memories || [])],
        updatedAt: now.toISOString(),
      });
      await set(ref(database, `users/${uid}/familyCircle/${member.id}`), updatedMember);

      // Alimenta também os Avatares Digitais ativos com essa memória dedicada
      for (const clone of clones) {
        const nextExtra: CloneExtraMemory[] = [
          {
            id: newCap.id,
            category: `Para ${member.name} (${member.relationship})`,
            content: newCap.content,
            mediaUrl: newCap.mediaUrl || null,
            createdAt: newCap.createdAt,
          },
          ...(clone.extraMemories || []),
        ];
        await update(ref(database, `users/${uid}/digitalClones/${clone.id}`), {
          extraMemories: stripUndefined(nextExtra),
          updatedAt: now.toISOString(),
        });
      }

      return { capsule: newCap, member: updatedMember };
    },
    [uid, clones]
  );

  const saveLegacySettings = useCallback(
    async (partial: Partial<LegacyAISettings>) => {
      if (!uid) throw new Error('Usuário não autenticado.');
      const payload = stripUndefined({
        ...settings,
        ...partial,
        updatedAt: new Date().toISOString(),
      });
      await set(ref(database, `users/${uid}/legacySettings`), payload);
      return payload;
    },
    [uid, settings]
  );

  const setGuardianKeyHolder = useCallback(
    async (memberId: string | null) => {
      return await saveLegacySettings({ guardianKeyId: memberId || null });
    },
    [saveLegacySettings]
  );

  const acceptGuardianTerms = useCallback(async () => {
    return await saveLegacySettings({
      guardianTermsAccepted: true,
      guardianTermsAcceptedAt: new Date().toISOString(),
    });
  }, [saveLegacySettings]);

  return {
    uid,
    session,
    clones,
    familyCircle,
    recipients,
    settings,
    unifiedMembers,
    isLoading,
    uploadLegacyMedia,
    saveDigitalClone,
    deleteDigitalClone,
    addCloneExtraMemory,
    saveFamilyMember,
    deleteFamilyMember,
    addFamilyCapsule,
    saveLegacySettings,
    setGuardianKeyHolder,
    acceptGuardianTerms,
  };
}
