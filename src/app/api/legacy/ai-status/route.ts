import { NextResponse } from 'next/server';
import { checkOllamaStatus } from '@/lib/legacy/ai-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const status = await checkOllamaStatus();
    return NextResponse.json({
      ...status,
      defaultModel: status.activeModel,
      engine: 'open_source_local',
      groqEnvConfigured: Boolean(process.env.GROQ_API_KEY),
      elevenlabsEnvConfigured: Boolean(process.env.ELEVENLABS_API_KEY),
    });
  } catch (err: any) {
    return NextResponse.json({ online: false, error: err?.message }, { status: 500 });
  }
}
