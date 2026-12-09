import { NextRequest, NextResponse } from 'next/server';
import {
  stripCalibrationBoilerplate,
  transcribeAudioBufferWithGroq,
} from '@/lib/legacy/ai-service';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get('audio') as File | null;
    const groqKey = String(formData.get('groqKey') || process.env.GROQ_API_KEY || '');
    const openaiKey = String(formData.get('openaiKey') || process.env.OPENAI_API_KEY || '');

    if (!audioFile) {
      return NextResponse.json({ text: '' });
    }

    const arrayBuffer = await audioFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const rawText = await transcribeAudioBufferWithGroq({
      buffer,
      filename: audioFile.name || 'gravacao.webm',
      mimeType: audioFile.type || 'audio/webm',
      groqKey,
      openaiKey,
    });

    return NextResponse.json({
      text: stripCalibrationBoilerplate(rawText),
      rawText,
    });
  } catch {
    return NextResponse.json({ text: '' });
  }
}
