import { NextRequest, NextResponse } from 'next/server';
import { verifyElevenLabsKey } from '@/lib/legacy/elevenlabs-service';

export const dynamic = 'force-dynamic';

export async function GET() {
  const result = await verifyElevenLabsKey(process.env.ELEVENLABS_API_KEY || '');
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const result = await verifyElevenLabsKey(body?.elevenlabsKey || process.env.ELEVENLABS_API_KEY || '');
    return NextResponse.json(result, { status: result.valid ? 200 : 400 });
  } catch (err: any) {
    return NextResponse.json({ valid: false, canClone: false, message: err?.message || 'Erro ao validar chave.' }, { status: 500 });
  }
}
