/**
 * Minha Herança Digital - Utilitários de Árvore Genealógica 3D e O Fio da Vida
 * Classificação de gerações, posicionamento sem colisão para 6 níveis e unificação familiar.
 */

import type {
  DigitalClone,
  FamilyMember,
  Recipient,
  UnifiedTreeMember,
  UserProfile,
} from '@/lib/types';

export type TreeTierInfo = {
  tier: number;
  tierName: string;
  badge: string;
  color: string;
  borderColor: string;
  bgTag: string;
};

export type GenerationTierInfo = {
  tier: number;
  tierTitle: string;
  shortBadge: string;
  dotColor: string;
};

export type CardPosition3D = {
  x: number;
  y: number;
  z: number;
  subRow: number;
  item: {
    member: UnifiedTreeMember;
    idx: number;
    isGuardian: boolean;
    tierInfo: TreeTierInfo;
  };
};

// Família de demonstração com 50 membros distribuídos em 6 gerações (Modo Simulação)
export const SIMULATION_GENEALOGICAL_FAMILY: UnifiedTreeMember[] = [
  // Tier 0: Bisavós & Tataravós (6)
  { id: 'sim_01', name: 'Antônio de Oliveira', relationship: 'Bisavô Paterno', age: 92, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Patriarca e pioneiro da família, cultivou as raízes de honra e retidão.' },
  { id: 'sim_02', name: 'Maria da Conceição', relationship: 'Bisavó Paterna', age: 89, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Matriarca cuja sabedoria e preces sustentaram gerações.' },
  { id: 'sim_03', name: 'Bento Silveira', relationship: 'Bisavô Materno', age: 94, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Mestre carpinteiro e contador de histórias inesquecíveis.' },
  { id: 'sim_04', name: 'Clara Silveira', relationship: 'Bisavó Materna', age: 91, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Coração acolhedor da fazenda, preservadora de receitas e tradições.' },
  { id: 'sim_05', name: 'Manuel Joaquim Fontes', relationship: 'Tataravô Paterno', age: 98, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Imigrante e construtor dos primeiros alicerces do nosso sobrenome.' },
  { id: 'sim_06', name: 'Ana Rosa Fontes', relationship: 'Tataravó Paterna', age: 96, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Semente primordial cuja força guia nossa linhagem.' },

  // Tier 1: Avós & Tios-Avós (8)
  { id: 'sim_07', name: 'José Carlos Oliveira', relationship: 'Avô Paterno', age: 78, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Exemplo de integridade e serenidade em todos os momentos.' },
  { id: 'sim_08', name: 'Laura Fontes Oliveira', relationship: 'Avó Paterna', age: 75, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Sua risada iluminava todos os encontros de domingo.' },
  { id: 'sim_09', name: 'Pedro Henrique Santos', relationship: 'Avô Materno', age: 81, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Professor e entusiasta das ciências e da literatura.' },
  { id: 'sim_10', name: 'Teresa Cristina Santos', relationship: 'Avó Materna', age: 79, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Pianista e fonte infinita de carinho para todos os netos.' },
  { id: 'sim_11', name: 'Francisco de Assis Lima', relationship: 'Tio-Avô Paterno', age: 76, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Conselheiro experiente e guardião das memórias rurais.' },
  { id: 'sim_12', name: 'Maria de Lourdes Lima', relationship: 'Tia-Avó Paterna', age: 74, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Sempre com as portas abertas e café quente para toda a família.' },
  { id: 'sim_13', name: 'Sebastião Silveira', relationship: 'Tio-Avô Materno', age: 80, avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Contador de causos e pescador paciente nas manhãs de sol.' },
  { id: 'sim_14', name: 'Carmem Silveira', relationship: 'Tia-Avó Materna', age: 77, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Elegância natural e mãos talentosas para bordados e poesia.' },

  // Tier 2: Pais, Tios & Sogros (10)
  { id: 'sim_15', name: 'João Batista Oliveira', relationship: 'Pai', age: 58, avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Pilar inabalável de trabalho, dedicação e amor fraternal.' },
  { id: 'sim_16', name: 'Helena Santos Oliveira', relationship: 'Mãe', age: 56, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Compreensão infinita e luz orientadora de toda a casa.' },
  { id: 'sim_17', name: 'Carlos Eduardo Oliveira', relationship: 'Tio Paterno', age: 54, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Espírito aventureiro que sempre trouxe novidades e alegria.' },
  { id: 'sim_18', name: 'Beatriz Fontes Lima', relationship: 'Tia Paterna', age: 52, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Arquiteta de ideias e conciliadora de todas as conversas.' },
  { id: 'sim_19', name: 'Roberto Santos', relationship: 'Tio Materno', age: 50, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Médico generoso, sempre disponível para ajudar quem precisa.' },
  { id: 'sim_20', name: 'Ana Lúcia Santos', relationship: 'Tia Materna', age: 48, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Dedicada às artes e ao ensino da língua e da cultura.' },
  { id: 'sim_21', name: 'Marcos Aurélio Mendonça', relationship: 'Sogro', age: 62, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Amigo leal e entusiasta dos encontros de fim de semana.' },
  { id: 'sim_22', name: 'Eliane Mendonça', relationship: 'Sogra', age: 60, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Afeto constante e presença calorosa em todos os aniversários.' },
  { id: 'sim_23', name: 'Paulo César Silveira', relationship: 'Tio Paterno', age: 55, avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Músico amador que anima todos os natais com seu violão.' },
  { id: 'sim_24', name: 'Denise Silveira', relationship: 'Tia Paterna', age: 53, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Generosidade e cuidado incansável com a saúde de todos.' },

  // Tier 3: Guardião, Cônjuge, Irmãos & Primos (12)
  { id: 'sim_25', name: 'Você (Guardião da Chave)', relationship: 'Guardião da Chave', age: 34, avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250', isGuardian: true, isSimulated: true, sourceType: 'simulated', poeticSummary: 'Custódio deste legado, unindo passado, presente e futuro.' },
  { id: 'sim_26', name: 'Camila Mendonça Oliveira', relationship: 'Cônjuge', age: 33, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Companheira de jornada, harmonia e cumplicidade eterna.' },
  { id: 'sim_27', name: 'Lucas Santos Oliveira', relationship: 'Irmão', age: 31, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Melhor amigo de infância e parceiro de todas as descobertas.' },
  { id: 'sim_28', name: 'Sofia Oliveira Monteiro', relationship: 'Irmã', age: 29, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Sensibilidade artística e dedicação exemplar à família.' },
  { id: 'sim_29', name: 'Rafael Santos Oliveira', relationship: 'Irmão', age: 27, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Engenheiro apaixonado por inovação e novas fronteiras.' },
  { id: 'sim_30', name: 'Júlia Fontes Silveira', relationship: 'Prima', age: 30, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Sempre presente com sorrisos e apoio incondicional.' },
  { id: 'sim_31', name: 'Gabriel Santos Lima', relationship: 'Primo', age: 32, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Espírito alegre e agregador de todos os primos.' },
  { id: 'sim_32', name: 'Diego Monteiro', relationship: 'Cunhado', age: 31, avatarUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Membro leal e sempre pronto para apoiar as iniciativas familiares.' },
  { id: 'sim_33', name: 'Mariana Santos Lima', relationship: 'Prima', age: 28, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Fotógrafa que registra cada instante dos nossos almoços.' },
  { id: 'sim_34', name: 'Felipe Mendonça', relationship: 'Cunhado', age: 30, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Coração fraterno e sempre entusiasmado com novos projetos.' },
  { id: 'sim_35', name: 'Renata Silveira', relationship: 'Prima', age: 29, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Advogada defensora das causas nobres e do diálogo.' },
  { id: 'sim_36', name: 'Thiago Silveira', relationship: 'Primo', age: 33, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Cozinheiro de mão cheia e organizador das viagens em grupo.' },

  // Tier 4: Filhos & Sobrinhos (8)
  { id: 'sim_37', name: 'Miguel Mendonça Oliveira', relationship: 'Filho', age: 10, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Curiosidade brilhante e imaginação que transforma cada dia.' },
  { id: 'sim_38', name: 'Alice Mendonça Oliveira', relationship: 'Filha', age: 8, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Doçura e criatividade que iluminam nosso lar.' },
  { id: 'sim_39', name: 'Heitor Santos Oliveira', relationship: 'Sobrinho', age: 7, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Pequeno aventureiro fã de dinossauros e explorações.' },
  { id: 'sim_40', name: 'Valentina Oliveira Monteiro', relationship: 'Sobrinha', age: 6, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Adora desenhar e cantar com seus primos.' },
  { id: 'sim_41', name: 'Davi Santos Lima', relationship: 'Sobrinho', age: 5, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Energia sem fim e alegria contagiante.' },
  { id: 'sim_42', name: 'Manuela Silveira', relationship: 'Sobrinha', age: 4, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'O sorriso mais radiante de toda a linhagem.' },
  { id: 'sim_43', name: 'Lucca Mendonça Lima', relationship: 'Sobrinho', age: 6, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Fascinado por estrelas, astronomia e natação.' },
  { id: 'sim_44', name: 'Cecília Oliveira Monteiro', relationship: 'Sobrinha', age: 3, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Pequena bailarina que encanta a todos com sua graça.' },

  // Tier 5: Netos & Descendentes (6)
  { id: 'sim_45', name: 'Theo Mendonça', relationship: 'Neto', age: 2, avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'A semente do amanhã que levará nossa história adiante.' },
  { id: 'sim_46', name: 'Laura Mendonça', relationship: 'Neta', age: 1, avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Renovação e bênção que coroam a nossa árvore genealógica.' },
  { id: 'sim_47', name: 'Bernardo Oliveira Lima', relationship: 'Neto', age: 3, avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Nova geração brotando com força e saúde.' },
  { id: 'sim_48', name: 'Maya Oliveira', relationship: 'Neta', age: 1, avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'O elo mais jovem de luz eterna da família.' },
  { id: 'sim_49', name: 'Joaquim Mendonça', relationship: 'Neto', age: 2, avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Olhar curioso que descobre o mundo a cada passo.' },
  { id: 'sim_50', name: 'Helena Oliveira Lima', relationship: 'Neta', age: 1, avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=250', isSimulated: true, sourceType: 'simulated', poeticSummary: 'Flor delicada que perpetua nosso amor no infinito.' },
];

export function classifyGenealogicalTier(
  member: UnifiedTreeMember,
  isGuardian: boolean,
  fallbackIdx = 0
): TreeTierInfo {
  if (isGuardian || member.isSelfUser) {
    return {
      tier: 3,
      tierName: 'Elo Presente • Guardião',
      badge: isGuardian ? 'Guardião da Chave' : 'Titular do Legado',
      color: '#059669',
      borderColor: '#10b981',
      bgTag: 'rgba(16, 185, 129, 0.18)',
    };
  }

  const rel = (member.relationship || '').toLowerCase().trim();

  if (
    rel.includes('bisav') ||
    rel.includes('tatarav') ||
    rel.includes('ancestral') ||
    rel.includes('patriarca') ||
    rel.includes('matriarca')
  ) {
    return {
      tier: 0,
      tierName: 'Raízes • Bisavós & Ancestrais',
      badge: member.relationship || 'Bisavô(a)',
      color: '#78350f',
      borderColor: '#92400e',
      bgTag: 'rgba(146, 64, 14, 0.16)',
    };
  }

  if (rel.includes('avô') || rel.includes('avó') || rel.includes('avo')) {
    return {
      tier: 1,
      tierName: 'Pilares • Avós',
      badge: member.relationship || 'Avô(ó)',
      color: '#0369a1',
      borderColor: '#0284c7',
      bgTag: 'rgba(2, 132, 199, 0.16)',
    };
  }

  if (
    rel.includes('pai') ||
    rel.includes('mãe') ||
    rel.includes('mae') ||
    rel.includes('padrasto') ||
    rel.includes('madrasta') ||
    rel.includes('tio') ||
    rel.includes('tia') ||
    rel.includes('sogr') ||
    rel.includes('mentor')
  ) {
    return {
      tier: 2,
      tierName: 'Tronco • Pais & Tios',
      badge: member.relationship || 'Pai/Mãe',
      color: '#b45309',
      borderColor: '#d97706',
      bgTag: 'rgba(217, 119, 6, 0.16)',
    };
  }

  if (
    rel.includes('filh') ||
    rel.includes('entead') ||
    rel.includes('genro') ||
    rel.includes('nora') ||
    rel.includes('sobrinh')
  ) {
    return {
      tier: 4,
      tierName: 'Ramos • Filhos & Sobrinhos',
      badge: member.relationship || 'Filho(a)',
      color: '#047857',
      borderColor: '#059669',
      bgTag: 'rgba(5, 150, 105, 0.16)',
    };
  }

  if (rel.includes('net') || rel.includes('bisnet') || rel.includes('descend') || rel.includes('semente')) {
    return {
      tier: 5,
      tierName: 'Brotos • Netos & Descendentes',
      badge: member.relationship || 'Neto(a)',
      color: '#be185d',
      borderColor: '#db2777',
      bgTag: 'rgba(219, 39, 119, 0.16)',
    };
  }

  if (
    rel.includes('espos') ||
    rel.includes('marid') ||
    rel.includes('cônjug') ||
    rel.includes('conjug') ||
    rel.includes('irm') ||
    rel.includes('prim') ||
    rel.includes('cunhad')
  ) {
    return {
      tier: 3,
      tierName: 'Coração • Cônjuge & Irmãos',
      badge: member.relationship || 'Irmão(ã)',
      color: '#c2410c',
      borderColor: '#ea580c',
      bgTag: 'rgba(234, 88, 12, 0.16)',
    };
  }

  const age = parseInt(String(member.age ?? ''), 10);
  let assignedTier = 3;
  if (!Number.isNaN(age)) {
    if (age >= 80) assignedTier = 0;
    else if (age >= 65) assignedTier = 1;
    else if (age >= 45) assignedTier = 2;
    else if (age >= 25) assignedTier = 3;
    else if (age >= 12) assignedTier = 4;
    else assignedTier = 5;
  } else {
    const cycle = [3, 2, 4, 1, 3, 5, 0];
    assignedTier = cycle[fallbackIdx % cycle.length];
  }

  const colors = ['#78350f', '#0369a1', '#b45309', '#c2410c', '#047857', '#be185d'];
  const borders = ['#92400e', '#0284c7', '#d97706', '#ea580c', '#059669', '#db2777'];
  return {
    tier: assignedTier,
    tierName: 'Família',
    badge: member.relationship || 'Família',
    color: colors[assignedTier],
    borderColor: borders[assignedTier],
    bgTag: 'rgba(180, 150, 110, 0.15)',
  };
}

export function classifyGenerationTier(member: UnifiedTreeMember, fallbackIdx = 0): GenerationTierInfo {
  const rel = (member.relationship || '').toLowerCase();
  if (
    rel.includes('bisav') ||
    rel.includes('tatarav') ||
    rel.includes('avô') ||
    rel.includes('avó') ||
    rel.includes('avo') ||
    rel.includes('ancestral') ||
    rel.includes('patriarca') ||
    rel.includes('matriarca')
  ) {
    return {
      tier: 1,
      tierTitle: '1ª Geração • Raízes Ancestrais',
      shortBadge: '1ª Geração (Ancestral)',
      dotColor: '#38bdf8',
    };
  }
  if (
    rel.includes('pai') ||
    rel.includes('mãe') ||
    rel.includes('mae') ||
    rel.includes('tio') ||
    rel.includes('tia') ||
    rel.includes('sogr') ||
    rel.includes('mentor')
  ) {
    return {
      tier: 2,
      tierTitle: '2ª Geração • Pilares & Pais',
      shortBadge: '2ª Geração (Pilares)',
      dotColor: '#ffffff',
    };
  }
  if (
    rel.includes('filh') ||
    rel.includes('net') ||
    rel.includes('bisnet') ||
    rel.includes('sobrinh') ||
    rel.includes('descend') ||
    rel.includes('semente')
  ) {
    return {
      tier: 4,
      tierTitle: '4ª Geração • Sementes & Descendentes',
      shortBadge: '4ª Geração (Descendentes)',
      dotColor: '#fbbf24',
    };
  }
  if (
    rel.includes('espos') ||
    rel.includes('marid') ||
    rel.includes('cônjug') ||
    rel.includes('conjug') ||
    rel.includes('irm') ||
    rel.includes('prim') ||
    rel.includes('guardi') ||
    !member.isSimulated
  ) {
    return {
      tier: 3,
      tierTitle: '3ª Geração • Elo Presente & Guardiões',
      shortBadge: '3ª Geração (Elo Presente)',
      dotColor: '#fde68a',
    };
  }
  const simTier = (fallbackIdx % 4) + 1;
  const titles: Record<number, string> = {
    1: '1ª Geração • Raízes Ancestrais',
    2: '2ª Geração • Pilares & Pais',
    3: '3ª Geração • Elo Presente & Guardiões',
    4: '4ª Geração • Sementes & Descendentes',
  };
  const shorts: Record<number, string> = {
    1: '1ª Geração (Ancestral)',
    2: '2ª Geração (Pilares)',
    3: '3ª Geração (Elo Presente)',
    4: '4ª Geração (Descendentes)',
  };
  return {
    tier: simTier,
    tierTitle: titles[simTier],
    shortBadge: shorts[simTier],
    dotColor: simTier === 1 ? '#38bdf8' : simTier === 2 ? '#ffffff' : '#fbbf24',
  };
}

export function computeGenealogicalCardPositions(
  familyMembers: UnifiedTreeMember[],
  guardianKeyId?: string | null,
  scale = 1.0
): CardPosition3D[] {
  const tierNominalY = [
    7.5 * scale,
    13.5 * scale,
    19.5 * scale,
    25.5 * scale,
    31.5 * scale,
    37.2 * scale,
  ];

  const tierSpansA = [
    30.0 * scale,
    35.0 * scale,
    40.0 * scale,
    42.0 * scale,
    32.0 * scale,
    24.0 * scale,
  ];

  const tierSpansB = [
    26.0 * scale,
    32.0 * scale,
    37.0 * scale,
    39.0 * scale,
    29.0 * scale,
    20.0 * scale,
  ];

  if (familyMembers.length === 1) {
    const member = familyMembers[0];
    const isGuardian = true;
    const tierInfo = classifyGenealogicalTier(member, isGuardian, 0);
    return [
      {
        x: 0,
        y: tierNominalY[3],
        z: 2.35,
        item: { member, idx: 0, isGuardian, tierInfo },
        subRow: 0,
      },
    ];
  }

  const tierGroups: Array<
    Array<{
      member: UnifiedTreeMember;
      idx: number;
      isGuardian: boolean;
      tierInfo: TreeTierInfo;
    }>
  > = [[], [], [], [], [], []];

  familyMembers.forEach((member, idx) => {
    const isGuardian = guardianKeyId === member.id || Boolean(member.isGuardian);
    const tierInfo = classifyGenealogicalTier(member, isGuardian, idx);
    tierGroups[tierInfo.tier].push({ member, idx, isGuardian, tierInfo });
  });

  const positions: CardPosition3D[] = new Array(familyMembers.length);

  tierGroups.forEach((group, tierIdx) => {
    const count = group.length;
    if (count === 0) return;

    const baseTierY = tierNominalY[tierIdx];

    if (tierIdx === 0 && count >= 2) {
      const leftCount = Math.ceil(count / 2);
      const rightCount = Math.floor(count / 2);

      const xMin = 5.2 * scale;
      const xMax = 18.5 * scale;
      const span = xMax - xMin;

      let lIdx = 0;
      let rIdx = 0;

      group.forEach((item, k) => {
        const isLeft = k % 2 === 0;
        if (isLeft) {
          const frac = leftCount > 1 ? lIdx / (leftCount - 1) : 0.5;
          const x = -(xMin + frac * span);
          const y = baseTierY + Math.pow(frac, 1.2) * 1.8 * scale;
          positions[item.idx] = { x, y, z: 2.3, item, subRow: 0 };
          lIdx++;
        } else {
          const frac = rightCount > 1 ? rIdx / (rightCount - 1) : 0.5;
          const x = +(xMin + frac * span);
          const y = baseTierY + Math.pow(frac, 1.2) * 1.8 * scale;
          positions[item.idx] = { x, y, z: 2.3, item, subRow: 0 };
          rIdx++;
        }
      });
      return;
    }

    if (count <= 2) {
      const maxSpan = tierSpansA[tierIdx];
      const targetSpan = Math.min(maxSpan, Math.max((count - 1) * 6.8 * scale, maxSpan * 0.7));
      const pitchX = count > 1 ? targetSpan / (count - 1) : 0;
      const actualSpan = (count - 1) * pitchX;

      group.forEach((item, k) => {
        const x = count === 1 ? 0 : -actualSpan / 2 + k * pitchX;
        positions[item.idx] = { x, y: baseTierY, z: 2.3, item, subRow: 0 };
      });
    } else {
      const countA = Math.ceil(count / 2);
      const countB = Math.floor(count / 2);

      const deltaY = 1.6 * scale;
      const yA = baseTierY + deltaY;
      const yB = baseTierY - deltaY;

      const maxSpanA = tierSpansA[tierIdx];
      const targetSpanA = Math.min(maxSpanA, Math.max((countA - 1) * 6.8 * scale, maxSpanA * 0.85));
      const pitchA = countA > 1 ? targetSpanA / (countA - 1) : 0;
      const spanA = (countA - 1) * pitchA;

      const maxSpanB = tierSpansB[tierIdx];
      const targetSpanB = Math.min(maxSpanB, Math.max((countB - 1) * 6.8 * scale, maxSpanB * 0.82));
      const pitchB = countB > 1 ? targetSpanB / (countB - 1) : 0;
      const spanB = (countB - 1) * pitchB;

      let idxA = 0;
      let idxB = 0;

      group.forEach((item, k) => {
        const isA = k % 2 === 0;
        if (isA) {
          const x = countA === 1 ? 0 : -spanA / 2 + idxA * pitchA;
          positions[item.idx] = { x, y: yA, z: 2.3, item, subRow: 1 };
          idxA++;
        } else {
          let x = 0;
          if (countB === 1) {
            x = countA > 1 ? pitchA * 0.45 : 0;
          } else {
            const staggerOffset = countA % 2 === 1 ? pitchB * 0.5 : 0;
            x = -spanB / 2 + idxB * pitchB + staggerOffset * (idxB < countB / 2 ? -1 : 1);
          }
          positions[item.idx] = { x, y: yB, z: 2.2, item, subRow: 2 };
          idxB++;
        }
      });
    }
  });

  return positions;
}

export function buildUnifiedFamilyMembers({
  user,
  clones = [],
  familyCircle = [],
  recipients = [],
  guardianKeyId = null,
}: {
  user?: UserProfile | null;
  clones?: DigitalClone[];
  familyCircle?: FamilyMember[];
  recipients?: Recipient[];
  guardianKeyId?: string | null;
}): UnifiedTreeMember[] {
  const result: UnifiedTreeMember[] = [];
  const seenNames = new Set<string>();

  const selfNode: UnifiedTreeMember = {
    id: user?.uid || 'current_user_guardian',
    name: user?.name ? `${user.name} (Você)` : 'Você (Titular do Legado)',
    relationship: 'Guardião da Chave',
    avatarUrl: user?.photoURL || undefined,
    isGuardian: !guardianKeyId,
    isSelfUser: true,
    sourceType: 'self',
    poeticSummary: 'Titular deste cofre digital e raiz central da árvore genealógica no Minha Herança Digital.',
  };
  result.push(selfNode);

  for (const clone of clones) {
    const key = clone.name.trim().toLowerCase();
    seenNames.add(key);
    result.push({
      id: clone.id,
      name: clone.name,
      relationship: clone.relationship || 'Familiar',
      age: clone.age,
      avatarUrl: clone.avatarUrl,
      poeticSummary: clone.memoriesText || clone.tone || 'Avatar Digital com memória e voz preservadas.',
      isGuardian: guardianKeyId === clone.id,
      isDigitalRelative: true,
      voiceId: clone.voiceId,
      status: clone.status,
      sourceType: 'clone',
    });
  }

  for (const member of familyCircle) {
    const key = member.name.trim().toLowerCase();
    seenNames.add(key);
    result.push({
      id: member.id,
      name: member.name,
      relationship: member.relationship || 'Familiar',
      age: member.age,
      avatarUrl: member.avatarUrl,
      poeticSummary: member.poeticSummary || member.whyTheyMatter || 'Membro do Círculo Familiar.',
      whyTheyMatter: member.whyTheyMatter,
      isGuardian: guardianKeyId === member.id,
      sourceType: 'family',
    });
  }

  for (const rec of recipients) {
    const key = rec.name.trim().toLowerCase();
    if (seenNames.has(key)) continue;
    result.push({
      id: `rec_${rec.id}`,
      name: rec.name,
      relationship: rec.relationship || 'Herdeiro Digital',
      poeticSummary: `Herdeiro Digital cadastrado (${rec.email}).`,
      isGuardian: guardianKeyId === `rec_${rec.id}`,
      isRecipient: true,
      sourceType: 'recipient',
    });
  }

  return result;
}
