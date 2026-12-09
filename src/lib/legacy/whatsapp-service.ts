/**
 * Minha Herança Digital - Conector WhatsApp Cloud API (Meta) & Evolution/Z-API
 * Envia mensagens de texto e notas de voz (MP3) diretamente para o WhatsApp da família.
 */

import type { LegacyAISettings } from '@/lib/types';

export async function sendWhatsAppMessage({
  config = {},
  toPhone,
  text,
  audioBuffer = null,
}: {
  config?: LegacyAISettings;
  toPhone: string;
  text: string;
  audioBuffer?: Buffer | null;
}) {
  if (!toPhone) {
    return { sent: false, reason: 'Número de destino não informado.' };
  }

  const cleanPhone = toPhone.replace(/\D/g, '');
  const provider = config.whatsappProvider || 'meta_official';

  // 1. META OFFICIAL CLOUD API
  if (provider === 'meta_official' && config.metaAccessToken && config.metaPhoneNumberId) {
    try {
      const baseUrl = `https://graph.facebook.com/v20.0/${config.metaPhoneNumberId.trim()}`;
      const headers = {
        Authorization: `Bearer ${config.metaAccessToken.trim()}`,
        'Content-Type': 'application/json',
      };

      const textRes = await fetch(`${baseUrl}/messages`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          recipient_type: 'individual',
          to: cleanPhone,
          type: 'text',
          text: { preview_url: false, body: text },
        }),
      });
      const textData = await textRes.json();

      let audioData = null;
      if (audioBuffer && audioBuffer.length > 100) {
        const formData = new FormData();
        formData.append('messaging_product', 'whatsapp');
        const blob = new Blob([new Uint8Array(audioBuffer)], { type: 'audio/mpeg' });
        formData.append('file', blob, `voice_${Date.now()}.mp3`);

        const mediaRes = await fetch(`${baseUrl}/media`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${config.metaAccessToken.trim()}` },
          body: formData,
        });
        const mediaJson = await mediaRes.json();

        if (mediaJson.id) {
          const audioMsgRes = await fetch(`${baseUrl}/messages`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              messaging_product: 'whatsapp',
              recipient_type: 'individual',
              to: cleanPhone,
              type: 'audio',
              audio: { id: mediaJson.id },
            }),
          });
          audioData = await audioMsgRes.json();
        }
      }

      return {
        sent: textRes.ok,
        provider: 'meta_official',
        textResponse: textData,
        audioResponse: audioData,
      };
    } catch (err: any) {
      console.error('[WhatsApp Meta API Error]:', err?.message);
      return { sent: false, error: err?.message };
    }
  }

  // 2. EVOLUTION API / Z-API GATEWAY
  if (provider === 'evolution_api' && config.evolutionBaseUrl && config.evolutionApiKey && config.evolutionInstance) {
    try {
      const base = config.evolutionBaseUrl.replace(/\/$/, '');
      const instance = config.evolutionInstance.trim();
      const headers = {
        apikey: config.evolutionApiKey.trim(),
        'Content-Type': 'application/json',
      };

      const textRes = await fetch(`${base}/message/sendText/${instance}`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          number: cleanPhone,
          text,
        }),
      });

      if (audioBuffer && audioBuffer.length > 100) {
        const audioBase64 = audioBuffer.toString('base64');
        await fetch(`${base}/message/sendWhatsAppAudio/${instance}`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            number: cleanPhone,
            audio: audioBase64,
            encoding: true,
          }),
        });
      }

      return {
        sent: textRes.ok,
        provider: 'evolution_api',
      };
    } catch (err: any) {
      console.error('[WhatsApp Evolution Error]:', err?.message);
      return { sent: false, error: err?.message };
    }
  }

  return {
    sent: false,
    provider: 'sandbox',
    message:
      'Mensagem registrada no WebChat (configure as credenciais da API do WhatsApp em WhatsApp & APIs IA para disparo externo).',
  };
}
