import { NextRequest, NextResponse } from 'next/server';
import {
  compileRelativeSeed,
  generateBiographicalReply,
  updateConversationSummary,
} from '@/lib/legacy/ai-service';
import { generateSpeechDataUrl, resolveElevenLabsApiKey } from '@/lib/legacy/elevenlabs-service';
import type { CloneChatMessage, DigitalClone } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      relative,
      message = '',
      isInitialGreeting = false,
      settings = {},
      source = 'webchat',
    }: {
      relative: DigitalClone;
      message?: string;
      isInitialGreeting?: boolean;
      settings?: Record<string, any>;
      source?: 'webchat' | 'whatsapp' | 'test_lab';
    } = body || {};

    if (!relative || !relative.name) {
      return NextResponse.json({ error: 'Avatar Digital não informado.' }, { status: 400 });
    }

    if (!isInitialGreeting && !String(message || '').trim()) {
      return NextResponse.json({ error: 'Digite uma mensagem.' }, { status: 400 });
    }

    const history: CloneChatMessage[] = Array.isArray(relative.messages) ? [...relative.messages] : [];
    const compiledSeed = relative.compiledSeed || compileRelativeSeed(relative);
    const enrichedRelative: DigitalClone = { ...relative, compiledSeed, messages: history };

    const aiReply = await generateBiographicalReply({
      relative: enrichedRelative,
      conversationHistory: history,
      userMessage: message,
      groqKey: settings?.groqKey || process.env.GROQ_API_KEY,
      openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY,
      geminiKey: settings?.geminiKey || process.env.GEMINI_API_KEY,
      isInitialGreeting: Boolean(isInitialGreeting),
    });

    const elevenKey = resolveElevenLabsApiKey(settings?.elevenlabsKey || process.env.ELEVENLABS_API_KEY || '');
    const speechResult = await generateSpeechDataUrl({
      apiKey: elevenKey,
      voiceId: relative.voiceId,
      text: aiReply.text,
      tone: relative.tone,
      speakingStyle: relative.speakingStyle,
    });

    const assistantMsg: CloneChatMessage = {
      id: `msg_${Date.now()}_a`,
      sender: 'relative',
      text: aiReply.text,
      audioUrl: speechResult.audioUrl,
      provider: speechResult.provider,
      engine: aiReply.engine,
      source,
      timestamp: new Date().toISOString(),
    };

    let updatedSummary = relative.conversationSummary || '';
    if (history.length >= 6 && history.length % 4 === 0) {
      updatedSummary = await updateConversationSummary({
        relative: { ...enrichedRelative, messages: [...history, assistantMsg] },
        groqKey: settings?.groqKey || process.env.GROQ_API_KEY,
        openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY,
      });
    }

    return NextResponse.json({
      reply: assistantMsg,
      conversationSummary: updatedSummary,
      compiledSeed,
      speechError: speechResult.error || null,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Erro ao gerar resposta do Avatar Digital.' }, { status: 500 });
  }
}
