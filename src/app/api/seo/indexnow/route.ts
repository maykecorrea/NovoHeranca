import { NextResponse } from 'next/server';
import { SEO_GUIDES } from '@/lib/seo-guides';

export const dynamic = 'force-dynamic';

const SITE_HOST = 'minhaherancadigital.com.br';
const SITE_URL = `https://${SITE_HOST}`;
const INDEXNOW_KEY = 'minhaherancadigital2026indexnowkey';

/**
 * POST /api/seo/indexnow
 * Dispara notificação instantânea IndexNow para Bing/Yandex (que alimentam ChatGPT Search e Copilot).
 * Protegido opcionalmente por ?token= ou header x-indexnow-secret se INDEXNOW_ADMIN_SECRET estiver configurado.
 */
export async function POST(req: Request) {
  const secret = process.env.INDEXNOW_ADMIN_SECRET;
  if (secret) {
    const provided =
      req.headers.get('x-indexnow-secret') ||
      new URL(req.url).searchParams.get('token') ||
      '';
    if (provided !== secret) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  }

  const urlList = [
    `${SITE_URL}/`,
    `${SITE_URL}/avatar-digital`,
    `${SITE_URL}/arvore-genealogica-3d`,
    `${SITE_URL}/cartas-para-o-futuro`,
    `${SITE_URL}/guias`,
    ...SEO_GUIDES.map((g) => `${SITE_URL}/guias/${g.slug}`),
    `${SITE_URL}/features`,
    `${SITE_URL}/pricing`,
    `${SITE_URL}/llms.txt`,
  ];

  try {
    const res = await fetch('https://api.indexnow.org/IndexNow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
    });

    return NextResponse.json({
      ok: res.ok,
      status: res.status,
      submittedCount: urlList.length,
      urlList,
    });
  } catch (err: any) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'IndexNow request failed' },
      { status: 500 }
    );
  }
}
