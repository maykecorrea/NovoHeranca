
import type { LucideIcon } from "lucide-react";

export type Memory = {
  id: string;
  title: string;
  description: string;
  type: "video" | "audio" | "texto" | "image";
  fileUrl?: string;
  content?: string;
  createdAt: string; // Should be ISO string
  recipients: string[]; // array of recipient IDs
  image?: {
    src: string;
    hint: string;
  };
  tags?: string[];
  fileSize?: number; // in bytes
  duration?: number; // for video/audio, in seconds
  isDelivered?: boolean;
  deliveredAt?: string; // ISO string
  deliveredTo?: {
    recipientId: string;
    name: string;
    email: string;
    deliveredAt: string;
  }[];
};

export type Recipient = {
  id: string;
  name: string;
  email: string;
  relationship: string;
  phone?: string;
};

export type UserProfile = {
  id: string; // This is the RTDB key
  uid: string; // This will be the Firebase Auth UID
  name: string;
  email: string;
  emailVerified?: boolean; // Adicionado para rastrear status de verificação
  phone?: string;
  photoURL?: string | null; // Adicionado para a foto de perfil
  password?: string; // WARNING: Not secure
  cpfHash?: string | null;
  createdAt: string; // ISO string
  lastCheckIn?: string;
  checkInFrequency?: number; // in days
  deliveryGracePeriod?: number; // in days
  status: 'active' | 'suspended' | 'inactive' | 'archived' | 'trialing' | 'pix_pending' | 'waiting_payment'; // Status geral da conta
  checkInStatus?: 'ok' | 'risco' | 'inativo'; // New status for inactivity
  subscriptionStatus: 'Mensal' | 'Anual' | 'trialing' | 'Teste' | 'Pendente' | 'Trial'; // 'trialing' é um status do Stripe
  subscriptionStartDate?: string; // ISO string for when the subscription started or was last renewed
  lastPaymentStatus?: 'Pago' | 'Inadimplente' | 'Pendente';
  trialStartDate?: string;
  trialEndDate?: string;
  accountStatus?: 'trial' | 'expired' | 'active';
  nextPaymentDate?: string;
  lastPaymentMethod?: 'card' | 'pix';
  lastPaymentFailedAt?: string | null; // ISO string for when the last payment failed
  delinquencyNotifiedAt?: string | null; // ISO string for when the first dunning email was sent
  renewalNotifiedAt?: string | null;
  storageUsed: number; // in bytes
  storageLimit: number; // in GB
  secondaryEmail?: string;
  requireDoubleConfirmation?: boolean;
  role: 'user' | 'admin';
  sessionTimeout?: number; // in minutes
  failedLoginAttempts?: number;
  lockoutUntil?: string | null; // ISO string
  stripeCustomerId?: string; // ID do cliente no Stripe
  referredBy?: string | null; // ID do usuário que indicou
  cancellationRequested?: boolean; // Indica se há um pedido de cancelamento pendente
  trialAbuseDetected?: boolean;
  notes?: string;
};

export type Lead = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  source: 'google' | 'facebook' | 'youtube' | 'instagram' | 'tiktok' | 'linkedin' | 'direct' | 'other';
  medium?: string;
  campaign?: string;
  status: 'new' | 'contacted' | 'converted' | 'discarded';
  createdAt: string;
  notes?: string;
};

export type SubscriptionPlan = {
  name: string;
  priceMonthly: string;
  priceYearly: string;
  discount: string;
  storage: string;
  features: string[];
  isCurrent?: boolean;
};

export type CheckIn = {
    id: string;
    timestamp: string; // ISO string
    method: 'manual' | 'automatic';
    userId: string;
};

export type ScheduledMemory = {
  id: string;
  date: string; // "yyyy-MM-dd"
  memoryId: string;
  recipientId: string;
  message?: string;
  status: 'scheduled' | 'sent' | 'failed';
  createdAt: string; // ISO string
  sentAt?: string; // ISO string
  errorMessage?: string;
  templateType?: 
    | 'padrão' 
    | 'aniversário' 
    | 'casamento' 
    | 'natal' 
    | 'ano_novo'
    | 'dia_das_maes'
    | 'dia_dos_pais'
    | 'dia_dos_namorados'
    | 'pascoa';
};

export type BillingStats = {
  totalRevenue: number;
  totalStripeRevenue: number;
  totalMercadoPagoRevenue: number;
  newCustomers: number;
  canceledCustomers: number;
  chartData: { 
    date: string;
    stripe: number;
    mercadoPago: number;
  }[];
}

export type CardFingerprint = {
  fingerprint: string;
  userId: string;
  createdAt: string;
};

export type DownloadToken = {
    id: string;
    userId: string;
    memoryId: string;
    recipientId: string;
    status: 'valid' | 'used' | 'expired';
    createdAt: string;
    expiresAt: string;
};

export type CancellationRequest = {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  plan: string;
  requestedAt: string;
  status: 'pending' | 'processed';
};

export type CustomEmailTemplate = {
  id: string;
  name: string;
  subject: string;
  content: string; // HTML content
  createdAt: string;
};

