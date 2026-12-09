import { NextRequest, NextResponse } from 'next/server';
import { sendWhatsAppMessage } from '@/lib/legacy/whatsapp-service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { config, toPhone, text } = body || {};

    if (!toPhone || !text) {
      return NextResponse.json({ sent: false, error: 'Número e texto são obrigatórios.' }, { status: 400 });
    }

    const result = await sendWhatsAppMessage({
      config: config || {},
      toPhone,
      text,
    });

    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ sent: false, error: err?.message || 'Erro ao disparar WhatsApp.' }, { status: 500 });
  }
}
