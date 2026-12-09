"use client";

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Camera,
  ArrowRight,
  ArrowLeft,
  Mic,
  Square,
  PenLine,
  Cpu,
  Wand2,
  ShieldCheck,
  ShieldAlert,
  UploadCloud,
  CheckCircle2,
  Volume2,
  Send,
  Sparkles,
  Loader2,
  Sliders,
  RefreshCw,
  MessageCircle,
  KeyRound,
  AlertTriangle,
  FileText,
  X,
  Bot,
  Pencil,
  Check,
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  parseWhatsAppExportForPersona,
  PERSONALITY_SLOT_META,
  evaluateSlotsSnapshot,
  type PersonalitySlotKey,
  type PersonalitySlots,
} from '@/lib/legacy/ai-service';
import type {
  CloneChatMessage,
  DigitalClone,
  LegacyAISettings,
  ReadinessEvaluation,
} from '@/lib/types';

const RELATIONSHIPS = [
  'Pai',
  'Mãe',
  'Avô',
  'Avó',
  'Esposo(a) / Amor',
  'Filho(a)',
  'Irmão / Irmã',
  'Tio / Tia',
  'Padrinho / Madrinha',
  'Amigo(a) Querido(a)',
  'Eu Mesmo (Meu Legado)',
  'Outro',
];

const TRAIT_CHIPS = [
  { label: 'Direto e sem rodeios', value: 'Direto, objetivo e sem rodeios' },
  { label: 'Brincalhão / Piadista', value: 'Brincalhão, bem-humorado e piadista' },
  { label: 'Irônico / Sarcástico', value: 'Irônico, sarcástico e debochado' },
  { label: 'Bravo de bom coração', value: 'Bravo ou ranzinza por fora, mas de coração enorme' },
  { label: 'Atencioso / Protetor', value: 'Atencioso, cuidadoso e protetor' },
  { label: 'Crítico / Opinião forte', value: 'Crítico, de opinião forte e sem filtro' },
  { label: 'Usa gírias / Informal', value: 'Informal, usa gírias e expressões do dia a dia' },
  { label: 'Jeito simples / Interiorano', value: 'Jeito simples, humilde e interiorano' },
  { label: 'Contador de causos', value: 'Conversador e contador de histórias reais' },
  { label: 'Calmo / Observador', value: 'Calmo, tranquilo e observador' },
  { label: 'Prático / Pé no chão', value: 'Prático, trabalhador e pé no chão' },
  { label: 'Religioso / De fé', value: 'Religioso e de muita fé' },
];

type FluidInterviewMsg = {
  id: string;
  role: 'assistant' | 'user';
  content: string;
  newlyFilled?: PersonalitySlotKey[];
  engine?: string;
};

const QUICK_TOPIC_STARTERS = [
  'Todo mundo chamava de ... e comigo me chamava de ...',
  'O jeito de falar era bem direto, usava as gírias ...',
  'Amava muito ... mas odiava e criticava ...',
  'Uma história marcante da rotina era quando ...',
  'No WhatsApp hoje diria algo tipo: "..."',
];

const QUICK_CALIBRATION_CHIPS = [
  { label: 'Mais curto e direto', directive: 'Fale de forma ainda mais curta, direta e sem rodeios, como mensagem rápida de WhatsApp' },
  { label: 'Mais bem-humorado', directive: 'Use mais bom humor, leveza e brincadeiras naturais no jeito de falar' },
  { label: 'Mais firme e opinião forte', directive: 'Mostre mais personalidade forte, sinceridade direta e postura firme nas opiniões' },
  { label: 'Usar mais os bordões', directive: 'Incorpore os bordões e gírias cadastrados com mais naturalidade na conversa' },
];

interface AvatarWizardProps {
  initialClone?: DigitalClone | null;
  settings: LegacyAISettings;
  onSaveClone: (clone: DigitalClone) => Promise<DigitalClone>;
  onSaveSettings: (partial: Partial<LegacyAISettings>) => Promise<any>;
  onUploadMedia: (file: File, folder: 'avatars' | 'voices' | 'capsules') => Promise<string>;
  onClose: () => void;
  onCompleted: (clone: DigitalClone) => void;
}

