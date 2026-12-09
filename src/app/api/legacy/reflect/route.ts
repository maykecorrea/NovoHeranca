import { NextRequest, NextResponse } from 'next/server';
import { generatePersonaReflection } from '@/lib/legacy/ai-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, personName, relationship, settings } = body || {};

    const reflection = await generatePersonaReflection({
      text,
      personName,
      relationship,
      groqKey: settings?.groqKey || process.env.GROQ_API_KEY,
      openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY,
      geminiKey: settings?.geminiKey || process.env.GEMINI_API_KEY,
    });

    return NextResponse.json({ reflection });
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Erro ao gerar reflexão.' }, { status: 500 });
  }
}
