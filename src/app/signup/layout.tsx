import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Criar Conta Grátis — 14 Dias de Teste Sem Cartão',
  description:
    'Crie seu cofre afetivo e digital em menos de 2 minutos. Experimente gratuitamente por 14 dias sem precisar cadastrar cartão de crédito.',
  alternates: {
    canonical: '/signup',
  },
};

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
