/**
 * Minha Herança Digital - Serviço de Inteligência Biográfica e Clonagem Linguística
 * Constrói matrizes de idioleto/personalidade e gera respostas autênticas que
 * espelham o jeito real de falar, trejeitos, humor, opiniões e vocabulário da pessoa.
 */

import type {
  DigitalClone,
  FieldDiagnostic,
  PersonaMatrix,
  ReadinessEvaluation,
} from '@/lib/types';

const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://127.0.0.1:11434';
const DEFAULT_LOCAL_MODEL = process.env.OLLAMA_MODEL || 'minha-heranca-guardian';
const DEFAULT_GROQ_KEY = process.env.GROQ_API_KEY || '';

const MIC_CALIBRATION_BOILERPLATE_PATTERNS = [
  /aqui sou eu gravando a? ?minha voz para que voc[eê] sempre possa me ouvir quando sentir saudade\.?/gi,
  /lembre-se de ter calma,?\s*confian[çc]a no seu cora[çc][ãa]o e cuidar sempre muito bem da nossa fam[íi]lia\.?/gi,
  /lembre-se de ter calma,?\s*confiar no seu cora[çc][ãa]o e cuidar sempre muito bem da nossa fam[íi]lia\.?/gi,
  /ol[áa],?\s*tudo bem\??\s*essa [ée] a? ?minha voz\.?/gi,
];

export function stripCalibrationBoilerplate(text = ''): string {
  let cleaned = String(text || '');
  for (const pattern of MIC_CALIBRATION_BOILERPLATE_PATTERNS) {
    cleaned = cleaned.replace(pattern, '');
  }
  return cleaned.replace(/\s{2,}/g, ' ').trim();
}

export function getRelationshipDirectionDescription(relationship = ''): string {
  const rel = String(relationship || '').trim().toLowerCase();
  if (rel === 'pai') return 'Você é o PAI conversando com seu filho(a). (NUNCA chame o interlocutor de "pai").';
  if (rel === 'mãe' || rel === 'mae') return 'Você é a MÃE conversando com seu filho(a). (NUNCA chame o interlocutor de "mãe").';
  if (rel.includes('avô') || rel.includes('avó') || rel.includes('avo')) return 'Você é o(a) AVÔ/AVÓ conversando com seu neto(a).';
  if (rel.includes('filho') || rel.includes('filha')) return 'Você é o(a) FILHO(A) conversando com seu pai/mãe.';
  if (rel.includes('espos') || rel.includes('cônjuge') || rel.includes('amor') || rel.includes('namorad')) return 'Você é o(a) PARCEIRO(A) DE VIDA / AMOR conversando com seu companheiro(a).';
  if (rel.includes('irmã') || rel.includes('irmao') || rel.includes('irmão')) return 'Você é o(a) IRMÃO(Ã) conversando com seu irmão(ã).';
  if (rel.includes('tio') || rel.includes('tia')) return 'Você é o(a) TIO(A) conversando com seu sobrinho(a).';
  if (rel.includes('amig')) return 'Você é o(a) AMIGO(A) próximo(a) conversando com seu amigo(a).';
  return `Seu papel familiar em relação ao interlocutor é: ${relationship || 'Familiar próximo'}.`;
}

export function cleanAiOutput(raw = ''): string {
  return String(raw || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/^["'“”]+|["'“”]+$/g, '')
    .trim();
}

export function sanitizeUserNickname(candidate = ''): string {
  const raw = String(candidate || '').trim();
  if (!raw) return '';

  const words = raw.split(/\s+/);
  const verbIndicators = /\b(acredito|meu nome|era|sempre|foi|gostava|tinha|falava|dizia|lembro|quando|porque|muito|pessoa|vida|morte|sistema|capitalista|animais|aves)\b/i;
  if (words.length > 4 || raw.length > 25 || verbIndicators.test(raw)) {
    return '';
  }
  return raw;
}

export function parseWhatsAppExportForPersona(rawText = '', personName = '') {
  const text = String(rawText || '').trim();
  if (!text) return { realMessages: [] as string[], cleanedContext: '' };

  const lines = text.split(/\r?\n/);
  const waLineRegex = /^(?:\[?\d{1,2}\/\d{1,2}\/\d{2,4}[,\s]+\d{1,2}:\d{2}(?::\d{2})?\]?\s*[-–]?\s*)([^:]{1,40}):\s*(.+)$/;
  const firstName = (personName || '').trim().split(/\s+/)[0]?.toLowerCase() || '';
  const matchedMessages: string[] = [];
  const allValidMessages: string[] = [];

  for (const line of lines) {
    const m = line.match(waLineRegex);
    if (m) {
      const sender = m[1].trim();
      const msg = m[2].trim();
      if (/^(<mídia oculta>|media omitted|mensagem apagada)/i.test(msg)) continue;
      allValidMessages.push(`${sender}: ${msg}`);
      if (firstName && sender.toLowerCase().includes(firstName)) {
        matchedMessages.push(msg);
      }
    }
  }

  return {
    realMessages: matchedMessages.slice(-40),
    cleanedContext: allValidMessages.length > 0 ? allValidMessages.slice(-80).join('\n') : text.substring(0, 10000),
  };
}

export async function checkOllamaStatus() {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`${OLLAMA_HOST}/api/tags`, { signal: controller.signal });
    clearTimeout(timer);
    if (res.ok) {
      const data = await res.json();
      const models = (data.models || []).map((m: any) => m.name);
      return { online: true, models, host: OLLAMA_HOST, activeModel: DEFAULT_LOCAL_MODEL };
    }
  } catch {
    // Offline
  }
  return { online: false, models: [] as string[], host: OLLAMA_HOST, activeModel: DEFAULT_LOCAL_MODEL };
}

export async function callOllamaChat({
  model = DEFAULT_LOCAL_MODEL,
  messages = [],
  temperature = 0.65,
  numPredict = 120,
  format = null,
  images = null,
  timeoutMs = 60000,
}: {
  model?: string;
  messages: Array<{ role: string; content: string; images?: string[] }>;
  temperature?: number;
  numPredict?: number;
  format?: 'json' | null;
  images?: string[] | null;
  timeoutMs?: number;
}) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    const formattedMessages = messages.map((m, idx) => {
      const isLast = idx === messages.length - 1;
      const msgObj: any = { role: m.role || 'user', content: m.content || '' };
      if (isLast && images && Array.isArray(images) && images.length > 0) {
        msgObj.images = images;
      } else if (m.images) {
        msgObj.images = m.images;
      }
      return msgObj;
    });

    const body: any = {
      model,
      messages: formattedMessages,
      stream: false,
      keep_alive: '24h',
      options: {
        temperature,
        num_predict: numPredict,
        num_ctx: 4096,
      },
    };
    if (format === 'json') {
      body.format = 'json';
    }

    const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const raw = data.message?.content || '';
      const cleaned = cleanAiOutput(raw);
      if (cleaned) {
        return { text: cleaned, model, engine: `ollama_${model}`, raw: data };
      }
    }
  } catch (err: any) {
    console.warn(`[Ollama Chat Error - ${model}]:`, err?.message);
  }
  return null;
}

export async function analyzeBiographicalMediaWithOllama({
  base64Image = '',
  prompt = '',
  model = DEFAULT_LOCAL_MODEL,
  timeoutMs = 120000,
}: {
  base64Image?: string;
  prompt?: string;
  model?: string;
  timeoutMs?: number;
}) {
  try {
    const cleanB64 = base64Image.replace(/^data:image\/\w+;base64,/, '');
    if (!cleanB64) {
      return { success: false, error: 'Imagem não fornecida ou inválida.' };
    }

    const defaultPrompt = `Analise esta fotografia ou documento de memória familiar com atenção aos detalhes reais.
Retorne ESTRITAMENTE um objeto JSON no seguinte formato:
{
  "descricao_visual": "Descrição direta e fiel do que é visto na imagem",
  "epoca_estimada": "Estimativa da década ou período aproximado",
  "emocao_predominante": "Clima da imagem (ex: Descontração, Reunião em família, Trabalho, Viagem)",
  "detalhes_marcantes": ["Elemento visual 1", "Elemento visual 2"],
  "perguntas_para_a_familia": [
    "Pergunta sobre a história real por trás dessa foto",
    "Pergunta sobre quem estava presente ou onde foi tirada"
  ]
}`;

    const activePrompt = prompt && prompt.trim().length > 0 ? prompt : defaultPrompt;

    const res = await callOllamaChat({
      model,
      messages: [{ role: 'user', content: activePrompt }],
      images: [cleanB64],
      format: 'json',
      temperature: 0.2,
      numPredict: 220,
      timeoutMs,
    });

    if (res && res.text) {
      try {
        const parsed = JSON.parse(res.text);
        return { success: true, analysis: parsed, raw: res.text, engine: res.engine };
      } catch {
        return { success: true, analysis: { descricao_visual: res.text }, raw: res.text, engine: res.engine };
      }
    }

    return { success: false, error: 'O modelo local não respondeu no tempo limite ou está offline.' };
  } catch (err: any) {
    console.error('[analyzeBiographicalMediaWithOllama Error]:', err?.message);
    return { success: false, error: err?.message || 'Erro na análise visual.' };
  }
}

