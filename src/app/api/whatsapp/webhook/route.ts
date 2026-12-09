import { NextRequest, NextResponse } from 'next/server';
import {
  compileRelativeSeed,
  generateBiographicalReply,
  updateConversationSummary,
} from '@/lib/legacy/ai-service';
import { generateSpeechDataUrl } from '@/lib/legacy/elevenlabs-service';
import { sendWhatsAppMessage } from '@/lib/legacy/whatsapp-service';
import type { DigitalClone, LegacyAISettings } from '@/lib/types';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN || 'minhaheranca_webhook_token';

  if (mode === 'subscribe' && token === expectedToken) {
    return new NextResponse(challenge || '', { status: 200 });
  }
  return new NextResponse('Verification failed', { status: 403 });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));

    let senderPhone: string | null = null;
    let incomingText: string | null = null;

    // Formato Meta Cloud API
    const metaMsg = body?.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
    if (metaMsg && metaMsg.type === 'text') {
      senderPhone = metaMsg.from;
      incomingText = metaMsg.text?.body;
    }

    // Formato Evolution API / Z-API
    if (!incomingText && body?.data?.message) {
      const remoteJid = body.data?.key?.remoteJid || '';
      senderPhone = remoteJid.split('@')[0];
      incomingText =
        body.data.message.conversation ||
        body.data.message.extendedTextMessage?.text;
    }

    if (!senderPhone || !incomingText) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    // Busca no Firebase Admin se credenciais estiverem configuradas no servidor
    try {
      const { getAdminServices } = await import('@/lib/firebase-admin');
      const { db } = await getAdminServices();
      const usersSnap = await db.ref('users').once('value');
      const usersVal = usersSnap.val() || {};

      const cleanSender = senderPhone.replace(/\D/g, '');
      let matchedUserId: string | null = null;
      let matchedClone: DigitalClone | null = null;
      let matchedSettings: LegacyAISettings = {};

      for (const [uid, userData] of Object.entries<any>(usersVal)) {
        const clonesObj = userData?.digitalClones || {};
        const clones: DigitalClone[] = Object.values(clonesObj);
        const found = clones.find(
          (c) =>
            c.status === 'approved' &&
            (c.whatsappNumbers || []).some((num) =>
              cleanSender.endsWith(num.replace(/\D/g, '').slice(-8))
            )
        );
        if (found) {
          matchedUserId = uid;
          matchedClone = found;
          matchedSettings = userData?.legacySettings || {};
          break;
        }
      }

      if (!matchedClone || !matchedUserId) {
        return NextResponse.json({ ok: true, matched: false });
      }

      const messages = Array.isArray(matchedClone.messages) ? [...matchedClone.messages] : [];
      messages.push({
        id: `wa_${Date.now()}_u`,
        sender: 'user',
        text: incomingText,
        source: 'whatsapp',
        timestamp: new Date().toISOString(),
      });

      if (!matchedClone.compiledSeed) {
        matchedClone.compiledSeed = compileRelativeSeed(matchedClone);
      }

      const aiReply = await generateBiographicalReply({
        relative: matchedClone,
        conversationHistory: messages,
        userMessage: incomingText,
        groqKey: matchedSettings.groqKey || process.env.GROQ_API_KEY,
        openaiKey: matchedSettings.openaiKey || process.env.OPENAI_API_KEY,
        geminiKey: matchedSettings.geminiKey || process.env.GEMINI_API_KEY,
      });

      const speechResult = await generateSpeechDataUrl({
        apiKey: matchedSettings.elevenlabsKey || process.env.ELEVENLABS_API_KEY,
        voiceId: matchedClone.voiceId,
        text: aiReply.text,
        tone: matchedClone.tone,
        speakingStyle: matchedClone.speakingStyle,
      });

      messages.push({
        id: `wa_${Date.now()}_a`,
        sender: 'relative',
        text: aiReply.text,
        source: 'whatsapp',
        provider: speechResult.provider,
        engine: aiReply.engine,
        timestamp: new Date().toISOString(),
      });

      let conversationSummary = matchedClone.conversationSummary || '';
      if (messages.length >= 6 && messages.length % 4 === 0) {
        conversationSummary = await updateConversationSummary({
          relative: { ...matchedClone, messages },
          groqKey: matchedSettings.groqKey || process.env.GROQ_API_KEY,
          openaiKey: matchedSettings.openaiKey || process.env.OPENAI_API_KEY,
        });
      }

      await db.ref(`users/${matchedUserId}/digitalClones/${matchedClone.id}`).update({
        messages: messages.slice(-100),
        conversationSummary,
        compiledSeed: matchedClone.compiledSeed,
        updatedAt: new Date().toISOString(),
      });

      await sendWhatsAppMessage({
        config: matchedSettings,
        toPhone: senderPhone,
        text: aiReply.text,
        audioBuffer: speechResult.audioBuffer,
      });

      return NextResponse.json({ ok: true, replied: true });
    } catch (adminErr: any) {
      console.warn('[WhatsApp Webhook Firebase Admin fallback]:', adminErr?.message);
      return NextResponse.json({ ok: true, warning: 'Webhook recebido (aguardando credenciais admin no servidor).' });
    }
  } catch (err: any) {
    console.error('[WhatsApp Webhook Error]:', err?.message);
    return NextResponse.json({ ok: false, error: err?.message }, { status: 500 });
  }
}