export function AvatarWizard({
  initialClone = null,
  settings,
  onSaveClone,
  onSaveSettings,
  onUploadMedia,
  onClose,
  onCompleted,
}: AvatarWizardProps) {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const wizardTopRef = useRef<HTMLDivElement>(null);

  // Clone draft state
  const [cloneId, setCloneId] = useState(initialClone?.id || `clone_${Date.now()}`);
  const [name, setName] = useState(initialClone?.name || '');
  const [age, setAge] = useState(String(initialClone?.age || ''));
  const isPresetRel = !initialClone?.relationship || RELATIONSHIPS.includes(initialClone.relationship);
  const [relationship, setRelationship] = useState(isPresetRel ? initialClone?.relationship || 'Pai' : 'Outro');
  const [customRelationship, setCustomRelationship] = useState(isPresetRel ? '' : initialClone?.relationship || '');
  const [purpose, setPurpose] = useState<'in_memoriam' | 'living_legacy'>(initialClone?.purpose || 'in_memoriam');
  const [genderHint, setGenderHint] = useState<'male' | 'female' | 'neutral'>(initialClone?.genderHint || 'male');
  const [avatarUrl, setAvatarUrl] = useState(initialClone?.avatarUrl || '');
  const [avatarPreview, setAvatarPreview] = useState(initialClone?.avatarUrl || '');
  const [avatarFile, setAvatarFile] = useState<File | null>(null);

  // Step 2 state (Conversa Fluida com Groq + Matriz de 9 Placeholders em tempo real)
  const [step2Mode, setStep2Mode] = useState<'chat' | 'write'>('chat');
  const [selectedTraits, setSelectedTraits] = useState<string[]>(initialClone?.selectedTraits || []);
  const [interviewAnswers, setInterviewAnswers] = useState<string[]>([
    initialClone?.interviewQ1 || '',
    initialClone?.interviewQ2 || '',
    initialClone?.interviewQ3 || '',
    initialClone?.interviewQ4 || '',
  ]);
  const [interviewChat, setInterviewChat] = useState<FluidInterviewMsg[]>([]);
  const [interviewInput, setInterviewInput] = useState('');
  const [sendingInterview, setSendingInterview] = useState(false);
  const [recentlyFilledKeys, setRecentlyFilledKeys] = useState<PersonalitySlotKey[]>([]);
  const [liveClonePreview, setLiveClonePreview] = useState('');
  const [inlineEditingSlot, setInlineEditingSlot] = useState<PersonalitySlotKey | null>(null);
  const [showGroqKeyBox, setShowGroqKeyBox] = useState(false);
  const [groqKeyInput, setGroqKeyInput] = useState(settings.groqKey || '');
  const [savingGroqKey, setSavingGroqKey] = useState(false);
  const [lastInterviewEngine, setLastInterviewEngine] = useState<string>('');
  const [isInterviewRec, setIsInterviewRec] = useState(false);
  const interviewRecRef = useRef<MediaRecorder | null>(null);
  const interviewChunksRef = useRef<Blob[]>([]);
  const interviewScrollRef = useRef<HTMLDivElement>(null);
  const interviewEndRef = useRef<HTMLDivElement>(null);

  const [selfNickname, setSelfNickname] = useState(initialClone?.selfNickname || '');
  const [userNickname, setUserNickname] = useState(initialClone?.userNickname || '');
  const [tone, setTone] = useState(initialClone?.tone || '');
  const [speakingStyle, setSpeakingStyle] = useState(initialClone?.speakingStyle || '');
  const [catchphrases, setCatchphrases] = useState(initialClone?.catchphrases || '');
  const [personalityAndOpinions, setPersonalityAndOpinions] = useState(initialClone?.personalityAndOpinions || '');
  const [memoriesText, setMemoriesText] = useState(initialClone?.memoriesText || '');
  const [samplePhrases, setSamplePhrases] = useState(initialClone?.samplePhrases || '');
  const [lifeValues, setLifeValues] = useState(initialClone?.lifeValues || '');

  const [reflectionText, setReflectionText] = useState('');
  const [loadingReflection, setLoadingReflection] = useState(false);
  const [loadingExtract, setLoadingExtract] = useState(false);
  const [loadingAudit, setLoadingAudit] = useState(false);
  const [evaluation, setEvaluation] = useState<ReadinessEvaluation | null>(initialClone?.readinessEvaluation || null);

  // Step 3 state (Voice)
  const [voiceTab, setVoiceTab] = useState<'upload' | 'record'>('upload');
  const [voiceFiles, setVoiceFiles] = useState<File[]>([]);
  const [voicePreviewUrl, setVoicePreviewUrl] = useState(initialClone?.voiceSampleUrl || '');
  const [isVoiceRec, setIsVoiceRec] = useState(false);
  const [voiceRecSeconds, setVoiceRecSeconds] = useState(0);
  const voiceRecRef = useRef<MediaRecorder | null>(null);
  const voiceChunksRef = useRef<Blob[]>([]);
  const voiceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [elevenStatus, setElevenStatus] = useState<any>(null);
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [elevenKeyInput, setElevenKeyInput] = useState(settings.elevenlabsKey || '');
  const [verifyingKey, setVerifyingKey] = useState(false);
  const [processingVoice, setProcessingVoice] = useState(false);

  // Persisted Clone object synced across steps 3-5
  const [workingClone, setWorkingClone] = useState<DigitalClone | null>(initialClone);

  // Step 4 state (Test Lab)
  const [chatMessages, setChatMessages] = useState<CloneChatMessage[]>(initialClone?.messages || []);
  const [chatInput, setChatInput] = useState('');
  const [sendingChat, setSendingChat] = useState(false);
  const [customCalibrateNote, setCustomCalibrateNote] = useState('');
  const [calibrating, setCalibrating] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Step 5 state (WhatsApp Activation)
  const [primaryWhatsapp, setPrimaryWhatsapp] = useState(initialClone?.whatsappNumbers?.[0] || '');
  const [familyNumbers, setFamilyNumbers] = useState((initialClone?.whatsappNumbers || []).slice(1).join(', '));
  const [whatsappFrequency, setWhatsappFrequency] = useState<'on_demand' | 'daily' | 'weekly' | 'special_dates'>(
    initialClone?.whatsappFrequency || 'on_demand'
  );
  const [approving, setApproving] = useState(false);
  const [savingStep, setSavingStep] = useState(false);

  const resolvedRelationship =
    relationship === 'Outro' && customRelationship.trim() ? customRelationship.trim() : relationship;

  // Always return to the top of the wizard whenever the user advances or goes back a step
  useEffect(() => {
    const scrollPageToTop = () => {
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      let parent: HTMLElement | null = wizardTopRef.current?.parentElement || null;
      while (parent) {
        if (parent.scrollTop > 0) {
          parent.scrollTop = 0;
        }
        parent = parent.parentElement;
      }
    };

    scrollPageToTop();
    const raf = typeof window !== 'undefined' ? window.requestAnimationFrame(scrollPageToTop) : 0;
    return () => {
      if (raf && typeof window !== 'undefined') window.cancelAnimationFrame(raf);
    };
  }, [step]);

  // Check ElevenLabs status when entering Step 3
  useEffect(() => {
    if (step !== 3) return;
    let cancelled = false;
    fetch('/api/legacy/elevenlabs-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ elevenlabsKey: settings.elevenlabsKey || elevenKeyInput || '' }),
    })
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setElevenStatus(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [step, settings.elevenlabsKey, elevenKeyInput]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [chatMessages]);

  useEffect(() => {
    if (interviewScrollRef.current) {
      interviewScrollRef.current.scrollTo({
        top: interviewScrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [interviewChat, sendingInterview]);

  const currentSlots: PersonalitySlots = {
    selfNickname,
    userNickname,
    tone: tone || selectedTraits.join(', '),
    speakingStyle,
    catchphrases,
    personalityAndOpinions,
    memoriesText,
    samplePhrases,
    lifeValues,
  };

  const slotsSnapshot = evaluateSlotsSnapshot(currentSlots);

  const setSlotValue = (key: PersonalitySlotKey, val: string) => {
    switch (key) {
      case 'selfNickname':
        setSelfNickname(val);
        break;
      case 'userNickname':
        setUserNickname(val);
        break;
      case 'tone':
        setTone(val);
        break;
      case 'speakingStyle':
        setSpeakingStyle(val);
        break;
      case 'catchphrases':
        setCatchphrases(val);
        break;
      case 'personalityAndOpinions':
        setPersonalityAndOpinions(val);
        break;
      case 'memoriesText':
        setMemoriesText(val);
        break;
      case 'samplePhrases':
        setSamplePhrases(val);
        break;
      case 'lifeValues':
        setLifeValues(val);
        break;
    }
  };

  // Inicializa conversa fluida com a IA assim que o usuário entra no 2º Passo
  useEffect(() => {
    if (step !== 2 || interviewChat.length > 0) return;
    const person = name.trim() || 'seu familiar';
    const nextMissing = PERSONALITY_SLOT_META.find((m) => slotsSnapshot.statuses[m.key] !== 'solid');
    const opening =
      slotsSnapshot.solidCount >= 4 && nextMissing
        ? `Oi! Já temos ${slotsSnapshot.solidCount} de 9 pilares preenchidos sobre ${person}. Vamos completar o que falta conversando de forma leve! ${nextMissing.naturalPrompt}`
        : `Oi! Vamos construir juntos a essência real de ${person} (${resolvedRelationship}) em uma conversa natural — conforme você me conta, vou preenchendo automaticamente os 9 campos ao lado. Para começar: como as pessoas chamavam ${person}, como ele(a) chamava você e qual era o jeito real dele(a) falar?`;
    setInterviewChat([
      {
        id: `init_${Date.now()}`,
        role: 'assistant',
        content: opening,
      },
    ]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step]);

  const buildCurrentCloneObject = (overrides: Partial<DigitalClone> = {}): DigitalClone => {
    const now = new Date().toISOString();
    return {
      ...(workingClone || {}),
      id: cloneId,
      userId: workingClone?.userId || '',
      name: name.trim(),
      relationship: resolvedRelationship,
      age: age.trim(),
      purpose,
      genderHint,
      avatarUrl: overrides.avatarUrl ?? avatarUrl,
      selfNickname: selfNickname.trim(),
      userNickname: userNickname.trim(),
      tone: tone.trim() || selectedTraits.join(', '),
      speakingStyle: speakingStyle.trim(),
      catchphrases: catchphrases.trim(),
      personalityAndOpinions: personalityAndOpinions.trim(),
      memoriesText: memoriesText.trim(),
      samplePhrases: samplePhrases.trim(),
      lifeValues: lifeValues.trim(),
      interviewQ1: interviewAnswers[0] || '',
      interviewQ2: interviewAnswers[1] || '',
      interviewQ3: interviewAnswers[2] || '',
      interviewQ4: interviewAnswers[3] || '',
      selectedTraits,
      personaMatrix: workingClone?.personaMatrix || null,
      extraMemories: workingClone?.extraMemories || [],
      voiceTranscripts: workingClone?.voiceTranscripts || [],
      conversationSummary: workingClone?.conversationSummary || '',
      voiceId: workingClone?.voiceId || null,
      voiceMode: workingClone?.voiceMode || 'pending',
      voiceError: workingClone?.voiceError || null,
      voiceSampleUrl: workingClone?.voiceSampleUrl || voicePreviewUrl || null,
      whatsappNumbers: workingClone?.whatsappNumbers || [],
      whatsappFrequency,
      status: workingClone?.status || 'draft',
      readinessEvaluation: evaluation,
      readinessApproved: Boolean(evaluation?.approved),
      messages: chatMessages,
      createdAt: workingClone?.createdAt || now,
      updatedAt: now,
      ...overrides,
    };
  };

  // STEP 1 -> STEP 2
  const handleStep1Next = async () => {
    if (!name.trim()) {
      toast({ variant: 'destructive', title: 'Nome obrigatório', description: 'Informe o nome do Avatar Digital.' });
      return;
    }
    setSavingStep(true);
    try {
      let uploadedAvatar = avatarUrl;
      if (avatarFile) {
        uploadedAvatar = await onUploadMedia(avatarFile, 'avatars');
        setAvatarUrl(uploadedAvatar);
        setAvatarFile(null);
      }
      const saved = await onSaveClone(buildCurrentCloneObject({ avatarUrl: uploadedAvatar }));
      setWorkingClone(saved);
      setCloneId(saved.id);
      setStep(2);
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao salvar Passo 1', description: err?.message });
    } finally {
      setSavingStep(false);
    }
  };

  // Trait toggle
  const toggleTrait = (val: string) => {
    setSelectedTraits((prev) => {
      const next = prev.includes(val) ? prev.filter((t) => t !== val) : [...prev, val];
      if (!tone.trim() || prev.join(', ') === tone.trim()) {
        setTone(next.join(', '));
      }
      return next;
    });
  };

  // Salvar chave Groq inline no Passo 2
  const handleSaveGroqKeyInline = async () => {
    const clean = groqKeyInput.trim();
    if (!clean.startsWith('gsk_')) {
      toast({
        variant: 'destructive',
        title: 'Formato inválido',
        description: 'A chave da Groq deve começar com "gsk_".',
      });
      return;
    }
    setSavingGroqKey(true);
    try {
      await onSaveSettings({ groqKey: clean });
      setShowGroqKeyBox(false);
      toast({ title: 'Groq AI conectada!', description: 'A conversa fluida já está usando Groq LPU em tempo real.' });
    } finally {
      setSavingGroqKey(false);
    }
  };

  // Envia turno na conversa fluida com o Groq e preenche os placeholders em tempo real
  const sendFluidInterviewMessage = async (rawText: string) => {
    const text = rawText.trim();
    if (!text || sendingInterview) return;

    const userMsg: FluidInterviewMsg = {
      id: `iu_${Date.now()}`,
      role: 'user',
      content: text,
    };

    const nextHistory = [...interviewChat, userMsg];
    setInterviewChat(nextHistory);
    setInterviewInput('');
    setSendingInterview(true);

    // Mantém também um resumo nas respostas de entrevista para compatibilidade
    setInterviewAnswers((prev) => {
      const copy = [...prev];
      const idx = Math.min(3, nextHistory.filter((m) => m.role === 'user').length - 1);
      copy[idx] = copy[idx] ? `${copy[idx]} | ${text}` : text;
      return copy;
    });

    try {
      const res = await fetch('/api/legacy/interview-turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          personName: name.trim(),
          relationship: resolvedRelationship,
          purpose,
          conversation: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          currentFields: currentSlots,
          selectedTraits,
          settings: {
            ...settings,
            groqKey: groqKeyInput.trim() || settings.groqKey || '',
          },
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Falha na resposta da IA.');
      }

      if (data.updatedFields) {
        const uf = data.updatedFields as PersonalitySlots;
        if (uf.selfNickname) setSelfNickname(uf.selfNickname);
        if (uf.userNickname) setUserNickname(uf.userNickname);
        if (uf.tone) setTone(uf.tone);
        if (uf.speakingStyle) setSpeakingStyle(uf.speakingStyle);
        if (uf.catchphrases) setCatchphrases(uf.catchphrases);
        if (uf.personalityAndOpinions) setPersonalityAndOpinions(uf.personalityAndOpinions);
        if (uf.memoriesText) setMemoriesText(uf.memoriesText);
        if (uf.samplePhrases) setSamplePhrases(uf.samplePhrases);
        if (uf.lifeValues) setLifeValues(uf.lifeValues);
      }

      const filledNow: PersonalitySlotKey[] = Array.isArray(data.newlyFilledKeys) ? data.newlyFilledKeys : [];
      setRecentlyFilledKeys(filledNow);
      if (data.liveClonePreview) {
        setLiveClonePreview(data.liveClonePreview);
        setReflectionText(data.liveClonePreview);
      }
      if (data.engine) setLastInterviewEngine(data.engine);

      const aiMsg: FluidInterviewMsg = {
        id: `ia_${Date.now()}`,
        role: 'assistant',
        content: data.assistantReply,
        newlyFilled: filledNow,
        engine: data.engine,
      };
      setInterviewChat((prev) => [...prev, aiMsg]);

      // Auto-salva rascunho silenciosamente no Firebase RTDB
      if (data.updatedFields) {
        const draft = buildCurrentCloneObject({
          ...data.updatedFields,
        });
        onSaveClone(draft)
          .then((saved) => setWorkingClone(saved))
          .catch(() => {});
      }
    } catch (err: any) {
      toast({
        variant: 'destructive',
        title: 'Erro na conversa com IA',
        description: err?.message || 'Não foi possível processar a mensagem.',
      });
    } finally {
      setSendingInterview(false);
    }
  };

  // Step 2 Interview Mic -> Transcreve via Groq Whisper e envia direto para a conversa fluida!
  const toggleInterviewMic = async () => {
    if (isInterviewRec) {
      interviewRecRef.current?.stop();
      setIsInterviewRec(false);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      interviewChunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) interviewChunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(interviewChunksRef.current, { type: mr.mimeType || 'audio/webm' });
        const fd = new FormData();
        fd.append('audio', blob, 'entrevista.webm');
        const activeGroq = groqKeyInput.trim() || settings.groqKey || '';
        if (activeGroq) fd.append('groqKey', activeGroq);
        try {
          const res = await fetch('/api/legacy/transcribe', { method: 'POST', body: fd });
          if (res.ok) {
            const data = await res.json();
            if (data.text) {
              toast({ title: 'Fala transcrita!', description: 'Enviando para a IA preencher os dados...' });
              await sendFluidInterviewMessage(data.text);
            } else {
              toast({
                title: 'Áudio capturado',
                description: 'Configure sua chave Groq API para transcrição por voz ou digite sua mensagem.',
              });
            }
          }
        } catch {
          // Ignore
        }
      };
      interviewRecRef.current = mr;
      mr.start();
      setIsInterviewRec(true);
    } catch {
      toast({ variant: 'destructive', title: 'Microfone bloqueado', description: 'Permita o microfone no navegador ou digite abaixo.' });
    }
  };

  // Step 2 Espelho Neural
  const handleTriggerReflection = async () => {
    const sampleText =
      interviewChat
        .filter((m) => m.role === 'user')
        .map((m) => m.content)
        .join(' ') ||
      [tone, speakingStyle, catchphrases, personalityAndOpinions, memoriesText, samplePhrases]
        .filter(Boolean)
        .join('. ');
    setLoadingReflection(true);
    try {
      const res = await fetch('/api/legacy/reflect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: sampleText,
          personName: name,
          relationship: resolvedRelationship,
          settings: { ...settings, groqKey: groqKeyInput.trim() || settings.groqKey },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setReflectionText(data.reflection || '');
        setLiveClonePreview(data.reflection || '');
      }
    } finally {
      setLoadingReflection(false);
    }
  };

  // Step 2 AI Extract to written form
  const handleExtractPersonaToForm = async () => {
    setLoadingExtract(true);
    try {
      const res = await fetch('/api/legacy/extract-persona', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          rawInputs: {
            name,
            relationship: resolvedRelationship,
            selectedTraits,
            interviewAnswers,
            selfNickname,
            userNickname,
            tone,
            speakingStyle,
            catchphrases,
            personalityAndOpinions,
            memoriesText,
            samplePhrases,
            lifeValues,
          },
          existingRelative: workingClone || {},
          settings: { ...settings, groqKey: groqKeyInput.trim() || settings.groqKey },
        }),
      });
      const data = await res.json();
      if (data.success && data.matrix) {
        const m = data.matrix;
        if (m.selfNickname && !selfNickname) setSelfNickname(m.selfNickname);
        if (m.userNickname && !userNickname) setUserNickname(m.userNickname);
        if (m.tone && !tone) setTone(m.tone);
        if (m.speakingStyle && !speakingStyle) setSpeakingStyle(m.speakingStyle);
        if (m.catchphrases && !catchphrases) setCatchphrases(m.catchphrases);
        if ((m.likesAndPassions || m.dislikesAndCritiques) && !personalityAndOpinions) {
          setPersonalityAndOpinions(
            [
              m.likesAndPassions ? `Amava: ${m.likesAndPassions}` : '',
              m.dislikesAndCritiques ? `Criticava: ${m.dislikesAndCritiques}` : '',
            ]
              .filter(Boolean)
              .join(' | ')
          );
        }
        if (m.memoriesAndFacts && !memoriesText) setMemoriesText(m.memoriesAndFacts);
        if (Array.isArray(m.samplePhrases) && m.samplePhrases.length > 0 && !samplePhrases) {
          setSamplePhrases(m.samplePhrases.join(' | '));
        }
        if (m.worldviewAndValues && !lifeValues) setLifeValues(m.worldviewAndValues);
        setStep2Mode('write');
        toast({ title: 'Matriz preenchida pela IA!', description: 'Revise os 9 campos detalhados abaixo.' });
      } else {
        toast({
          title: 'Extração manual necessária',
          description: 'Configure uma chave Groq API em WhatsApp & APIs IA para extração automática, ou preencha os campos diretamente.',
        });
        setStep2Mode('write');
      }
    } finally {
      setLoadingExtract(false);
    }
  };

  // Optional .txt WhatsApp export import in Step 2
  const handleImportMemoryFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.name.toLowerCase().endsWith('.txt')) {
      const raw = await file.text();
      const parsed = parseWhatsAppExportForPersona(raw, name);
      const addition =
        parsed.realMessages.length > 0
          ? `[Mensagens Reais de ${name} Exportadas do WhatsApp]:\n${parsed.realMessages.slice(0, 15).join('\n')}`
          : `[Texto Importado]:\n${parsed.cleanedContext.slice(0, 1800)}`;
      setMemoriesText((prev) => (prev ? `${prev}\n\n${addition}` : addition));
      if (parsed.realMessages.length > 0 && !samplePhrases) {
        setSamplePhrases(parsed.realMessages.slice(0, 3).join(' | '));
      }
      toast({ title: 'Conversa importada!', description: `${parsed.realMessages.length || 'Trechos'} mensagens incorporadas.` });
    } else if (file.type.startsWith('audio/') || file.type.startsWith('video/')) {
      const fd = new FormData();
      fd.append('audio', file);
      if (settings.groqKey) fd.append('groqKey', settings.groqKey);
      const res = await fetch('/api/legacy/transcribe', { method: 'POST', body: fd });
      if (res.ok) {
        const data = await res.json();
        if (data.text) {
          setMemoriesText((prev) => (prev ? `${prev}\n\n[Transcrição]: ${data.text}` : `[Transcrição]: ${data.text}`));
          toast({ title: 'Áudio transcrito!', description: 'Conteúdo incorporado às memórias.' });
        }
      }
    }
  };

  // STEP 2 -> AUDIT & STEP 3
  const handleRunAuditAndAdvance = async (forceProceed = false) => {
    setLoadingAudit(true);
    try {
      const res = await fetch('/api/legacy/evaluate-readiness', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          relationship: resolvedRelationship,
          selectedTraits,
          interviewAnswers,
          selfNickname,
          userNickname,
          tone: tone || selectedTraits.join(', '),
          speakingStyle,
          catchphrases,
          personalityAndOpinions,
          memoriesText,
          samplePhrases,
          lifeValues,
          existingRelative: workingClone || {},
          settings: { ...settings, groqKey: groqKeyInput.trim() || settings.groqKey },
        }),
      });
      const data = await res.json();
      if (data.mergedInputs) {
        const mi = data.mergedInputs;
        if (mi.selfNickname) setSelfNickname(mi.selfNickname);
        if (mi.userNickname) setUserNickname(mi.userNickname);
        if (mi.tone) setTone(mi.tone);
        if (mi.speakingStyle) setSpeakingStyle(mi.speakingStyle);
        if (mi.catchphrases) setCatchphrases(mi.catchphrases);
        if (mi.personalityAndOpinions) setPersonalityAndOpinions(mi.personalityAndOpinions);
        if (mi.memoriesText) setMemoriesText(mi.memoriesText);
        if (mi.samplePhrases) setSamplePhrases(mi.samplePhrases);
        if (mi.lifeValues) setLifeValues(mi.lifeValues);
      }

      const evalResult: ReadinessEvaluation | null = data.evaluation || null;
      setEvaluation(evalResult);

      const cloneToSave = buildCurrentCloneObject({
        selfNickname: data.mergedInputs?.selfNickname || selfNickname,
        userNickname: data.mergedInputs?.userNickname || userNickname,
        tone: data.mergedInputs?.tone || tone || selectedTraits.join(', '),
        speakingStyle: data.mergedInputs?.speakingStyle || speakingStyle,
        catchphrases: data.mergedInputs?.catchphrases || catchphrases,
        personalityAndOpinions: data.mergedInputs?.personalityAndOpinions || personalityAndOpinions,
        memoriesText: data.mergedInputs?.memoriesText || memoriesText,
        samplePhrases: data.mergedInputs?.samplePhrases || samplePhrases,
        lifeValues: data.mergedInputs?.lifeValues || lifeValues,
        personaMatrix: data.extractedProfile || workingClone?.personaMatrix || null,
        readinessEvaluation: evalResult,
        readinessApproved: Boolean(evalResult?.approved),
      });

      const saved = await onSaveClone(cloneToSave);
      setWorkingClone(saved);

      if (evalResult?.approved || forceProceed) {
        toast({
          title: evalResult?.approved ? `Perfil aprovado (${evalResult.score}/100)!` : 'Perfil salvo!',
          description: 'Avançando para o 3º Passo — Clonagem de Voz.',
        });
        setStep(3);
      } else {
        setStep2Mode('write');
        toast({
          variant: 'destructive',
          title: `Pontuação atual: ${evalResult?.score ?? 0}/100 (mínimo 80)`,
          description: 'Veja o diagnóstico abaixo para fortalecer os campos fracos ou avance mesmo assim.',
        });
      }
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro na auditoria', description: err?.message });
    } finally {
      setLoadingAudit(false);
    }
  };

  // Step 3 Voice Recorder
  const toggleVoiceRecording = async () => {
    if (isVoiceRec) {
      voiceRecRef.current?.stop();
      setIsVoiceRec(false);
      if (voiceTimerRef.current) clearInterval(voiceTimerRef.current);
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mr = new MediaRecorder(stream);
      voiceChunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) voiceChunksRef.current.push(e.data);
      };
      mr.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        const blob = new Blob(voiceChunksRef.current, { type: mr.mimeType || 'audio/webm' });
        const file = new File([blob], `voz_${Date.now()}.webm`, { type: blob.type });
        setVoiceFiles([file]);
        setVoicePreviewUrl(URL.createObjectURL(blob));
      };
      voiceRecRef.current = mr;
      mr.start();
      setIsVoiceRec(true);
      setVoiceRecSeconds(0);
      voiceTimerRef.current = setInterval(() => setVoiceRecSeconds((s) => s + 1), 1000);
    } catch {
      toast({ variant: 'destructive', title: 'Microfone indisponível', description: 'Permita o microfone ou envie um arquivo de áudio.' });
    }
  };

  // Verify ElevenLabs Key inline
  const handleVerifyElevenKey = async () => {
    if (!elevenKeyInput.trim()) return;
    setVerifyingKey(true);
    try {
      const res = await fetch('/api/legacy/elevenlabs-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ elevenlabsKey: elevenKeyInput.trim() }),
      });
      const data = await res.json();
      setElevenStatus(data);
      if (data.valid) {
        await onSaveSettings({ elevenlabsKey: elevenKeyInput.trim() });
        toast({ title: 'ElevenLabs conectada!', description: data.message });
      } else {
        toast({ variant: 'destructive', title: 'Chave inválida', description: data.message });
      }
    } finally {
      setVerifyingKey(false);
    }
  };

  // STEP 3 -> STEP 4 (Clone voice + enter test lab)
  const handleStep3ProcessVoice = async (skipCloning = false) => {
    setProcessingVoice(true);
    try {
      let current = buildCurrentCloneObject();

      if (!skipCloning && voiceFiles.length > 0) {
        // Upload sample to Storage (optional, best-effort)
        try {
          const sampleUrl = await onUploadMedia(voiceFiles[0], 'voices');
          current.voiceSampleUrl = sampleUrl;
        } catch {
          // Continue without blocking
        }

        const fd = new FormData();
        fd.append('relative', JSON.stringify(current));
        fd.append('settings', JSON.stringify({ ...settings, elevenlabsKey: elevenKeyInput || settings.elevenlabsKey }));
        if (elevenKeyInput) fd.append('elevenlabsKey', elevenKeyInput);
        voiceFiles.forEach((f) => fd.append('voiceFiles', f));

        const res = await fetch('/api/legacy/voice-clone', { method: 'POST', body: fd });
        const data = await res.json();
        if (data.relative) {
          current = { ...current, ...data.relative };
        }
        if (res.ok && data.success) {
          toast({ title: 'Voz clonada com sucesso!', description: data.cloneResult?.message || 'Pronto para testar.' });
        } else {
          toast({
            title: 'Seguindo com voz neural do navegador',
            description: data.error || 'Você pode configurar a chave ElevenLabs depois em WhatsApp & APIs IA.',
          });
        }
      }

      const saved = await onSaveClone(current);
      setWorkingClone(saved);
      setStep(4);

      // Dispara saudação inicial automática se o chat estiver vazio
      if ((saved.messages || []).length === 0) {
        triggerTestChat(saved, '', true);
      }
    } finally {
      setProcessingVoice(false);
    }
  };

  // STEP 4 Chat & Audio Playback
  const playMessageAudio = (msg: CloneChatMessage) => {
    if (msg.audioUrl) {
      const audio = new Audio(msg.audioUrl);
      audio.play().catch(() => {});
      return;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(msg.text);
      utter.lang = 'pt-BR';
      utter.rate = 0.96;
      utter.pitch = genderHint === 'female' ? 1.1 : 0.88;
      window.speechSynthesis.speak(utter);
    }
  };

  const triggerTestChat = async (targetClone: DigitalClone, userText: string, isInitialGreeting = false) => {
    setSendingChat(true);
    try {
      let nextMessages = [...(targetClone.messages || chatMessages)];
      if (!isInitialGreeting && userText.trim()) {
        const uMsg: CloneChatMessage = {
          id: `msg_${Date.now()}_u`,
          sender: 'user',
          text: userText.trim(),
          source: 'test_lab',
          timestamp: new Date().toISOString(),
        };
        nextMessages = [...nextMessages, uMsg];
        setChatMessages(nextMessages);
        setChatInput('');
      }

      const res = await fetch('/api/legacy/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          relative: { ...targetClone, messages: nextMessages },
          message: userText,
          isInitialGreeting,
          settings: { ...settings, elevenlabsKey: elevenKeyInput || settings.elevenlabsKey },
          source: 'test_lab',
        }),
      });
      const data = await res.json();
      if (data.reply) {
        const updatedMsgs = [...nextMessages, data.reply];
        setChatMessages(updatedMsgs);
        const updatedClone: DigitalClone = {
          ...targetClone,
          messages: updatedMsgs,
          conversationSummary: data.conversationSummary || targetClone.conversationSummary || '',
          compiledSeed: data.compiledSeed || targetClone.compiledSeed,
        };
        const saved = await onSaveClone(updatedClone);
        setWorkingClone(saved);
      }
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro no chat de teste', description: err?.message });
    } finally {
      setSendingChat(false);
    }
  };

  // STEP 4 Quick Live Calibration
  const handleQuickCalibrate = async (directive: string, customNote = '') => {
    if (!workingClone) return;
    setCalibrating(true);
    try {
      const res = await fetch('/api/legacy/quick-calibrate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          relative: workingClone,
          directive,
          customNote,
          settings,
        }),
      });
      const data = await res.json();
      if (data.success && data.relative) {
        const saved = await onSaveClone(data.relative);
        setWorkingClone(saved);
        setTone(saved.tone || '');
        setSpeakingStyle(saved.speakingStyle || '');
        setCustomCalibrateNote('');
        toast({ title: 'Avatar calibrado em tempo real!', description: 'Envie uma nova mensagem para testar o ajuste.' });
      }
    } finally {
      setCalibrating(false);
    }
  };

  // STEP 5 Approve & Activate
  const handleApproveAndActivate = async () => {
    setApproving(true);
    try {
      const numbers: string[] = [];
      if (primaryWhatsapp.trim()) numbers.push(primaryWhatsapp.trim());
      familyNumbers
        .split(',')
        .map((n) => n.trim())
        .filter(Boolean)
        .forEach((n) => {
          if (!numbers.includes(n)) numbers.push(n);
        });

      const finalClone = buildCurrentCloneObject({
        whatsappNumbers: numbers,
        whatsappFrequency,
        status: 'approved',
        approvedAt: new Date().toISOString(),
        messages: chatMessages,
      });

      const saved = await onSaveClone(finalClone);
      setWorkingClone(saved);

      if (numbers.length > 0) {
        const lastRelMsg = [...chatMessages].reverse().find((m) => m.sender === 'relative');
        const welcomeText =
          lastRelMsg?.text ||
          `Oi${saved.userNickname ? `, ${saved.userNickname}` : ''}! Aqui é ${saved.selfNickname || saved.name}. Me chama aqui quando quiser conversar!`;
        fetch('/api/legacy/whatsapp-send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ config: settings, toPhone: numbers[0], text: welcomeText }),
        }).catch(() => {});
      }

      toast({
        title: 'Avatar Digital Ativado!',
        description: `${saved.name} já está disponível no Chat, na Árvore Genealógica 3D e no Círculo Familiar.`,
      });
      onCompleted(saved);
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Erro ao aprovar', description: err?.message });
    } finally {
      setApproving(false);
    }
  };

  const formatTimer = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  const stepsMeta = [
    { num: 1, label: 'Identidade' },
    { num: 2, label: 'DNA & Linguajar' },
    { num: 3, label: 'Voz Biométrica' },
    { num: 4, label: 'Teste & Raio-X' },
    { num: 5, label: 'Ativar WhatsApp' },
  ];

  return (
    <div ref={wizardTopRef} className="space-y-6 max-w-5xl mx-auto">
      {/* Header & Progress Stepper */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <Badge variant="outline" className="border-primary/40 text-primary mb-1">
            Estúdio de Avatar Digital — Minha Herança Digital
          </Badge>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-glow">
            {initialClone ? `Calibrar Avatar: ${initialClone.name}` : 'Criar Novo Avatar Digital (Clone)'}
          </h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose}>
          <X className="w-4 h-4 mr-1" />
          Voltar
        </Button>
      </div>

      {/* 5-Step Progress Bar */}
      <div className="grid grid-cols-5 gap-2">
        {stepsMeta.map((s) => {
          const active = step === s.num;
          const done = step > s.num;
          return (
            <button
              key={s.num}
              type="button"
              onClick={() => {
                if (s.num < step || workingClone) setStep(s.num);
              }}
              className={`flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all text-center ${
                active
                  ? 'border-primary bg-primary/10 text-primary font-bold'
                  : done
                    ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                    : 'border-border bg-card text-muted-foreground'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  active
                    ? 'bg-primary text-primary-foreground'
                    : done
                      ? 'bg-emerald-500 text-white'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {done ? '✓' : s.num}
              </div>
              <span className="text-[11px] hidden sm:block">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================= STEP 1: IDENTIDADE ================= */}
      {step === 1 && (
        <Card className="card-glow">
          <CardHeader>
            <Badge className="w-fit mb-1">1º Passo</Badge>
            <CardTitle className="text-xl sm:text-2xl">Quem vamos eternizar agora?</CardTitle>
            <CardDescription>
              Coloque o nome, a foto e o grau de parentesco do seu ente querido (ou crie o seu próprio Avatar em vida).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 p-5 rounded-2xl bg-muted/40 border border-border">
              <div className="relative">
                <Avatar className="w-28 h-28 border-2 border-dashed border-primary">
                  <AvatarImage src={avatarPreview || undefined} />
                  <AvatarFallback className="bg-primary/10 text-primary font-bold text-xl">
                    {name ? name.slice(0, 2).toUpperCase() : 'FOTO'}
                  </AvatarFallback>
                </Avatar>
                <label
                  htmlFor="wizard-avatar-input"
                  className="absolute bottom-0 right-0 w-9 h-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center cursor-pointer shadow-lg"
                >
                  <Camera className="w-4 h-4" />
                </label>
                <input
                  id="wizard-avatar-input"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      setAvatarFile(f);
                      setAvatarPreview(URL.createObjectURL(f));
                    }
                  }}
                />
              </div>
              <div className="flex-1 text-center sm:text-left space-y-2">
                <h4 className="font-bold text-sm">Foto de Perfil do Avatar</h4>
                <p className="text-xs text-muted-foreground">
                  Será exibida no chat estilo WhatsApp, na Árvore Genealógica 3D e no Círculo Familiar.
                </p>
                <Label
                  htmlFor="wizard-avatar-input"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  Escolher Foto
                </Label>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-1.5">
                <Label>Nome Carinhoso (Como aparecerá no chat) *</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Vô Benedito, Mãe Helena, Pai Carlos..."
                />
              </div>
              <div className="space-y-1.5">
                <Label>Idade (Opcional)</Label>
                <Input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Ex: 74"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Grau de Parentesco / Relação *</Label>
                <Select value={relationship} onValueChange={setRelationship}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {RELATIONSHIPS.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {relationship === 'Outro' && (
                  <Input
                    className="mt-2"
                    value={customRelationship}
                    onChange={(e) => setCustomRelationship(e.target.value)}
                    placeholder="Especifique a relação (Ex: Bisavô, Mentor...)"
                  />
                )}
              </div>

              <div className="space-y-1.5">
                <Label>Finalidade do Avatar</Label>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    type="button"
                    variant={purpose === 'in_memoriam' ? 'default' : 'outline'}
                    onClick={() => setPurpose('in_memoriam')}
                    className="text-xs"
                  >
                    Em Memória (Póstumo)
                  </Button>
                  <Button
                    type="button"
                    variant={purpose === 'living_legacy' ? 'default' : 'outline'}
                    onClick={() => setPurpose('living_legacy')}
                    className="text-xs"
                  >
                    Criado em Vida
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Timbre Base da Voz</Label>
              <div className="grid grid-cols-2 gap-3 max-w-sm">
                <Button
                  type="button"
                  variant={genderHint === 'male' ? 'default' : 'outline'}
                  onClick={() => setGenderHint('male')}
                >
                  Voz Masculina
                </Button>
                <Button
                  type="button"
                  variant={genderHint === 'female' ? 'default' : 'outline'}
                  onClick={() => setGenderHint('female')}
                >
                  Voz Feminina
                </Button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button onClick={handleStep1Next} disabled={savingStep} className="button-glow font-bold">
                {savingStep && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Salvar e Ir para o 2º Passo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ================= STEP 2: DNA COMPORTAMENTAL & LINGUAJAR ================= */}
      {step === 2 && (
        <Card className="card-glow">
          <CardHeader>
            <Badge className="w-fit mb-1">2º Passo — DNA Comportamental & Linguajar Real</Badge>
            <CardTitle className="text-xl sm:text-2xl">Como {name} realmente falava e pensava?</CardTitle>
            <CardDescription>
              Capte os trejeitos, gírias, temperamento real, gostos, críticas e frases exatas para criar um clone fiel.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Trait Chips */}
            <div className="p-4 rounded-xl bg-muted/40 border border-border space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-primary flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5" />
                  Toque nos traços que definem o jeito real dele(a):
                </span>
                <span className="text-muted-foreground">Pode marcar vários</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {TRAIT_CHIPS.map((chip) => {
                  const active = selectedTraits.includes(chip.value);
                  return (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={() => toggleTrait(chip.value)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                        active
                          ? 'bg-gradient-to-r from-primary to-sky-500 text-white border-primary ring-2 ring-primary/35 shadow-[0_0_20px_-4px_hsl(var(--primary)/0.8)] scale-[1.03]'
                          : 'bg-background/80 border-border text-muted-foreground hover:border-primary/60 hover:text-foreground hover:bg-primary/5'
                      }`}
                    >
                      {active && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mode Switcher: Conversa Fluida com Groq vs. Revisar Matriz Completa */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStep2Mode('chat')}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  step2Mode === 'chat'
                    ? 'border-primary bg-gradient-to-br from-primary/20 via-primary/10 to-sky-500/5 ring-2 ring-primary/30 shadow-[0_0_24px_-6px_hsl(var(--primary)/0.65)]'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-primary/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Bot className="w-5 h-5 text-primary" />
                  <Badge variant="default" className="text-[10px]">
                    Conversa Fluida • Groq AI
                  </Badge>
                </div>
                <h4 className="font-bold text-sm">Conversar com a IA (Preenchimento Automático)</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Converse naturalmente por texto ou voz e veja os 9 placeholders da personalidade sendo preenchidos ao vivo.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setStep2Mode('write')}
                className={`p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                  step2Mode === 'write'
                    ? 'border-primary bg-gradient-to-br from-primary/20 via-primary/10 to-sky-500/5 ring-2 ring-primary/30 shadow-[0_0_24px_-6px_hsl(var(--primary)/0.65)]'
                    : 'border-border bg-card hover:border-primary/40 hover:bg-primary/[0.03]'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <PenLine className="w-5 h-5 text-primary" />
                  <Badge variant="outline">
                    {slotsSnapshot.filledCount}/9 preenchidos ({slotsSnapshot.completionPercent}%)
                  </Badge>
                </div>
                <h4 className="font-bold text-sm">Revisar / Editar Matriz Completa (9 Campos)</h4>
                <p className="text-xs text-muted-foreground mt-1">
                  Veja, edite ou importe conversas (.txt) diretamente em todos os campos estruturados da personalidade.
                </p>
              </button>
            </div>

            {/* MODE A: CONVERSA FLUIDA DIRETA COM GROQ + PLACEHOLDERS AO VIVO */}
            {step2Mode === 'chat' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* ESQUERDA: Chat Fluido com Entrevistador IA (Groq) */}
                <div className="lg:col-span-7 rounded-2xl border border-primary/30 bg-card overflow-hidden flex flex-col shadow-lg">
                  {/* Top Bar do Chat */}
                  <div className="px-4 py-3 bg-muted/60 border-b border-border flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-full bg-primary/15 border border-primary/40 text-primary flex items-center justify-center shrink-0">
                        <Bot className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-bold flex items-center gap-1.5">
                          Entrevistador Biográfico IA
                          <Badge variant="outline" className="text-[10px] border-emerald-500/40 text-emerald-500">
                            {lastInterviewEngine.startsWith('groq_') || settings.groqKey
                              ? 'Groq Ativo'
                              : 'IA Pronta'}
                          </Badge>
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          Conte livremente sobre {name || 'seu familiar'} — preencho os campos ao lado em tempo real
                        </p>
                      </div>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="h-7 text-[11px]"
                      onClick={() => setShowGroqKeyBox((v) => !v)}
                    >
                      <KeyRound className="w-3.5 h-3.5 mr-1 text-primary" />
                      {settings.groqKey ? 'Groq OK' : 'Chave Groq'}
                    </Button>
                  </div>

                  {/* Config rápida da chave Groq inline */}
                  {showGroqKeyBox && (
                    <div className="px-4 py-3 bg-primary/5 border-b border-border flex flex-col sm:flex-row gap-2 items-center">
                      <Input
                        type="password"
                        value={groqKeyInput}
                        onChange={(e) => setGroqKeyInput(e.target.value)}
                        placeholder="Cole sua chave Groq API (gsk_...)"
                        className="h-8 text-xs"
                      />
                      <Button
                        type="button"
                        size="sm"
                        className="h-8 text-xs shrink-0"
                        onClick={handleSaveGroqKeyInline}
                        disabled={savingGroqKey}
                      >
                        {savingGroqKey && <Loader2 className="w-3.5 h-3.5 mr-1 animate-spin" />}
                        Salvar Groq
                      </Button>
                    </div>
                  )}

                  {/* Mensagens da Conversa Fluida */}
                  <div
                    ref={interviewScrollRef}
                    className="flex-1 p-4 space-y-3 overflow-y-auto min-h-[340px] max-h-[440px] bg-background/60"
                  >
                    {interviewChat.map((msg) => {
                      const isUser = msg.role === 'user';
                      return (
                        <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className={`max-w-[88%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm space-y-2 ${
                              isUser
                                ? 'bg-primary text-primary-foreground rounded-tr-sm'
                                : 'bg-muted/80 border border-border text-foreground rounded-tl-sm'
                            }`}
                          >
                            <p className="leading-relaxed whitespace-pre-line">{msg.content}</p>
                            {!isUser && msg.newlyFilled && msg.newlyFilled.length > 0 && (
                              <div className="flex flex-wrap gap-1 pt-1.5 border-t border-border/60">
                                <span className="text-[10px] text-emerald-500 font-semibold mr-1">
                                  ✓ Preenchido:
                                </span>
                                {msg.newlyFilled.map((k) => {
                                  const meta = PERSONALITY_SLOT_META.find((m) => m.key === k);
                                  return (
                                    <Badge
                                      key={k}
                                      variant="secondary"
                                      className="text-[10px] py-0 px-1.5 bg-emerald-500/15 text-emerald-500 border border-emerald-500/30"
                                    >
                                      + {meta?.shortLabel || k}
                                    </Badge>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {sendingInterview && (
                      <div className="flex justify-start">
                        <div className="px-3.5 py-2.5 rounded-2xl bg-muted border border-border text-xs text-muted-foreground flex items-center gap-2">
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                          Groq analisando sua resposta e atualizando a personalidade...
                        </div>
                      </div>
                    )}
                    <div ref={interviewEndRef} />
                  </div>

                  {/* Prévia viva do Avatar */}
                  {liveClonePreview && (
                    <div className="px-4 py-2.5 bg-emerald-500/10 border-t border-emerald-500/25 text-xs flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div className="min-w-0">
                        <span className="font-bold text-emerald-500 text-[10px] uppercase tracking-wider block">
                          Como {name || 'o Avatar'} já falaria agora:
                        </span>
                        <span className="italic text-foreground">&ldquo;{liveClonePreview}&rdquo;</span>
                      </div>
                    </div>
                  )}

                  {/* Sugestões rápidas de resposta */}
                  <div className="px-3 pt-2 pb-1 bg-muted/30 border-t border-border flex gap-1.5 overflow-x-auto no-scrollbar">
                    {QUICK_TOPIC_STARTERS.map((starter, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setInterviewInput(starter)}
                        className="shrink-0 text-[11px] px-2.5 py-1 rounded-full bg-background hover:bg-primary/10 border border-border hover:border-primary/40 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {starter}
                      </button>
                    ))}
                  </div>

                  {/* Barra de Entrada: Microfone (Groq Whisper) + Texto + Enviar */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      sendFluidInterviewMessage(interviewInput);
                    }}
                    className="p-3 bg-muted/40 border-t border-border flex items-center gap-2"
                  >
                    <Button
                      type="button"
                      size="icon"
                      onClick={toggleInterviewMic}
                      title={isInterviewRec ? 'Parar gravação e enviar' : 'Falar no microfone'}
                      className={`rounded-full shrink-0 ${
                        isInterviewRec ? 'bg-destructive hover:bg-destructive/90 animate-pulse' : ''
                      }`}
                      variant={isInterviewRec ? 'destructive' : 'outline'}
                    >
                      {isInterviewRec ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </Button>
                    <Input
                      value={interviewInput}
                      onChange={(e) => setInterviewInput(e.target.value)}
                      disabled={sendingInterview}
                      placeholder={
                        isInterviewRec
                          ? 'Gravando sua voz... toque no botão vermelho para enviar!'
                          : `Converse livremente sobre ${name || 'seu familiar'}...`
                      }
                      className="flex-1 rounded-full text-xs sm:text-sm"
                    />
                    <Button
                      type="submit"
                      size="icon"
                      disabled={sendingInterview || !interviewInput.trim()}
                      className="rounded-full button-glow shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </form>
                </div>

                {/* DIREITA: Painel Vivo dos 9 Placeholders sendo preenchidos pela conversa */}
                <div className="lg:col-span-5 rounded-2xl border border-border bg-muted/25 p-4 space-y-3">
                  <div className="space-y-2 pb-2 border-b border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                        <Cpu className="w-3.5 h-3.5" />
                        Dados da Personalidade (Ao Vivo)
                      </span>
                      <Badge variant={slotsSnapshot.completionPercent >= 80 ? 'default' : 'secondary'} className="text-[10px]">
                        {slotsSnapshot.solidCount}/9 sólidos • {slotsSnapshot.completionPercent}%
                      </Badge>
                    </div>
                    <Progress value={slotsSnapshot.completionPercent} className="h-2" />
                    <p className="text-[11px] text-muted-foreground">
                      Os placeholders abaixo vão sendo preenchidos automaticamente pelo Groq conforme você conversa. Toque em qualquer campo se quiser ajustar manualmente.
                    </p>
                  </div>

                  <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1">
                    {PERSONALITY_SLOT_META.map((meta) => {
                      const val = currentSlots[meta.key];
                      const status = slotsSnapshot.statuses[meta.key];
                      const isJustFilled = recentlyFilledKeys.includes(meta.key);
                      const isEditing = inlineEditingSlot === meta.key;

                      return (
                        <div
                          key={meta.key}
                          className={`p-2.5 rounded-xl border transition-all text-xs ${
                            isJustFilled
                              ? 'border-emerald-500 bg-emerald-500/10 shadow-sm'
                              : status === 'solid'
                                ? 'border-emerald-500/35 bg-card'
                                : status === 'weak'
                                  ? 'border-amber-500/40 bg-amber-500/5'
                                  : 'border-dashed border-border bg-background/50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="font-bold text-[11px] flex items-center gap-1.5 truncate">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  status === 'solid'
                                    ? 'bg-emerald-500'
                                    : status === 'weak'
                                      ? 'bg-amber-500'
                                      : 'bg-muted-foreground/40'
                                }`}
                              />
                              <span className="truncate">{meta.shortLabel}</span>
                            </span>
                            <div className="flex items-center gap-1 shrink-0">
                              {isJustFilled && (
                                <span className="text-[9px] font-bold text-emerald-500 uppercase">Atualizado</span>
                              )}
                              <button
                                type="button"
                                onClick={() => setInlineEditingSlot(isEditing ? null : meta.key)}
                                className="text-muted-foreground hover:text-primary p-0.5"
                                title="Editar manualmente"
                              >
                                {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Pencil className="w-3 h-3" />}
                              </button>
                            </div>
                          </div>

                          {isEditing ? (
                            <Textarea
                              rows={2}
                              value={val}
                              autoFocus
                              onChange={(e) => setSlotValue(meta.key, e.target.value)}
                              placeholder={meta.placeholder}
                              className="text-xs mt-1"
                            />
                          ) : val ? (
                            <p
                              onClick={() => setInlineEditingSlot(meta.key)}
                              className="text-[11px] text-foreground leading-snug line-clamp-2 cursor-pointer"
                            >
                              {val}
                            </p>
                          ) : (
                            <p
                              onClick={() => setInlineEditingSlot(meta.key)}
                              className="text-[11px] italic text-muted-foreground/75 cursor-pointer"
                            >
                              {meta.placeholder}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Importação rápida de .txt do WhatsApp */}
                  <div className="pt-2 border-t border-border">
                    <Label className="text-[11px] font-semibold flex items-center gap-1.5 mb-1.5">
                      <FileText className="w-3.5 h-3.5 text-primary" />
                      Importar conversa do WhatsApp (.txt) ou áudio (Opcional)
                    </Label>
                    <Input
                      type="file"
                      accept=".txt,audio/*,video/*"
                      onChange={handleImportMemoryFile}
                      className="h-8 text-[11px]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* MODE B: Detailed 9-Field Matrix */}
            {step2Mode === 'write' && (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl bg-primary/10 border border-primary/25">
                  <div className="text-xs">
                    <strong className="block">Extração Inteligente de Perfil</strong>
                    <span className="text-muted-foreground">
                      Respondeu falando na aba anterior? Clique ao lado para a IA organizar os 9 campos.
                    </span>
                  </div>
                  <Button type="button" size="sm" onClick={handleExtractPersonaToForm} disabled={loadingExtract}>
                    {loadingExtract ? <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5 mr-1.5" />}
                    Preencher com IA
                  </Button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label>1. Como ESSA PESSOA era conhecida / Apelido dela *</Label>
                    <Input
                      value={selfNickname}
                      onChange={(e) => setSelfNickname(e.target.value)}
                      placeholder="Ex: Seu Antônio, Dona Maria, Beto..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>2. Como ele(a) chamava VOCÊ? (Apelido curto) *</Label>
                    <Input
                      value={userNickname}
                      onChange={(e) => setUserNickname(e.target.value)}
                      placeholder="Ex: Filhão, Campeão, Minha filha..."
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>3. Temperamento e jeito real de ser *</Label>
                    <Input
                      value={tone}
                      onChange={(e) => setTone(e.target.value)}
                      placeholder="Ex: Atencioso, autêntico, direto e brincalhão"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label>4. Ritmo de fala, trejeitos e construção de frases *</Label>
                    <Input
                      value={speakingStyle}
                      onChange={(e) => setSpeakingStyle(e.target.value)}
                      placeholder="Ex: Frases curtas e diretas, sem enrolação"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label>5. Bordões, gírias, interjeições ou cacoetes verbais *</Label>
                  <Input
                    value={catchphrases}
                    onChange={(e) => setCatchphrases(e.target.value)}
                    placeholder="Ex: 'Fala bicho', 'Vê se fica esperto', 'Entendeu?'"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>6. O que mais AMAVA vs. O que ODIAVA / criticava fortemente *</Label>
                  <Textarea
                    rows={2}
                    value={personalityAndOpinions}
                    onChange={(e) => setPersonalityAndOpinions(e.target.value)}
                    placeholder="Ex: Amava animais, café forte e música. Detestava injustiça e mentira."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>7. Histórias reais, rotina, profissão, manias e lembranças concretas *</Label>
                  <Textarea
                    rows={3}
                    value={memoriesText}
                    onChange={(e) => setMemoriesText(e.target.value)}
                    placeholder="Conte fatos reais, onde morava, rotina, bichos que criava ou episódios marcantes..."
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>8. Exemplos de frases exatas que diria no WhatsApp hoje *</Label>
                  <Textarea
                    rows={2}
                    value={samplePhrases}
                    onChange={(e) => setSamplePhrases(e.target.value)}
                    placeholder="Ex: 'E aí filhão, como tá a correria? Fica firme e não abaixa a cabeça!'"
                  />
                </div>

                <div className="space-y-1.5">
                  <Label>9. Visão de mundo, crenças e conselhos reais *</Label>
                  <Input
                    value={lifeValues}
                    onChange={(e) => setLifeValues(e.target.value)}
                    placeholder="Ex: Valorizava família unida, honestidade e trabalho duro"
                  />
                </div>

                {/* Optional WhatsApp .txt / Audio Import */}
                <div className="p-4 rounded-xl bg-muted/30 border border-dashed border-border flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs">
                    <FileText className="w-5 h-5 text-primary shrink-0" />
                    <div>
                      <strong className="block">Importar conversa do WhatsApp (.txt) ou áudio (Opcional)</strong>
                      <span className="text-muted-foreground">
                        A IA aprende diretamente com as mensagens reais de {name || 'seu familiar'}.
                      </span>
                    </div>
                  </div>
                  <Input
                    type="file"
                    accept=".txt,audio/*,video/*"
                    onChange={handleImportMemoryFile}
                    className="max-w-xs text-xs"
                  />
                </div>
              </div>
            )}

            {/* Espelho Neural */}
            <div className="p-4 rounded-2xl bg-muted/40 border border-primary/25 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  Espelho Neural • Prévia de Fala Absorvida
                </span>
                <Button type="button" size="sm" variant="ghost" onClick={handleTriggerReflection} disabled={loadingReflection}>
                  <RefreshCw className={`w-3.5 h-3.5 mr-1 ${loadingReflection ? 'animate-spin' : ''}`} />
                  Testar Prévia
                </Button>
              </div>
              <p className="text-sm italic text-foreground min-h-[42px]">
                {reflectionText ||
                  'Clique em "Testar Prévia" para visualizar como a IA está absorvendo o jeito real de falar do Avatar.'}
              </p>
            </div>

            {/* IFC Readiness Audit Diagnostic Panel */}
            {evaluation && (
              <div className="p-5 rounded-2xl border-2 border-primary/40 bg-card space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
                  <div>
                    <Badge variant={evaluation.approved ? 'default' : 'destructive'} className="mb-1">
                      {evaluation.approved ? '✓ Aprovado para Clonagem' : 'Ajustes Recomendados'}
                    </Badge>
                    <h4 className="font-bold text-base">{evaluation.classification}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{evaluation.overallSummary}</p>
                  </div>
                  <div className="text-center px-4 py-2 rounded-xl bg-muted border border-border shrink-0">
                    <div className="text-2xl font-black text-primary">{evaluation.score}/100</div>
                    <div className="text-[10px] text-muted-foreground">Índice IFC (min. 80)</div>
                  </div>
                </div>

                {/* 5 Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {evaluation.pillars.map((p) => (
                    <div key={p.label} className="p-2.5 rounded-lg bg-muted/40 border border-border space-y-1">
                      <div className="flex justify-between text-[11px] font-semibold">
                        <span className="truncate">{p.label}</span>
                        <span>{p.percent}%</span>
                      </div>
                      <Progress value={p.percent} className="h-1.5" />
                    </div>
                  ))}
                </div>

                {/* Simulated Reply */}
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs">
                  <strong className="text-emerald-500 block mb-1">Prévia de Resposta Simulada no WhatsApp:</strong>
                  <span className="italic">&ldquo;{evaluation.simulatedTestReply}&rdquo;</span>
                </div>

                {/* Weak/Missing diagnostics */}
                {evaluation.failedDiagnostics.length > 0 && (
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-destructive flex items-center gap-1.5">
                      <ShieldAlert className="w-4 h-4" />
                      Pontos para melhorar ({evaluation.failedDiagnostics.length}):
                    </h5>
                    <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                      {evaluation.failedDiagnostics.map((d) => (
                        <div key={d.key} className="p-3 rounded-xl bg-destructive/10 border border-destructive/30 text-xs space-y-1">
                          <div className="font-bold text-foreground">{d.label}</div>
                          <p className="text-destructive">{d.whyItIsWeak}</p>
                          <p className="text-muted-foreground">
                            <strong>Como melhorar:</strong> {d.howToImprove}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Voltar ao 1º Passo
              </Button>
              <div className="flex flex-wrap gap-2 justify-end">
                {evaluation && !evaluation.approved && (
                  <Button type="button" variant="secondary" onClick={() => handleRunAuditAndAdvance(true)} disabled={loadingAudit}>
                    Avançar Mesmo Assim
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                )}
                <Button type="button" onClick={() => handleRunAuditAndAdvance(false)} disabled={loadingAudit} className="button-glow font-bold">
                  {loadingAudit ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <ShieldCheck className="w-4 h-4 mr-2" />}
                  Auditar Perfil & Avançar ao 3º Passo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ================= STEP 3: CLONAGEM DE VOZ (ELEVENLABS) ================= */}
      {step === 3 && (
        <Card className="card-glow">
          <CardHeader>
            <Badge className="w-fit mb-1">3º Passo — Voz Biométrica</Badge>
            <CardTitle className="text-xl sm:text-2xl">Enviar ou Gravar a Voz Original</CardTitle>
            <CardDescription>
              Envie um áudio/vídeo (.opus, .ogg, .m4a, .mp3, .wav, .mp4) ou grave agora pelo microfone para clonar o timbre exato na ElevenLabs.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={voiceTab === 'upload' ? 'default' : 'outline'}
                onClick={() => setVoiceTab('upload')}
              >
                <UploadCloud className="w-4 h-4 mr-2" />
                Enviar Áudio / Vídeo
              </Button>
              <Button
                type="button"
                variant={voiceTab === 'record' ? 'default' : 'outline'}
                onClick={() => setVoiceTab('record')}
              >
                <Mic className="w-4 h-4 mr-2" />
                Gravar no Microfone
              </Button>
            </div>

            {voiceTab === 'upload' ? (
              <div className="p-6 rounded-2xl border-2 border-dashed border-primary/40 bg-muted/30 text-center space-y-3">
                <UploadCloud className="w-10 h-10 text-primary mx-auto" />
                <h4 className="font-bold text-sm">Selecione arquivos de áudio ou vídeo</h4>
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  Aceita áudios do WhatsApp (.opus, .ogg), notas de voz (.m4a), MP3, WAV, AAC e vídeos (.mp4, .mov).
                </p>
                <Input
                  type="file"
                  multiple
                  accept="audio/*,video/*,.opus,.ogg,.mp3,.wav,.m4a"
                  className="max-w-sm mx-auto"
                  onChange={(e) => {
                    const list = Array.from(e.target.files || []);
                    if (list.length > 0) {
                      setVoiceFiles(list);
                      setVoicePreviewUrl(URL.createObjectURL(list[0]));
                    }
                  }}
                />
                {voiceFiles.length > 0 && (
                  <p className="text-xs text-emerald-500 font-semibold">
                    ✓ {voiceFiles.length} arquivo(s) selecionado(s): {voiceFiles.map((f) => f.name).join(', ')}
                  </p>
                )}
              </div>
            ) : (
              <div className="p-6 rounded-2xl border border-emerald-500/30 bg-muted/30 text-center space-y-4">
                <p className="text-xs text-muted-foreground max-w-md mx-auto">
                  Fale naturalmente por 15 a 30 segundos usando seu ritmo normal e seu jeito de conversar no dia a dia.
                </p>
                <div className="flex flex-col items-center gap-2">
                  <Button
                    type="button"
                    size="icon"
                    onClick={toggleVoiceRecording}
                    className={`w-16 h-16 rounded-full ${
                      isVoiceRec ? 'bg-destructive hover:bg-destructive/90 animate-pulse' : 'bg-emerald-500 hover:bg-emerald-400 text-black'
                    }`}
                  >
                    {isVoiceRec ? <Square className="w-7 h-7" /> : <Mic className="w-7 h-7" />}
                  </Button>
                  <span className="text-xs font-semibold">
                    {isVoiceRec ? `Gravando... ${formatTimer(voiceRecSeconds)}` : 'Toque para gravar'}
                  </span>
                </div>
              </div>
            )}

            {voicePreviewUrl && (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span className="font-bold">Amostra de Voz Pronta!</span>
                </div>
                <audio controls src={voicePreviewUrl} className="h-9 w-full sm:max-w-xs" />
              </div>
            )}

            {/* ElevenLabs Studio Status */}
            <div className="p-4 rounded-2xl bg-muted/40 border border-border space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-xs">
                  <Volume2 className="w-5 h-5 text-primary shrink-0" />
                  <div>
                    <strong className="block">Motor Vocal Neural ElevenLabs Studio</strong>
                    <span className="text-muted-foreground">
                      {elevenStatus?.message || 'Verificando conexão com a API da ElevenLabs...'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={elevenStatus?.canClone ? 'default' : 'secondary'}>
                    {elevenStatus?.canClone ? 'Clonagem Ativa' : elevenStatus?.valid ? 'Chave OK' : 'Sem Chave'}
                  </Badge>
                  <Button type="button" size="sm" variant="outline" onClick={() => setShowKeyBox((v) => !v)}>
                    <KeyRound className="w-3.5 h-3.5 mr-1" />
                    Configurar sk_
                  </Button>
                </div>
              </div>

              {showKeyBox && (
                <div className="pt-3 border-t border-border flex flex-col sm:flex-row gap-2">
                  <Input
                    type="password"
                    value={elevenKeyInput}
                    onChange={(e) => setElevenKeyInput(e.target.value)}
                    placeholder="Cole sua chave secreta ElevenLabs (sk_...)"
                  />
                  <Button type="button" onClick={handleVerifyElevenKey} disabled={verifyingKey}>
                    {verifyingKey && <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />}
                    Validar e Salvar
                  </Button>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setStep(2)}>
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Voltar ao 2º Passo
              </Button>
              <div className="flex flex-wrap gap-2 justify-end">
                <Button type="button" variant="secondary" onClick={() => handleStep3ProcessVoice(true)} disabled={processingVoice}>
                  Pular Voz e Testar Chat
                </Button>
                <Button type="button" onClick={() => handleStep3ProcessVoice(false)} disabled={processingVoice} className="button-glow font-bold">
                  {processingVoice ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                  Processar Voz & Ir para Teste
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ================= STEP 4: LABORATÓRIO DE TESTE & RAIO-X ================= */}
      {step === 4 && (
        <Card className="card-glow">
          <CardHeader>
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div>
                <Badge className="mb-1">4º Passo — Laboratório de Teste</Badge>
                <CardTitle className="text-xl sm:text-2xl">Converse e Calibre {name}</CardTitle>
                <CardDescription>
                  Avalie o Raio-X da personalidade, aplique ajustes em 1 clique e teste as respostas com voz antes de aprovar.
                </CardDescription>
              </div>
              <Badge variant={workingClone?.voiceId ? 'default' : 'secondary'}>
                {workingClone?.voiceId ? 'Voz ElevenLabs Clonada' : 'Voz Neural do Navegador'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Raio-X do Clone */}
            <div className="p-4 rounded-2xl bg-muted/40 border border-primary/25 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" />
                  Raio-X do Clone • Matriz Absorvida
                </span>
                <span className="text-[11px] text-emerald-500 font-medium">100% fiel ao perfil</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="p-2.5 rounded-lg bg-background border border-border">
                  <span className="text-muted-foreground block text-[10px]">Apelido / Como te chama</span>
                  <strong>{workingClone?.selfNickname || name}</strong> → {workingClone?.userNickname || 'Natural'}
                </div>
                <div className="p-2.5 rounded-lg bg-background border border-border">
                  <span className="text-muted-foreground block text-[10px]">Temperamento</span>
                  <span className="line-clamp-2">{workingClone?.tone || tone || 'Autêntico'}</span>
                </div>
                <div className="p-2.5 rounded-lg bg-background border border-border">
                  <span className="text-muted-foreground block text-[10px]">Bordões & Jeito de Falar</span>
                  <span className="line-clamp-2">{workingClone?.catchphrases || speakingStyle || 'Natural'}</span>
                </div>
              </div>

              {/* Calibração Instantânea */}
              <div className="pt-2 border-t border-border space-y-2">
                <span className="text-[11px] font-semibold text-muted-foreground block">
                  Calibração Instantânea (1 clique):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_CALIBRATION_CHIPS.map((c) => (
                    <Button
                      key={c.label}
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={calibrating}
                      onClick={() => handleQuickCalibrate(c.directive)}
                      className="h-7 text-[11px] rounded-full"
                    >
                      {c.label}
                    </Button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={customCalibrateNote}
                    onChange={(e) => setCustomCalibrateNote(e.target.value)}
                    placeholder="Ajuste personalizado (ex: use mais a gíria 'ô rapaz' e fale de futebol)"
                    className="h-8 text-xs"
                  />
                  <Button
                    type="button"
                    size="sm"
                    disabled={calibrating || !customCalibrateNote.trim()}
                    onClick={() => handleQuickCalibrate('', customCalibrateNote)}
                    className="h-8 text-xs"
                  >
                    {calibrating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : 'Aplicar'}
                  </Button>
                </div>
              </div>
            </div>

            {/* Simulador WhatsApp */}
            <div className="rounded-2xl border border-border overflow-hidden bg-[#0b141a] text-white flex flex-col h-[400px]">
              <div className="bg-[#202c33] px-4 py-3 flex items-center gap-3 border-b border-white/10">
                <Avatar className="w-9 h-9 border border-primary">
                  <AvatarImage src={avatarPreview || undefined} />
                  <AvatarFallback className="bg-primary/20 text-primary text-xs font-bold">
                    {name.slice(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="text-sm font-bold leading-tight">{name}</div>
                  <div className="text-[11px] text-emerald-400">
                    {sendingChat ? 'digitando / gravando áudio...' : 'online • Laboratório de Teste'}
                  </div>
                </div>
              </div>

              <div ref={chatScrollRef} className="flex-1 p-4 overflow-y-auto space-y-3">
                {chatMessages.map((msg) => {
                  const isUser = msg.sender === 'user';
                  return (
                    <div key={msg.id} className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm space-y-2 ${
                          isUser ? 'bg-[#005c4b] text-white rounded-tr-sm' : 'bg-[#202c33] text-slate-100 rounded-tl-sm'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.text}</p>
                        {!isUser && (
                          <div className="flex items-center justify-between gap-2 pt-1 border-t border-white/10">
                            <button
                              type="button"
                              onClick={() => playMessageAudio(msg)}
                              className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              {msg.audioUrl ? 'Ouvir Áudio ElevenLabs' : 'Ouvir com Voz Neural'}
                            </button>
                            {msg.engine && <span className="text-[10px] text-slate-400">{msg.engine}</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
                {sendingChat && (
                  <div className="flex justify-start">
                    <div className="px-3.5 py-2 rounded-2xl bg-[#202c33] text-xs text-slate-300 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                      Gerando resposta autêntica...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!chatInput.trim() || sendingChat || !workingClone) return;
                  triggerTestChat(workingClone, chatInput, false);
                }}
                className="bg-[#202c33] p-3 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={`Mande uma mensagem de teste para ${name}...`}
                  className="flex-1 bg-[#2a3942] text-sm text-white placeholder-slate-400 px-4 py-2 rounded-full outline-none"
                />
                <Button type="submit" size="icon" disabled={sendingChat || !chatInput.trim()} className="rounded-full button-glow">
                  <Send className="w-4 h-4" />
                </Button>
              </form>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setStep(3)}>
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Ajustar Voz / Memórias
              </Button>
              <Button type="button" onClick={() => setStep(5)} className="button-glow font-bold">
                Aprovar Teste & Ir ao 5º Passo
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* ================= STEP 5: APROVAÇÃO & WHATSAPP ================= */}
      {step === 5 && (
        <Card className="card-glow">
          <CardHeader>
            <Badge className="w-fit mb-1">5º Passo — Ativação Final</Badge>
            <CardTitle className="text-xl sm:text-2xl">Ativar Avatar Digital no Minha Herança Digital</CardTitle>
            <CardDescription>
              Vincule seu WhatsApp (opcional) e ative o Avatar para o Chat ao Vivo, Árvore Genealógica 3D e Círculo Familiar.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/40 border border-primary/30">
              <Avatar className="w-14 h-14 border-2 border-primary">
                <AvatarImage src={avatarPreview || undefined} />
                <AvatarFallback className="bg-primary/10 text-primary font-bold">
                  {name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h4 className="font-bold text-lg">{name}</h4>
                <p className="text-xs text-muted-foreground">
                  {resolvedRelationship} • {workingClone?.voiceId ? 'Voz Clonada ElevenLabs' : 'Voz Neural Calibrada'} •{' '}
                  {purpose === 'in_memoriam' ? 'Em Memória' : 'Legado em Vida'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Seu WhatsApp Principal (DDI + DDD)</Label>
                <Input
                  value={primaryWhatsapp}
                  onChange={(e) => setPrimaryWhatsapp(e.target.value)}
                  placeholder="Ex: +55 11 99999-9999"
                />
              </div>
              <div className="space-y-1.5">
                <Label>Frequência de Presença no WhatsApp</Label>
                <Select value={whatsappFrequency} onValueChange={(v: any) => setWhatsappFrequency(v)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="on_demand">Sob Demanda (Quando eu chamar)</SelectItem>
                    <SelectItem value="daily">Bom dia / Presença Diária</SelectItem>
                    <SelectItem value="weekly">Check-in Semanal</SelectItem>
                    <SelectItem value="special_dates">Apenas Datas Especiais</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-1.5">
              <Label>Outros Números da Família Autorizados (separados por vírgula)</Label>
              <Input
                value={familyNumbers}
                onChange={(e) => setFamilyNumbers(e.target.value)}
                placeholder="Ex: +55 11 98888-7777, +55 21 97777-6666"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <span>
                O Avatar Digital funciona imediatamente no <strong>Chat com Avatares</strong> dentro do painel. Para
                receber/enviar mensagens diretamente no WhatsApp real, configure as credenciais na aba{' '}
                <strong>WhatsApp & APIs IA</strong> do sidebar.
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setStep(4)}>
                <ArrowLeft className="w-4 h-4 mr-1.5" />
                Voltar ao Teste
              </Button>
              <Button type="button" onClick={handleApproveAndActivate} disabled={approving} className="button-glow font-bold">
                {approving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <MessageCircle className="w-4 h-4 mr-2" />}
                Aprovar & Ativar Avatar Digital
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