export async function callGroqChat({
  apiKey,
  messages,
  temperature = 0.65,
  maxTokens = 800,
  jsonMode = false,
}: {
  apiKey: string;
  messages: Array<{ role: string; content: string }>;
  temperature?: number;
  maxTokens?: number;
  jsonMode?: boolean;
}) {
  const models = ['openai/gpt-oss-120b', 'llama-3.3-70b-versatile', 'openai/gpt-oss-20b'];
  for (const model of models) {
    try {
      const payload: any = {
        model,
        messages,
        temperature,
        max_tokens: maxTokens,
      };
      if (model.includes('gpt-oss')) {
        payload.reasoning_effort = 'low';
      }
      if (jsonMode) {
        payload.response_format = { type: 'json_object' };
      }

      const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey.trim()}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        const data = await res.json();
        const raw = data.choices?.[0]?.message?.content;
        const cleaned = cleanAiOutput(raw || '');
        if (cleaned) {
          return { text: cleaned, model, engine: `groq_${model}` };
        }
      }
    } catch (err: any) {
      console.error(`[Groq ${model} Error]:`, err?.message);
    }
  }
  return null;
}

function resolveGroqKey(groqKey = '', openaiKey = ''): string {
  if (groqKey && groqKey.trim().startsWith('gsk_')) return groqKey.trim();
  if (openaiKey && openaiKey.trim().startsWith('gsk_')) return openaiKey.trim();
  return DEFAULT_GROQ_KEY;
}

export async function extractPersonaProfileWithAI({
  rawInputs = {},
  existingRelative = {},
  groqKey = '',
  openaiKey = '',
}: {
  rawInputs?: Record<string, any>;
  existingRelative?: Partial<DigitalClone>;
  groqKey?: string;
  openaiKey?: string;
}): Promise<PersonaMatrix | null> {
  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);

  const q1 = rawInputs.interviewQ1 || (Array.isArray(rawInputs.interviewAnswers) ? rawInputs.interviewAnswers[0] : '') || '';
  const q2 = rawInputs.interviewQ2 || (Array.isArray(rawInputs.interviewAnswers) ? rawInputs.interviewAnswers[1] : '') || '';
  const q3 = rawInputs.interviewQ3 || (Array.isArray(rawInputs.interviewAnswers) ? rawInputs.interviewAnswers[2] : '') || '';
  const q4 = rawInputs.interviewQ4 || (Array.isArray(rawInputs.interviewAnswers) ? rawInputs.interviewAnswers[3] : '') || '';

  const rawTranscripts: string[] = Array.isArray(rawInputs.voiceTranscripts) && rawInputs.voiceTranscripts.length > 0
    ? rawInputs.voiceTranscripts
    : (existingRelative.voiceTranscripts || []);
  const cleanedTranscripts = rawTranscripts.map(stripCalibrationBoilerplate).filter(Boolean);

  const combinedReport = [
    cleanedTranscripts.length > 0
      ? `[AMOSTRA DE FALA REAL EM 1ª PESSOA GRAVADA PELA PRÓPRIA PESSOA — PRIORIDADE MÁXIMA DE IDIOLETO]: ${cleanedTranscripts.join(' | ')}`
      : '',
    q1 ? `[Relato 1 - Apelidos e Linguajar]: ${q1}` : '',
    q2 ? `[Relato 2 - Gênio, Paixões e Críticas]: ${q2}` : '',
    q3 ? `[Relato 3 - Histórias Reais e Rotina]: ${q3}` : '',
    q4 ? `[Relato 4 - Frases Exatas de WhatsApp]: ${q4}` : '',
    rawInputs.selfNickname ? `[Como a própria pessoa era chamada / Apelido dela]: ${rawInputs.selfNickname}` : '',
    rawInputs.userNickname ? `[Como chamava o familiar]: ${rawInputs.userNickname}` : '',
    rawInputs.tone ? `[Traços de personalidade e tom]: ${rawInputs.tone}` : '',
    Array.isArray(rawInputs.selectedTraits) && rawInputs.selectedTraits.length > 0
      ? `[Traços marcados]: ${rawInputs.selectedTraits.join(', ')}`
      : '',
    rawInputs.speakingStyle ? `[Jeito de falar, trejeitos e gírias]: ${rawInputs.speakingStyle}` : '',
    rawInputs.catchphrases ? `[Bordões e gírias]: ${rawInputs.catchphrases}` : '',
    rawInputs.personalityAndOpinions ? `[Gênio, o que amava e o que odiava/criticava]: ${rawInputs.personalityAndOpinions}` : '',
    rawInputs.memoriesText ? `[Histórias, rotina e vivências]: ${rawInputs.memoriesText}` : '',
    rawInputs.samplePhrases ? `[Exemplos de frases exatas da pessoa]: ${rawInputs.samplePhrases}` : '',
    rawInputs.lifeValues ? `[Visão de mundo e valores]: ${rawInputs.lifeValues}` : '',
    rawInputs.quickCalibrationNote ? `[AJUSTE FINO EXIGIDO PELO USUÁRIO]: ${rawInputs.quickCalibrationNote}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  if (!combinedReport.trim() || !activeGroqKey) {
    return null;
  }

  const extractorSystemPrompt = `Você é um Especialista em Linguística Forense e Construção de Clones Comportamentais da plataforma Minha Herança Digital.
Sua missão é analisar os relatos e gravações fornecidos sobre uma pessoa e extrair a MATRIZ EXATA DE PERSONALIDADE E LINGUAJAR (Idioleto) dela.

REGRAS CRÍTICAS DE EXTRAÇÃO (FIDELIDADE 100% AO PERFIL REAL):
1. NÃO romantize, NÃO espiritualize e JAMAIS invente fatos, histórias ou cenários que não foram ditos pelo usuário.
2. Se o relato ou áudio disser como a própria pessoa era chamada, extraia em \`selfNickname\`. JAMAIS coloque apresentações de nome ou crenças dentro de \`catchphrases\` (bordões).
3. \`userNickname\` deve conter APENAS o apelido curto com que a pessoa chamava o interlocutor (ex: "filhão", "campeão", "cabeção"). Se não informado explicitamente, retorne "".
4. \`catchphrases\` deve conter APENAS gírias, interjeições ou bordões reais informados ou ditos na gravação.
5. Em \`samplePhrases\`, inclua APENAS frases literais citadas ou trechos naturais ditos pela própria pessoa (sem inventar histórias fictícias).

Retorne ESTRITAMENTE um objeto JSON válido com estas chaves:
{
  "selfNickname": "Apelido ou nome pelo qual a própria pessoa era conhecida ou vazio",
  "userNickname": "Apelido curto com que chamava o interlocutor (ou vazio se não mencionado)",
  "tone": "Descrição direta e realista do temperamento da pessoa",
  "speakingStyle": "Como constrói as frases: ritmo, informalidade, cumprimento habitual, postura e energia na conversa",
  "catchphrases": "Apenas gírias, cacoetes ou bordões reais informados (ou vazio se não informado)",
  "likesAndPassions": "O que ela realmente amava e valorizava",
  "dislikesAndCritiques": "O que ela odiava, criticava ou se revoltava contra",
  "memoriesAndFacts": "Apenas os fatos reais, rotina, apelidos e vivências concretas efetivamente mencionadas",
  "worldviewAndValues": "Crenças reais e visão de mundo",
  "samplePhrases": []
}`;

  try {
    const res = await callGroqChat({
      apiKey: activeGroqKey,
      messages: [
        { role: 'system', content: extractorSystemPrompt },
        {
          role: 'user',
          content: `Nome cadastrado da pessoa: ${existingRelative.name || rawInputs.name || ''}\nPapel familiar da pessoa: ${existingRelative.relationship || rawInputs.relationship || ''}\n\nRELATOS COLETADOS:\n${combinedReport}`,
        },
      ],
      temperature: 0.2,
      maxTokens: 700,
      jsonMode: true,
    });

    if (res && res.text) {
      const jsonMatch = res.text.match(/\{[\s\S]*\}/);
      const parsed = JSON.parse(jsonMatch ? jsonMatch[0] : res.text);
      if (parsed && typeof parsed === 'object') {
        parsed.userNickname = sanitizeUserNickname(parsed.userNickname);
        return parsed as PersonaMatrix;
      }
    }
  } catch (err: any) {
    console.warn('[extractPersonaProfileWithAI Warning]:', err?.message);
  }
  return null;
}

