/**
 * Minha Herança Digital - Serviço Biométrico de Voz (ElevenLabs)
 * Clonagem Instantânea de Voz (POST /v1/voices/add) e Síntese HD (eleven_multilingual_v2).
 * 100% compatível com ambiente serverless (sem escrita obrigatória em disco).
 */

export const ELEVENLABS_MODELS = {
  MULTILINGUAL_V2: 'eleven_multilingual_v2',
  TURBO_V2_5: 'eleven_turbo_v2_5',
};

export const CLONED_VOICE_SETTINGS = {
  stability: 0.48,
  similarity_boost: 0.95,
  style: 0.18,
  use_speaker_boost: true,
};

export function sanitizeTextForSpeech(rawText = ''): string {
  return String(rawText || '')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*[^*]{1,40}\*/g, ' ')
    .replace(/\[[^\]]{1,60}\]/g, ' ')
    .replace(/[*_~`#>]/g, '')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function computeDynamicVoiceSettings(tone = '', speakingStyle = '') {
  const combined = `${tone || ''} ${speakingStyle || ''}`.toLowerCase();
  let stability = CLONED_VOICE_SETTINGS.stability;
  let style = CLONED_VOICE_SETTINGS.style;

  if (/\b(bravo|ranzinza|cr[ií]tico|forte|ir[oô]nico|sarc[aá]stico|brincalh[aã]o|piadista|agitado|intenso|direto)\b/.test(combined)) {
    stability = 0.42;
    style = 0.24;
  } else if (/\b(calmo|sereno|manso|tranquilo|pausado|paciente)\b/.test(combined)) {
    stability = 0.60;
    style = 0.10;
  }

  return {
    stability,
    similarity_boost: 0.95,
    style,
    use_speaker_boost: true,
  };
}

export function resolveElevenLabsApiKey(rawKey = ''): string {
  const envKey =
    process.env.ELEVENLABS_API_KEY && process.env.ELEVENLABS_API_KEY.trim().startsWith('sk_')
      ? process.env.ELEVENLABS_API_KEY.trim()
      : '';
  const trimmed = String(rawKey || '').trim();
  if (!trimmed) return envKey;
  if (!trimmed.startsWith('sk_') && trimmed.length === 64) return envKey;
  return trimmed;
}

export async function verifyElevenLabsKey(apiKey?: string) {
  const cleanKey = resolveElevenLabsApiKey(apiKey);

  if (!cleanKey) {
    return {
      valid: false,
      canClone: false,
      status: 'missing_key',
      message: 'Nenhuma chave da ElevenLabs configurada.',
    };
  }

  try {
    const voicesRes = await fetch('https://api.elevenlabs.io/v1/voices', {
      headers: { 'xi-api-key': cleanKey },
    });

    if (voicesRes.status === 401 || voicesRes.status === 400) {
      const vErr = await voicesRes.json().catch(() => ({}));
      const errStatus = vErr?.detail?.status || '';
      const errMsg = vErr?.detail?.message || '';
      if (errStatus === 'missing_permissions' || errMsg.includes('voices_read')) {
        return {
          valid: true,
          canClone: false,
          status: 'missing_permissions',
          message: 'A chave não possui a permissão voices_read / voices_write habilitada na ElevenLabs.',
        };
      }
      return {
        valid: false,
        canClone: false,
        status: 'unauthorized',
        message: errMsg || 'Chave da ElevenLabs inválida ou expirada.',
      };
    }

    let subscriptionTier = 'Standard';
    let canUseIvc = true;
    let charCount = 0;
    let charLimit = 10000;

    try {
      const subRes = await fetch('https://api.elevenlabs.io/v1/user/subscription', {
        headers: { 'xi-api-key': cleanKey },
      });
      if (subRes.ok) {
        const subData = await subRes.json();
        subscriptionTier = subData.tier || subscriptionTier;
        canUseIvc = subData.can_use_instant_voice_cloning !== false;
        charCount = Number(subData.character_count || 0);
        charLimit = Number(subData.character_limit || 10000);
      }
    } catch {
      // Ignore subscription probe failure
    }

    if (!canUseIvc || subscriptionTier === 'free') {
      return {
        valid: true,
        canClone: false,
        permissionsOk: true,
        status: 'paid_plan_required',
        tier: subscriptionTier,
        characterCount: charCount,
        characterLimit: charLimit,
        message: `Chave autenticada com permissões OK, mas o plano atual da conta ElevenLabs é "${subscriptionTier}" (créditos: ${charCount}/${charLimit}). A API da ElevenLabs exige plano Starter ou superior para clonagem instantânea (POST /v1/voices/add).`,
      };
    }

    return {
      valid: true,
      canClone: true,
      permissionsOk: true,
      status: 'connected',
      tier: subscriptionTier,
      characterCount: charCount,
      characterLimit: charLimit,
      message: `Chave ElevenLabs Studio conectada • Plano ${subscriptionTier} • Clonagem Biométrica Ativa (${charCount}/${charLimit} caracteres).`,
    };
  } catch (err: any) {
    return {
      valid: false,
      canClone: false,
      status: 'network_error',
      message: `Erro ao conectar na ElevenLabs: ${err?.message || 'falha de rede'}`,
    };
  }
}

export async function cloneVoiceFromBuffers({
  apiKey,
  name,
  description,
  files = [],
}: {
  apiKey?: string;
  name: string;
  description?: string;
  files: Array<{ buffer: Buffer; filename: string; mimeType?: string }>;
}) {
  const cleanKey = resolveElevenLabsApiKey(apiKey);
  if (!cleanKey) {
    return {
      success: false,
      error: 'missing_key',
      message: 'Nenhuma chave de API da ElevenLabs configurada.',
    };
  }

  const validFiles = files.filter((f) => f.buffer && f.buffer.length > 100);
  if (validFiles.length === 0) {
    return {
      success: false,
      error: 'no_audio_files',
      message: 'Nenhum arquivo de áudio ou vídeo válido foi fornecido para clonagem.',
    };
  }

  try {
    const formData = new FormData();
    formData.append('name', `Minha Herança Digital - ${name || 'Avatar'}`);
    formData.append(
      'description',
      description || `Voz biográfica clonada no Minha Herança Digital para ${name}`
    );
    formData.append('remove_background_noise', 'true');

    for (const file of validFiles) {
      const blob = new Blob([new Uint8Array(file.buffer)], {
        type: file.mimeType || 'audio/mpeg',
      });
      formData.append('files', blob, file.filename || 'voice_sample.mp3');
    }

    const response = await fetch('https://api.elevenlabs.io/v1/voices/add', {
      method: 'POST',
      headers: {
        'xi-api-key': cleanKey,
      },
      body: formData,
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok && data.voice_id) {
      return {
        success: true,
        voiceId: data.voice_id as string,
        mode: 'elevenlabs_cloned' as const,
        message: `Voz de "${name}" clonada com sucesso na API Oficial da ElevenLabs! (voice_id: ${data.voice_id})`,
      };
    }

    const detail = data?.detail || {};
    const errStatus = detail?.status || data?.status;
    const errCode = detail?.code || data?.code;
    const errMessage = detail?.message || data?.message || 'Falha na clonagem de voz';

    if (
      response.status === 402 ||
      errCode === 'paid_plan_required' ||
      errStatus === 'can_not_use_instant_voice_cloning' ||
      errCode === 'plan_restricted' ||
      (errMessage &&
        (errMessage.toLowerCase().includes('instant voice cloning') ||
          errMessage.toLowerCase().includes('upgrade your plan') ||
          errMessage.toLowerCase().includes('starter')))
    ) {
      return {
        success: false,
        error: 'paid_plan_required',
        message:
          'Sua chave ElevenLabs está válida, mas a conta está no plano Free. A API ElevenLabs exige plano Starter ou superior para Clonagem Instantânea.',
      };
    }

    if (errStatus === 'missing_permissions' || (errMessage && errMessage.includes('voices_write'))) {
      return {
        success: false,
        error: 'missing_permissions',
        permissionNeeded: 'voices_write',
        message: 'Sua chave da ElevenLabs não possui a permissão "voices_write" habilitada.',
      };
    }

    if (
      errStatus === 'quota_exceeded' ||
      (errMessage && (errMessage.toLowerCase().includes('quota') || errMessage.toLowerCase().includes('limit')))
    ) {
      return {
        success: false,
        error: 'quota_exceeded',
        message: 'Limite de vozes clonadas ou créditos atingido na sua conta da ElevenLabs.',
      };
    }

    return {
      success: false,
      error: errStatus || 'clone_failed',
      message: `ElevenLabs recusou a clonagem: ${errMessage}`,
    };
  } catch (err: any) {
    return {
      success: false,
      error: 'network_error',
      message: `Erro de conexão com a ElevenLabs: ${err?.message || 'erro desconhecido'}`,
    };
  }
}

export async function generateSpeechDataUrl({
  apiKey,
  voiceId,
  text,
  tone = '',
  speakingStyle = '',
}: {
  apiKey?: string;
  voiceId?: string | null;
  text: string;
  tone?: string;
  speakingStyle?: string;
}) {
  const cleanSpeechText = sanitizeTextForSpeech(text) || String(text || '').trim();
  const cleanKey = resolveElevenLabsApiKey(apiKey);

  if (!cleanKey || !voiceId) {
    return {
      audioUrl: null as string | null,
      audioBuffer: null as Buffer | null,
      provider: 'browser_neural',
      textToSpeak: cleanSpeechText,
    };
  }

  try {
    const dynamicSettings = computeDynamicVoiceSettings(tone, speakingStyle);

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': cleanKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: cleanSpeechText,
          model_id: ELEVENLABS_MODELS.MULTILINGUAL_V2,
          voice_settings: dynamicSettings,
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return {
        audioUrl: null as string | null,
        audioBuffer: null as Buffer | null,
        provider: 'browser_neural',
        textToSpeak: cleanSpeechText,
        error: `ElevenLabs TTS HTTP ${response.status}: ${errText}`,
      };
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const dataUrl = `data:audio/mpeg;base64,${buffer.toString('base64')}`;

    return {
      audioUrl: dataUrl,
      audioBuffer: buffer,
      provider: 'elevenlabs',
      resolvedVoiceId: voiceId,
      textToSpeak: cleanSpeechText,
    };
  } catch (err: any) {
    return {
      audioUrl: null as string | null,
      audioBuffer: null as Buffer | null,
      provider: 'browser_neural',
      textToSpeak: cleanSpeechText,
      error: err?.message,
    };
  }
}
