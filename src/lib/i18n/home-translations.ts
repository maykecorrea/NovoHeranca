import type { SupportedLocale } from "./geo-locale";

export interface HomeFactItem {
  metric: string;
  eyebrow: string;
  title: string;
  description: string;
}

export interface HomeFeatureItem {
  title: string;
  desc: string;
}

export interface HomeVaultPillar {
  title: string;
  description: string;
}

export interface HomeStepItem {
  num: string;
  time: string;
  title: string;
  desc: string;
}

export interface HomeStoryItem {
  image: string;
  tag: string;
  title: string;
  person: string;
  body: string;
  takeaway: string;
}

export interface HomeMemberNote {
  initials: string;
  name: string;
  context: string;
  quote: string;
}

export interface HomeFaqTranslationItem {
  question: string;
  answer: string;
}

export interface HomePlanTranslation {
  id: "Teste" | "Mensal" | "Anual";
  displayName: string;
  priceDisplay: string;
  periodLabel: string;
  discount?: string;
  equivalentNote?: string;
  features: string[];
  ctaLabel: string;
  footnote: string;
}

export interface AvatarScenarioItem {
  id: string;
  label: string;
  userPrompt: string;
  avatarReply: string;
  audioDuration: string;
  traits: string[];
}

export interface LineageNodeItem {
  id: string;
  initials: string;
  name: string;
  generation: string;
  years: string;
  role: string;
  memory: string;
  capsules: string;
  isGuardian: boolean;
  tone: string;
}

export interface HomeTranslations {
  meta: {
    title: string;
    description: string;
  };
  header: {
    brandName: string;
    navAvatar: string;
    navTree: string;
    navLetters: string;
    navGuides: string;
    navPlans: string;
    navReferral: string;
    referralTitle: string;
    referralDescBefore: string;
    referralDescHighlight: string;
    referralDescAfter: string;
    referralHowTitle: string;
    referralSteps: [string, string, string, string];
    referralLoginCta: string;
    signIn: string;
    tryFreeLong: string;
    tryFreeShort: string;
    mobileStartCta: string;
    toggleTheme: string;
    toggleThemeAria: string;
    openMenuAria: string;
    languageMenuTitle: string;
    detectedByIpLabel: string;
    autoByIpOption: string;
  };
  hero: {
    imageAlt: string;
    badge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitleBeforeTree: string;
    subtitleTreeStrong: string;
    subtitleBetween: string;
    subtitleAvatarStrong: string;
    subtitleAfter: string;
    primaryCta: string;
    secondaryCta: string;
    trustNoCard: string;
    trustEncryption: string;
    trustFast: string;
  };
  facts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: [HomeFactItem, HomeFactItem, HomeFactItem];
  };
  avatarSection: {
    badge: string;
    title: string;
    description: string;
    features: [HomeFeatureItem, HomeFeatureItem, HomeFeatureItem];
    cta: string;
    learnMore: string;
  };
  avatarPreview: {
    studioTitle: string;
    traitsBadge: string;
    subtitle: string;
    channelsBadge: string;
    playingAudio: string;
    playAudioPrefix: string;
    interviewMode: string;
    scenarios: [AvatarScenarioItem, AvatarScenarioItem, AvatarScenarioItem];
  };
  treeSection: {
    badge: string;
    title: string;
    description: string;
    features: [HomeFeatureItem, HomeFeatureItem, HomeFeatureItem];
    cta: string;
    learnMore: string;
  };
  treePreview: {
    title: string;
    subtitle: string;
    generationsBadge: string;
    beforeLabel: string;
    beforeRootFallback: string;
    afterLabel: string;
    afterNextFallback: string;
    capsulesFooter: string;
    guardianFooter: string;
    nodes: [LineageNodeItem, LineageNodeItem, LineageNodeItem, LineageNodeItem];
  };
  vaultSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pillars: [
      HomeVaultPillar,
      HomeVaultPillar,
      HomeVaultPillar,
      HomeVaultPillar
    ];
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: [HomeStepItem, HomeStepItem, HomeStepItem];
    videoUnsupported: string;
    videoCaption: string;
  };
  stories: {
    eyebrow: string;
    title: string;
    items: [HomeStoryItem, HomeStoryItem, HomeStoryItem];
    notes: [HomeMemberNote, HomeMemberNote, HomeMemberNote];
  };
  plans: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: [HomePlanTranslation, HomePlanTranslation, HomePlanTranslation];
  };
  faq: {
    eyebrow: string;
    title: string;
    items: HomeFaqTranslationItem[];
    seeAllLink: string;
  };
  finalCta: {
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    cta: string;
    trustLine: string;
  };
  footer: {
    tagline: string;
    platformHeading: string;
    linkAvatar: string;
    linkTree: string;
    linkLetters: string;
    linkGuides: string;
    linkFeatures: string;
    linkPricing: string;
    legalHeading: string;
    linkTerms: string;
    linkPrivacy: string;
    linkCookies: string;
    linkRefund: string;
    supportHeading: string;
    emailLabel: string;
    rightsReserved: string;
    developedBy: string;
  };
}