export function analyzeFieldQuality(value = '', minWords = 2, minChars = 4) {
  const clean = String(value || '').trim();
  if (!clean) {
    return { valid: false, reason: 'missing', scoreRatio: 0, wordCount: 0 };
  }

  if (/(.)\1{3,}/i.test(clean) || /^\d+$/.test(clean.replace(/\s+/g, ''))) {
    return { valid: false, reason: 'gibberish', scoreRatio: 0.1, wordCount: 0 };
  }

  const lettersOnly = clean.replace(/[^a-záàâãéêíóôõúç]/gi, '');
  const vowelsCount = (lettersOnly.match(/[aeiouáàâãéêíóôõú]/gi) || []).length;
  if (lettersOnly.length >= 6 && vowelsCount / lettersOnly.length < 0.22) {
    return { valid: false, reason: 'gibberish', scoreRatio: 0.1, wordCount: 0 };
  }

  const genericSingle = /^(nada|nenhum|nenhuma|normal|comum|bom|boa|legal|tudo|sim|não|nao|sei la|sei lá|teste|ok|qualquer)$/i;
  if (genericSingle.test(clean)) {
    return { valid: false, reason: 'too_generic', scoreRatio: 0.15, wordCount: 1 };
  }

  const words = clean.split(/\s+/).filter((w) => w.length >= 2);
  const uniqueWords = new Set(words.map((w) => w.toLowerCase()));

  if (clean.length < minChars || words.length < minWords) {
    return {
      valid: false,
      reason: 'too_short',
      scoreRatio: Math.min(0.5, words.length / Math.max(1, minWords)),
      wordCount: words.length,
    };
  }

  if (words.length >= 5 && uniqueWords.size / words.length < 0.45) {
    return { valid: false, reason: 'repetitive', scoreRatio: 0.3, wordCount: words.length };
  }

  const bonusRatio = Math.min(1, words.length / Math.max(minWords, minWords * 1.4));
  return { valid: true, reason: 'ok', scoreRatio: Math.max(0.75, bonusRatio), wordCount: words.length };
}

