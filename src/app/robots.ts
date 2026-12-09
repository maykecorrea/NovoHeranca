import type { MetadataRoute } from 'next';

const siteUrl = (process.env.NEXT_PUBLIC_BASE_URL || 'https://minhaherancadigital.com.br').replace(/\/+$/, '');

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: [
          '/',
          '/features',
          '/pricing',
          '/politica-de-privacidade',
          '/termos-de-uso',
          '/politica-de-cookies',
          '/politica-de-reembolso',
        ],
        disallow: [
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
        ],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
