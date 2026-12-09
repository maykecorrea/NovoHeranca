import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Minha Herança Digital — Legado Afetivo, Avatar Digital e Árvore Genealógica 3D',
    short_name: 'Minha Herança',
    description:
      'Preserve vozes, memórias, sua Árvore Genealógica 3D, Avatar Digital com IA e seu legado familiar com entrega automática e criptografia ponta a ponta.',
    start_url: '/',
    display: 'standalone',
    background_color: '#070d19',
    theme_color: '#070d19',
    lang: 'pt-BR',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };
}