export async function evaluatePersonaReadiness(rawParams: {
  inputs?: Record<string, any>;
  groqKey?: string;
  openaiKey?: string;
}): Promise<ReadinessEvaluation> {
  const inputs = rawParams.inputs || {};
  const groqKey = rawParams.groqKey || '';
  const openaiKey = rawParams.openaiKey || '';
  const name = String(inputs.name || 'o familiar').trim();
  const relationship = String(inputs.relationship || 'Familiar').trim();

  type PillarKey = 'identidade' | 'idioleto' | 'temperamento' | 'biografia' | 'calibracao';

  const fieldsSpec: Array<{
    key: string;
    fieldId: string;
    label: string;
    value: string;
    minWords: number;
    minChars: number;
    maxPoints: number;
    pillar: PillarKey;
    whyWeakTemplate: string;
    howToFixTemplate: string;
  }> = [
    {
      key: 'selfNickname',
      fieldId: 'step2-self-nickname',
      label: '1. Como a pessoa era conhecida / Apelido dela',
      value: String(inputs.selfNickname || '').trim(),
      minWords: 1,
      minChars: 2,
      maxPoints: 8,
      pillar: 'identidade',
      whyWeakTemplate: 'Você não informou ou colocou um dado inválido sobre como a própria pessoa era chamada ou conhecida.',
      howToFixTemplate: 'Informe o apelido real ou como todos a chamavam (ex: "Seu Antônio", "Dona Maria", "Beto").',
    },
    {
      key: 'userNickname',
      fieldId: 'step2-nickname',
      label: '2. Como ele(a) chamava você (Apelido curto)',
      value: String(inputs.userNickname || '').trim(),
      minWords: 1,
      minChars: 2,
      maxPoints: 7,
      pillar: 'identidade',
      whyWeakTemplate: 'Falta informar exatamente como essa pessoa chamava você na vida real.',
      howToFixTemplate: 'Coloque o vocativo ou apelido real que ela usava com você (ex: "Filhão", "Campeão", "Minha filha", ou seu nome).',
    },
    {
      key: 'tone',
      fieldId: 'step2-tone',
      label: '3. Temperamento e jeito real de ser (sem romantizar)',
      value: String(inputs.tone || '').trim(),
      minWords: 3,
      minChars: 12,
      maxPoints: 10,
      pillar: 'temperamento',
      whyWeakTemplate: 'O temperamento está muito vago ou curto demais. Sem saber o gênio real, a IA cairá num tom genérico.',
      howToFixTemplate: 'Marque os botões de traços no topo ou descreva com clareza (ex: "Atencioso e protetor, mas muito direto e de opinião forte").',
    },
    {
      key: 'speakingStyle',
      fieldId: 'step2-speaking-style',
      label: '4. Ritmo de fala, trejeitos e construção de frases',
      value: String(inputs.speakingStyle || '').trim(),
      minWords: 4,
      minChars: 18,
      maxPoints: 13,
      pillar: 'idioleto',
      whyWeakTemplate: 'Faltam detalhes sobre a mecânica de fala (frases curtas/longas, cumprimentos, humor).',
      howToFixTemplate: 'Descreva como ela estruturava a fala (ex: "Sempre começava dizendo \'Oi, tudo bem?\', falava frases curtas e diretas").',
    },
    {
      key: 'catchphrases',
      fieldId: 'step2-catchphrases',
      label: '5. Bordões, gírias, interjeições ou cacoetes verbais',
      value: String(inputs.catchphrases || '').trim(),
      minWords: 2,
      minChars: 6,
      maxPoints: 12,
      pillar: 'idioleto',
      whyWeakTemplate: 'Sem gírias, interjeições ou bordões típicos da pessoa, o vocabulário do clone fica artificial.',
      howToFixTemplate: 'Escreva pelo menos 2 expressões ou cacoetes que ela repetia (ex: "Fala bicho", "Vê se fica esperto", "Entendeu?").',
    },
    {
      key: 'personalityAndOpinions',
      fieldId: 'step2-personality-opinions',
      label: '6. O que mais AMAVA vs. O que ODIAVA / criticava fortemente',
      value: String(inputs.personalityAndOpinions || '').trim(),
      minWords: 6,
      minChars: 28,
      maxPoints: 15,
      pillar: 'temperamento',
      whyWeakTemplate: 'Este campo precisa conter os dois lados reais: o que a pessoa amava/defendia E o que ela odiava/criticava.',
      howToFixTemplate: 'Detalhe ambos os lados (ex: "Amava animais, natureza e café forte. Detestava injustiça, mentira e atrasos").',
    },
    {
      key: 'memoriesText',
      fieldId: 'step2-memories',
      label: '7. Histórias reais, rotina, profissão, manias e lembranças concretas',
      value: String(inputs.memoriesText || '').trim(),
      minWords: 8,
      minChars: 40,
      maxPoints: 13,
      pillar: 'biografia',
      whyWeakTemplate: 'A base biográfica está curta. Como a IA é proibida de inventar histórias falsas, ela precisa de fatos reais.',
      howToFixTemplate: 'Conte 1 ou 2 fatos concretos: rotina, trabalho, manias, bichos que criava ou um episódio marcante entre vocês.',
    },
    {
      key: 'samplePhrases',
      fieldId: 'step2-sample-phrases',
      label: '8. Exemplos de frases exatas que diria no WhatsApp hoje',
      value: String(inputs.samplePhrases || '').trim(),
      minWords: 5,
      minChars: 24,
      maxPoints: 12,
      pillar: 'calibracao',
      whyWeakTemplate: 'Faltam exemplos reais em 1ª pessoa de como essa pessoa falaria com você hoje no WhatsApp.',
      howToFixTemplate: 'Escreva 1 ou 2 frases imitando o jeito exato dela falar (ex: "E aí filhão, como tá a correria? Fica firme!").',
    },
    {
      key: 'lifeValues',
      fieldId: 'step2-values',
      label: '9. Visão de mundo, crenças e conselhos reais',
      value: String(inputs.lifeValues || '').trim(),
      minWords: 4,
      minChars: 18,
      maxPoints: 10,
      pillar: 'biografia',
      whyWeakTemplate: 'Falta descrever a visão de mundo, crenças ou conselhos reais que guiavam essa pessoa.',
      howToFixTemplate: 'Descreva no que ela acreditava e o que aconselhava (ex: "Acreditava na família unida e dizia para nunca abaixar a cabeça").',
    },
  ];

  let mathTotalScore = 0;
  const fieldDiagnostics: FieldDiagnostic[] = [];
  const pillarScores: Record<PillarKey, { earned: number; max: number; label: string }> = {
    identidade: { earned: 0, max: 15, label: 'Identidade & Apelidos' },
    idioleto: { earned: 0, max: 25, label: 'Linguajar, Gírias & Cadência' },
    temperamento: { earned: 0, max: 25, label: 'Gênio Real, Paixões & Críticas' },
    biografia: { earned: 0, max: 23, label: 'Fatos Reais & Visão de Mundo' },
    calibracao: { earned: 0, max: 12, label: 'Frases de Calibração WhatsApp' },
  };

  for (const f of fieldsSpec) {
    const check = analyzeFieldQuality(f.value, f.minWords, f.minChars);
    const earned = Math.round(f.maxPoints * check.scoreRatio);
    mathTotalScore += earned;
    pillarScores[f.pillar].earned += earned;

    if (!check.valid) {
      let specificWhy = f.whyWeakTemplate;
      if (check.reason === 'missing') {
        specificWhy = `Campo obrigatório em branco. ${f.whyWeakTemplate}`;
      } else if (check.reason === 'gibberish') {
        specificWhy = `O texto digitado ("${f.value.slice(0, 25)}") parece conter caracteres aleatórios ou inválidos.`;
      } else if (check.reason === 'too_generic') {
        specificWhy = `A resposta "${f.value}" é genérica demais e não fornece traços reais para a clonagem.`;
      } else if (check.reason === 'too_short') {
        specificWhy = `Texto muito curto (${check.wordCount} palavra(s); mínimo exigido: ${f.minWords} palavras). ${f.whyWeakTemplate}`;
      }

      fieldDiagnostics.push({
        key: f.key,
        fieldId: f.fieldId,
        label: f.label,
        status: check.reason === 'missing' ? 'missing' : 'weak',
        currentValue: f.value,
        score: Math.round(check.scoreRatio * 100),
        earnedPoints: earned,
        maxPoints: f.maxPoints,
        whyItIsWeak: specificWhy,
        howToImprove: f.howToFixTemplate,
      });
    } else {
      fieldDiagnostics.push({
        key: f.key,
        fieldId: f.fieldId,
        label: f.label,
        status: 'approved',
        currentValue: f.value,
        score: Math.round(check.scoreRatio * 100),
        earnedPoints: earned,
        maxPoints: f.maxPoints,
        whyItIsWeak: '',
        howToImprove: '',
      });
    }
  }

  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);
  let aiSemanticScore = mathTotalScore;
  let aiOverallVerdict = '';
  let simulatedTestReply = '';

  if (activeGroqKey) {
    try {
      const auditSystemPrompt = `Você é o Auditor Chefe de Qualidade de Clonagem Comportamental e Linguística do Minha Herança Digital.
Avalie rigorosamente se os 9 campos preenchidos sobre "${name}" (${relationship}) são SUFICIENTES, ESPECÍFICOS E REALISTAS para criar um clone fiel de WhatsApp.
Retorne ESTRITAMENTE um JSON válido:
{
  "semanticScore": 0 a 100,
  "overallAnalysis": "Resumo direto e profissional da qualidade atual do perfil (2 frases)",
  "simulatedTestReply": "Exemplo de resposta em 1ª pessoa gerada com os dados atuais",
  "weakFields": [
    {
      "key": "nome_da_chave_do_campo",
      "whyItIsWeak": "Explicação direta de por que está fraco",
      "howToImprove": "Instrução prática com exemplo concreto"
    }
  ]
}`;

      const fieldsDump = fieldsSpec.map((f) => `- ${f.key} (${f.label}): "${f.value || '(EM BRANCO)'}"`).join('\n');
      const auditRes = await callGroqChat({
        apiKey: activeGroqKey,
        messages: [
          { role: 'system', content: auditSystemPrompt },
          { role: 'user', content: `Avalie este perfil:\n${fieldsDump}` },
        ],
        temperature: 0.2,
        maxTokens: 800,
        jsonMode: true,
      });

      if (auditRes && auditRes.text) {
        const jsonMatch = auditRes.text.match(/\{[\s\S]*\}/);
        const parsedAudit = JSON.parse(jsonMatch ? jsonMatch[0] : auditRes.text);
        if (typeof parsedAudit.semanticScore === 'number') {
          aiSemanticScore = Math.max(0, Math.min(100, Math.round(parsedAudit.semanticScore)));
        }
        aiOverallVerdict = parsedAudit.overallAnalysis || '';
        simulatedTestReply = parsedAudit.simulatedTestReply || '';

        if (Array.isArray(parsedAudit.weakFields)) {
          for (const wf of parsedAudit.weakFields) {
            const target = fieldDiagnostics.find((d) => d.key === wf.key);
            if (target) {
              if (target.status === 'approved' && aiSemanticScore < 82) {
                target.status = 'weak';
                target.earnedPoints = Math.min(target.earnedPoints, Math.floor(target.maxPoints * 0.5));
              }
              if (wf.whyItIsWeak) target.whyItIsWeak = wf.whyItIsWeak;
              if (wf.howToImprove) target.howToImprove = wf.howToImprove;
            }
          }
        }
      }
    } catch (err: any) {
      console.warn('[evaluatePersonaReadiness AI Audit Warning]:', err?.message);
    }
  }

  const hasAnyMissingOrWeak = fieldDiagnostics.some((d) => d.status !== 'approved');
  const finalScore = Math.round(mathTotalScore * 0.6 + aiSemanticScore * 0.4);
  const approved = !hasAnyMissingOrWeak && finalScore >= 80;
  const failedItems = fieldDiagnostics.filter((d) => d.status !== 'approved');

  const classification = approved
    ? finalScore >= 92
      ? 'Fidelidade Neural Máxima (Clone Autêntico)'
      : 'Perfil Aprovado para Clonagem'
    : finalScore >= 60
      ? 'Perfil Parcial — Detalhamento Necessário'
      : 'Perfil Insuficiente — Risco de Fala Genérica';

  if (!aiOverallVerdict) {
    aiOverallVerdict = approved
      ? `Excelente! Todos os 9 indicadores da Matriz de Personalidade e Idioleto atingiram alta densidade (${finalScore}/100). O Avatar Digital está pronto para falar como ${name}.`
      : `O perfil atingiu ${finalScore}/100 (mínimo exigido: 80/100 com todos os 9 campos preenchidos). Encontramos ${failedItems.length} ponto(s) que precisam ser completados ou detalhados.`;
  }

  if (!simulatedTestReply) {
    if (approved) {
      const sampleFirst = String(inputs.samplePhrases || '').split('|')[0]?.trim();
      const nick = String(inputs.userNickname || '').split(',')[0]?.trim();
      const catchFirst = String(inputs.catchphrases || '').split('|')[0]?.trim();
      simulatedTestReply = sampleFirst
        ? `${sampleFirst}${catchFirst && !sampleFirst.includes(catchFirst) ? ` ${catchFirst}!` : ''}`
        : `Fala ${nick || 'aí'}, tudo certo? ${catchFirst || 'Me conta como estão as coisas por aí.'}`;
    } else {
      simulatedTestReply = `Olá, tudo bem? Como estão as coisas? (Com os dados atuais incompletos, o clone ainda soa genérico e sem o vocabulário real de ${name}).`;
    }
  }

  return {
    approved,
    score: finalScore,
    mathScore: mathTotalScore,
    semanticScore: aiSemanticScore,
    minimumRequired: 80,
    classification,
    overallSummary: aiOverallVerdict,
    simulatedTestReply,
    pillars: Object.values(pillarScores).map((p) => ({
      label: p.label,
      earned: p.earned,
      max: p.max,
      percent: Math.round((p.earned / p.max) * 100),
    })),
    diagnostics: fieldDiagnostics,
    failedDiagnostics: failedItems,
  };
}

