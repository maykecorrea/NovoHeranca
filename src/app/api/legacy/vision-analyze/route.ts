import { NextRequest, NextResponse } from 'next/server';
import { analyzeBiographicalMediaWithOllama } from '@/lib/legacy/ai-service';

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get('content-type') || '';
    let base64Image = '';
    let prompt = '';

    if (contentType.includes('multipart/form-data')) {
      const formData = await req.formData();
      const imageFile = formData.get('image') as File | null;
      prompt = String(formData.get('prompt') || '');
      if (imageFile) {
        const ab = await imageFile.arrayBuffer();
        base64Image = Buffer.from(ab).toString('base64');
      }
    } else {
      const body = await req.json();
      base64Image = body?.base64Image || '';
      prompt = body?.prompt || '';
    }

    const result = await analyzeBiographicalMediaWithOllama({
      base64Image,
      prompt,
    });

    return NextResponse.json(result);
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Erro na análise visual.' }, { status: 500 });
  }
}
