import type { MetadataRoute } from 'next';

const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br'
).replace(/\/+$/, '');

const PUBLIC_ALLOW = [
  '/',
  '/avatar-digital',
  '/arvore-genealogica-3d',
  '/cartas-para-o-futuro',
  '/guias',
  '/guias/',
  '/features',
  '/pricing',
  '/llms.txt',
  '/llms-full.txt',
  '/politica-de-privacidade',
  '/termos-de-uso',
  '/politica-de-cookies',
  '/politica-de-reembolso',
];

const PRIVATE_DISALLOW = [
  '/dashboard/',
  '/painel/',
  '/admin/',
  '/api/',
  '/checkout/',
  '/pix-checkout/',
  '/download/',
  '/auth/',
  '/test-pix/',
  '/legacy-delivered/',
  '/app/',
  '/payments/',
  '/login/',
];

const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Google-Extended',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'PerplexityBot',
  'ClaudeBot',
  'anthropic-ai',
  'Applebot',
  'Applebot-Extended',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...AI_AND_SEARCH_BOTS.map((bot) => ({
        userAgent: bot,
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      })),
      {
        userAgent: '*',
        allow: PUBLIC_ALLOW,
        disallow: PRIVATE_DISALLOW,
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