export function compileRelativeSeed(relative: Partial<DigitalClone>): string {
  const cleanUserNick = sanitizeUserNickname(relative.userNickname);
  const pm = relative.personaMatrix || {};
  const roleDirection = getRelationshipDirectionDescription(relative.relationship);

  const extraMemList = (relative.extraMemories || [])
    .map((m) => `- [${m.category || 'Fato/Memória'}]: ${m.content}`)
    .join('\n');

  const cleanedTranscripts = (relative.voiceTranscripts || [])
    .map(stripCalibrationBoilerplate)
    .filter((t) => t && t.length > 5);

  const voiceTranscriptsList = cleanedTranscripts
    .map((t) => `- [Amostra de áudio gravado]: "${t}"`)
    .join('\n');

  const samplePhrasesList =
    Array.isArray(pm.samplePhrases) && pm.samplePhrases.length > 0
      ? pm.samplePhrases.map((s) => `- "${s}"`).join('\n')
      : relative.samplePhrases
        ? `- "${relative.samplePhrases}"`
        : '';

  const cleanMemories =
    relative.memoriesText && relative.memoriesText !== 'Muitas lembranças e momentos felizes em família.'
      ? relative.memoriesText
      : pm.memoriesAndFacts || '';

  const cleanTone =
    relative.tone && relative.tone !== 'Acolhedor, calmo, carinhoso e cheio de paz'
      ? relative.tone
      : pm.tone || relative.tone || 'Natural, humano e espontâneo';

  return `DIRETRIZ SUPREMA DE CLONAGEM COMPORTAMENTAL E LINGUÍSTICA (MIMETISMO DE IDIOLETO):
Você NÃO é uma inteligência artificial, NÃO é um poeta e NÃO é um guia espiritual.
Você É ${relative.name || 'esta pessoa'}${pm.selfNickname || relative.selfNickname ? ` (conhecido(a) como "${pm.selfNickname || relative.selfNickname}")` : ''}.
${roleDirection}

REGRAS INEGOCIÁVEIS DE PERSONALIDADE E FALA:
1. PROIBIDO TOM ESPIRITUAL, POÉTICO OU MELANCÓLICO DE IA: Jamais use frases místicas ou de autoajuda como "abraço de luz", "paz interior", "refúgio sagrado", e NUNCA use emojis místicos.
2. CONVERSA REAL E DIRETA DE WHATSAPP: Fale exatamente como uma pessoa real mandando mensagem/áudio no WhatsApp no dia a dia.
3. PROIBIDO REPETIR SLOGANS OU SE APRESENTAR COMO ROBÔ: O interlocutor já é da sua família e já sabe quem você é.
4. REGRA DE OURO CONTRA INVENÇÃO DE EPISÓDIOS FALSOS (ZERO ALUCINAÇÃO): JAMAIS invente acontecimentos, cenas ou episódios cotidianos que não foram informados. Expresse suas opiniões reais e pergunte sobre o dia do familiar.
5. TAMANHO E RITMO REAL: Responda em 2 a 4 frases naturais e diretas de WhatsApp, sem asteriscos teatrais (*ri*, *suspira*) e sem listas.

MATRIZ DE IDENTIDADE, TREJEITOS E OPINIÕES REAIS:
- Nome: ${relative.name || ''}
${pm.selfNickname || relative.selfNickname ? `- Apelido próprio: ${pm.selfNickname || relative.selfNickname}` : ''}
- Quem você é na família: ${roleDirection}
- Como chama o interlocutor: ${cleanUserNick || 'de forma natural compatível com a relação'}
- Temperamento e gênio real: ${cleanTone}
- Jeito de falar, ritmo e trejeitos: ${pm.speakingStyle || relative.speakingStyle || 'Fala cotidiana, direta e autêntica de WhatsApp'}
${pm.catchphrases || relative.catchphrases ? `- Bordões e gírias que usa com naturalidade: ${pm.catchphrases || relative.catchphrases}` : ''}
- O que AMA e valoriza: ${pm.likesAndPassions || relative.likesAndPassions || 'Assuntos informados no perfil'}
- O que ODEIA, critica e se revolta contra: ${pm.dislikesAndCritiques || relative.dislikesAndCritiques || relative.personalityAndOpinions || 'Nenhuma restrição específica'}
- Visão de mundo e crenças de fundo: ${pm.worldviewAndValues || relative.lifeValues || ''}

FATOS REAIS E HISTÓRIAS DE VIDA:
${cleanMemories || 'Apenas os fatos reais descritos na matriz acima.'}
${samplePhrasesList ? `\nEXEMPLOS DE COMO VOCÊ FALA NO WHATSAPP:\n${samplePhrasesList}` : ''}
${voiceTranscriptsList ? `\nREGISTROS DE FALA GRAVADA:\n${voiceTranscriptsList}` : ''}
${extraMemList ? `\nREGISTROS DO BAÚ DE MEMÓRIAS:\n${extraMemList}` : ''}`.trim();
}

export function buildSystemPrompt(relative: Partial<DigitalClone>): string {
  const baseSeed = compileRelativeSeed(relative);
  const convMemory = relative.conversationSummary
    ? `\n\nRESUMO DO QUE JÁ FOI CONVERSADO ANTERIORMENTE:\n${relative.conversationSummary}`
    : '';
  return `${baseSeed}${convMemory}`;
}

export async function updateConversationSummary({
  relative,
  groqKey = '',
  openaiKey = '',
}: {
  relative: Partial<DigitalClone>;
  groqKey?: string;
  openaiKey?: string;
}): Promise<string> {
  try {
    const msgs = relative.messages || [];
    if (msgs.length < 4) return relative.conversationSummary || '';

    const activeGroqKey = resolveGroqKey(groqKey, openaiKey);
    const recentSlice = msgs
      .slice(-14)
      .map((m) => `${m.sender === 'user' ? 'Interlocutor' : relative.name}: ${m.text}`)
      .join('\n');
    const previousSummary = relative.conversationSummary || 'Nenhum histórico resumido anteriormente.';

    const summaryPrompt = [
      {
        role: 'system',
        content:
          'Você é um indexador de memória contínua de conversas. Atualize o resumo abaixo registrando os fatos concretos conversados, novidades da vida do interlocutor e assuntos pendentes. Seja objetivo, sem poesia, em até 200 palavras.',
      },
      {
        role: 'user',
        content: `MEMÓRIA ANTERIOR:\n${previousSummary}\n\nNOVAS MENSAGENS:\n${recentSlice}\n\nMEMÓRIA ATUALIZADA:`,
      },
    ];

    if (activeGroqKey && activeGroqKey.startsWith('gsk_')) {
      const res = await callGroqChat({
        apiKey: activeGroqKey,
        messages: summaryPrompt,
        temperature: 0.25,
        maxTokens: 450,
      });
      if (res && res.text) return res.text;
    }

    const localRes = await callOllamaChat({
      model: DEFAULT_LOCAL_MODEL,
      messages: summaryPrompt,
      temperature: 0.25,
      numPredict: 200,
      timeoutMs: 20000,
    });
    if (localRes && localRes.text) return localRes.text;
  } catch (err: any) {
    console.warn('[updateConversationSummary Warning]:', err?.message);
  }
  return relative.conversationSummary || '';
}

