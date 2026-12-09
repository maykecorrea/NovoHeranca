import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Planos e Preços — 14 Dias Grátis Sem Cartão',
  description:
    'Comece gratuitamente por 14 dias sem cartão de crédito. Conheça os planos Mensal e Anual do Minha Herança Digital com Avatar Digital, Árvore Genealógica 3D e Cofre Criptografado.',
  alternates: {
    canonical: '/pricing',
  },
};

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