export const HOME_TRANSLATIONS: Record<SupportedLocale, HomeTranslations> = {
  /* ========================================================================
     PORTUGUÊS (CANÔNICO)
     ======================================================================== */
  pt: {
    meta: {
      title:
        "Minha Herança Digital — Preserve Vozes, Memórias, Avatar Digital e Árvore Genealógica 3D",
      description:
        "Eternize o amor, a voz, as histórias e o cuidado de quem você ama. Crie um Avatar Digital com clonagem de personalidade e voz, construa sua Árvore Genealógica 3D e proteja cartas, documentos e patrimônio com entrega automática. 14 dias grátis sem cartão.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Avatar Digital",
      navTree: "Árvore 3D",
      navLetters: "Cartas Futuras",
      navGuides: "Guias",
      navPlans: "Planos",
      navReferral: "Indique e Ganhe",
      referralTitle: "Indique um Amigo e Ganhe!",
      referralDescBefore:
        "Compartilhe o Minha Herança Digital com quem você ama e, para cada novo assinante que vier pelo seu link, você ganha ",
      referralDescHighlight: "1 mês grátis",
      referralDescAfter: " na sua assinatura!",
      referralHowTitle: "Como funciona:",
      referralSteps: [
        "Crie sua conta ou faça login no Minha Herança Digital.",
        "No seu painel, acesse a seção “Indique e Ganhe”.",
        "Copie seu link pessoal e envie para familiares e amigos.",
        "Ganhe 1 mês grátis para cada pessoa que se tornar assinante!",
      ],
      referralLoginCta: "Fazer Login para Participar",
      signIn: "Entrar",
      tryFreeLong: "Testar 14 Dias Grátis",
      tryFreeShort: "Testar Grátis",
      mobileStartCta: "Começar 14 Dias Grátis",
      toggleTheme: "Alternar Tema",
      toggleThemeAria: "Alternar tema claro ou escuro",
      openMenuAria: "Abrir menu",
      languageMenuTitle: "Idioma",
      detectedByIpLabel: "Detectado pelo IP",
      autoByIpOption: "Automático (IP)",
    },
    hero: {
      imageAlt:
        "Família reunida representando afeto, memória e legado entre gerações",
      badge: "Legado Afetivo • Avatar Digital • Árvore Genealógica 3D",
      headlinePrefix: "Um dia, quem você ama vai dar tudo para ",
      headlineHighlight: "ouvir sua voz mais uma vez.",
      subtitleBeforeTree: "Preserve suas histórias, seus conselhos, sua ",
      subtitleTreeStrong: "Árvore Genealógica em 3D",
      subtitleBetween: " e até um ",
      subtitleAvatarStrong:
        "Avatar Digital com a sua personalidade e voz real",
      subtitleAfter:
        " — além de proteger com segurança tudo o que sua família precisa para seguir em paz.",
      primaryCta: "Começar 14 Dias Grátis",
      secondaryCta: "Ver como funciona",
      trustNoCard: "Sem cartão de crédito",
      trustEncryption: "Criptografia ponta a ponta AES-256",
      trustFast: "Pronto em menos de 5 minutos",
    },
    facts: {
      eyebrow: "Por que preparar hoje é um ato de amor",
      title: "Fatos reais que mostram o valor de preservar o seu legado",
      subtitle:
        "Não se trata de medo. Trata-se de cuidado consciente com a história, o afeto e a tranquilidade de quem você mais ama.",
      items: [
        {
          metric: "3 gerações",
          eyebrow: "História Oral & Genealogia",
          title:
            "A memória de uma família se apaga rápido quando não é registrada",
          description:
            "Pesquisas em história oral mostram que, sem registro, o timbre de voz, as histórias de origem e os aprendizados de avós e bisavós quase desaparecem em apenas três gerações.",
        },
        {
          metric: "+R$ 8 bilhões",
          eyebrow: "Banco Central do Brasil (SVR)",
          title:
            "Bilhões permanecem esquecidos em instituições financeiras no Brasil",
          description:
            "Segundo o Sistema de Valores a Receber do Banco Central, grande parte dos recursos esquecidos pertence a pessoas falecidas cujas famílias nunca souberam onde estavam contas, seguros ou documentos.",
        },
        {
          metric: "Vínculo vivo",
          eyebrow: "Psicologia do Luto",
          title: "Ouvir a voz e ler cartas de quem amamos traz conforto real",
          description:
            "Estudos clínicos sobre continuidade de vínculos comprovam que preservar áudios, vídeos e orientações ajuda filhos e familiares a atravessarem datas decisivas — como casamentos, formaturas e nascimentos.",
        },
      ],
    },
    avatarSection: {
      badge: "Avatar Digital • Clonagem de Personalidade & Voz",
      title:
        "Não é um robô genérico. É o seu jeito de amar, aconselhar e falar.",
      description:
        "Por meio de uma conversa leve e natural com nossa IA, você registra seus bordões, seu senso de humor, suas histórias marcantes e até o timbre real da sua voz — para que sua família possa revisitar seus conselhos quando mais precisar de colo.",
      features: [
        {
          title: "Entrevista fluida por conversa (Groq AI)",
          desc: "Sem formulários frios: converse por texto ou microfone enquanto a IA preenche os 9 pilares da personalidade ao vivo.",
        },
        {
          title: "Clonagem biométrica da voz real",
          desc: "Envie ou grave uma breve amostra de áudio e eternize o timbre e a cadência autêntica com ElevenLabs.",
        },
        {
          title: "Conversa no Painel e pelo WhatsApp",
          desc: "Seus familiares podem conversar com o Avatar e consultar memórias no Baú Biográfico com total respeito e controle.",
        },
      ],
      cta: "Criar Meu Avatar Digital",
      learnMore: "Saiba como funciona →",
    },
    avatarPreview: {
      studioTitle: "Estúdio de Avatar Digital",
      traitsBadge: "9/9 Traços",
      subtitle: "Personalidade IA (Groq) + Voz Biométrica (ElevenLabs)",
      channelsBadge: "Painel & WhatsApp",
      playingAudio: "Reproduzindo amostra neural...",
      playAudioPrefix: "Ouvir no timbre real",
      interviewMode: "Entrevista por voz ou texto",
      scenarios: [
        {
          id: "casamento",
          label: "No dia do casamento",
          userPrompt:
            "Pai, hoje eu vou casar... tô com o coração disparado. O que o senhor me diria agora?",
          avatarReply:
            "Ô minha campeã, respira fundo e endireita essa postura! Lembra do que eu sempre te falei tomando café na varanda: amor de verdade não é dia perfeito, é escolher caminhar junto nos dias de chuva. Eu tô transbordando de orgulho de você hoje. Vai lá e brilha.",
          audioDuration: "0:24",
          traits: ["Carinhoso", "Conselheiro", "Bordão: 'minha campeã'"],
        },
        {
          id: "saudade",
          label: "Saudade no domingo",
          userPrompt:
            "Mãe, o domingo ficou quieto demais sem seu almoço. Como faço aquele molho que só a senhora acertava?",
          avatarReply:
            "Ah meu bem, o segredo nunca foi o tomate caro, não! É paciência no fogo baixinho, um fio bom de azeite, folha de manjericão fresco só no final e uma pitadinha de açúcar pra tirar a acidez. Faz com calma, coloca uma música boa e sente que eu tô aí na cozinha com você.",
          audioDuration: "0:29",
          traits: ["Acolhedora", "Receita de família", "Tom sereno"],
        },
        {
          id: "decisao",
          label: "Decisão difícil",
          userPrompt:
            "Vô, recebi uma proposta pra mudar de cidade e começar um negócio próprio, mas tô com medo de errar.",
          avatarReply:
            "Olha aqui, meu neto: medo todo homem de juízo tem. Quem não tem medo é imprudente. Faz as contas no papel sem pressa, guarda uma reserva pra seis meses e vai com coragem. Eu vim pro interior só com uma mala e deu certo — e você tem muito mais preparo do que eu tive.",
          audioDuration: "0:26",
          traits: ["Sábio", "Pé no chão", "Memória real preservada"],
        },
      ],
    },
    treeSection: {
      badge: "Árvore Genealógica 3D & O Fio da Vida",
      title: "Para que seus filhos e netos nunca percam suas raízes.",
      description:
        "Transforme a história da sua família em uma Árvore Genealógica 3D viva e interativa. Cada retrato guarda fotos, áudios, cartas e o vínculo exato entre quem veio antes e quem virá depois.",
      features: [
        {
          title: "Até 6 gerações em 3D interativo",
          desc: "Navegue pelos galhos, busque qualquer familiar e aproxime cada retrato com suavidade.",
        },
        {
          title: "Círculo Familiar e Cápsulas de Memória",
          desc: "Anexe fotos antigas, receitas, áudios e cartas diretamente no perfil de avós, pais, filhos e netos.",
        },
        {
          title: "Guardião da Chave",
          desc: "Nomeie oficialmente quem cuidará da continuidade do legado afetivo da família através das gerações.",
        },
      ],
      cta: "Montar Minha Árvore 3D",
      learnMore: "Explorar detalhes da Árvore 3D →",
    },
    treePreview: {
      title: "Árvore Genealógica 3D • O Fio da Vida",
      subtitle:
        "Toque em uma geração para explorar quem veio antes e depois",
      generationsBadge: "Até 6 gerações",
      beforeLabel: "Quem veio antes:",
      beforeRootFallback: "Raiz Ancestral",
      afterLabel: "Quem veio depois:",
      afterNextFallback: "Próximas gerações",
      capsulesFooter: "Cápsulas de voz, foto e carta por familiar",
      guardianFooter: "Guardião da Chave",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antônio Silva",
          generation: "1ª Geração • Bisavô",
          years: "1928 — 2004",
          role: "Raiz da Família",
          memory:
            "Chegou ao interior de Minas em 1951 com uma oficina de marcenaria e construiu a casa onde três gerações cresceram.",
          capsules: "4 fotos restauradas • 1 carta histórica",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2ª Geração • Avó",
          years: "1954 — Presente",
          role: "Avatar Digital Ativo",
          memory:
            "Caderno de receitas, 18 histórias de infância gravadas em áudio e conselhos deixados para cada neto.",
          capsules: "12 áudios de voz • Avatar calibrado",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3ª Geração • Titular",
          years: "1980 — Presente",
          role: "Guardião do Legado",
          memory:
            "Cartas agendadas para os 18 anos da filha, vídeos de conselhos e cofre patrimonial protegido para a esposa.",
          capsules: "9 cartas futuras • Cofre criptografado",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofia Silva",
          generation: "4ª Geração • Filha",
          years: "2014 — Presente",
          role: "Herdeira do Fio da Vida",
          memory:
            "Vai crescer podendo ouvir a voz dos avós, conhecer suas origens em 3D e receber mensagens de amor em cada fase da vida.",
          capsules: "Cápsula 18 anos • Cápsula Casamento",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Afeto e cuidado prático no mesmo lugar",
      title:
        "Tudo o que protege o coração — e a tranquilidade da sua família",
      subtitle:
        "Da carta para o dia do casamento ao cofre seguro com documentos e acessos que evitam dores de cabeça no futuro.",
      pillars: [
        {
          title: "Cartas e Vídeos para o Futuro",
          description:
            "Deixe mensagens emocionantes agendadas para o aniversário de 18 anos de um filho, o dia do casamento ou qualquer data marcante que você queira estar presente.",
        },
        {
          title: "Entrega Automática com Carinho",
          description:
            "Nosso protocolo de check-ins simples e verificação dupla com pessoas de confiança garante que cada lembrança chegue à pessoa certa, sem risco de envio acidental.",
        },
        {
          title: "Cuidado Prático com a Família",
          description:
            "Além do afeto, organize em paz documentos, apólices, orientações financeiras e acessos importantes — evitando burocracia e perdas no momento em que sua família mais precisa de amparo.",
        },
        {
          title: "Privacidade Zero-Knowledge & LGPD",
          description:
            "Criptografia ponta a ponta AES-256, modo discreto de calculadora opcional e conformidade total com a LGPD. Apenas você e quem você autorizar têm a chave.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Simples, sereno e sem burocracia",
      title: "Como funciona em 3 passos tranquilos",
      subtitle:
        "Você configura no seu ritmo, em poucos minutos, e vive leve sabendo que tudo está bem guardado.",
      steps: [
        {
          num: "01",
          time: "2 minutos",
          title: "Guarde sua história e sua voz",
          desc: "Grave vídeos, escreva cartas para datas futuras, converse com a IA para criar seu Avatar Digital e organize documentos importantes com criptografia ponta a ponta.",
        },
        {
          num: "02",
          time: "2 minutos",
          title: "Monte sua Árvore e seus Guardiões",
          desc: "Adicione sua família na Árvore Genealógica 3D e escolha exatamente quem recebe cada lembrança, conselho ou documento.",
        },
        {
          num: "03",
          time: "Automático e seguro",
          title: "Viva tranquilo — nós cuidamos da entrega",
          desc: "Com check-ins simples e dupla verificação de segurança, suas memórias são entregues com carinho somente no momento certo.",
        },
      ],
      videoUnsupported: "Seu navegador não suporta a reprodução de vídeo.",
      videoCaption:
        "Assista ao tour rápido e veja como é simples começar sua herança afetiva e digital.",
    },
    stories: {
      eyebrow: "A diferença que um gesto hoje faz amanhã",
      title: "O que fica para sempre quando você decide preservar",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Voz & Presença",
          title:
            "“Eu daria tudo para ouvir o conselho da minha mãe no dia do meu casamento.”",
          person: "Amanda, 28 anos • Belo Horizonte",
          body: "Quando a despedida chega sem aviso, o que mais dói não são os bens materiais — é a falta de um último abraço, de uma carta guardada ou do som da voz de quem sempre soube o que dizer nas horas mais difíceis.",
          takeaway:
            "Com cartas futuras e Avatar Digital, sua voz continua acolhendo.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Raízes & Gerações",
          title:
            "“Meus filhos perguntam sobre o bisavô e eu não sei responder.”",
          person: "Carlos, 52 anos • Rio de Janeiro",
          body: "“Um dia eu te conto tudo com calma”, dizia o pai. Esse dia acabou não chegando. Quando uma história familiar se perde, os netos crescem sem saber a força e a coragem de quem veio antes deles.",
          takeaway:
            "Na Árvore Genealógica 3D, cada geração permanece viva em fotos e voz.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Proteção & Paz",
          title:
            "“Ele trabalhou a vida toda pela família, mas ninguém sabia onde nada estava.”",
          person: "Júlia, 34 anos • São Paulo",
          body: "No meio da dor do luto, muitas famílias ainda enfrentam contas bloqueadas, seguros desconhecidos e senhas inacessíveis. Organizar tudo em 5 minutos hoje é um dos maiores gestos de amor e responsabilidade.",
          takeaway:
            "No Cofre Digital, cada herdeiro recebe exatamente o que você definiu.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Avó de 5 netos • 68 anos",
          quote:
            "Gravei histórias da minha infância e montei a árvore da família inteira. Saber que meus netos vão ouvir minha voz quando forem adultos me trouxe uma paz que não tem preço.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Mãe e Arquiteta • 34 anos",
          quote:
            "Deixei cartas para os 18 anos da minha filha e organizei todos os documentos da casa. Fiz tudo em uma tarde tranquila, sem peso, só pensando no cuidado com eles.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Empresário e Pai • 47 anos",
          quote:
            "A entrevista com a IA para criar meu Avatar Digital captou até minhas gírias. Além de proteger os acessos do negócio, deixei 25 anos de aprendizados para meus filhos.",
        },
      ],
    },
    plans: {
      eyebrow: "Comece sem compromisso",
      title: "Planos transparentes para cuidar da sua família",
      subtitle:
        "Experimente gratuitamente por 14 dias sem cadastrar cartão de crédito. Escolha continuar apenas se amar.",
      items: [
        {
          id: "Teste",
          displayName: "Teste",
          priceDisplay: "R$0,00",
          periodLabel: "/mês",
          discount: "14 Dias Grátis",
          features: [
            "14 dias grátis sem precisar de cartão",
            "Explore o Estúdio de Avatar Digital",
            "Monte sua Árvore Genealógica 3D",
            "Guarde suas primeiras cartas e memórias",
            "Monitoramento de inatividade ativo",
          ],
          ctaLabel: "Testar Gratuitamente",
          footnote: "Sem cartão necessário no teste",
        },
        {
          id: "Mensal",
          displayName: "Mensal",
          priceDisplay: "R$24,90",
          periodLabel: "/mês",
          discount: "Mais Escolhido",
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
          ctaLabel: "Começar 14 Dias Grátis",
          footnote: "Sem cartão necessário no teste",
        },
        {
          id: "Anual",
          displayName: "Anual",
          priceDisplay: "R$209,30",
          periodLabel: "/ano",
          discount: "Economize 30%",
          equivalentNote: "Equivalente a R$ 17,44/mês",
          features: [
            "Tudo do plano Mensal incluso",
            "100 GB de armazenamento criptografado",
            "Equivalente a apenas R$ 17,44/mês",
            "Acesso antecipado a novos recursos de IA",
            "Sessão de apoio ao planejamento de legado",
            "Cancele quando quiser sem fidelidade",
          ],
          ctaLabel: "Assinar Plano Anual",
          footnote: "Cancele quando quiser • Cartão ou PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Perguntas Frequentes",
      title: "Tudo explicado com transparência",
      seeAllLink: "Ver todas as perguntas sobre segurança, LGPD e planos →",
      items: [
        {
          question:
            "Como funciona a clonagem de personalidade e voz do Avatar Digital?",
          answer:
            "Você conversa naturalmente por texto ou microfone com nossa inteligência artificial no Estúdio de Avatar Digital. Aos poucos, a conversa preenche uma matriz com 9 dimensões reais — apelidos, humor, bordões, valores e memórias. Se desejar, você também envia uma pequena amostra de áudio para clonar o timbre real da voz com ElevenLabs, permitindo conversas acolhedoras no painel ou pelo WhatsApp.",
        },
        {
          question:
            "A Árvore Genealógica 3D já está incluída na mesma plataforma?",
          answer:
            "Sim! Tudo funciona unificado no Minha Herança Digital. Sua Árvore Genealógica 3D exibe até 6 gerações com retratos interativos, linha do tempo (O Fio da Vida), cápsulas de foto/voz/carta por familiar e nomeação do Guardião da Chave — conectando automaticamente seus Avatares Digitais e Herdeiros.",
        },
        {
          question:
            "Como vocês garantem que minhas memórias e documentos são privados?",
          answer:
            "Utilizamos criptografia ponta a ponta AES-256 sob arquitetura Zero-Knowledge e total conformidade com a LGPD. Apenas você e os destinatários que você escolher possuem acesso ao conteúdo. Você também pode ativar autenticação em dois fatores (2FA) e a interface discreta de calculadora.",
        },
        {
          question:
            "Como funciona a entrega automática sem risco de envio acidental?",
          answer:
            "Você escolhe o intervalo de check-in (7, 15, 30, 60 ou 90 dias). Basta acessar sua conta ou clicar no lembrete de e-mail para renovar o ciclo. Se houver inatividade prolongada, o sistema dispara múltiplos alertas e confirmações de segurança antes de liberar qualquer entrega — e você pode cancelar a qualquer segundo.",
        },
        {
          question:
            "Preciso cadastrar cartão de crédito para testar por 14 dias?",
          answer:
            "Não! Você cria sua conta gratuitamente e testa toda a plataforma por 14 dias sem cadastrar cartão. Só decide assinar via Cartão ou PIX depois de experimentar e sentir que faz sentido para a sua família.",
        },
        {
          question:
            "Posso editar, adicionar novas memórias ou cancelar quando quiser?",
          answer:
            "Totalmente. Seu legado evolui com você: adicione novas cartas, fotos, áudios, familiares na árvore ou calibre seu Avatar Digital sempre que desejar, e cancele a assinatura com 1 clique se algum dia precisar.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "O maior presente que você pode deixar cabe na sua voz e no seu ",
      titleHighlight: "cuidado hoje.",
      description:
        "Em menos de 5 minutos você abre seu cofre, planta o primeiro retrato da sua Árvore Genealógica 3D e começa a eternizar suas palavras para quem você ama.",
      cta: "Preparar Minha Herança Digital Grátis",
      trustLine:
        "14 dias grátis • Sem cartão de crédito • Privacidade criptografada AES-256",
    },
    footer: {
      tagline:
        "Preservando vozes, memórias, raízes familiares em 3D e o cuidado de quem você ama com segurança ponta a ponta.",
      platformHeading: "Plataforma & Guias",
      linkAvatar: "Avatar Digital (Personalidade & Voz)",
      linkTree: "Árvore Genealógica 3D",
      linkLetters: "Cartas para o Futuro",
      linkGuides: "Guias de Herança Digital",
      linkFeatures: "Todos os Recursos",
      linkPricing: "Planos e Teste Grátis",
      legalHeading: "Legal",
      linkTerms: "Termos de Uso",
      linkPrivacy: "Política de Privacidade (LGPD)",
      linkCookies: "Política de Cookies",
      linkRefund: "Política de Reembolso",
      supportHeading: "Atendimento",
      emailLabel: "E-mail",
      rightsReserved: "Todos os direitos reservados.",
      developedBy: "Desenvolvido pela Agencia 1Day",
    },
  },

  /* ========================================================================
     ENGLISH (INTERNATIONAL / US / UK / CA / AU / GLOBAL)
     ======================================================================== */
  en: {
    meta: {
      title:
        "Minha Herança Digital — Preserve Voices, Memories, AI Digital Avatar & 3D Family Tree",
      description:
        "Keep the voice, stories, wisdom, and care of the people you love alive forever. Create an AI Digital Avatar with personality & voice cloning, build an interactive 3D Family Tree, and protect future letters and vital records with automated delivery. 14-day free trial, no card required.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Digital Avatar",
      navTree: "3D Family Tree",
      navLetters: "Future Letters",
      navGuides: "Guides",
      navPlans: "Pricing",
      navReferral: "Refer & Earn",
      referralTitle: "Refer a Friend & Earn Free Months!",
      referralDescBefore:
        "Share Minha Herança Digital with the people you love and, for every new subscriber who joins through your link, you earn ",
      referralDescHighlight: "1 free month",
      referralDescAfter: " on your subscription!",
      referralHowTitle: "How it works:",
      referralSteps: [
        "Create your account or sign in to Minha Herança Digital.",
        "In your dashboard, open the “Refer & Earn” section.",
        "Copy your personal invite link and share it with family and friends.",
        "Receive 1 free month for every person who becomes a subscriber!",
      ],
      referralLoginCta: "Sign In to Participate",
      signIn: "Sign In",
      tryFreeLong: "Start 14-Day Free Trial",
      tryFreeShort: "Try Free",
      mobileStartCta: "Start 14-Day Free Trial",
      toggleTheme: "Switch Theme",
      toggleThemeAria: "Toggle light or dark theme",
      openMenuAria: "Open menu",
      languageMenuTitle: "Language",
      detectedByIpLabel: "Detected via IP",
      autoByIpOption: "Automatic (IP)",
    },
    hero: {
      imageAlt:
        "Family gathered together symbolizing warmth, memory, and legacy across generations",
      badge: "Emotional Legacy • AI Digital Avatar • 3D Family Tree",
      headlinePrefix: "One day, the people you love would give anything to ",
      headlineHighlight: "hear your voice one more time.",
      subtitleBeforeTree: "Preserve your stories, your advice, your ",
      subtitleTreeStrong: "interactive 3D Family Tree",
      subtitleBetween: " and even an ",
      subtitleAvatarStrong:
        "AI Digital Avatar with your real personality and voice",
      subtitleAfter:
        " — while securely safeguarding everything your family needs to move forward in peace.",
      primaryCta: "Start 14-Day Free Trial",
      secondaryCta: "See how it works",
      trustNoCard: "No credit card required",
      trustEncryption: "AES-256 end-to-end encryption",
      trustFast: "Ready in under 5 minutes",
    },
    facts: {
      eyebrow: "Why preparing today is an act of love",
      title: "Real facts that show the value of preserving your legacy",
      subtitle:
        "This isn't about fear. It's about thoughtful care for the history, warmth, and peace of mind of the people you cherish most.",
      items: [
        {
          metric: "3 generations",
          eyebrow: "Oral History & Genealogy",
          title:
            "A family's living memory fades quickly when it isn't recorded",
          description:
            "Oral history research shows that without deliberate preservation, the sound of a voice, origin stories, and hard-earned wisdom of grandparents nearly vanish within just three generations.",
        },
        {
          metric: "$58B+ unclaimed",
          eyebrow: "Global Financial Assets",
          title:
            "Billions sit forgotten in bank accounts, policies, and digital vaults",
          description:
            "Data from central banks and unclaimed property registries worldwide shows a huge share of forgotten assets belongs to loved ones whose families never knew where accounts, policies, or documents were kept.",
        },
        {
          metric: "Living bond",
          eyebrow: "Grief Psychology",
          title:
            "Hearing a loved one's voice and reading their letters brings real comfort",
          description:
            "Clinical studies on continuing bonds confirm that preserved voice recordings, videos, and guidance help children and relatives navigate milestone moments — weddings, graduations, and new beginnings.",
        },
      ],
    },
    avatarSection: {
      badge: "Digital Avatar • Personality & Voice Cloning",
      title:
        "Not a generic chatbot. It's your warmth, your humor, and your way of guiding.",
      description:
        "Through a gentle, natural conversation with our AI, you capture your catchphrases, sense of humor, defining stories, and even the authentic timbre of your voice — so your family can revisit your advice whenever they need comfort.",
      features: [
        {
          title: "Fluid conversational interview (Groq AI)",
          desc: "No cold forms: chat by text or microphone while AI naturally fills all 9 dimensions of your personality live.",
        },
        {
          title: "Biometric real-voice cloning",
          desc: "Record or upload a brief voice sample to immortalize your authentic tone and cadence powered by ElevenLabs.",
        },
        {
          title: "Available in your Vault & on WhatsApp",
          desc: "Loved ones can talk with your Avatar and explore memories in the Biographical Chest with full respect and privacy controls.",
        },
      ],
      cta: "Create My Digital Avatar",
      learnMore: "Learn how it works →",
    },
    avatarPreview: {
      studioTitle: "Digital Avatar Studio",
      traitsBadge: "9/9 Traits",
      subtitle: "AI Personality (Groq) + Biometric Voice (ElevenLabs)",
      channelsBadge: "Web & WhatsApp",
      playingAudio: "Playing neural voice sample...",
      playAudioPrefix: "Listen in real voice",
      interviewMode: "Voice or text interview",
      scenarios: [
        {
          id: "casamento",
          label: "On the wedding day",
          userPrompt:
            "Dad, I'm getting married today... my heart is racing. What would you tell me right now?",
          avatarReply:
            "Hey champ, take a deep breath and stand tall! Remember what I always told you over coffee on the porch: real love isn't about perfect days, it's choosing to walk side by side on the rainy ones. I am overflowing with pride for you today. Go out there and shine.",
          audioDuration: "0:24",
          traits: ["Warm", "Mentor", "Catchphrase: 'hey champ'"],
        },
        {
          id: "saudade",
          label: "Sunday nostalgia",
          userPrompt:
            "Mom, Sunday feels way too quiet without your lunch. How do I make that sauce only you could get right?",
          avatarReply:
            "Oh sweetheart, the secret was never fancy tomatoes! It's patience on low heat, a generous drizzle of olive oil, fresh basil only at the very end, and a tiny pinch of sugar to soften the acidity. Take your time, put on good music, and feel me right there in the kitchen with you.",
          audioDuration: "0:29",
          traits: ["Nurturing", "Family recipe", "Calm tone"],
        },
        {
          id: "decisao",
          label: "Tough decision",
          userPrompt:
            "Grandpa, I got an offer to move cities and start my own business, but I'm afraid of failing.",
          avatarReply:
            "Listen closely, kiddo: every wise person feels fear. Someone with zero fear is just reckless. Run the numbers calmly on paper, set aside six months of savings, and move forward with courage. I moved with just one suitcase and made it — and you're far better prepared than I ever was.",
          audioDuration: "0:26",
          traits: ["Wise", "Grounded", "Real memory preserved"],
        },
      ],
    },
    treeSection: {
      badge: "3D Family Tree & The Thread of Life",
      title: "So your children and grandchildren never lose touch with their roots.",
      description:
        "Turn your family story into a living, interactive 3D Family Tree. Each portrait holds photos, voice notes, letters, and the exact connection between who came before and who comes next.",
      features: [
        {
          title: "Up to 6 generations in interactive 3D",
          desc: "Explore branches, search any relative instantly, and glide smoothly toward every family portrait.",
        },
        {
          title: "Family Circle & Memory Capsules",
          desc: "Attach heirloom photos, recipes, audio recordings, and letters directly to grandparents, parents, children, and grandchildren.",
        },
        {
          title: "Key Guardian",
          desc: "Officially designate who will safeguard the continuity of your family's emotional legacy across generations.",
        },
      ],
      cta: "Build My 3D Tree",
      learnMore: "Explore 3D Tree details →",
    },
    treePreview: {
      title: "3D Family Tree • The Thread of Life",
      subtitle: "Tap any generation to explore who came before and after",
      generationsBadge: "Up to 6 generations",
      beforeLabel: "Who came before:",
      beforeRootFallback: "Ancestral Root",
      afterLabel: "Who came after:",
      afterNextFallback: "Next generations",
      capsulesFooter: "Voice, photo & letter capsules per relative",
      guardianFooter: "Key Guardian",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antonio Silva",
          generation: "1st Gen • Great-Grandfather",
          years: "1928 — 2004",
          role: "Family Root",
          memory:
            "Arrived in the countryside in 1951 with a small carpentry workshop and built the family home where three generations grew up.",
          capsules: "4 restored photos • 1 historic letter",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2nd Gen • Grandmother",
          years: "1954 — Present",
          role: "Active Digital Avatar",
          memory:
            "Handwritten recipe notebook, 18 childhood stories recorded in audio, and personal advice left for every grandchild.",
          capsules: "12 voice notes • Calibrated Avatar",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3rd Gen • Account Holder",
          years: "1980 — Present",
          role: "Legacy Guardian",
          memory:
            "Scheduled letters for his daughter's 18th birthday, advice videos, and an encrypted asset vault protected for his wife.",
          capsules: "9 future letters • Encrypted vault",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofia Silva",
          generation: "4th Gen • Daughter",
          years: "2014 — Present",
          role: "Heir of the Thread of Life",
          memory:
            "Will grow up able to hear her grandparents' voices, explore her origins in 3D, and receive loving messages at every milestone.",
          capsules: "18th Birthday Capsule • Wedding Capsule",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Warmth and practical care in one place",
      title:
        "Everything that protects the heart — and your family's peace of mind",
      subtitle:
        "From a wedding-day letter to an encrypted vault with documents and access guides that prevent future hardship.",
      pillars: [
        {
          title: "Letters & Videos for the Future",
          description:
            "Schedule heartfelt messages for a child's 18th birthday, their wedding day, or any future milestone where you want to be present.",
        },
        {
          title: "Thoughtful Automated Delivery",
          description:
            "Our gentle check-in protocol and dual verification with trusted people ensure every memory reaches the right person with zero accidental triggers.",
        },
        {
          title: "Practical Family Protection",
          description:
            "Beyond emotion, peacefully organize policies, documents, financial guidance, and essential credentials — preventing bureaucracy when your family needs support most.",
        },
        {
          title: "Zero-Knowledge Privacy & AES-256",
          description:
            "End-to-end AES-256 encryption, optional discreet calculator mode, and strict privacy compliance. Only you and your chosen recipients hold the key.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Simple, calm, and effortless",
      title: "How it works in 3 peaceful steps",
      subtitle:
        "Set everything up at your own pace in just a few minutes, and live lightly knowing what matters is safely preserved.",
      steps: [
        {
          num: "01",
          time: "2 minutes",
          title: "Save your story and your voice",
          desc: "Record videos, write letters for future dates, chat with AI to craft your Digital Avatar, and store key documents with end-to-end encryption.",
        },
        {
          num: "02",
          time: "2 minutes",
          title: "Build your 3D Tree & choose Guardians",
          desc: "Add your loved ones to your 3D Family Tree and decide exactly who receives each memory, message, or document.",
        },
        {
          num: "03",
          time: "Automated & secure",
          title: "Live in peace — we handle delivery",
          desc: "With simple check-ins and multi-step verification, your memories are delivered with care only when the right time comes.",
        },
      ],
      videoUnsupported: "Your browser does not support video playback.",
      videoCaption:
        "Watch the quick tour and see how simple it is to start your emotional and digital legacy.",
    },
    stories: {
      eyebrow: "The difference one gesture today makes tomorrow",
      title: "What lasts forever when you choose to preserve",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Voice & Presence",
          title:
            "“I would give anything to hear my mom's advice on my wedding day.”",
          person: "Amanda, 28 • Daughter",
          body: "When goodbye comes unexpectedly, what hurts most isn't material possessions — it's missing one last hug, a saved letter, or the sound of the voice that always knew what to say in hard moments.",
          takeaway:
            "With future letters and a Digital Avatar, your voice keeps comforting.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Roots & Generations",
          title:
            "“My kids ask about their great-grandfather and I don't know what to tell them.”",
          person: "Carlos, 52 • Father",
          body: "“One day I'll sit down and tell you everything,” his father used to say. That day never came. When a family's story fades, grandchildren grow up without knowing the courage of those who came before.",
          takeaway:
            "In the 3D Family Tree, every generation stays alive in photos and voice.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Protection & Peace",
          title:
            "“He worked his whole life for the family, yet no one knew where anything was.”",
          person: "Julia, 34 • Family Organizer",
          body: "In the middle of grief, far too many families face locked accounts, unknown insurance policies, and lost credentials. Organizing everything in 5 minutes today is one of the greatest acts of love.",
          takeaway:
            "In the Digital Vault, each heir receives exactly what you planned.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Grandmother of 5 • 68",
          quote:
            "I recorded stories from my childhood and built our entire family tree. Knowing my grandchildren will hear my voice as adults gave me priceless peace of mind.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Mother & Architect • 34",
          quote:
            "I left letters for my daughter's 18th birthday and organized all our household documents. I did it in one calm afternoon — no heaviness, just pure care.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Founder & Father • 47",
          quote:
            "The AI interview for my Digital Avatar even captured my everyday expressions. Beyond protecting business credentials, I preserved 25 years of lessons for my kids.",
        },
      ],
    },
    plans: {
      eyebrow: "Start with zero commitment",
      title: "Transparent plans to care for your family",
      subtitle:
        "Try everything free for 14 days with no credit card required. Continue only if you love it.",
      items: [
        {
          id: "Teste",
          displayName: "Free Trial",
          priceDisplay: "$0",
          periodLabel: "/14 days",
          discount: "14 Days Free",
          features: [
            "14 days free with no credit card",
            "Explore the Digital Avatar Studio",
            "Build your 3D Family Tree",
            "Store your first letters & memories",
            "Active inactivity monitoring",
          ],
          ctaLabel: "Start Free Trial",
          footnote: "No credit card required",
        },
        {
          id: "Mensal",
          displayName: "Monthly",
          priceDisplay: "R$24,90",
          periodLabel: "/mo",
          discount: "Most Popular",
          equivalentNote: "Approx. US$ 4.90/month",
          features: [
            "14-day free trial, no card required",
            "Digital Avatar (AI Personality + Biometric Voice)",
            "3D Family Tree + The Thread of Life",
            "Family Circle & Voice/Photo Capsules",
            "Unlimited memories, letters & guardians",
            "50 GB AES-256 encrypted vault",
            "Automated delivery (Dead Man's Switch)",
            "WhatsApp integration & priority support",
          ],
          ctaLabel: "Start 14-Day Free Trial",
          footnote: "No credit card required during trial",
        },
        {
          id: "Anual",
          displayName: "Annual",
          priceDisplay: "R$209,30",
          periodLabel: "/yr",
          discount: "Save 30%",
          equivalentNote: "Only R$ 17,44/mo (~US$ 3.50/mo)",
          features: [
            "Everything in the Monthly plan",
            "100 GB encrypted cloud storage",
            "Equivalent to ~US$ 3.50/month",
            "Early access to new AI legacy features",
            "Guided legacy planning support session",
            "Cancel anytime with 1 click",
          ],
          ctaLabel: "Choose Annual Plan",
          footnote: "Cancel anytime • Card or PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Frequently Asked Questions",
      title: "Everything explained with full transparency",
      seeAllLink: "View all questions about security, privacy & plans →",
      items: [
        {
          question:
            "How does Digital Avatar personality and voice cloning work?",
          answer:
            "You chat naturally by text or microphone with our AI inside the Digital Avatar Studio. Step by step, the conversation fills 9 real personality dimensions — nicknames, humor, catchphrases, values, and memories. Optionally, upload a short voice sample to clone your real timbre via ElevenLabs for comforting conversations in the app or on WhatsApp.",
        },
        {
          question:
            "Is the 3D Family Tree included in the same platform?",
          answer:
            "Yes! Everything is unified inside Minha Herança Digital. Your 3D Family Tree displays up to 6 generations with interactive portraits, a generational timeline (The Thread of Life), photo/voice/letter capsules per relative, and Key Guardian assignment.",
        },
        {
          question:
            "How do you guarantee my memories and documents stay private?",
          answer:
            "We use AES-256 end-to-end encryption under a Zero-Knowledge architecture. Only you and the recipients you explicitly authorize can access your content. You can also enable two-factor authentication (2FA) and an optional discreet calculator interface.",
        },
        {
          question:
            "How does automated delivery work without accidental sending?",
          answer:
            "You choose your check-in interval (7, 15, 30, 60, or 90 days). Simply log in or click your email reminder to renew the cycle. If prolonged inactivity occurs, the system sends multiple safety alerts and confirmations before releasing anything — and you can pause or cancel at any second.",
        },
        {
          question:
            "Do I need a credit card to try the 14-day free trial?",
          answer:
            "No! Create your account for free and explore the entire platform for 14 days without entering a credit card. Decide whether to subscribe only after experiencing it with your family.",
        },
        {
          question:
            "Can I edit, add new memories, or cancel whenever I want?",
          answer:
            "Absolutely. Your legacy grows with you: add new letters, photos, audio recordings, relatives in your 3D tree, or refine your Digital Avatar anytime, and cancel your subscription in 1 click whenever you wish.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "The greatest gift you can ever leave fits inside your voice and your ",
      titleHighlight: "care today.",
      description:
        "In under 5 minutes, open your private vault, plant the first portrait in your 3D Family Tree, and begin preserving your words for the people you love.",
      cta: "Start My Digital Legacy Free",
      trustLine:
        "14 days free • No credit card required • AES-256 encrypted privacy",
    },
    footer: {
      tagline:
        "Preserving voices, memories, 3D family roots, and care for the people you love with end-to-end security.",
      platformHeading: "Platform & Guides",
      linkAvatar: "Digital Avatar (Personality & Voice)",
      linkTree: "3D Family Tree",
      linkLetters: "Letters for the Future",
      linkGuides: "Digital Legacy Guides",
      linkFeatures: "All Features",
      linkPricing: "Pricing & Free Trial",
      legalHeading: "Legal",
      linkTerms: "Terms of Use",
      linkPrivacy: "Privacy Policy",
      linkCookies: "Cookie Policy",
      linkRefund: "Refund Policy",
      supportHeading: "Support",
      emailLabel: "Email",
      rightsReserved: "All rights reserved.",
      developedBy: "Developed by Agencia 1Day",
    },
  },

  /* ========================================================================
     ESPAÑOL (ES / MX / AR / CO / CL / LATAM)
     ======================================================================== */
  es: {
    meta: {
      title:
        "Minha Herança Digital — Preserva Voces, Recuerdos, Avatar Digital y Árbol Genealógico 3D",
      description:
        "Eterniza el amor, la voz, las historias y el cuidado de quienes amas. Crea un Avatar Digital con clonación de personalidad y voz, construye tu Árbol Genealógico 3D y protege cartas y documentos con entrega automática. 14 días gratis sin tarjeta.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Avatar Digital",
      navTree: "Árbol 3D",
      navLetters: "Cartas Futuras",
      navGuides: "Guías",
      navPlans: "Planes",
      navReferral: "Invita y Gana",
      referralTitle: "¡Invita a un Amigo y Gana!",
      referralDescBefore:
        "Comparte Minha Herança Digital con quienes amas y, por cada nuevo suscriptor que llegue con tu enlace, ganas ",
      referralDescHighlight: "1 mes gratis",
      referralDescAfter: " en tu suscripción.",
      referralHowTitle: "Cómo funciona:",
      referralSteps: [
        "Crea tu cuenta o inicia sesión en Minha Herança Digital.",
        "En tu panel, abre la sección “Invita y Gana”.",
        "Copia tu enlace personal y compártelo con familiares y amigos.",
        "¡Gana 1 mes gratis por cada persona que se suscriba!",
      ],
      referralLoginCta: "Iniciar Sesión para Participar",
      signIn: "Entrar",
      tryFreeLong: "Probar 14 Días Gratis",
      tryFreeShort: "Probar Gratis",
      mobileStartCta: "Comenzar 14 Días Gratis",
      toggleTheme: "Cambiar Tema",
      toggleThemeAria: "Cambiar tema claro u oscuro",
      openMenuAria: "Abrir menú",
      languageMenuTitle: "Idioma",
      detectedByIpLabel: "Detectado por IP",
      autoByIpOption: "Automático (IP)",
    },
    hero: {
      imageAlt:
        "Familia reunida representando afecto, memoria y legado entre generaciones",
      badge: "Legado Afectivo • Avatar Digital • Árbol Genealógico 3D",
      headlinePrefix: "Un día, quienes amas darían todo por ",
      headlineHighlight: "escuchar tu voz una vez más.",
      subtitleBeforeTree: "Preserva tus historias, tus consejos, tu ",
      subtitleTreeStrong: "Árbol Genealógico en 3D",
      subtitleBetween: " e incluso un ",
      subtitleAvatarStrong:
        "Avatar Digital con tu personalidad y tu voz real",
      subtitleAfter:
        " — además de proteger con seguridad todo lo que tu familia necesita para seguir en paz.",
      primaryCta: "Comenzar 14 Días Gratis",
      secondaryCta: "Ver cómo funciona",
      trustNoCard: "Sin tarjeta de crédito",
      trustEncryption: "Cifrado de extremo a extremo AES-256",
      trustFast: "Listo en menos de 5 minutos",
    },
    facts: {
      eyebrow: "Por qué prepararse hoy es un acto de amor",
      title: "Hechos reales que muestran el valor de preservar tu legado",
      subtitle:
        "No se trata de miedo. Se trata de cuidar con amor la historia, el afecto y la tranquilidad de quienes más quieres.",
      items: [
        {
          metric: "3 generaciones",
          eyebrow: "Historia Oral y Genealogía",
          title:
            "La memoria de una familia se borra rápido cuando no se registra",
          description:
            "Estudios de historia oral demuestran que, sin registro, el timbre de voz, las historias de origen y las enseñanzas de abuelos y bisabuelos casi desaparecen en solo tres generaciones.",
        },
        {
          metric: "Miles de millones",
          eyebrow: "Activos Olvidados",
          title:
            "Patrimonios y cuentas quedan olvidados por falta de información",
          description:
            "Datos de bancos centrales muestran que gran parte de los recursos no reclamados pertenecen a personas fallecidas cuyas familias nunca supieron dónde estaban sus cuentas, seguros o documentos.",
        },
        {
          metric: "Vínculo vivo",
          eyebrow: "Psicología del Duelo",
          title:
            "Escuchar la voz y leer cartas de quienes amamos brinda consuelo real",
          description:
            "Estudios clínicos sobre continuidad de vínculos confirman que preservar audios, videos y consejos ayuda a hijos y familiares a vivir fechas clave — bodas, graduaciones y nacimientos.",
        },
      ],
    },
    avatarSection: {
      badge: "Avatar Digital • Clonación de Personalidad y Voz",
      title:
        "No es un robot genérico. Es tu forma de amar, aconsejar y hablar.",
      description:
        "Mediante una conversación cálida y natural con nuestra IA, registras tus expresiones, tu humor, tus historias clave e incluso el timbre real de tu voz — para que tu familia vuelva a tus consejos cuando más necesite abrazo.",
      features: [
        {
          title: "Entrevista fluida por conversación (Groq AI)",
          desc: "Sin formularios fríos: conversa por texto o micrófono mientras la IA completa los 9 pilares de tu personalidad en vivo.",
        },
        {
          title: "Clonación biométrica de tu voz real",
          desc: "Graba o sube una breve muestra de audio y eterniza tu timbre y cadencia auténtica con ElevenLabs.",
        },
        {
          title: "Conversación en el Panel y por WhatsApp",
          desc: "Tus seres queridos pueden conversar con tu Avatar y explorar recuerdos en el Baúl Biográfico con total respeto y privacidad.",
        },
      ],
      cta: "Crear Mi Avatar Digital",
      learnMore: "Descubre cómo funciona →",
    },
    avatarPreview: {
      studioTitle: "Estudio de Avatar Digital",
      traitsBadge: "9/9 Rasgos",
      subtitle: "Personalidad IA (Groq) + Voz Biométrica (ElevenLabs)",
      channelsBadge: "Panel y WhatsApp",
      playingAudio: "Reproduciendo muestra neural...",
      playAudioPrefix: "Escuchar con voz real",
      interviewMode: "Entrevista por voz o texto",
      scenarios: [
        {
          id: "casamento",
          label: "El día de la boda",
          userPrompt:
            "Papá, hoy me caso... tengo el corazón a mil. ¿Qué me dirías en este momento?",
          avatarReply:
            "Ay mi campeona, respira hondo y levanta la mirada. Recuerda lo que siempre te decía tomando café: el amor verdadero no es un día perfecto, es elegir caminar juntos también bajo la lluvia. Hoy reboso de orgullo por ti. Ve y brilla.",
          audioDuration: "0:24",
          traits: ["Cariñoso", "Consejero", "Frase: 'mi campeona'"],
        },
        {
          id: "saudade",
          label: "Domingo de nostalgia",
          userPrompt:
            "Mamá, el domingo está demasiado silencioso sin tu comida. ¿Cómo hago esa salsa que solo a ti te salía perfecta?",
          avatarReply:
            "Ay mi vida, el secreto nunca fue el tomate caro. Es paciencia a fuego lento, un buen chorrito de aceite de oliva, albahaca fresca solo al final y una pizquita de azúcar para quitar la acidez. Hazlo con calma, pon buena música y siénteme ahí en la cocina contigo.",
          audioDuration: "0:29",
          traits: ["Cálida", "Receta familiar", "Tono sereno"],
        },
        {
          id: "decisao",
          label: "Decisión difícil",
          userPrompt:
            "Abuelo, me ofrecieron mudarme de ciudad para abrir mi propio negocio, pero tengo miedo de equivocarme.",
          avatarReply:
            "Escúchame bien, nieto: miedo tiene toda persona sensata. Quien no siente miedo es imprudente. Haz las cuentas en papel sin prisa, guarda un respaldo de seis meses y avanza con valentía. Yo empecé con una sola maleta y salió bien — y tú estás mucho mejor preparado que yo.",
          audioDuration: "0:26",
          traits: ["Sabio", "Práctico", "Memoria real preservada"],
        },
      ],
    },
    treeSection: {
      badge: "Árbol Genealógico 3D y El Hilo de la Vida",
      title: "Para que tus hijos y nietos nunca pierdan sus raíces.",
      description:
        "Convierte la historia de tu familia en un Árbol Genealógico 3D vivo e interactivo. Cada retrato guarda fotos, audios, cartas y el vínculo exacto entre quienes vinieron antes y quienes vendrán después.",
      features: [
        {
          title: "Hasta 6 generaciones en 3D interactivo",
          desc: "Recorre las ramas, busca a cualquier familiar y acércate con suavidad a cada retrato.",
        },
        {
          title: "Círculo Familiar y Cápsulas de Memoria",
          desc: "Adjunta fotos antiguas, recetas, audios y cartas directamente en el perfil de abuelos, padres, hijos y nietos.",
        },
        {
          title: "Guardián de la Llave",
          desc: "Nombra oficialmente a quien cuidará la continuidad del legado afectivo de tu familia a través de las generaciones.",
        },
      ],
      cta: "Crear Mi Árbol 3D",
      learnMore: "Explorar detalles del Árbol 3D →",
    },
    treePreview: {
      title: "Árbol Genealógico 3D • El Hilo de la Vida",
      subtitle:
        "Toca una generación para explorar quién vino antes y después",
      generationsBadge: "Hasta 6 generaciones",
      beforeLabel: "Quién vino antes:",
      beforeRootFallback: "Raíz Ancestral",
      afterLabel: "Quién vino después:",
      afterNextFallback: "Próximas generaciones",
      capsulesFooter: "Cápsulas de voz, foto y carta por familiar",
      guardianFooter: "Guardián de la Llave",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antonio Silva",
          generation: "1ª Gen • Bisabuelo",
          years: "1928 — 2004",
          role: "Raíz de la Familia",
          memory:
            "Llegó en 1951 con un taller de carpintería y construyó la casa donde crecieron tres generaciones.",
          capsules: "4 fotos restauradas • 1 carta histórica",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2ª Gen • Abuela",
          years: "1954 — Presente",
          role: "Avatar Digital Activo",
          memory:
            "Cuaderno de recetas, 18 historias de infancia grabadas en audio y consejos dejados para cada nieto.",
          capsules: "12 audios de voz • Avatar calibrado",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3ª Gen • Titular",
          years: "1980 — Presente",
          role: "Guardián del Legado",
          memory:
            "Cartas programadas para los 18 años de su hija, videos de consejos y bóveda patrimonial protegida para su esposa.",
          capsules: "9 cartas futuras • Bóveda cifrada",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofía Silva",
          generation: "4ª Gen • Hija",
          years: "2014 — Presente",
          role: "Heredera del Hilo de la Vida",
          memory:
            "Crecerá pudiendo escuchar la voz de sus abuelos, conocer sus raíces en 3D y recibir mensajes de amor en cada etapa.",
          capsules: "Cápsula 18 años • Cápsula Boda",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Afecto y cuidado práctico en un solo lugar",
      title:
        "Todo lo que protege el corazón — y la tranquilidad de tu familia",
      subtitle:
        "Desde la carta para el día de su boda hasta la bóveda cifrada con documentos y accesos que evitan problemas futuros.",
      pillars: [
        {
          title: "Cartas y Videos para el Futuro",
          description:
            "Deja mensajes emotivos programados para los 18 años de un hijo, el día de su boda o cualquier fecha especial en la que quieras estar presente.",
        },
        {
          title: "Entrega Automática con Cuidado",
          description:
            "Nuestro protocolo de confirmaciones simples y doble verificación garantiza que cada recuerdo llegue a la persona correcta sin envíos accidentales.",
        },
        {
          title: "Cuidado Práctico para tu Familia",
          description:
            "Organiza en paz documentos, pólizas, guías financieras y accesos clave — evitando trámites difíciles cuando tu familia más necesita apoyo.",
        },
        {
          title: "Privacidad Zero-Knowledge y AES-256",
          description:
            "Cifrado de extremo a extremo AES-256 y modo discreto de calculadora opcional. Solo tú y las personas que autorices tienen la llave.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Simple, sereno y sin complicaciones",
      title: "Cómo funciona en 3 pasos tranquilos",
      subtitle:
        "Configuras todo a tu ritmo, en pocos minutos, y vives en paz sabiendo que lo importante está bien resguardado.",
      steps: [
        {
          num: "01",
          time: "2 minutos",
          title: "Guarda tu historia y tu voz",
          desc: "Graba videos, escribe cartas para fechas futuras, conversa con la IA para crear tu Avatar Digital y guarda documentos con cifrado de extremo a extremo.",
        },
        {
          num: "02",
          time: "2 minutos",
          title: "Arma tu Árbol y elige Guardianes",
          desc: "Agrega a tu familia en el Árbol Genealógico 3D y define exactamente quién recibe cada recuerdo, consejo o documento.",
        },
        {
          num: "03",
          time: "Automático y seguro",
          title: "Vive tranquilo — nosotros cuidamos la entrega",
          desc: "Con check-ins simples y doble verificación de seguridad, tus recuerdos se entregan con cariño solo en el momento adecuado.",
        },
      ],
      videoUnsupported: "Tu navegador no admite la reproducción de video.",
      videoCaption:
        "Mira el recorrido rápido y descubre lo sencillo que es iniciar tu legado afectivo y digital.",
    },
    stories: {
      eyebrow: "La diferencia que un gesto hoy hace mañana",
      title: "Lo que permanece para siempre cuando decides preservar",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Voz y Presencia",
          title:
            "“Daría todo por escuchar el consejo de mi mamá el día de mi boda.”",
          person: "Amanda, 28 años • Hija",
          body: "Cuando la despedida llega sin aviso, lo que más duele no son los bienes materiales — es la falta de un último abrazo, una carta guardada o el sonido de la voz que siempre supo qué decir.",
          takeaway:
            "Con cartas futuras y Avatar Digital, tu voz sigue acompañando.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Raíces y Generaciones",
          title:
            "“Mis hijos preguntan por su bisabuelo y no sé qué responderles.”",
          person: "Carlos, 52 años • Padre",
          body: "“Un día te cuento todo con calma”, decía su padre. Ese día nunca llegó. Cuando la historia familiar se pierde, los nietos crecen sin conocer la fuerza de quienes vinieron antes.",
          takeaway:
            "En el Árbol Genealógico 3D, cada generación vive en fotos y voz.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Protección y Paz",
          title:
            "“Trabajó toda su vida por la familia, pero nadie sabía dónde estaba nada.”",
          person: "Julia, 34 años • Madre",
          body: "En medio del duelo, muchas familias enfrentan cuentas bloqueadas, seguros desconocidos y contraseñas inaccesibles. Organizarlo en 5 minutos hoy es un enorme acto de amor.",
          takeaway:
            "En la Bóveda Digital, cada heredero recibe exactamente lo que definiste.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Abuela de 5 nietos • 68 años",
          quote:
            "Grabé historias de mi infancia y armé todo el árbol familiar. Saber que mis nietos escucharán mi voz cuando sean adultos me dio una paz invaluable.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Madre y Arquitecta • 34 años",
          quote:
            "Dejé cartas para los 18 años de mi hija y organicé todos los documentos del hogar. Lo hice en una tarde tranquila, pensando solo en cuidarlos.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Empresario y Padre • 47 años",
          quote:
            "La entrevista con la IA para crear mi Avatar Digital captó hasta mis modismos. Además de proteger los accesos del negocio, dejé 25 años de aprendizajes para mis hijos.",
        },
      ],
    },
    plans: {
      eyebrow: "Empieza sin compromiso",
      title: "Planes transparentes para cuidar a tu familia",
      subtitle:
        "Pruébalo gratis durante 14 días sin ingresar tarjeta de crédito. Continúa solo si te enamora.",
      items: [
        {
          id: "Teste",
          displayName: "Prueba Gratis",
          priceDisplay: "$0",
          periodLabel: "/14 días",
          discount: "14 Días Gratis",
          features: [
            "14 días gratis sin necesidad de tarjeta",
            "Explora el Estudio de Avatar Digital",
            "Construye tu Árbol Genealógico 3D",
            "Guarda tus primeras cartas y recuerdos",
            "Monitoreo de inactividad activo",
          ],
          ctaLabel: "Probar Gratis",
          footnote: "Sin tarjeta durante la prueba",
        },
        {
          id: "Mensal",
          displayName: "Mensual",
          priceDisplay: "R$24,90",
          periodLabel: "/mes",
          discount: "Más Elegido",
          equivalentNote: "Aprox. US$ 4,90/mes",
          features: [
            "14 días de prueba gratis sin tarjeta",
            "Avatar Digital (Personalidad IA + Voz Biométrica)",
            "Árbol Genealógico 3D + El Hilo de la Vida",
            "Círculo Familiar y Cápsulas de Voz/Foto",
            "Recuerdos, cartas y guardianes ilimitados",
            "50 GB de bóveda cifrada AES-256",
            "Entrega automática (Dead Man's Switch)",
            "Integración con WhatsApp y soporte prioritario",
          ],
          ctaLabel: "Comenzar 14 Días Gratis",
          footnote: "Sin tarjeta durante la prueba",
        },
        {
          id: "Anual",
          displayName: "Anual",
          priceDisplay: "R$209,30",
          periodLabel: "/año",
          discount: "Ahorra 30%",
          equivalentNote: "Solo R$ 17,44/mes (~US$ 3,50/mes)",
          features: [
            "Todo lo incluido en el plan Mensual",
            "100 GB de almacenamiento cifrado",
            "Equivalente a ~US$ 3,50/mes",
            "Acceso anticipado a nuevas funciones de IA",
            "Sesión de apoyo para planificar tu legado",
            "Cancela cuando quieras sin permanencia",
          ],
          ctaLabel: "Elegir Plan Anual",
          footnote: "Cancela cuando quieras • Tarjeta o PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Preguntas Frecuentes",
      title: "Todo explicado con total transparencia",
      seeAllLink: "Ver todas las preguntas sobre seguridad, privacidad y planes →",
      items: [
        {
          question:
            "¿Cómo funciona la clonación de personalidad y voz del Avatar Digital?",
          answer:
            "Conversas de forma natural por texto o micrófono con nuestra IA en el Estudio de Avatar Digital. La conversación completa 9 dimensiones reales — apodos, humor, frases típicas, valores y recuerdos. Si deseas, subes una breve muestra de audio para clonar el timbre real de tu voz con ElevenLabs y conversar desde el panel o WhatsApp.",
        },
        {
          question:
            "¿El Árbol Genealógico 3D ya está incluido en la misma plataforma?",
          answer:
            "¡Sí! Todo funciona integrado en Minha Herança Digital. Tu Árbol Genealógico 3D muestra hasta 6 generaciones con retratos interactivos, línea de tiempo (El Hilo de la Vida), cápsulas de foto/voz/carta por familiar y nombramiento del Guardián de la Llave.",
        },
        {
          question:
            "¿Cómo garantizan la privacidad de mis recuerdos y documentos?",
          answer:
            "Usamos cifrado de extremo a extremo AES-256 con arquitectura Zero-Knowledge. Solo tú y los destinatarios que autorices tienen acceso. Además puedes activar autenticación en dos pasos (2FA) y el modo discreto de calculadora.",
        },
        {
          question:
            "¿Cómo funciona la entrega automática sin riesgo de envío accidental?",
          answer:
            "Eliges tu intervalo de check-in (7, 15, 30, 60 o 90 días). Basta iniciar sesión o confirmar desde tu correo para renovar el ciclo. Ante inactividad prolongada, el sistema envía múltiples alertas y verificaciones antes de liberar cualquier entrega.",
        },
        {
          question:
            "¿Debo registrar tarjeta de crédito para probar 14 días gratis?",
          answer:
            "¡No! Creas tu cuenta gratis y pruebas toda la plataforma durante 14 días sin tarjeta. Solo decides suscribirte después de comprobar que aporta valor a tu familia.",
        },
        {
          question:
            "¿Puedo editar, añadir nuevos recuerdos o cancelar cuando quiera?",
          answer:
            "Por supuesto. Tu legado evoluciona contigo: agrega cartas, fotos, audios, familiares o ajusta tu Avatar Digital cuando quieras, y cancela con 1 clic si algún día lo necesitas.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "El mayor regalo que puedes dejar cabe en tu voz y en tu ",
      titleHighlight: "cuidado hoy.",
      description:
        "En menos de 5 minutos abres tu bóveda, colocas el primer retrato en tu Árbol Genealógico 3D y empiezas a eternizar tus palabras para quienes amas.",
      cta: "Preparar Mi Legado Digital Gratis",
      trustLine:
        "14 días gratis • Sin tarjeta de crédito • Privacidad cifrada AES-256",
    },
    footer: {
      tagline:
        "Preservando voces, recuerdos, raíces familiares en 3D y el cuidado de quienes amas con seguridad de extremo a extremo.",
      platformHeading: "Plataforma y Guías",
      linkAvatar: "Avatar Digital (Personalidad y Voz)",
      linkTree: "Árbol Genealógico 3D",
      linkLetters: "Cartas para el Futuro",
      linkGuides: "Guías de Herencia Digital",
      linkFeatures: "Todos los Recursos",
      linkPricing: "Planes y Prueba Gratis",
      legalHeading: "Legal",
      linkTerms: "Términos de Uso",
      linkPrivacy: "Política de Privacidad",
      linkCookies: "Política de Cookies",
      linkRefund: "Política de Reembolso",
      supportHeading: "Soporte",
      emailLabel: "Correo",
      rightsReserved: "Todos los derechos reservados.",
      developedBy: "Desarrollado por Agencia 1Day",
    },
  },

  /* ========================================================================
     FRANÇAIS (FR / BE / LU / FRANCOPHONIE)
     ======================================================================== */
  fr: {
    meta: {
      title:
        "Minha Herança Digital — Préservez Voix, Souvenirs, Avatar Numérique et Arbre Généalogique 3D",
      description:
        "Éternisez la voix, les histoires et la bienveillance de ceux que vous aimez. Créez un Avatar Numérique IA avec clonage vocal, construisez votre Arbre Généalogique 3D et protégez lettres futures et documents avec livraison automatique. 14 jours gratuits sans carte.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Avatar Numérique",
      navTree: "Arbre 3D",
      navLetters: "Lettres Futures",
      navGuides: "Guides",
      navPlans: "Tarifs",
      navReferral: "Parrainage",
      referralTitle: "Parrainez un Proche et Gagnez !",
      referralDescBefore:
        "Partagez Minha Herança Digital avec vos proches : pour chaque nouvel abonné inscrit via votre lien, vous recevez ",
      referralDescHighlight: "1 mois gratuit",
      referralDescAfter: " sur votre abonnement !",
      referralHowTitle: "Comment ça marche :",
      referralSteps: [
        "Créez votre compte ou connectez-vous à Minha Herança Digital.",
        "Dans votre tableau de bord, ouvrez la section « Parrainage ».",
        "Copiez votre lien personnel et envoyez-le à vos proches.",
        "Gagnez 1 mois gratuit pour chaque nouvel abonné !",
      ],
      referralLoginCta: "Se Connecter pour Participer",
      signIn: "Connexion",
      tryFreeLong: "Essai Gratuit 14 Jours",
      tryFreeShort: "Essai Gratuit",
      mobileStartCta: "Démarrer 14 Jours Gratuits",
      toggleTheme: "Changer le Thème",
      toggleThemeAria: "Basculer entre thème clair et sombre",
      openMenuAria: "Ouvrir le menu",
      languageMenuTitle: "Langue",
      detectedByIpLabel: "Détecté via IP",
      autoByIpOption: "Automatique (IP)",
    },
    hero: {
      imageAlt:
        "Famille réunie symbolisant affection, mémoire et héritage entre générations",
      badge: "Héritage Affectif • Avatar Numérique • Arbre Généalogique 3D",
      headlinePrefix: "Un jour, ceux que vous aimez donneraient tout pour ",
      headlineHighlight: "entendre votre voix une fois encore.",
      subtitleBeforeTree: "Préservez vos récits, vos conseils, votre ",
      subtitleTreeStrong: "Arbre Généalogique en 3D",
      subtitleBetween: " et même un ",
      subtitleAvatarStrong:
        "Avatar Numérique doté de votre personnalité et de votre vraie voix",
      subtitleAfter:
        " — tout en protégeant sereinement l'essentiel pour permettre à votre famille d'avancer en paix.",
      primaryCta: "Démarrer 14 Jours Gratuits",
      secondaryCta: "Voir comment ça marche",
      trustNoCard: "Sans carte bancaire",
      trustEncryption: "Chiffrement de bout en bout AES-256",
      trustFast: "Prêt en moins de 5 minutes",
    },
    facts: {
      eyebrow: "Pourquoi préparer aujourd'hui est un acte d'amour",
      title: "Des faits réels qui montrent la valeur de préserver votre héritage",
      subtitle:
        "Il ne s'agit pas de peur, mais d'une attention consciente envers l'histoire, la tendresse et la sérénité de ceux que vous aimez.",
      items: [
        {
          metric: "3 générations",
          eyebrow: "Histoire Orale & Généalogie",
          title:
            "La mémoire familiale s'efface vite lorsqu'elle n'est pas enregistrée",
          description:
            "Les recherches en histoire orale montrent que, sans enregistrement, le timbre de voix, les origines et la sagesse des grands-parents disparaissent presque en trois générations.",
        },
        {
          metric: "Des milliards",
          eyebrow: "Avoirs Non Réclamés",
          title:
            "Des milliards dorment sur des comptes et assurances oubliés",
          description:
            "Selon les banques centrales, une grande part des fonds oubliés appartient à des personnes disparues dont les familles ignoraient l'existence de comptes, contrats ou documents.",
        },
        {
          metric: "Lien vivant",
          eyebrow: "Psychologie du Deuil",
          title:
            "Entendre la voix et lire les lettres d'un proche apporte un vrai réconfort",
          description:
            "Les études cliniques confirment que préserver audios, vidéos et conseils aide enfants et proches à traverser les grands moments — mariages, diplômes et naissances.",
        },
      ],
    },
    avatarSection: {
      badge: "Avatar Numérique • Clonage de Personnalité & Voix",
      title:
        "Pas un robot générique. C'est votre manière d'aimer, de conseiller et de parler.",
      description:
        "Grâce à une conversation fluide et naturelle avec notre IA, vous capturez vos expressions, votre humour, vos récits marquants et le timbre authentique de votre voix.",
      features: [
        {
          title: "Entretien naturel par conversation (Groq AI)",
          desc: "Aucun formulaire froid : échangez par écrit ou au micro pendant que l'IA complète vos 9 piliers de personnalité en direct.",
        },
        {
          title: "Clonage biométrique de votre vraie voix",
          desc: "Enregistrez un court extrait audio pour éterniser votre timbre et votre cadence avec ElevenLabs.",
        },
        {
          title: "Disponible dans le Coffre et sur WhatsApp",
          desc: "Vos proches peuvent dialoguer avec votre Avatar et consulter vos souvenirs dans le Coffre Biographique en toute sérénité.",
        },
      ],
      cta: "Créer Mon Avatar Numérique",
      learnMore: "Découvrir comment ça marche →",
    },
    avatarPreview: {
      studioTitle: "Studio d'Avatar Numérique",
      traitsBadge: "9/9 Traits",
      subtitle: "Personnalité IA (Groq) + Voix Biométrique (ElevenLabs)",
      channelsBadge: "Portail & WhatsApp",
      playingAudio: "Lecture de l'échantillon vocal...",
      playAudioPrefix: "Écouter avec la vraie voix",
      interviewMode: "Entretien vocal ou écrit",
      scenarios: [
        {
          id: "casamento",
          label: "Le jour du mariage",
          userPrompt:
            "Papa, je me marie aujourd'hui... mon cœur bat tellement fort. Que me dirais-tu maintenant ?",
          avatarReply:
            "Ma championne, respire profondément et redresse-toi ! Rappelle-toi ce que je te disais devant un café : le vrai amour, ce n'est pas un jour parfait, c'est choisir de marcher ensemble même sous la pluie. Je déborde de fierté pour toi aujourd'hui. Va briller.",
          audioDuration: "0:24",
          traits: ["Tendre", "Conseiller", "Surnom : 'ma championne'"],
        },
        {
          id: "saudade",
          label: "Dimanche de nostalgie",
          userPrompt:
            "Maman, le dimanche est trop silencieux sans ton déjeuner. Comment réussir cette sauce que toi seule maîtrisais ?",
          avatarReply:
            "Ma chérie, le secret n'a jamais été des tomates chères ! C'est la patience à feu doux, un bon filet d'huile d'olive, du basilic frais à la toute fin et une pincée de sucre. Prends ton temps, mets de la belle musique et sens-moi là, en cuisine avec toi.",
          audioDuration: "0:29",
          traits: ["Bienveillante", "Recette familiale", "Ton apaisant"],
        },
        {
          id: "decisao",
          label: "Décision difficile",
          userPrompt:
            "Papy, on me propose de changer de ville pour lancer mon entreprise, mais j'ai peur d'échouer.",
          avatarReply:
            "Écoute-moi bien : toute personne sensée a peur. Ne pas avoir peur, c'est de l'imprudence. Pose les chiffres calmement, mets six mois de réserve de côté et avance avec courage. Je suis parti avec une seule valise et j'ai réussi — tu es bien mieux préparé que je ne l'étais.",
          audioDuration: "0:26",
          traits: ["Sage", "Pragmatique", "Souvenir authentique"],
        },
      ],
    },
    treeSection: {
      badge: "Arbre Généalogique 3D & Le Fil de la Vie",
      title: "Pour que vos enfants et petits-enfants ne perdent jamais leurs racines.",
      description:
        "Transformez l'histoire de votre famille en un Arbre Généalogique 3D vivant et interactif. Chaque portrait conserve photos, audios, lettres et le lien entre chaque génération.",
      features: [
        {
          title: "Jusqu'à 6 générations en 3D interactive",
          desc: "Naviguez entre les branches, recherchez un proche et zoomez en douceur sur chaque portrait.",
        },
        {
          title: "Cercle Familial & Capsules de Mémoire",
          desc: "Associez photos anciennes, recettes, enregistrements vocaux et lettres au profil de chaque membre de la famille.",
        },
        {
          title: "Gardien de la Clé",
          desc: "Désignez officiellement la personne chargée de veiller sur la continuité de votre héritage familial.",
        },
      ],
      cta: "Créer Mon Arbre 3D",
      learnMore: "Explorer l'Arbre 3D →",
    },
    treePreview: {
      title: "Arbre Généalogique 3D • Le Fil de la Vie",
      subtitle: "Touchez une génération pour découvrir qui précède et qui suit",
      generationsBadge: "Jusqu'à 6 générations",
      beforeLabel: "Avant :",
      beforeRootFallback: "Racine Ancestrale",
      afterLabel: "Après :",
      afterNextFallback: "Générations futures",
      capsulesFooter: "Capsules voix, photo et lettre par proche",
      guardianFooter: "Gardien de la Clé",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antonio Silva",
          generation: "1re Gén. • Arrière-grand-père",
          years: "1928 — 2004",
          role: "Racine de la Famille",
          memory:
            "Arrivé en 1951 avec un atelier de menuiserie, il a bâti la maison où trois générations ont grandi.",
          capsules: "4 photos restaurées • 1 lettre historique",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2e Gén. • Grand-mère",
          years: "1954 — Présent",
          role: "Avatar Numérique Actif",
          memory:
            "Carnet de recettes, 18 récits d'enfance enregistrés et conseils précieux laissés à chaque petit-enfant.",
          capsules: "12 audios vocaux • Avatar calibré",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3e Gén. • Titulaire",
          years: "1980 — Présent",
          role: "Gardien de l'Héritage",
          memory:
            "Lettres programmées pour les 18 ans de sa fille, vidéos de conseils et coffre patrimonial sécurisé pour son épouse.",
          capsules: "9 lettres futures • Coffre chiffré",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofia Silva",
          generation: "4e Gén. • Fille",
          years: "2014 — Présent",
          role: "Héritière du Fil de la Vie",
          memory:
            "Grandira en pouvant entendre la voix de ses grands-parents, explorer ses racines en 3D et recevoir des messages d'amour à chaque étape.",
          capsules: "Capsule 18 ans • Capsule Mariage",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Tendresse et protection pratique au même endroit",
      title:
        "Tout ce qui protège le cœur — et la sérénité de votre famille",
      subtitle:
        "De la lettre pour le jour du mariage au coffre sécurisé regroupant documents et accès essentiels.",
      pillars: [
        {
          title: "Lettres & Vidéos pour le Futur",
          description:
            "Programmez des messages émouvants pour les 18 ans d'un enfant, un mariage ou toute date clé où vous souhaitez être présent.",
        },
        {
          title: "Livraison Automatique Sécurisée",
          description:
            "Notre protocole de vérifications douces et de double confirmation assure la remise au bon moment, sans jamais d'envoi accidentel.",
        },
        {
          title: "Protection Pratique de la Famille",
          description:
            "Organisez paisiblement documents, assurances, repères financiers et accès utiles pour épargner toute démarche pénible à vos proches.",
        },
        {
          title: "Confidentialité Zero-Knowledge & AES-256",
          description:
            "Chiffrement de bout en bout AES-256 et mode calculatrice discret en option. Seuls vous et vos destinataires détenez la clé.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Simple, serein et sans paperasse",
      title: "Comment ça marche en 3 étapes paisibles",
      subtitle:
        "Vous configurez à votre rythme en quelques minutes et profitez de la vie en toute légèreté.",
      steps: [
        {
          num: "01",
          time: "2 minutes",
          title: "Préservez votre histoire et votre voix",
          desc: "Enregistrez des vidéos, écrivez des lettres futures, créez votre Avatar Numérique avec l'IA et sécurisez vos documents.",
        },
        {
          num: "02",
          time: "2 minutes",
          title: "Construisez votre Arbre et vos Gardiens",
          desc: "Ajoutez vos proches à l'Arbre Généalogique 3D et choisissez précisément qui reçoit chaque souvenir ou document.",
        },
        {
          num: "03",
          time: "Automatique & sûr",
          title: "Vivez sereinement — nous veillons sur la remise",
          desc: "Grâce aux check-ins simples et à la double vérification, vos souvenirs sont remis avec délicatesse uniquement au bon moment.",
        },
      ],
      videoUnsupported: "Votre navigateur ne prend pas en charge la lecture vidéo.",
      videoCaption:
        "Regardez la présentation rapide et découvrez combien il est simple de débuter votre héritage numérique.",
    },
    stories: {
      eyebrow: "La différence qu'un geste aujourd'hui fait demain",
      title: "Ce qui reste pour toujours quand vous décidez de préserver",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Voix & Présence",
          title:
            "« Je donnerais tout pour entendre le conseil de ma mère le jour de mon mariage. »",
          person: "Amanda, 28 ans • Fille",
          body: "Quand l'adieu survient sans prévenir, le plus douloureux n'est jamais matériel — c'est l'absence d'une lettre ou du son de la voix de celle qui savait toujours rassurer.",
          takeaway:
            "Avec les lettres futures et l'Avatar Numérique, votre voix continue d'apaiser.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Racines & Générations",
          title:
            "« Mes enfants me posent des questions sur leur arrière-grand-père et je ne sais pas répondre. »",
          person: "Carlos, 52 ans • Père",
          body: "« Un jour je te raconterai tout calmement », disait son père. Ce jour n'est jamais venu. Quand l'histoire s'efface, les petits-enfants grandissent sans connaître la force de leurs racines.",
          takeaway:
            "Dans l'Arbre Généalogique 3D, chaque génération reste vivante en photos et en voix.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Protection & Paix",
          title:
            "« Il a travaillé toute sa vie pour la famille, mais personne ne savait où tout se trouvait. »",
          person: "Julia, 34 ans • Mère",
          body: "En plein deuil, tant de familles affrontent comptes bloqués et documents introuvables. Tout organiser en 5 minutes aujourd'hui est un immense geste d'amour.",
          takeaway:
            "Dans le Coffre Numérique, chaque héritier reçoit exactement ce que vous avez prévu.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Grand-mère de 5 petits-enfants • 68 ans",
          quote:
            "J'ai enregistré mes souvenirs d'enfance et construit tout notre arbre familial. Savoir que mes petits-enfants entendront ma voix adultes m'apporte une paix inestimable.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Mère & Architecte • 34 ans",
          quote:
            "J'ai laissé des lettres pour les 18 ans de ma fille et organisé tous les papiers de la maison. Fait en un après-midi paisible, uniquement par amour.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Entrepreneur & Père • 47 ans",
          quote:
            "L'entretien IA pour mon Avatar Numérique a même capté mes expressions. En plus de protéger mes accès pro, j'ai laissé 25 ans d'expérience à mes enfants.",
        },
      ],
    },
    plans: {
      eyebrow: "Commencez sans engagement",
      title: "Des tarifs transparents pour protéger votre famille",
      subtitle:
        "Essayez gratuitement pendant 14 jours sans carte bancaire. Continuez uniquement si vous êtes conquis.",
      items: [
        {
          id: "Teste",
          displayName: "Essai Gratuit",
          priceDisplay: "0€",
          periodLabel: "/14 jours",
          discount: "14 Jours Gratuits",
          features: [
            "14 jours gratuits sans carte bancaire",
            "Découvrez le Studio d'Avatar Numérique",
            "Créez votre Arbre Généalogique 3D",
            "Conservez vos premières lettres et souvenirs",
            "Suivi d'inactivité actif",
          ],
          ctaLabel: "Essayer Gratuitement",
          footnote: "Aucune carte requise",
        },
        {
          id: "Mensal",
          displayName: "Mensuel",
          priceDisplay: "R$24,90",
          periodLabel: "/mois",
          discount: "Le Plus Choisi",
          equivalentNote: "Environ 4,50 € / mois",
          features: [
            "14 jours d'essai gratuit sans carte",
            "Avatar Numérique (IA + Voix Biométrique)",
            "Arbre Généalogique 3D + Le Fil de la Vie",
            "Cercle Familial & Capsules Voix/Photo",
            "Souvenirs, lettres et gardiens illimités",
            "50 Go de coffre chiffré AES-256",
            "Livraison automatique (Dead Man's Switch)",
            "Intégration WhatsApp & support prioritaire",
          ],
          ctaLabel: "Démarrer 14 Jours Gratuits",
          footnote: "Sans carte pendant l'essai",
        },
        {
          id: "Anual",
          displayName: "Annuel",
          priceDisplay: "R$209,30",
          periodLabel: "/an",
          discount: "-30% Économisés",
          equivalentNote: "Soit ~3,20 € / mois (R$ 17,44/mois)",
          features: [
            "Tout le forfait Mensuel inclus",
            "100 Go de stockage chiffré",
            "Équivalent à ~3,20 € / mois",
            "Accès anticipé aux nouvelles fonctions IA",
            "Accompagnement à la planification d'héritage",
            "Résiliation en 1 clic sans engagement",
          ],
          ctaLabel: "Choisir le Plan Annuel",
          footnote: "Sans engagement • Carte ou PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Questions Fréquentes",
      title: "Tout est expliqué en toute transparence",
      seeAllLink: "Voir toutes les questions sur la sécurité et les tarifs →",
      items: [
        {
          question:
            "Comment fonctionne le clonage de personnalité et de voix de l'Avatar Numérique ?",
          answer:
            "Vous discutez naturellement par écrit ou au micro avec notre IA dans le Studio d'Avatar Numérique. La conversation remplit 9 dimensions réelles — surnoms, humour, expressions, valeurs et souvenirs. En option, un court extrait audio permet de cloner votre vrai timbre vocal via ElevenLabs.",
        },
        {
          question:
            "L'Arbre Généalogique 3D est-il inclus dans la même plateforme ?",
          answer:
            "Oui ! Tout est réuni dans Minha Herança Digital : jusqu'à 6 générations en 3D interactive, frise chronologique (Le Fil de la Vie), capsules photo/voix/lettre et nomination du Gardien de la Clé.",
        },
        {
          question:
            "Comment garantissez-vous la confidentialité de mes souvenirs et documents ?",
          answer:
            "Nous appliquons un chiffrement AES-256 de bout en bout en architecture Zero-Knowledge. Seuls vous et vos destinataires autorisés pouvez accéder au contenu, avec 2FA et mode calculatrice discret en option.",
        },
        {
          question:
            "Comment éviter tout envoi accidentel avec la livraison automatique ?",
          answer:
            "Vous choisissez votre intervalle de check-in (7 à 90 jours). En cas d'inactivité prolongée, plusieurs alertes et doubles confirmations sont envoyées avant toute libération — annulable en un clic.",
        },
        {
          question:
            "Faut-il une carte bancaire pour les 14 jours d'essai gratuit ?",
          answer:
            "Non ! Vous créez votre compte gratuitement et explorez toute la plateforme pendant 14 jours sans saisir aucune carte.",
        },
        {
          question:
            "Puis-je modifier mes souvenirs ou annuler quand je le souhaite ?",
          answer:
            "Tout à fait. Votre héritage évolue avec vous : ajoutez lettres, photos, audios ou membres à tout moment, et résiliez en 1 clic si vous le souhaitez.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "Le plus beau cadeau que vous puissiez laisser tient dans votre voix et votre ",
      titleHighlight: "attention aujourd'hui.",
      description:
        "En moins de 5 minutes, ouvrez votre coffre, placez le premier portrait de votre Arbre Généalogique 3D et commencez à éterniser vos mots.",
      cta: "Préparer Mon Héritage Numérique Gratuit",
      trustLine:
        "14 jours gratuits • Sans carte bancaire • Confidentialité AES-256",
    },
    footer: {
      tagline:
        "Préserver les voix, les souvenirs, les racines familiales en 3D et la protection de vos proches en toute sécurité.",
      platformHeading: "Plateforme & Guides",
      linkAvatar: "Avatar Numérique (Personnalité & Voix)",
      linkTree: "Arbre Généalogique 3D",
      linkLetters: "Lettres pour le Futur",
      linkGuides: "Guides d'Héritage Numérique",
      linkFeatures: "Toutes les Fonctionnalités",
      linkPricing: "Tarifs & Essai Gratuit",
      legalHeading: "Mentions Légales",
      linkTerms: "Conditions d'Utilisation",
      linkPrivacy: "Politique de Confidentialité",
      linkCookies: "Politique de Cookies",
      linkRefund: "Politique de Remboursement",
      supportHeading: "Assistance",
      emailLabel: "E-mail",
      rightsReserved: "Tous droits réservés.",
      developedBy: "Développé par Agencia 1Day",
    },
  },

  /* ========================================================================
     DEUTSCH (DE / AT / CH / LI)
     ======================================================================== */
  de: {
    meta: {
      title:
        "Minha Herança Digital — Stimmen, Erinnerungen, KI-Avatar & 3D-Stammbaum bewahren",
      description:
        "Bewahren Sie die Stimme, Geschichten und Fürsorge Ihrer Liebsten für immer. Erstellen Sie einen KI-Digital-Avatar mit Persönlichkeits- & Stimmklon, bauen Sie Ihren 3D-Stammbaum und schützen Sie Briefe & Dokumente mit automatischer Übergabe. 14 Tage kostenlos ohne Karte.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Digital-Avatar",
      navTree: "3D-Stammbaum",
      navLetters: "Zukunftsbriefe",
      navGuides: "Ratgeber",
      navPlans: "Preise",
      navReferral: "Empfehlen",
      referralTitle: "Freunde einladen & Gratis-Monate sichern!",
      referralDescBefore:
        "Teilen Sie Minha Herança Digital mit Ihren Liebsten — für jedes neue Abo über Ihren Link erhalten Sie ",
      referralDescHighlight: "1 Monat gratis",
      referralDescAfter: " auf Ihr Abonnement!",
      referralHowTitle: "So funktioniert's:",
      referralSteps: [
        "Erstellen Sie ein Konto oder melden Sie sich an.",
        "Öffnen Sie im Dashboard den Bereich „Empfehlen“.",
        "Kopieren Sie Ihren persönlichen Link und teilen Sie ihn.",
        "Sichern Sie sich 1 Gratismonat pro neuem Abonnenten!",
      ],
      referralLoginCta: "Zum Teilnehmen anmelden",
      signIn: "Anmelden",
      tryFreeLong: "14 Tage kostenlos testen",
      tryFreeShort: "Gratis testen",
      mobileStartCta: "14 Tage kostenlos starten",
      toggleTheme: "Design wechseln",
      toggleThemeAria: "Helles oder dunkles Design umschalten",
      openMenuAria: "Menü öffnen",
      languageMenuTitle: "Sprache",
      detectedByIpLabel: "Per IP erkannt",
      autoByIpOption: "Automatisch (IP)",
    },
    hero: {
      imageAlt:
        "Familie vereint als Symbol für Nähe, Erinnerung und Vermächtnis über Generationen",
      badge: "Emotionales Vermächtnis • KI-Avatar • 3D-Stammbaum",
      headlinePrefix: "Eines Tages würden Ihre Liebsten alles dafür geben, ",
      headlineHighlight: "Ihre Stimme noch einmal zu hören.",
      subtitleBeforeTree: "Bewahren Sie Ihre Geschichten, Ratschläge, Ihren ",
      subtitleTreeStrong: "interaktiven 3D-Stammbaum",
      subtitleBetween: " und sogar einen ",
      subtitleAvatarStrong:
        "Digital-Avatar mit Ihrer echten Persönlichkeit und Stimme",
      subtitleAfter:
        " — und sichern Sie zugleich alles, was Ihre Familie für ein sorgenfreies Weitergehen braucht.",
      primaryCta: "14 Tage kostenlos starten",
      secondaryCta: "So funktioniert es",
      trustNoCard: "Keine Kreditkarte nötig",
      trustEncryption: "AES-256 Ende-zu-Ende-Verschlüsselung",
      trustFast: "In unter 5 Minuten startklar",
    },
    facts: {
      eyebrow: "Warum Vorsorge heute ein Akt der Liebe ist",
      title: "Echte Fakten, die den Wert Ihres Vermächtnisses zeigen",
      subtitle:
        "Es geht nicht um Angst, sondern um bewusste Fürsorge für die Geschichte, Wärme und Ruhe der Menschen, die Sie lieben.",
      items: [
        {
          metric: "3 Generationen",
          eyebrow: "Familienforschung",
          title:
            "Familienerinnerungen verblassen schnell, wenn sie nicht festgehalten werden",
          description:
            "Studien zur mündlichen Überlieferung zeigen, dass Klang der Stimme, Herkunftsgeschichten und Lebensweisheiten ohne Aufzeichnung oft schon nach drei Generationen verloren gehen.",
        },
        {
          metric: "Milliarden",
          eyebrow: "Vergessene Vermögenswerte",
          title:
            "Milliarden bleiben auf unbekannten Konten und Policen liegen",
          description:
            "Zentralbankdaten weltweit zeigen, dass ein Großteil vergessener Guthaben verstorbenen Personen gehört, deren Familien nie wussten, wo Konten, Policen oder Dokumente lagen.",
        },
        {
          metric: "Lebendiges Band",
          eyebrow: "Trauerpsychologie",
          title:
            "Die Stimme und Briefe eines geliebten Menschen spenden echten Trost",
          description:
            "Klinische Studien belegen, dass bewahrte Sprachaufnahmen, Videos und Ratschläge Angehörigen bei Meilensteinen wie Hochzeiten, Abschlüssen und Geburten Kraft geben.",
        },
      ],
    },
    avatarSection: {
      badge: "Digital-Avatar • Persönlichkeits- & Stimmklon",
      title:
        "Kein generischer Chatbot. Es ist Ihre Art zu lieben, zu raten und zu sprechen.",
      description:
        "In einem natürlichen Gespräch mit unserer KI halten Sie Ihre Redewendungen, Ihren Humor, prägende Erinnerungen und sogar den echten Klang Ihrer Stimme fest.",
      features: [
        {
          title: "Fließendes KI-Interview (Groq AI)",
          desc: "Keine trockenen Formulare: sprechen oder schreiben Sie natürlich, während die KI live alle 9 Persönlichkeitssäulen füllt.",
        },
        {
          title: "Biometrisches Stimmklonen",
          desc: "Laden Sie eine kurze Sprachprobe hoch und bewahren Sie Ihren authentischen Stimmklang mit ElevenLabs.",
        },
        {
          title: "Im Tresor & per WhatsApp erreichbar",
          desc: "Ihre Familie kann respektvoll und geschützt mit Ihrem Avatar sprechen und Erinnerungen im Biografie-Archiv entdecken.",
        },
      ],
      cta: "Meinen Digital-Avatar erstellen",
      learnMore: "Mehr erfahren →",
    },
    avatarPreview: {
      studioTitle: "Digital-Avatar-Studio",
      traitsBadge: "9/9 Merkmale",
      subtitle: "KI-Persönlichkeit (Groq) + Biometrische Stimme (ElevenLabs)",
      channelsBadge: "Web & WhatsApp",
      playingAudio: "Stimmprobe wird abgespielt...",
      playAudioPrefix: "In echter Stimme anhören",
      interviewMode: "Interview per Sprache oder Text",
      scenarios: [
        {
          id: "casamento",
          label: "Am Hochzeitstag",
          userPrompt:
            "Papa, ich heirate heute... mein Herz rast. Was würdest du mir jetzt sagen?",
          avatarReply:
            "Hey mein Schatz, atme tief durch und richte dich auf! Denk daran, was ich beim Kaffee immer gesagt habe: wahre Liebe heißt nicht nur perfekte Tage, sondern gemeinsam durch den Regen zu gehen. Ich platze heute vor Stolz auf dich. Geh raus und strahle.",
          audioDuration: "0:24",
          traits: ["Herzlich", "Ratgeber", "Kosename: 'mein Schatz'"],
        },
        {
          id: "saudade",
          label: "Sonntags-Sehnsucht",
          userPrompt:
            "Mama, der Sonntag ist so still ohne dein Essen. Wie mache ich diese Soße, die nur du perfekt konntest?",
          avatarReply:
            "Ach Liebes, das Geheimnis waren nie teure Tomaten! Sondern Geduld bei kleiner Hitze, gutes Olivenöl, frisches Basilikum erst ganz zum Schluss und eine Prise Zucker gegen die Säure. Mach gute Musik an und fühl mich bei dir in der Küche.",
          audioDuration: "0:29",
          traits: ["Fürsorglich", "Familienrezept", "Ruhiger Ton"],
        },
        {
          id: "decisao",
          label: "Schwere Entscheidung",
          userPrompt:
            "Opa, ich könnte in eine andere Stadt ziehen und meine eigene Firma gründen, habe aber Angst zu scheitern.",
          avatarReply:
            "Hör zu, mein Enkel: Angst hat jeder vernünftige Mensch. Wer keine Angst hat, ist leichtsinnig. Rechne in Ruhe nach, leg sechs Monate Reserve zurück und geh mutig voran. Ich begann mit einem Koffer — und du bist viel besser vorbereitet als ich.",
          audioDuration: "0:26",
          traits: ["Weise", "Bodenständig", "Echte Erinnerung"],
        },
      ],
    },
    treeSection: {
      badge: "3D-Stammbaum & Der Lebensfaden",
      title: "Damit Kinder und Enkel niemals ihre Wurzeln verlieren.",
      description:
        "Verwandeln Sie Ihre Familiengeschichte in einen lebendigen, interaktiven 3D-Stammbaum mit Fotos, Sprachnachrichten, Briefen und klaren Generationsverbindungen.",
      features: [
        {
          title: "Bis zu 6 Generationen in interaktivem 3D",
          desc: "Navigieren Sie durch Äste, suchen Sie Angehörige sofort und zoomen Sie sanft auf jedes Porträt.",
        },
        {
          title: "Familienkreis & Erinnerungskapseln",
          desc: "Speichern Sie alte Fotos, Rezepte, Audios und Briefe direkt im Profil jedes Familienmitglieds.",
        },
        {
          title: "Schlüsselwächter",
          desc: "Bestimmen Sie offiziell, wer die Kontinuität Ihres Familienvermächtnisses über Generationen hütet.",
        },
      ],
      cta: "Meinen 3D-Stammbaum bauen",
      learnMore: "Details zum 3D-Stammbaum →",
    },
    treePreview: {
      title: "3D-Stammbaum • Der Lebensfaden",
      subtitle: "Tippen Sie auf eine Generation, um Vorfahren & Nachkommen zu sehen",
      generationsBadge: "Bis zu 6 Generationen",
      beforeLabel: "Davor:",
      beforeRootFallback: "Ahnenwurzel",
      afterLabel: "Danach:",
      afterNextFallback: "Kommende Generationen",
      capsulesFooter: "Sprach-, Foto- & Briefkapseln je Mitglied",
      guardianFooter: "Schlüsselwächter",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antonio Silva",
          generation: "1. Gen. • Urgroßvater",
          years: "1928 — 2004",
          role: "Familienwurzel",
          memory:
            "Kam 1951 mit einer kleinen Tischlerei an und baute das Haus, in dem drei Generationen aufwuchsen.",
          capsules: "4 restaurierte Fotos • 1 historischer Brief",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2. Gen. • Großmutter",
          years: "1954 — Heute",
          role: "Aktiver Digital-Avatar",
          memory:
            "Rezeptbuch, 18 aufgenommene Kindheitsgeschichten und persönliche Ratschläge für jedes Enkelkind.",
          capsules: "12 Sprachaufnahmen • Kalibrierter Avatar",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3. Gen. • Inhaber",
          years: "1980 — Heute",
          role: "Wächter des Vermächtnisses",
          memory:
            "Geplante Briefe zum 18. Geburtstag der Tochter, Ratgeber-Videos und verschlüsselter Tresor für seine Frau.",
          capsules: "9 Zukunftsbriefe • Verschlüsselter Tresor",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofia Silva",
          generation: "4. Gen. • Tochter",
          years: "2014 — Heute",
          role: "Erbin des Lebensfadens",
          memory:
            "Wird mit den Stimmen ihrer Großeltern aufwachsen, ihre Herkunft in 3D entdecken und liebevolle Botschaften erhalten.",
          capsules: "Kapsel 18. Geburtstag • Hochzeitskapsel",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Herzlichkeit und praktische Vorsorge vereint",
      title:
        "Alles, was das Herz schützt — und den Frieden Ihrer Familie",
      subtitle:
        "Vom Brief zum Hochzeitstag bis zum sicheren Tresor für Dokumente und Zugänge.",
      pillars: [
        {
          title: "Briefe & Videos für die Zukunft",
          description:
            "Hinterlassen Sie berührende Botschaften zum 18. Geburtstag, zur Hochzeit oder für jeden wichtigen Moment.",
        },
        {
          title: "Sichere Automatische Übergabe",
          description:
            "Unser einfaches Check-in-Verfahren mit doppelter Sicherheitsprüfung verhindert jedes versehentliche Auslösen.",
        },
        {
          title: "Praktische Entlastung für die Familie",
          description:
            "Ordnen Sie Dokumente, Policen, Finanzhinweise und wichtige Zugänge in Ruhe — ohne Bürokratie-Chaos im Ernstfall.",
        },
        {
          title: "Zero-Knowledge-Datenschutz & AES-256",
          description:
            "AES-256 Ende-zu-Ende-Verschlüsselung und optionaler diskreter Taschenrechner-Modus. Nur Sie und Ihre Empfänger haben den Schlüssel.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Einfach, ruhig und unkompliziert",
      title: "So funktioniert es in 3 entspannten Schritten",
      subtitle:
        "In wenigen Minuten eingerichtet — damit Sie leicht und beruhigt weiterleben können.",
      steps: [
        {
          num: "01",
          time: "2 Minuten",
          title: "Geschichte & Stimme sichern",
          desc: "Nehmen Sie Videos auf, schreiben Sie Zukunftsbriefe, erstellen Sie Ihren KI-Avatar und verschlüsseln Sie Dokumente.",
        },
        {
          num: "02",
          time: "2 Minuten",
          title: "3D-Stammbaum & Wächter festlegen",
          desc: "Fügen Sie Ihre Familie im 3D-Stammbaum hinzu und bestimmen Sie genau, wer welche Erinnerung erhält.",
        },
        {
          num: "03",
          time: "Automatisch & sicher",
          title: "Beruhigt leben — wir regeln die Übergabe",
          desc: "Dank einfacher Check-ins und doppelter Prüfung werden Ihre Erinnerungen nur zum richtigen Zeitpunkt übergeben.",
        },
      ],
      videoUnsupported: "Ihr Browser unterstützt keine Videowiedergabe.",
      videoCaption:
        "Sehen Sie in der kurzen Tour, wie einfach der Start Ihres digitalen Vermächtnisses ist.",
    },
    stories: {
      eyebrow: "Welchen Unterschied eine Geste heute morgen macht",
      title: "Was für immer bleibt, wenn Sie sich zum Bewahren entscheiden",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Stimme & Nähe",
          title:
            "„Ich würde alles geben, um am Hochzeitstag den Rat meiner Mutter zu hören.“",
          person: "Amanda, 28 • Tochter",
          body: "Wenn der Abschied plötzlich kommt, schmerzt nicht das Materielle — sondern ein fehlender Brief oder der Klang einer vertrauten Stimme.",
          takeaway:
            "Mit Zukunftsbriefen und Digital-Avatar bleibt Ihre Stimme tröstend nah.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Wurzeln & Generationen",
          title:
            "„Meine Kinder fragen nach dem Urgroßvater und ich weiß keine Antwort.“",
          person: "Carlos, 52 • Vater",
          body: "„Eines Tages erzähle ich dir alles“, sagte sein Vater. Dieser Tag kam nie. Ohne Aufzeichnung verlieren Enkel die Kraft ihrer Wurzeln.",
          takeaway:
            "Im 3D-Stammbaum bleibt jede Generation in Bildern und Stimmen lebendig.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Schutz & Ruhe",
          title:
            "„Er arbeitete sein ganzes Leben für uns, doch niemand wusste, wo etwas lag.“",
          person: "Julia, 34 • Mutter",
          body: "Mitten in der Trauer stehen viele Familien vor gesperrten Konten und unbekannten Policen. 5 Minuten Ordnung heute sind ein großes Zeichen der Liebe.",
          takeaway:
            "Im Digital-Tresor erhält jeder Erbe genau das, was Sie vorgesehen haben.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Großmutter von 5 Enkeln • 68",
          quote:
            "Ich habe meine Kindheitsgeschichten aufgenommen und unseren Stammbaum aufgebaut. Zu wissen, dass meine Enkel meine Stimme hören werden, schenkt mir unbezahlbaren Frieden.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Mutter & Architektin • 34",
          quote:
            "Ich habe Briefe zum 18. Geburtstag meiner Tochter hinterlegt und alle Hausdokumente geordnet — an einem ruhigen Nachmittag, voller Fürsorge.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Unternehmer & Vater • 47",
          quote:
            "Das KI-Interview für meinen Avatar hat sogar meine typischen Sprüche erfasst. Neben Geschäftszugängen bewahre ich 25 Jahre Erfahrung für meine Kinder.",
        },
      ],
    },
    plans: {
      eyebrow: "Unverbindlich starten",
      title: "Transparente Pläne für den Schutz Ihrer Familie",
      subtitle:
        "14 Tage kostenlos testen ohne Kreditkarte. Entscheiden Sie erst danach in Ruhe.",
      items: [
        {
          id: "Teste",
          displayName: "Gratis-Test",
          priceDisplay: "0€",
          periodLabel: "/14 Tage",
          discount: "14 Tage Gratis",
          features: [
            "14 Tage kostenlos ohne Kreditkarte",
            "Digital-Avatar-Studio entdecken",
            "3D-Stammbaum erstellen",
            "Erste Briefe & Erinnerungen sichern",
            "Aktive Inaktivitätsprüfung",
          ],
          ctaLabel: "Kostenlos testen",
          footnote: "Keine Kreditkarte erforderlich",
        },
        {
          id: "Mensal",
          displayName: "Monatlich",
          priceDisplay: "R$24,90",
          periodLabel: "/Monat",
          discount: "Am beliebtesten",
          equivalentNote: "Ca. 4,50 € / Monat",
          features: [
            "14 Tage kostenlos ohne Karte",
            "Digital-Avatar (KI + Biometrische Stimme)",
            "3D-Stammbaum + Der Lebensfaden",
            "Familienkreis & Sprach-/Fotokapseln",
            "Unbegrenzte Erinnerungen, Briefe & Wächter",
            "50 GB AES-256 verschlüsselter Tresor",
            "Automatische Übergabe (Dead Man's Switch)",
            "WhatsApp-Integration & Prioritäts-Support",
          ],
          ctaLabel: "14 Tage kostenlos starten",
          footnote: "Keine Karte im Testzeitraum",
        },
        {
          id: "Anual",
          displayName: "Jährlich",
          priceDisplay: "R$209,30",
          periodLabel: "/Jahr",
          discount: "30% sparen",
          equivalentNote: "Nur ~3,20 € / Monat (R$ 17,44/Monat)",
          features: [
            "Alles aus dem Monatsplan inklusive",
            "100 GB verschlüsselter Speicher",
            "Umgerechnet nur ~3,20 € / Monat",
            "Frühzugang zu neuen KI-Funktionen",
            "Unterstützung bei der Nachlassplanung",
            "Jederzeit mit 1 Klick kündbar",
          ],
          ctaLabel: "Jahresplan wählen",
          footnote: "Jederzeit kündbar • Karte oder PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Häufige Fragen",
      title: "Alles transparent erklärt",
      seeAllLink: "Alle Fragen zu Sicherheit, Datenschutz & Preisen ansehen →",
      items: [
        {
          question:
            "Wie funktioniert das Persönlichkeits- und Stimmklonen des Digital-Avatars?",
          answer:
            "Sie führen ein natürliches Gespräch per Text oder Mikrofon im Avatar-Studio. Dabei füllt die KI 9 Dimensionen — Spitznamen, Humor, Werte und Erinnerungen. Optional klonen Sie mit einer kurzen Sprachprobe Ihre echte Stimme via ElevenLabs.",
        },
        {
          question:
            "Ist der 3D-Stammbaum in derselben Plattform enthalten?",
          answer:
            "Ja! Alles ist vereint: bis zu 6 Generationen in 3D, Zeitleiste (Der Lebensfaden), Foto-/Sprach-/Briefkapseln je Mitglied und Ernennung des Schlüsselwächters.",
        },
        {
          question:
            "Wie wird die Privatsphäre meiner Erinnerungen und Dokumente geschützt?",
          answer:
            "Durch AES-256 Ende-zu-Ende-Verschlüsselung im Zero-Knowledge-Verfahren. Nur Sie und autorisierte Empfänger haben Zugriff, ergänzt um 2FA und optionalen Taschenrechner-Modus.",
        },
        {
          question:
            "Wie verhindert die automatische Übergabe versehentliche Auslösungen?",
          answer:
            "Sie wählen Ihr Check-in-Intervall (7 bis 90 Tage). Bei längerer Inaktivität erfolgen mehrere Warnungen und Sicherheitsbestätigungen vor jeder Freigabe.",
        },
        {
          question:
            "Brauche ich eine Kreditkarte für die 14-tägige Testphase?",
          answer:
            "Nein! Konto kostenlos erstellen und 14 Tage ohne Karte alles ausprobieren.",
        },
        {
          question:
            "Kann ich Inhalte bearbeiten oder jederzeit kündigen?",
          answer:
            "Selbstverständlich. Ergänzen Sie jederzeit neue Briefe, Fotos, Audios oder Familienmitglieder und kündigen Sie bei Bedarf mit einem Klick.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "Das größte Geschenk, das Sie hinterlassen können, liegt in Ihrer Stimme und Ihrer ",
      titleHighlight: "Fürsorge heute.",
      description:
        "Öffnen Sie in unter 5 Minuten Ihren Tresor, pflanzen Sie das erste Porträt in Ihrem 3D-Stammbaum und bewahren Sie Ihre Worte für Ihre Liebsten.",
      cta: "Mein Digitales Vermächtnis gratis starten",
      trustLine:
        "14 Tage kostenlos • Keine Kreditkarte • AES-256 verschlüsselt",
    },
    footer: {
      tagline:
        "Stimmen, Erinnerungen, 3D-Familienwurzeln und Fürsorge für Ihre Liebsten mit Ende-zu-Ende-Sicherheit bewahren.",
      platformHeading: "Plattform & Ratgeber",
      linkAvatar: "Digital-Avatar (Persönlichkeit & Stimme)",
      linkTree: "3D-Stammbaum",
      linkLetters: "Briefe für die Zukunft",
      linkGuides: "Digitales-Erbe-Ratgeber",
      linkFeatures: "Alle Funktionen",
      linkPricing: "Preise & Gratis-Test",
      legalHeading: "Rechtliches",
      linkTerms: "Nutzungsbedingungen",
      linkPrivacy: "Datenschutz",
      linkCookies: "Cookie-Richtlinie",
      linkRefund: "Erstattungsrichtlinie",
      supportHeading: "Support",
      emailLabel: "E-Mail",
      rightsReserved: "Alle Rechte vorbehalten.",
      developedBy: "Entwickelt von Agencia 1Day",
    },
  },

  /* ========================================================================
     ITALIANO (IT / SM / VA)
     ======================================================================== */
  it: {
    meta: {
      title:
        "Minha Herança Digital — Preserva Voci, Ricordi, Avatar Digitale e Albero Genealogico 3D",
      description:
        "Rendi eterni la voce, le storie e l'affetto di chi ami. Crea un Avatar Digitale IA con clonazione vocale, costruisci il tuo Albero Genealogico 3D e proteggi lettere e documenti con consegna automatica. 14 giorni gratis senza carta.",
    },
    header: {
      brandName: "Minha Herança Digital",
      navAvatar: "Avatar Digitale",
      navTree: "Albero 3D",
      navLetters: "Lettere Future",
      navGuides: "Guide",
      navPlans: "Piani",
      navReferral: "Invita e Vinci",
      referralTitle: "Invita un Amico e Guadagna!",
      referralDescBefore:
        "Condividi Minha Herança Digital con chi ami: per ogni nuovo abbonato dal tuo link ottieni ",
      referralDescHighlight: "1 mese gratis",
      referralDescAfter: " sul tuo abbonamento!",
      referralHowTitle: "Come funziona:",
      referralSteps: [
        "Crea il tuo account o accedi a Minha Herança Digital.",
        "Nella dashboard apri la sezione “Invita e Vinci”.",
        "Copia il tuo link personale e invialo ad amici e familiari.",
        "Ottieni 1 mese gratis per ogni nuovo abbonato!",
      ],
      referralLoginCta: "Accedi per Partecipare",
      signIn: "Accedi",
      tryFreeLong: "Prova 14 Giorni Gratis",
      tryFreeShort: "Prova Gratis",
      mobileStartCta: "Inizia 14 Giorni Gratis",
      toggleTheme: "Cambia Tema",
      toggleThemeAria: "Alterna tema chiaro o scuro",
      openMenuAria: "Apri menu",
      languageMenuTitle: "Lingua",
      detectedByIpLabel: "Rilevato da IP",
      autoByIpOption: "Automatico (IP)",
    },
    hero: {
      imageAlt:
        "Famiglia riunita che rappresenta affetto, memoria ed eredità tra generazioni",
      badge: "Eredità Affettiva • Avatar Digitale • Albero Genealogico 3D",
      headlinePrefix: "Un giorno, chi ami darebbe tutto per ",
      headlineHighlight: "ascoltare la tua voce ancora una volta.",
      subtitleBeforeTree: "Preserva le tue storie, i tuoi consigli, il tuo ",
      subtitleTreeStrong: "Albero Genealogico in 3D",
      subtitleBetween: " e persino un ",
      subtitleAvatarStrong:
        "Avatar Digitale con la tua personalità e la tua vera voce",
      subtitleAfter:
        " — proteggendo con sicurezza tutto ciò di cui la tua famiglia ha bisogno per andare avanti in pace.",
      primaryCta: "Inizia 14 Giorni Gratis",
      secondaryCta: "Scopri come funziona",
      trustNoCard: "Nessuna carta di credito",
      trustEncryption: "Crittografia end-to-end AES-256",
      trustFast: "Pronto in meno di 5 minuti",
    },
    facts: {
      eyebrow: "Perché prepararsi oggi è un gesto d'amore",
      title: "Fatti reali che mostrano il valore di preservare la tua eredità",
      subtitle:
        "Non si tratta di paura, ma di cura consapevole per la storia, l'affetto e la serenità di chi ami di più.",
      items: [
        {
          metric: "3 generazioni",
          eyebrow: "Storia Orale e Genealogia",
          title:
            "La memoria di una famiglia svanisce in fretta se non viene custodita",
          description:
            "Le ricerche di storia orale mostrano che, senza registrazione, il timbro della voce, le origini e la saggezza dei nonni quasi scompaiono in appena tre generazioni.",
        },
        {
          metric: "Miliardi",
          eyebrow: "Risorse Dimenticate",
          title:
            "Miliardi restano dormienti in conti, polizze e archivi dimenticati",
          description:
            "I dati delle banche centrali mostrano che gran parte dei beni non reclamati appartiene a persone scomparse le cui famiglie non sapevano dove fossero conti o documenti.",
        },
        {
          metric: "Legame vivo",
          eyebrow: "Psicologia del Lutto",
          title:
            "Ascoltare la voce e leggere le lettere di chi amiamo porta vero conforto",
          description:
            "Studi clinici confermano che preservare audio, video e consigli aiuta figli e familiari nei momenti decisivi — matrimoni, lauree e nascite.",
        },
      ],
    },
    avatarSection: {
      badge: "Avatar Digitale • Clonazione di Personalità e Voce",
      title:
        "Non un robot generico. È il tuo modo di amare, consigliare e parlare.",
      description:
        "Attraverso una conversazione naturale con la nostra IA, custodisci i tuoi modi di dire, il tuo umorismo, le tue storie e persino il timbro autentico della tua voce.",
      features: [
        {
          title: "Intervista fluida in conversazione (Groq AI)",
          desc: "Nessun modulo freddo: parla o scrivi naturalmente mentre l'IA compila dal vivo i 9 pilastri della personalità.",
        },
        {
          title: "Clonazione biometrica della voce reale",
          desc: "Carica un breve campione audio per rendere eterno il tuo timbro vocale con ElevenLabs.",
        },
        {
          title: "Nel Portale e su WhatsApp",
          desc: "I tuoi cari possono dialogare con il tuo Avatar e riscoprire ricordi nel Baule Biografico con pieno rispetto e privacy.",
        },
      ],
      cta: "Crea il Mio Avatar Digitale",
      learnMore: "Scopri come funziona →",
    },
    avatarPreview: {
      studioTitle: "Studio Avatar Digitale",
      traitsBadge: "9/9 Tratti",
      subtitle: "Personalità IA (Groq) + Voce Biometrica (ElevenLabs)",
      channelsBadge: "Portale & WhatsApp",
      playingAudio: "Riproduzione campione vocale...",
      playAudioPrefix: "Ascolta con voce reale",
      interviewMode: "Intervista vocale o testuale",
      scenarios: [
        {
          id: "casamento",
          label: "Il giorno del matrimonio",
          userPrompt:
            "Papà, oggi mi sposo... ho il cuore a mille. Cosa mi diresti adesso?",
          avatarReply:
            "Ehi campionessa, fai un bel respiro e raddrizza le spalle! Ricorda quello che ti dicevo davanti al caffè: il vero amore non è un giorno perfetto, è scegliere di camminare insieme anche sotto la pioggia. Oggi scoppio d'orgoglio per te. Vai e splendi.",
          audioDuration: "0:24",
          traits: ["Affettuoso", "Consigliere", "Soprannome: 'campionessa'"],
        },
        {
          id: "saudade",
          label: "Nostalgia della domenica",
          userPrompt:
            "Mamma, la domenica è troppo silenziosa senza il tuo pranzo. Come si fa quel sugo che riusciva solo a te?",
          avatarReply:
            "Tesoro mio, il segreto non sono mai stati i pomodori costosi! È pazienza a fuoco lento, un buon filo d'olio d'oliva, basilico fresco solo alla fine e un pizzico di zucchero. Metti della bella musica e sentimi lì in cucina con te.",
          audioDuration: "0:29",
          traits: ["Accogliente", "Ricetta di famiglia", "Tono sereno"],
        },
        {
          id: "decisao",
          label: "Scelta difficile",
          userPrompt:
            "Nonno, mi hanno proposto di cambiare città e aprire la mia attività, ma ho paura di sbagliare.",
          avatarReply:
            "Ascoltami bene: la paura ce l'ha ogni persona saggia. Chi non ha paura è imprudente. Fai i conti con calma, metti da parte sei mesi di riserva e vai con coraggio. Io partii con una sola valigia e ce l'ho fatta — e tu sei molto più preparato di me.",
          audioDuration: "0:26",
          traits: ["Saggio", "Concreto", "Memoria autentica"],
        },
      ],
    },
    treeSection: {
      badge: "Albero Genealogico 3D e Il Filo della Vita",
      title: "Perché figli e nipoti non perdano mai le proprie radici.",
      description:
        "Trasforma la storia della tua famiglia in un Albero Genealogico 3D vivo e interattivo. Ogni ritratto custodisce foto, audio, lettere e il legame tra le generazioni.",
      features: [
        {
          title: "Fino a 6 generazioni in 3D interattivo",
          desc: "Esplora i rami, cerca qualsiasi familiare e avvicinati dolcemente a ogni ritratto.",
        },
        {
          title: "Cerchio Familiare e Capsule di Memoria",
          desc: "Allega foto storiche, ricette, registrazioni vocali e lettere direttamente al profilo di ogni caro.",
        },
        {
          title: "Custode della Chiave",
          desc: "Nomina ufficialmente chi custodirà la continuità dell'eredità affettiva della tua famiglia nel tempo.",
        },
      ],
      cta: "Crea il Mio Albero 3D",
      learnMore: "Esplora i dettagli dell'Albero 3D →",
    },
    treePreview: {
      title: "Albero Genealogico 3D • Il Filo della Vita",
      subtitle: "Tocca una generazione per scoprire chi venne prima e dopo",
      generationsBadge: "Fino a 6 generazioni",
      beforeLabel: "Chi venne prima:",
      beforeRootFallback: "Radice Ancestrale",
      afterLabel: "Chi venne dopo:",
      afterNextFallback: "Prossime generazioni",
      capsulesFooter: "Capsule di voce, foto e lettera per familiare",
      guardianFooter: "Custode della Chiave",
      nodes: [
        {
          id: "bisavo",
          initials: "AS",
          name: "Antonio Silva",
          generation: "1ª Gen • Bisnonno",
          years: "1928 — 2004",
          role: "Radice della Famiglia",
          memory:
            "Arrivò nel 1951 con una bottega di falegnameria e costruì la casa dove sono cresciute tre generazioni.",
          capsules: "4 foto restaurate • 1 lettera storica",
          isGuardian: false,
          tone: "from-sky-500/30 to-blue-600/30 border-sky-400/40 text-sky-200",
        },
        {
          id: "avo",
          initials: "CS",
          name: "Clara Silva",
          generation: "2ª Gen • Nonna",
          years: "1954 — Presente",
          role: "Avatar Digitale Attivo",
          memory:
            "Quaderno di ricette, 18 racconti d'infanzia registrati in audio e consigli lasciati a ogni nipote.",
          capsules: "12 audio vocali • Avatar calibrato",
          isGuardian: false,
          tone: "from-emerald-500/30 to-teal-600/30 border-emerald-400/40 text-emerald-200",
        },
        {
          id: "pai",
          initials: "RS",
          name: "Roberto Silva",
          generation: "3ª Gen • Titolare",
          years: "1980 — Presente",
          role: "Custode dell'Eredità",
          memory:
            "Lettere programmate per i 18 anni della figlia, video di consigli e cassaforte protetta per la moglie.",
          capsules: "9 lettere future • Cassaforte cifrata",
          isGuardian: true,
          tone: "from-amber-500/30 to-orange-500/30 border-amber-400/50 text-amber-200",
        },
        {
          id: "filha",
          initials: "SS",
          name: "Sofia Silva",
          generation: "4ª Gen • Figlia",
          years: "2014 — Presente",
          role: "Erede del Filo della Vita",
          memory:
            "Crescerà potendo ascoltare la voce dei nonni, conoscere le sue radici in 3D e ricevere messaggi d'amore in ogni tappa.",
          capsules: "Capsula 18 anni • Capsula Matrimonio",
          isGuardian: false,
          tone: "from-indigo-500/30 to-violet-500/30 border-indigo-400/40 text-indigo-200",
        },
      ],
    },
    vaultSection: {
      eyebrow: "Affetto e cura pratica nello stesso luogo",
      title:
        "Tutto ciò che protegge il cuore — e la serenità della tua famiglia",
      subtitle:
        "Dalla lettera per il matrimonio alla cassaforte sicura con documenti e accessi essenziali.",
      pillars: [
        {
          title: "Lettere e Video per il Futuro",
          description:
            "Programma messaggi emozionanti per i 18 anni di un figlio, il giorno delle nozze o qualsiasi ricorrenza speciale.",
        },
        {
          title: "Consegna Automatica Sicura",
          description:
            "Check-in semplici e doppia verifica con persone di fiducia garantiscono che ogni ricordo arrivi solo al momento giusto.",
        },
        {
          title: "Tutela Pratica per la Famiglia",
          description:
            "Organizza serenamente documenti, polizze, indicazioni finanziarie e accessi importanti evitando burocrazia difficile.",
        },
        {
          title: "Privacy Zero-Knowledge e AES-256",
          description:
            "Crittografia end-to-end AES-256 e modalità discreta calcolatrice opzionale. Solo tu e i destinatari scelti avete la chiave.",
        },
      ],
    },
    howItWorks: {
      eyebrow: "Semplice, sereno e senza burocrazia",
      title: "Come funziona in 3 passi tranquilli",
      subtitle:
        "Configuri tutto al tuo ritmo, in pochi minuti, e vivi leggero sapendo che ciò che conta è al sicuro.",
      steps: [
        {
          num: "01",
          time: "2 minuti",
          title: "Custodisci storia e voce",
          desc: "Registra video, scrivi lettere future, dialoga con l'IA per creare il tuo Avatar Digitale e proteggi i documenti.",
        },
        {
          num: "02",
          time: "2 minuti",
          title: "Crea il tuo Albero e i Custodi",
          desc: "Aggiungi la famiglia nell'Albero Genealogico 3D e scegli con precisione chi riceverà ogni ricordo o documento.",
        },
        {
          num: "03",
          time: "Automatico e sicuro",
          title: "Vivi sereno — alla consegna pensiamo noi",
          desc: "Con check-in semplici e doppia conferma di sicurezza, i tuoi ricordi vengono consegnati con cura solo quando serve.",
        },
      ],
      videoUnsupported: "Il tuo browser non supporta la riproduzione video.",
      videoCaption:
        "Guarda il tour rapido e scopri quanto è semplice iniziare la tua eredità affettiva e digitale.",
    },
    stories: {
      eyebrow: "La differenza che un gesto oggi fa domani",
      title: "Ciò che resta per sempre quando scegli di preservare",
      items: [
        {
          image: "/img/historia-voz.jpg",
          tag: "Voce e Presenza",
          title:
            "“Darei tutto per ascoltare il consiglio di mia madre il giorno del mio matrimonio.”",
          person: "Amanda, 28 anni • Figlia",
          body: "Quando l'addio arriva senza preavviso, ciò che manca di più non sono i beni materiali, ma una lettera custodita o il suono della voce che sapeva sempre cosa dire.",
          takeaway:
            "Con lettere future e Avatar Digitale, la tua voce continua ad abbracciare.",
        },
        {
          image: "/img/historia-raizes.jpg",
          tag: "Radici e Generazioni",
          title:
            "“I miei figli mi chiedono del bisnonno e non so cosa rispondere.”",
          person: "Carlos, 52 anni • Padre",
          body: "“Un giorno ti racconto tutto con calma”, diceva suo padre. Quel giorno non è mai arrivato. Senza memoria, i nipoti crescono senza conoscere la forza delle proprie radici.",
          takeaway:
            "Nell'Albero Genealogico 3D ogni generazione resta viva in foto e voce.",
        },
        {
          image: "/img/historia-cuidado.jpg",
          tag: "Protezione e Pace",
          title:
            "“Ha lavorato una vita per la famiglia, ma nessuno sapeva dove fosse nulla.”",
          person: "Julia, 34 anni • Madre",
          body: "Nel pieno del lutto molte famiglie affrontano conti bloccati e documenti introvabili. Organizzare tutto in 5 minuti oggi è un immenso gesto d'amore.",
          takeaway:
            "Nella Cassaforte Digitale ogni erede riceve esattamente ciò che hai deciso.",
        },
      ],
      notes: [
        {
          initials: "MC",
          name: "Mariana C.",
          context: "Nonna di 5 nipoti • 68 anni",
          quote:
            "Ho registrato le storie della mia infanzia e costruito tutto l'albero familiare. Sapere che i miei nipoti ascolteranno la mia voce da adulti mi dà una pace impagabile.",
        },
        {
          initials: "AP",
          name: "Ana Paula S.",
          context: "Madre e Architetta • 34 anni",
          quote:
            "Ho lasciato lettere per i 18 anni di mia figlia e ordinato i documenti di casa. Fatto in un pomeriggio sereno, solo per prendermi cura di loro.",
        },
        {
          initials: "CE",
          name: "Carlos Eduardo R.",
          context: "Imprenditore e Padre • 47 anni",
          quote:
            "L'intervista IA per il mio Avatar Digitale ha colto persino i miei modi di dire. Oltre agli accessi aziendali, ho lasciato 25 anni di insegnamenti ai miei figli.",
        },
      ],
    },
    plans: {
      eyebrow: "Inizia senza impegno",
      title: "Piani trasparenti per proteggere la tua famiglia",
      subtitle:
        "Prova gratis per 14 giorni senza inserire la carta di credito. Continua solo se ti conquista.",
      items: [
        {
          id: "Teste",
          displayName: "Prova Gratis",
          priceDisplay: "0€",
          periodLabel: "/14 giorni",
          discount: "14 Giorni Gratis",
          features: [
            "14 giorni gratis senza carta",
            "Esplora lo Studio Avatar Digitale",
            "Crea il tuo Albero Genealogico 3D",
            "Custodisci le prime lettere e ricordi",
            "Monitoraggio di inattività attivo",
          ],
          ctaLabel: "Prova Gratis",
          footnote: "Nessuna carta richiesta",
        },
        {
          id: "Mensal",
          displayName: "Mensile",
          priceDisplay: "R$24,90",
          periodLabel: "/mese",
          discount: "Più Scelto",
          equivalentNote: "Circa 4,50 € / mese",
          features: [
            "14 giorni di prova gratis senza carta",
            "Avatar Digitale (IA + Voce Biometrica)",
            "Albero Genealogico 3D + Il Filo della Vita",
            "Cerchio Familiare e Capsule Voce/Foto",
            "Ricordi, lettere e custodi illimitati",
            "50 GB di cassaforte cifrata AES-256",
            "Consegna automatica (Dead Man's Switch)",
            "Integrazione WhatsApp e supporto prioritario",
          ],
          ctaLabel: "Inizia 14 Giorni Gratis",
          footnote: "Nessuna carta durante la prova",
        },
        {
          id: "Anual",
          displayName: "Annuale",
          priceDisplay: "R$209,30",
          periodLabel: "/anno",
          discount: "Risparmia 30%",
          equivalentNote: "Solo ~3,20 € / mese (R$ 17,44/mese)",
          features: [
            "Tutto il piano Mensile incluso",
            "100 GB di spazio cifrato",
            "Equivalente a ~3,20 € / mese",
            "Accesso anticipato alle nuove funzioni IA",
            "Supporto alla pianificazione dell'eredità",
            "Disdici quando vuoi in 1 clic",
          ],
          ctaLabel: "Scegli Piano Annuale",
          footnote: "Disdici quando vuoi • Carta o PIX",
        },
      ],
    },
    faq: {
      eyebrow: "Domande Frequenti",
      title: "Tutto spiegato con totale trasparenza",
      seeAllLink: "Vedi tutte le domande su sicurezza, privacy e piani →",
      items: [
        {
          question:
            "Come funziona la clonazione di personalità e voce dell'Avatar Digitale?",
          answer:
            "Dialoghi naturalmente via testo o microfono con la nostra IA nello Studio Avatar Digitale. La conversazione compila 9 dimensioni reali — soprannomi, umorismo, modi di dire, valori e ricordi. In opzione, un breve audio clona il tuo timbro vocale con ElevenLabs.",
        },
        {
          question:
            "L'Albero Genealogico 3D è incluso nella stessa piattaforma?",
          answer:
            "Sì! Tutto è integrato in Minha Herança Digital: fino a 6 generazioni in 3D interattivo, linea temporale (Il Filo della Vita), capsule foto/voce/lettera e nomina del Custode della Chiave.",
        },
        {
          question:
            "Come garantite la privacy dei miei ricordi e documenti?",
          answer:
            "Utilizziamo crittografia end-to-end AES-256 con architettura Zero-Knowledge. Solo tu e i destinatari autorizzati potete accedere, con 2FA e modalità calcolatrice discreta opzionali.",
        },
        {
          question:
            "Come funziona la consegna automatica senza invii accidentali?",
          answer:
            "Scegli tu l'intervallo di check-in (da 7 a 90 giorni). In caso di inattività prolungata, vengono inviati più avvisi e conferme di sicurezza prima di qualsiasi rilascio.",
        },
        {
          question:
            "Serve la carta di credito per i 14 giorni di prova gratuita?",
          answer:
            "No! Crei il tuo account gratuitamente e provi tutta la piattaforma per 14 giorni senza inserire alcuna carta.",
        },
        {
          question:
            "Posso modificare i ricordi o disdire quando voglio?",
          answer:
            "Certamente. Aggiungi nuove lettere, foto, audio o familiari in qualsiasi momento e disdici con 1 clic se un giorno lo desideri.",
        },
      ],
    },
    finalCta: {
      titlePrefix:
        "Il dono più grande che puoi lasciare sta nella tua voce e nella tua ",
      titleHighlight: "cura oggi.",
      description:
        "In meno di 5 minuti apri la tua cassaforte, aggiungi il primo ritratto al tuo Albero Genealogico 3D e inizi a custodire le tue parole per chi ami.",
      cta: "Prepara la Mia Eredità Digitale Gratis",
      trustLine:
        "14 giorni gratis • Nessuna carta di credito • Privacy cifrata AES-256",
    },
    footer: {
      tagline:
        "Preservare voci, ricordi, radici familiari in 3D e la tutela di chi ami con sicurezza end-to-end.",
      platformHeading: "Piattaforma e Guide",
      linkAvatar: "Avatar Digitale (Personalità e Voce)",
      linkTree: "Albero Genealogico 3D",
      linkLetters: "Lettere per il Futuro",
      linkGuides: "Guide sull'Eredità Digitale",
      linkFeatures: "Tutte le Funzionalità",
      linkPricing: "Piani e Prova Gratis",
      legalHeading: "Legale",
      linkTerms: "Termini di Utilizzo",
      linkPrivacy: "Informativa sulla Privacy",
      linkCookies: "Informativa sui Cookie",
      linkRefund: "Politica di Rimborso",
      supportHeading: "Assistenza",
      emailLabel: "E-mail",
      rightsReserved: "Tutti i diritti riservati.",
      developedBy: "Sviluppato da Agencia 1Day",
    },
  },
};