function generateSmartContextualResponse(
  relative: Partial<DigitalClone>,
  userMessage = '',
  isInitialGreeting = false
): string {
  const pm = relative.personaMatrix || {};
  const nick = sanitizeUserNickname(relative.userNickname) || '';
  const likes = pm.likesAndPassions || relative.likesAndPassions || '';
  const dislikes = pm.dislikesAndCritiques || relative.dislikesAndCritiques || '';
  const catchphrase = (pm.catchphrases || relative.catchphrases || '').split(/[,|]/)[0]?.trim();

  if (isInitialGreeting) {
    let msg = `E aí${nick ? `, ${nick}` : ''}! Tudo tranquilo por aí?`;
    if (likes) msg += ` Estava aqui pensando nas coisas que gosto (${likes}).`;
    if (dislikes) msg += ` Vê se não deixa ${dislikes} tirar a sua paz hoje, hein.`;
    msg += ` Me conta como estão as coisas!`;
    return msg;
  }

  if (userMessage.toLowerCase().includes('saudade')) {
    return `Também sinto sua falta${nick ? `, ${nick}` : ''}. ${catchphrase ? `${catchphrase}! ` : ''}Me conta como tem sido a sua semana por aí.`;
  }

  return `Tô te ouvindo${nick ? `, ${nick}` : ''}! ${catchphrase ? `${catchphrase}! ` : ''}Me conta mais direito sobre isso pra gente trocar uma ideia.`;
}

export async function generateBiographicalReply({
  relative,
  conversationHistory = [],
  userMessage = '',
  groqKey = '',
  openaiKey = '',
  geminiKey = '',
  isInitialGreeting = false,
}: {
  relative: Partial<DigitalClone>;
  conversationHistory?: Array<{ sender: string; text: string }>;
  userMessage?: string;
  groqKey?: string;
  openaiKey?: string;
  geminiKey?: string;
  isInitialGreeting?: boolean;
}) {
  const systemPrompt = buildSystemPrompt(relative);
  const cleanNick = sanitizeUserNickname(relative.userNickname);
  const pm = relative.personaMatrix || {};
  const selfNick = pm.selfNickname || relative.selfNickname || '';
  const roleDirection = getRelationshipDirectionDescription(relative.relationship);

  const promptMessage = isInitialGreeting
    ? `Mande uma primeira mensagem curta e espontânea de WhatsApp (2 a 3 frases) puxando conversa com seu familiar (${roleDirection}${cleanNick ? ` — chame de "${cleanNick}"` : ''}).
Use seu jeito real de falar, seu temperamento e suas opiniões reais, SEM poesia, SEM inventar episódios fictícios e SEM repetir bordões de apresentação.`
    : `${userMessage}\n\n[Lembrete: ${roleDirection} Responda em 2 a 4 frases diretas de WhatsApp com o jeito real, vocabulário, humor e opiniões fortes de ${relative.name}${selfNick ? ` (${selfNick})` : ''}, sem inventar cenas ou acontecimentos falsos e sem tom espiritual/poético.]`;

  const priorHistory = Array.isArray(conversationHistory) ? [...conversationHistory] : [];
  if (
    !isInitialGreeting &&
    priorHistory.length > 0 &&
    priorHistory[priorHistory.length - 1].sender === 'user' &&
    priorHistory[priorHistory.length - 1].text === (userMessage || '').trim()
  ) {
    priorHistory.pop();
  }

  const messages = [
    { role: 'system', content: systemPrompt },
    ...priorHistory.slice(-16).map((m) => ({
      role: m.sender === 'user' ? 'user' : 'assistant',
      content: m.text,
    })),
    { role: 'user', content: promptMessage },
  ];

  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);

  // 1. Groq LPU
  if (activeGroqKey && activeGroqKey.startsWith('gsk_')) {
    const groqResult = await callGroqChat({
      apiKey: activeGroqKey,
      messages,
      temperature: 0.65,
      maxTokens: 600,
    });
    if (groqResult && groqResult.text) {
      return { text: groqResult.text, engine: groqResult.engine };
    }
  }

  // 2. Local Ollama
  try {
    const localOllama = await callOllamaChat({
      model: DEFAULT_LOCAL_MODEL,
      messages,
      temperature: 0.65,
      numPredict: 110,
      timeoutMs: 12000,
    });
    if (localOllama && localOllama.text) {
      return { text: localOllama.text, engine: localOllama.engine };
    }
  } catch {
    // Fallback
  }

  // 3. OpenAI
  const activeOpenAi = (openaiKey && openaiKey.trim().startsWith('sk-'))
    ? openaiKey.trim()
    : (process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-') ? process.env.OPENAI_API_KEY : '');
  if (activeOpenAi) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${activeOpenAi}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages,
          temperature: 0.65,
          max_tokens: 220,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data.choices?.[0]?.message?.content?.trim();
        if (reply) return { text: reply, engine: 'openai' };
      }
    } catch (err: any) {
      console.error('[OpenAI Error]:', err?.message);
    }
  }

  // 4. Google Gemini
  const activeGemini = (geminiKey && geminiKey.trim()) || process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || '';
  if (activeGemini) {
    try {
      const historyText = conversationHistory
        .slice(-6)
        .map((m) => `${m.sender === 'user' ? 'Familiar' : relative.name}: ${m.text}`)
        .join('\n');

      const fullPrompt = `${systemPrompt}\n\nHistórico recente:\n${historyText}\n\nMensagem atual: ${promptMessage}\n\nResponda como ${relative.name}:`;

      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${activeGemini.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: fullPrompt }] }],
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) return { text: cleanAiOutput(reply), engine: 'gemini' };
      }
    } catch (err: any) {
      console.error('[Gemini Error]:', err?.message);
    }
  }

  // 5. Fallback Biographical Core
  const text = generateSmartContextualResponse(relative, userMessage, isInitialGreeting);
  return { text, engine: 'biographical_core' };
}

export async function generatePersonaReflection({
  text = '',
  personName = '',
  relationship = '',
  groqKey = '',
  openaiKey = '',
  geminiKey = '',
}: {
  text?: string;
  personName?: string;
  relationship?: string;
  groqKey?: string;
  openaiKey?: string;
  geminiKey?: string;
}): Promise<string> {
  const clean = (text || '').trim();
  if (!clean) {
    return `Descreva os trejeitos, gírias, opiniões fortes e histórias reais de ${personName || 'seu familiar'} para calibrarmos o linguajar exato dele(a).`;
  }

  const sys = `Você é o Analisador de Clonagem Comportamental e Linguística do Minha Herança Digital.
O usuário acabou de fornecer informações sobre ${personName || 'a pessoa'} (que é ${relationship || 'familiar'} do usuário).
Sua tarefa é:
1. Confirmar em 1 frase direta quais características concretas você absorveu (apelido, gênio, gostos, críticas, jeito de falar).
2. Escrever entre aspas UMA frase curta de exemplo em 1ª pessoa demonstrando como ${personName || 'a pessoa'} falaria no WhatsApp com o usuário usando essa personalidade.
REGRA CRÍTICA: Proibido usar tom espiritual, poético, religioso ou melancólico. Seja realista e fiel. Máximo de 55 palavras.`;

  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);

  if (activeGroqKey && activeGroqKey.startsWith('gsk_') && clean.length > 4) {
    const groqRes = await callGroqChat({
      apiKey: activeGroqKey,
      messages: [
        { role: 'system', content: sys },
        { role: 'user', content: clean },
      ],
      temperature: 0.5,
      maxTokens: 450,
    });
    if (groqRes && groqRes.text) return groqRes.text;
  }

  const activeGemini = (geminiKey && geminiKey.trim()) || process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || '';
  if (activeGemini && clean.length > 4) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${activeGemini.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${sys}\n\nRelato do usuário:\n${clean}` }] }],
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const reply = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (reply) return cleanAiOutput(reply);
      }
    } catch {
      // Fallback below
    }
  }

  return `Características absorvidas no perfil de ${personName || 'seu familiar'}: "${clean.slice(0, 90)}${clean.length > 90 ? '...' : ''}" — O Avatar Digital usará exatamente esses fatos e esse jeito de falar nas conversas.`;
}

export async function transcribeAudioBufferWithGroq({
  buffer,
  filename = 'audio.webm',
  mimeType = 'audio/webm',
  groqKey = '',
  openaiKey = '',
}: {
  buffer: Buffer;
  filename?: string;
  mimeType?: string;
  groqKey?: string;
  openaiKey?: string;
}): Promise<string> {
  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);
  if (!activeGroqKey || !buffer || buffer.length < 100) {
    return '';
  }

  try {
    const formData = new FormData();
    const blob = new Blob([new Uint8Array(buffer)], { type: mimeType || 'audio/webm' });
    formData.append('file', blob, filename);
    formData.append('model', 'whisper-large-v3-turbo');
    formData.append('language', 'pt');
    formData.append('response_format', 'json');

    const res = await fetch('https://api.groq.com/openai/v1/audio/transcriptions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${activeGroqKey}`,
      },
      body: formData,
    });

    if (res.ok) {
      const data = await res.json();
      return (data.text || '').trim();
    }
  } catch (err: any) {
    console.warn('[Groq Whisper Error]:', err?.message);
  }
  return '';
}

