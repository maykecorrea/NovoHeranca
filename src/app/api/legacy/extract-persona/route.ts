import { NextRequest, NextResponse } from 'next/server';
import { extractPersonaProfileWithAI } from '@/lib/legacy/ai-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { rawInputs, existingRelative, settings } = body || {};

    const matrix = await extractPersonaProfileWithAI({
      rawInputs: rawInputs || body,
      existingRelative: existingRelative || {},
      groqKey: settings?.groqKey || process.env.GROQ_API_KEY,
      openaiKey: settings?.openaiKey || process.env.OPENAI_API_KEY,
    });

    return NextResponse.json({
      success: Boolean(matrix),
      matrix,
      extractedProfile: matrix,
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Erro ao extrair perfil.' }, { status: 500 });
  }
}
