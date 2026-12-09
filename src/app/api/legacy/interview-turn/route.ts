import { NextRequest, NextResponse } from 'next/server';
import { runFluidPersonalityInterviewTurn } from '@/lib/legacy/ai-service';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      personName,
      relationship,
      purpose,
      conversation,
      currentFields,
      selectedTraits,
      settings,
    } = body || {};

    if (!Array.isArray(conversation) || conversation.length === 0) {
      return NextResponse.json({ error: 'Histórico da conversa é obrigatório.' }, { status: 400 });
    }

    const result = await runFluidPersonalityInterviewTurn({
      personName,
      relationship,
      purpose,
      conversation,
      currentFields,
      selectedTraits,
      groqKey: settings?.groqKey || process.env.GROQ_API_KEY || '',
      openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY || '',
      geminiKey: settings?.geminiKey || process.env.GEMINI_API_KEY || '',
    });

    return NextResponse.json({ success: true, ...result });
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err?.message || 'Erro ao processar turno da entrevista com IA.' },
      { status: 500 }
    );
  }
}