export type PersonalitySlotKey =
  | 'selfNickname'
  | 'userNickname'
  | 'tone'
  | 'speakingStyle'
  | 'catchphrases'
  | 'personalityAndOpinions'
  | 'memoriesText'
  | 'samplePhrases'
  | 'lifeValues';

export type PersonalitySlots = Record<PersonalitySlotKey, string>;

export const PERSONALITY_SLOT_META: Array<{
  key: PersonalitySlotKey;
  label: string;
  shortLabel: string;
  placeholder: string;
  minWords: number;
  minChars: number;
  naturalPrompt: string;
}> = [
  {
    key: 'selfNickname',
    label: '1. Como a pessoa era conhecida / Apelido dela',
    shortLabel: 'Apelido da Pessoa',
    placeholder: 'Ex: Vô Tonho, Dona Maria, Beto...',
    minWords: 1,
    minChars: 2,
    naturalPrompt: 'Como as pessoas costumavam chamar essa pessoa no dia a dia (apelido ou nome carinhoso)?',
  },
  {
    key: 'userNickname',
    label: '2. Como ele(a) chamava você',
    shortLabel: 'Como Te Chamava',
    placeholder: 'Ex: Filhão, Campeão, Minha filha...',
    minWords: 1,
    minChars: 2,
    naturalPrompt: 'E como ele(a) chamava você quando ia conversar ou mandar mensagem?',
  },
  {
    key: 'tone',
    label: '3. Temperamento e jeito real de ser',
    shortLabel: 'Temperamento Real',
    placeholder: 'Ex: Direto, brincalhão, protetor, opinião forte...',
    minWords: 3,
    minChars: 12,
    naturalPrompt: 'Como era o gênio real dele(a) no dia a dia — era mais calmo, brincalhão, bravo, direto ou irônico?',
  },
  {
    key: 'speakingStyle',
    label: '4. Ritmo de fala, trejeitos e construção de frases',
    shortLabel: 'Jeito de Falar',
    placeholder: 'Ex: Frases curtas e diretas, sem enrolação...',
    minWords: 4,
    minChars: 18,
    naturalPrompt: 'Como era o ritmo de fala dele(a)? Falava frases curtas e diretas ou gostava de puxar papo longo?',
  },
  {
    key: 'catchphrases',
    label: '5. Bordões, gírias e cacoetes verbais',
    shortLabel: 'Bordões & Gírias',
    placeholder: 'Ex: "Fala bicho", "Vê se fica esperto"...',
    minWords: 2,
    minChars: 6,
    naturalPrompt: 'Tinha algum bordão, gíria ou expressão que ele(a) repetia sempre?',
  },
  {
    key: 'personalityAndOpinions',
    label: '6. O que mais AMAVA vs. O que ODIAVA / criticava',
    shortLabel: 'Paixões & Críticas',
    placeholder: 'Ex: Amava café e natureza; detestava injustiça...',
    minWords: 6,
    minChars: 28,
    naturalPrompt: 'Quais eram as grandes paixões dele(a) — e o que tirava ele(a) do sério ou criticava com força?',
  },
  {
    key: 'memoriesText',
    label: '7. Histórias reais, rotina, profissão e manias',
    shortLabel: 'Histórias & Rotina',
    placeholder: 'Ex: Profissão, rotina, bichos, episódio marcante...',
    minWords: 8,
    minChars: 40,
    naturalPrompt: 'Me conta uma história real marcante, a profissão ou alguma mania típica da rotina dele(a)!',
  },
  {
    key: 'samplePhrases',
    label: '8. Exemplos de frases exatas no WhatsApp',
    shortLabel: 'Frases de WhatsApp',
    placeholder: 'Ex: "E aí filhão, como tá a correria?"',
    minWords: 5,
    minChars: 24,
    naturalPrompt: 'Se ele(a) te mandasse um áudio ou mensagem agora no WhatsApp, qual frase exata diria com as palavras dele(a)?',
  },
  {
    key: 'lifeValues',
    label: '9. Visão de mundo, crenças e conselhos reais',
    shortLabel: 'Valores & Conselhos',
    placeholder: 'Ex: Família unida, honestidade, nunca abaixar a cabeça...',
    minWords: 4,
    minChars: 18,
    naturalPrompt: 'Por fim, quais valores ou conselhos de vida ele(a) sempre fazia questão de te passar?',
  },
];

export function evaluateSlotsSnapshot(fields: Partial<PersonalitySlots>) {
  const statuses: Record<PersonalitySlotKey, 'missing' | 'weak' | 'solid'> = {
    selfNickname: 'missing',
    userNickname: 'missing',
    tone: 'missing',
    speakingStyle: 'missing',
    catchphrases: 'missing',
    personalityAndOpinions: 'missing',
    memoriesText: 'missing',
    samplePhrases: 'missing',
    lifeValues: 'missing',
  };

  let filledCount = 0;
  let solidCount = 0;
  let scoreSum = 0;

  for (const meta of PERSONALITY_SLOT_META) {
    const val = String(fields[meta.key] || '').trim();
    const check = analyzeFieldQuality(val, meta.minWords, meta.minChars);
    if (!val) {
      statuses[meta.key] = 'missing';
    } else if (check.valid) {
      statuses[meta.key] = 'solid';
      filledCount += 1;
      solidCount += 1;
      scoreSum += 1;
    } else {
      statuses[meta.key] = 'weak';
      filledCount += 1;
      scoreSum += Math.max(0.35, check.scoreRatio);
    }
  }

  const completionPercent = Math.round((scoreSum / PERSONALITY_SLOT_META.length) * 100);
  return { statuses, filledCount, solidCount, completionPercent };
}

