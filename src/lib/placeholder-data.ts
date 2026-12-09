import type { SubscriptionPlan } from "@/lib/types";

export const MOCK_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    name: "Teste",
    priceMonthly: "R$0,00",
    priceYearly: "N/A",
    discount: "14 Dias Grátis",
    storage: "1 GB",
    features: [
      "14 dias grátis sem precisar de cartão",
      "Explore o Estúdio de Avatar Digital",
      "Monte sua Árvore Genealógica 3D",
      "Guarde suas primeiras cartas e memórias",
      "Monitoramento de inatividade ativo",
    ],
  },
  {
    name: "Mensal",
    priceMonthly: "R$24,90",
    priceYearly: "N/A",
    discount: "Mais Escolhido",
    storage: "50 GB",
    features: [
      "14 dias de teste gratuito sem cartão",
      "Avatar Digital (Personalidade IA + Voz Biométrica)",
      "Árvore Genealógica 3D + O Fio da Vida",
      "Círculo Familiar e Cápsulas de Voz/Foto",
      "Memórias, cartas e guardiões ilimitados",
      "50 GB de cofre criptografado AES-256",
      "Entrega automática (Dead Man's Switch)",
      "Integração com WhatsApp e suporte prioritário",
    ],
  },
  {
    name: "Anual",
    priceMonthly: "N/A",
    priceYearly: "R$209,30",
    discount: "Economize 30%",
    storage: "100 GB",
    features: [
      "Tudo do plano Mensal incluso",
      "100 GB de armazenamento criptografado",
      "Equivalente a apenas R$ 17,44/mês",
      "Acesso antecipado a novos recursos de IA",
      "Sessão de apoio ao planejamento de legado",
      "Cancele quando quiser sem fidelidade",
    ],
  },
];