// =========================================================================
// MÓDULOS UNIFICADOS: AVATAR DIGITAL (CLONE), ÁRVORE GENEALÓGICA & GUARDIÃO
// =========================================================================

export type PersonaMatrix = {
  selfNickname?: string;
  userNickname?: string;
  tone?: string;
  speakingStyle?: string;
  catchphrases?: string;
  likesAndPassions?: string;
  dislikesAndCritiques?: string;
  memoriesAndFacts?: string;
  worldviewAndValues?: string;
  samplePhrases?: string[];
};

export type FieldDiagnostic = {
  key: string;
  fieldId: string;
  label: string;
  status: 'approved' | 'weak' | 'missing';
  currentValue: string;
  score: number;
  earnedPoints: number;
  maxPoints: number;
  whyItIsWeak: string;
  howToImprove: string;
};

export type PillarScore = {
  label: string;
  earned: number;
  max: number;
  percent: number;
};

export type ReadinessEvaluation = {
  approved: boolean;
  score: number;
  mathScore: number;
  semanticScore: number;
  minimumRequired: number;
  classification: string;
  overallSummary: string;
  simulatedTestReply: string;
  pillars: PillarScore[];
  diagnostics: FieldDiagnostic[];
  failedDiagnostics: FieldDiagnostic[];
};

export type CloneExtraMemory = {
  id: string;
  category: string;
  content: string;
  mediaUrl?: string | null;
  createdAt: string;
};

export type CloneChatMessage = {
  id: string;
  sender: 'user' | 'relative';
  text: string;
  audioUrl?: string | null;
  provider?: string;
  engine?: string;
  source?: 'webchat' | 'whatsapp' | 'test_lab';
  timestamp: string;
};

export type DigitalClone = {
  id: string;
  userId: string;
  name: string;
  relationship: string;
  age?: string | number;
  purpose: 'in_memoriam' | 'living_legacy';
  genderHint: 'male' | 'female' | 'neutral';
  avatarUrl?: string;
  selfNickname?: string;
  userNickname?: string;
  catchphrases?: string;
  tone?: string;
  speakingStyle?: string;
  personalityAndOpinions?: string;
  likesAndPassions?: string;
  dislikesAndCritiques?: string;
  memoriesText?: string;
  samplePhrases?: string;
  lifeValues?: string;
  interviewQ1?: string;
  interviewQ2?: string;
  interviewQ3?: string;
  interviewQ4?: string;
  selectedTraits?: string[];
  personaMatrix?: PersonaMatrix | null;
  compiledSeed?: string;
  extraMemories?: CloneExtraMemory[];
  voiceTranscripts?: string[];
  conversationSummary?: string;
  voiceId?: string | null;
  voiceMode?: 'pending' | 'elevenlabs_cloned' | 'clone_failed';
  voiceError?: string | null;
  voiceSampleUrl?: string | null;
  whatsappNumbers?: string[];
  whatsappFrequency?: 'on_demand' | 'daily' | 'weekly' | 'special_dates';
  status: 'draft' | 'approved';
  readinessEvaluation?: ReadinessEvaluation | null;
  readinessApproved?: boolean;
  messages?: CloneChatMessage[];
  approvedAt?: string;
  createdAt: string;
  updatedAt: string;
};

export type FamilyCapsule = {
  id: string;
  type: 'origin' | 'letter' | 'voice' | 'photo';
  dateLabel: string;
  tags: string[];
  content: string;
  mediaUrl?: string | null;
  createdAt: string;
};

export type FamilyMember = {
  id: string;
  userId: string;
  name: string;
  age?: string | number;
  relationship: string;
  whyTheyMatter?: string;
  contactInfo?: string;
  avatarUrl?: string;
  poeticSummary?: string;
  inviteDateLabel?: string;
  memories?: FamilyCapsule[];
  createdAt: string;
  updatedAt?: string;
};

export type LegacyAISettings = {
  elevenlabsKey?: string;
  groqKey?: string;
  openaiKey?: string;
  geminiKey?: string;
  whatsappProvider?: 'meta_official' | 'evolution_api';
  metaAccessToken?: string;
  metaPhoneNumberId?: string;
  metaVerifyToken?: string;
  evolutionBaseUrl?: string;
  evolutionApiKey?: string;
  evolutionInstance?: string;
  guardianKeyId?: string | null;
  guardianTermsAccepted?: boolean;
  guardianTermsAcceptedAt?: string | null;
  personaReminders?: boolean;
  learnFromShared?: boolean;
  learnFromVisual?: boolean;
  updatedAt?: string;
};

export type UnifiedTreeMember = {
  id: string;
  name: string;
  relationship: string;
  age?: string | number;
  avatarUrl?: string;
  poeticSummary?: string;
  whyTheyMatter?: string;
  isGuardian?: boolean;
  isSelfUser?: boolean;
  isDigitalRelative?: boolean;
  isRecipient?: boolean;
  isSimulated?: boolean;
  voiceId?: string | null;
  status?: string;
  sourceType: 'self' | 'clone' | 'family' | 'recipient' | 'simulated';
};