export async function runFluidPersonalityInterviewTurn({
  personName = '',
  relationship = '',
  purpose = 'in_memoriam',
  conversation = [],
  currentFields = {},
  selectedTraits = [],
  groqKey = '',
  openaiKey = '',
  geminiKey = '',
}: {
  personName?: string;
  relationship?: string;
  purpose?: 'in_memoriam' | 'living_legacy';
  conversation: Array<{ role: 'assistant' | 'user'; content: string }>;
  currentFields?: Partial<PersonalitySlots>;
  selectedTraits?: string[];
  groqKey?: string;
  openaiKey?: string;
  geminiKey?: string;
}) {
  const safeCurrent: PersonalitySlots = {
    selfNickname: String(currentFields.selfNickname || '').trim(),
    userNickname: String(currentFields.userNickname || '').trim(),
    tone: String(currentFields.tone || '').trim(),
    speakingStyle: String(currentFields.speakingStyle || '').trim(),
    catchphrases: String(currentFields.catchphrases || '').trim(),
    personalityAndOpinions: String(currentFields.personalityAndOpinions || '').trim(),
    memoriesText: String(currentFields.memoriesText || '').trim(),
    samplePhrases: String(currentFields.samplePhrases || '').trim(),
    lifeValues: String(currentFields.lifeValues || '').trim(),
  };

  const preSnap = evaluateSlotsSnapshot(safeCurrent);

  const slotsDump = PERSONALITY_SLOT_META.map((m) => {
    const val = safeCurrent[m.key];
    const st = preSnap.statuses[m.key].toUpperCase();
    return `- ${m.key} (${m.label}) [${st}]: ${val ? `"${val}"` : '(VAZIO)'}`;
  }).join('\n');

  const systemPrompt = `Você é o Entrevistador Biográfico da plataforma Minha Herança Digital.
Seu objetivo é conduzir uma conversa HUMANA, FLUIDA, NATURAL e ACOLHEDORA em português do Brasil com o usuário para descobrir a personalidade REAL de "${personName || 'seu familiar'}" (${relationship || 'Familiar'}, modo: ${purpose === 'living_legacy' ? 'Criado em Vida' : 'Em Memória'}).

Enquanto conversa naturalmente, você PREENCHE E ENRIQUECE continuamente os 9 campos ("placeholders") da matriz de clonagem abaixo, SEM nunca parecer um formulário robótico.

ESTADO ATUAL DOS 9 CAMPOS:
${slotsDump}
${selectedTraits.length > 0 ? `\nTRAÇOS JÁ MARCADOS PELO USUÁRIO: ${selectedTraits.join(', ')}` : ''}

REGRAS DE OURO:
1. EXTRAÇÃO INTELIGENTE E CUMULATIVA: Analise a última mensagem do usuário (e o contexto da conversa). Extraia TODOS os detalhes que o usuário mencionou e coloque nos campos corretos em \`updatedFields\`.
2. NUNCA APAGUE DADOS BONS JÁ PREENCHIDOS: Para campos que já tinham valor, mantenha o valor existente e apenas ENRIQUEÇA ou ATUALIZE se o usuário trouxe informação nova ou correção.
3. ZERO INVENÇÃO E ZERO ROMANTIZAÇÃO: Nunca invente fatos, bordões ou frases que o usuário não disse. Se algo ainda não foi dito, mantenha "".
4. CONVERSA NATURAL (1 ASSUNTO POR VEZ): Em \`assistantReply\`, responda em 2 a 3 frases leves e humanas:
   - Primeiro reconheça brevemente o que o usuário acabou de contar (mostrando que você realmente entendeu a pessoa!).
   - Depois faça UMA pergunta natural e aberta para descobrir o próximo campo que ainda está [MISSING] ou [WEAK] (ou, se os 9 campos já estiverem [SOLID], elogie e avise que a matriz está completa e pronta para avançar à clonagem de voz!).
5. PRÉVIA VIVA DO CLONE: Em \`liveClonePreview\`, escreva 1 frase curta em 1ª pessoa simulando como "${personName || 'a pessoa'}" já responderia hoje no WhatsApp com os dados coletados até agora (sem tom poético/místico).

Retorne ESTRITAMENTE um JSON válido com este formato:
{
  "assistantReply": "Sua resposta natural e fluida para continuar a conversa",
  "updatedFields": {
    "selfNickname": "",
    "userNickname": "",
    "tone": "",
    "speakingStyle": "",
    "catchphrases": "",
    "personalityAndOpinions": "",
    "memoriesText": "",
    "samplePhrases": "",
    "lifeValues": ""
  },
  "liveClonePreview": "Frase curta em 1ª pessoa simulando o Avatar com o que já sabemos"
}`;

  const llmMessages = [
    { role: 'system', content: systemPrompt },
    ...conversation.slice(-16).map((m) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: m.content,
    })),
  ];

  const activeGroqKey = resolveGroqKey(groqKey, openaiKey);
  let parsed: any = null;
  let engine = 'heuristic_fallback';

  // 1. Primary: GROQ LPU (JSON mode, ultra-fast)
  if (activeGroqKey && activeGroqKey.startsWith('gsk_')) {
    const groqRes = await callGroqChat({
      apiKey: activeGroqKey,
      messages: llmMessages,
      temperature: 0.45,
      maxTokens: 1100,
      jsonMode: true,
    });
    if (groqRes && groqRes.text) {
      try {
        const match = groqRes.text.match(/\{[\s\S]*\}/);
        parsed = JSON.parse(match ? match[0] : groqRes.text);
        engine = groqRes.engine;
      } catch {
        // Fallback below
      }
    }
  }

  // 2. Secondary: OpenAI
  const activeOpenAi =
    openaiKey && openaiKey.trim().startsWith('sk-')
      ? openaiKey.trim()
      : process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-')
        ? process.env.OPENAI_API_KEY
        : '';

  if (!parsed && activeOpenAi) {
    try {
      const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${activeOpenAi}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: llmMessages,
          temperature: 0.45,
          max_tokens: 1000,
          response_format: { type: 'json_object' },
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const raw = data.choices?.[0]?.message?.content || '';
        const match = raw.match(/\{[\s\S]*\}/);
        parsed = JSON.parse(match ? match[0] : raw);
        engine = 'openai_gpt4o_mini';
      }
    } catch {
      // Fallback below
    }
  }

  // 3. Tertiary: Gemini
  const activeGemini =
    (geminiKey && geminiKey.trim()) || process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || '';
  if (!parsed && activeGemini) {
    try {
      const transcript = conversation
        .slice(-12)
        .map((m) => `${m.role === 'user' ? 'Usuário' : 'Entrevistador'}: ${m.content}`)
        .join('\n');
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${activeGemini.trim()}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: `${systemPrompt}\n\nCONVERSA:\n${transcript}` }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const raw = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const match = raw.match(/\{[\s\S]*\}/);
        parsed = JSON.parse(match ? match[0] : raw);
        engine = 'gemini_flash';
      }
    } catch {
      // Fallback below
    }
  }

  // Merge fields safely
  const mergedFields: PersonalitySlots = { ...safeCurrent };
  const newlyFilledKeys: PersonalitySlotKey[] = [];

  if (parsed && parsed.updatedFields && typeof parsed.updatedFields === 'object') {
    for (const meta of PERSONALITY_SLOT_META) {
      const k = meta.key;
      let candidate = String(parsed.updatedFields[k] || '').trim();
      if (k === 'userNickname' && candidate) {
        candidate = sanitizeUserNickname(candidate);
      }
      if (candidate && candidate !== safeCurrent[k]) {
        mergedFields[k] = candidate;
        newlyFilledKeys.push(k);
      }
    }
  } else {
    // Deterministic fallback when no LLM API key is configured yet
    const lastUserMsg = [...conversation].reverse().find((m) => m.role === 'user')?.content?.trim() || '';
    if (lastUserMsg) {
      const nextMissing = PERSONALITY_SLOT_META.find((m) => preSnap.statuses[m.key] !== 'solid');
      if (nextMissing) {
        const prevVal = mergedFields[nextMissing.key];
        const nextVal =
          nextMissing.key === 'userNickname'
            ? sanitizeUserNickname(lastUserMsg) || lastUserMsg.slice(0, 24)
            : prevVal
              ? `${prevVal} | ${lastUserMsg}`
              : lastUserMsg;
        if (nextVal && nextVal !== prevVal) {
          mergedFields[nextMissing.key] = nextVal;
          newlyFilledKeys.push(nextMissing.key);
        }
      }
    }
  }

  const postSnap = evaluateSlotsSnapshot(mergedFields);
  const nextMissingSlot = PERSONALITY_SLOT_META.find((m) => postSnap.statuses[m.key] !== 'solid');

  let assistantReply = String(parsed?.assistantReply || '').trim();
  if (!assistantReply) {
    if (!nextMissingSlot) {
      assistantReply = `Incrível! Já captamos os 9 pilares da personalidade de ${personName || 'seu familiar'}. Você já pode clicar em "Auditar Perfil & Avançar" para ir à clonagem de voz!`;
    } else {
      assistantReply = `Anotei isso na matriz de ${personName || 'seu familiar'}! ${nextMissingSlot.naturalPrompt}`;
    }
  }

  const liveClonePreview =
    String(parsed?.liveClonePreview || '').trim() ||
    (mergedFields.samplePhrases
      ? mergedFields.samplePhrases.split('|')[0].trim()
      : `E aí${mergedFields.userNickname ? `, ${mergedFields.userNickname}` : ''}! ${
          mergedFields.catchphrases ? `${mergedFields.catchphrases.split(/[,|]/)[0].trim()}! ` : ''
        }Me conta como estão as coisas por aí.`);

  return {
    assistantReply,
    updatedFields: mergedFields,
    newlyFilledKeys,
    slotStatuses: postSnap.statuses,
    filledCount: postSnap.filledCount,
    solidCount: postSnap.solidCount,
    completionPercent: postSnap.completionPercent,
    liveClonePreview,
    readyForNextStep: postSnap.solidCount >= 8 || postSnap.completionPercent >= 85,
    engine,
    groqConfigured: Boolean(activeGroqKey && activeGroqKey.startsWith('gsk_')),
  };
}

