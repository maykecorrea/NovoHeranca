import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Entrar no Cofre',
  description: 'Acesse sua conta segura no Minha Herança Digital.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
