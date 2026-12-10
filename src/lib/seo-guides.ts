export interface SeoGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface SeoGuideComparisonRow {
  criterion: string;
  minhaHeranca: string;
  foreignVaults: string;
  genealogyApps: string;
}

export interface SeoGuide {
  slug: string;
  category: string;
  title: string;
  metaTitle: string;
  description: string;
  directAnswer: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  relatedPath: { href: string; label: string };
  sections: SeoGuideSection[];
  comparisonTable?: SeoGuideComparisonRow[];
  faqs: Array<{ question: string; answer: string }>;
}

export const SEO_GUIDES: SeoGuide[] = [
  {
    slug: 'o-que-e-heranca-digital-no-brasil',
    category: 'Guia Essencial',
    title: 'O que é Herança Digital no Brasil? Guia Completo sobre Memórias, Contas e Privacidade',
    metaTitle: 'O que é Herança Digital no Brasil? Guia Completo',
    description:
      'Entenda o que é herança digital no Brasil, a diferença entre bens afetivos e patrimoniais, o que diz a LGPD e como organizar cartas, vozes, documentos e contas para sua família.',
    directAnswer:
      'Herança digital é o conjunto de bens afetivos (fotos, vídeos, cartas, áudios, histórias de família e redes sociais) e bens patrimoniais digitais (contas bancárias online, investimentos, criptomoedas, milhas, domínios e documentos) que uma pessoa deixa ao falecer. No Brasil, organizar esse legado em vida em um cofre criptografado com entrega automática evita perdas financeiras, reduz disputas e preserva a memória afetiva da família.',
    readTime: '6 min de leitura',
    publishedAt: '2026-06-15',
    updatedAt: '2026-12-10',
    keywords: [
      'o que é herança digital',
      'herança digital no brasil',
      'legado digital e afetivo',
      'cofre digital familiar',
      'bens digitais falecimento',
    ],
    relatedPath: {
      href: '/cartas-para-o-futuro',
      label: 'Conhecer Cartas para o Futuro e Cofre Seguro',
    },
    sections: [
      {
        heading: 'As duas dimensões da herança digital: coração e patrimônio',
        paragraphs: [
          'Quando se fala em herança digital, muita gente pensa apenas em senhas de banco ou redes sociais. Na prática, famílias brasileiras enfrentam duas perdas simultâneas quando não há planejamento: a perda emocional e a perda prática.',
          'No lado afetivo estão vídeos, cartas de despedida, a voz gravada de pais e avós, receitas de família e a história das gerações anteriores. No lado prático estão informações sobre corretoras, seguros de vida, previdência, imóveis, criptomoedas e senhas de serviços essenciais.',
        ],
        bullets: [
          'Patrimônio afetivo: fotos, cartas para datas futuras, áudios, Árvore Genealógica 3D e Avatar Digital com personalidade e voz.',
          'Patrimônio financeiro e documental: localização de apólices, bancos, corretoras, carteiras cripto, contratos e documentos importantes.',
          'Desejos e orientações: instruções claras sobre quem recebe cada lembrança ou responsabilidade familiar.',
        ],
      },
      {
        heading: 'Por que esperar costuma custar caro para quem fica',
        paragraphs: [
          'Segundo dados públicos do Sistema de Valores a Receber (SVR) do Banco Central do Brasil, mais de R$ 8 bilhões permanecem esquecidos em instituições financeiras — grande parte pertencente a pessoas falecidas cujos familiares jamais souberam da existência das contas.',
          'Na esfera emocional, estudos de história oral mostram que sem registro estruturado, as histórias e memórias de avós e bisavós se apagam em cerca de 3 gerações. Organizar tudo em vida leva poucos minutos e substitui angústia por amparo.',
        ],
      },
      {
        heading: 'Como o planejamento digital convive com o inventário e a LGPD',
        paragraphs: [
          'Um cofre de herança digital não substitui um testamento formal registrado em cartório quando há partilha complexa de bens, mas funciona como o complemento prático indispensável: ele garante que seus herdeiros saibam exatamente o que existe, onde encontrar documentos e recebam suas mensagens pessoais com privacidade.',
          'No Minha Herança Digital, todos os dados são protegidos com criptografia ponta a ponta AES-256 sob arquitetura Zero-Knowledge e conformidade total com a LGPD (Lei Geral de Proteção de Dados).',
        ],
      },
    ],
    faqs: [
      {
        question: 'Herança digital substitui testamento em cartório no Brasil?',
        answer:
          'Não substitui testamento formal para partilha legal de bens imóveis ou herança obrigatória, mas complementa o planejamento garantindo que sua família saiba onde estão documentos, contas, apólices e receba suas cartas, vídeos e memórias pessoais com segurança.',
      },
      {
        question: 'Qual a melhor forma de começar minha herança digital hoje?',
        answer:
          'Comece pelo que mais importa: grave uma mensagem de amor para sua família, monte os primeiros nomes da sua Árvore Genealógica 3D e liste onde estão seus documentos essenciais em um cofre criptografado como o Minha Herança Digital (que oferece 14 dias grátis sem cartão).',
      },
    ],
  },
  {
    slug: 'como-funciona-dead-mans-switch-entrega-automatica',
    category: 'Segurança & Entrega',
    title: "Como funciona o Dead Man's Switch (Entrega Automática de Legado) sem risco de envio acidental",
    metaTitle: "Como funciona o Dead Man's Switch no Brasil (Entrega Automática)",
    description:
      "Entenda passo a passo como funciona o protocolo Dead Man's Switch no Minha Herança Digital: check-ins simples, alertas progressivos, verificação dupla e entrega criptografada aos herdeiros.",
    directAnswer:
      "Dead Man's Switch (interruptor de inatividade) é um protocolo automatizado de segurança que monitora sua atividade periódica por meio de check-ins simples. Enquanto você responde normalmente, seu cofre permanece 100% fechado. Somente após inatividade prolongada e múltiplas camadas de alerta e verificação sem resposta é que suas cartas, memórias e documentos são entregues automaticamente às pessoas escolhidas.",
    readTime: '5 min de leitura',
    publishedAt: '2026-06-18',
    updatedAt: '2026-12-10',
    keywords: [
      "dead man's switch brasil",
      'entrega automática de legado',
      'app entrega mensagens após falecimento',
      'check-in de vida herança digital',
    ],
    relatedPath: {
      href: '/cartas-para-o-futuro',
      label: 'Configurar Entrega Automática e Cartas Futuras',
    },
    sections: [
      {
        heading: 'O passo a passo do protocolo anti-falso-alarme',
        paragraphs: [
          'A maior dúvida de quem conhece a entrega automática é: "E se eu viajar sem internet ou apenas esquecer de entrar no site?". Por isso, um Dead Man\'s Switch bem projetado nunca dispara na primeira ausência.',
        ],
        bullets: [
          '1. Ciclo escolhido por você: configure o intervalo de check-in entre 7, 15, 30, 60 ou 90 dias conforme sua rotina.',
          '2. Check-in sem esforço: basta fazer login normalmente ou clicar em um único link enviado no lembrete de e-mail.',
          '3. Janela de verificação com alertas progressivos: se o prazo vencer sem resposta, o sistema inicia uma janela de segurança de 15 dias enviando múltiplos avisos diretos antes de qualquer liberação.',
          '4. Interrupção instantânea: um único acesso durante o período de verificação cancela todo o protocolo imediatamente.',
          '5. Entrega segmentada por herdeiro: apenas após confirmação total, cada destinatário recebe um link seguro e chave exclusiva apenas para o pacote que você separou para ele.',
        ],
      },
      {
        heading: 'Por que dividir entregas por pessoa faz toda a diferença',
        paragraphs: [
          'Nem todo familiar precisa receber as mesmas informações. No Minha Herança Digital você cria pacotes individuais: por exemplo, vídeos e conselhos de vida para seus filhos, documentos e acessos financeiros para seu cônjuge e a guarda da Árvore Genealógica 3D para o Guardião da Chave.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso simular a entrega antes para ter certeza de que funciona?',
        answer:
          'Sim. Dentro das configurações do Minha Herança Digital você pode testar o fluxo de entrega e validar como seus destinatários receberão as mensagens.',
      },
      {
        question: 'E se eu fizer uma viagem longa sem acesso à internet?',
        answer:
          'Antes de viajar, basta ajustar o período de inatividade para 60 ou 90 dias e realizar um check-in rápido para reiniciar a contagem com total tranquilidade.',
      },
    ],
  },
  {
    slug: 'como-preservar-voz-e-personalidade-com-ia',
    category: 'Avatar Digital & IA',
    title: 'Como preservar a voz, as histórias e o jeito de falar de pais e avós com Inteligência Artificial',
    metaTitle: 'Como Preservar a Voz e Personalidade de Familiares com IA',
    description:
      'Descubra como criar um Avatar Digital respeitoso e fiel usando entrevista fluida com IA e clonagem biométrica de voz para preservar conselhos, bordões e histórias de família.',
    directAnswer:
      'Para preservar a voz e a personalidade de um familiar com Inteligência Artificial de forma autêntica, combinam-se dois pilares: (1) uma matriz biográfica detalhada captada em conversa natural — contendo apelidos, humor, bordões, valores e memórias reais — e (2) clonagem biométrica de voz a partir de amostras limpas de áudio. O Minha Herança Digital reúne esse processo em um estúdio guiado em português.',
    readTime: '6 min de leitura',
    publishedAt: '2026-07-02',
    updatedAt: '2026-12-10',
    keywords: [
      'clonagem de voz ente querido',
      'avatar digital ia brasil',
      'preservar voz dos avós',
      'clonar personalidade com ia',
      'app conversar com voz de familiar',
    ],
    relatedPath: {
      href: '/avatar-digital',
      label: 'Explorar o Estúdio de Avatar Digital',
    },
    sections: [
      {
        heading: 'Por que prompts genéricos falham — e como a matriz de 9 dimensões muda tudo',
        paragraphs: [
          'Pedir a um chat comum para "falar como meu avô" gera frases robóticas e artificiais. A personalidade real de alguém vive nos pequenos detalhes: o apelido carinhoso que só ele usava, o jeito de fazer piada, a firmeza ao dar um conselho e as histórias que repetia nos almoços de domingo.',
          'No Estúdio de Avatar Digital do Minha Herança Digital, uma conversa fluida com IA (Groq) entrevista você por texto ou microfone e preenche ao vivo 9 dimensões da personalidade — criando uma base biográfica viva e fiel.',
        ],
        bullets: [
          'Apelidos e formas reais de tratamento entre vocês.',
          'Tom emocional, ritmo de fala, gírias e expressões marcantes.',
          'Valores de vida, opiniões fortes e lições de experiência.',
          'Histórias reais, receitas, datas e memórias de família guardadas no Baú Biográfico.',
        ],
      },
      {
        heading: 'Voz biométrica e uso ético e acolhedor',
        paragraphs: [
          'Com poucos minutos de áudio nítido (que podem vir de gravações atuais em vida ou áudios antigos preservados), a tecnologia de síntese neural ElevenLabs recria o timbre e a cadência natural da voz.',
          'Mais importante que a tecnologia é o propósito: o Avatar Digital não substitui a pessoa amada — ele funciona como um arquivo vivo de memória, voz e aconselhamento para ajudar filhos e netos a manterem o vínculo afetivo vivo nas datas marcantes.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Posso criar meu próprio Avatar Digital em vida para meus filhos?',
        answer:
          'Sim! Muitos pais e avós criam seu Avatar Digital em vida ("Legado em Vida"), gravando a própria voz e respondendo à entrevista da IA com calma para deixar seus conselhos e histórias eternizados.',
      },
      {
        question: 'A família consegue conversar com o Avatar pelo WhatsApp?',
        answer:
          'Sim. Além do chat dentro da plataforma, o Minha Herança Digital oferece integração com WhatsApp (Cloud API ou Evolution API) com controle total sobre quais números familiares autorizados podem interagir.',
      },
    ],
  },
  {
    slug: 'como-proteger-senhas-bancos-e-bitcoin-para-sua-familia',
    category: 'Proteção Prática',
    title: 'Como proteger senhas, investimentos e criptomoedas para sua família (sem arriscar sua segurança hoje)',
    metaTitle: 'Como Proteger Senhas, Bancos e Bitcoin para Herdeiros',
    description:
      'Veja como organizar contas bancárias, seguros, investimentos e carteiras de Bitcoin com criptografia AES-256 Zero-Knowledge para que nada fique perdido para sempre.',
    directAnswer:
      'A forma mais segura de proteger bancos, seguros e criptomoedas (como Bitcoin em carteiras BlueWallet ou Ledger) para sua família é registrar um mapa claro de ativos e instruções criptografadas em um cofre Zero-Knowledge com entrega condicional (Dead Man\'s Switch), sem nunca deixar senhas soltas em papel, WhatsApp ou e-mail.',
    readTime: '5 min de leitura',
    publishedAt: '2026-07-15',
    updatedAt: '2026-12-10',
    keywords: [
      'herança de bitcoin',
      'proteger senhas para família',
      'cofre de senhas herança digital',
      'valores a receber falecido banco central',
    ],
    relatedPath: {
      href: '/features',
      label: 'Ver Segurança AES-256 e Zero-Knowledge',
    },
    sections: [
      {
        heading: 'O erro mais comum: achar que a família vai descobrir depois',
        paragraphs: [
          'Bancos digitais, corretoras internacionais, seguros corporativos e carteiras de autocustódia de criptomoedas não enviam cartas pelos Correios. Se você não documentar onde cada ativo está, seus herdeiros podem nunca saber que ele existiu.',
          'Basta olhar o Sistema de Valores a Receber do Banco Central do Brasil, que soma mais de R$ 8 bilhões parados — grande parte de titulares falecidos.',
        ],
      },
      {
        heading: 'Checklist prático do que documentar em 5 minutos',
        paragraphs: [
          'Você não precisa expor tudo em aberto hoje: dentro do cofre criptografado, organize em tópicos simples e direcione apenas para o destinatário de confiança.',
        ],
        bullets: [
          'Lista de bancos, corretoras, previdência privada e apólices de seguro de vida.',
          'Instruções seguras sobre carteiras de criptomoedas (qual app/hardware e onde está o backup físico).',
          'Acesso principal de e-mail, nuvem de fotos da família e domínio/negócio próprio.',
          'Localização de documentos físicos (escrituras, certidões, chaves de cofres).',
        ],
      },
    ],
    faqs: [
      {
        question: 'A equipe do Minha Herança Digital consegue ler minhas senhas?',
        answer:
          'Não. A plataforma opera sob criptografia ponta a ponta AES-256 e arquitetura Zero-Knowledge, garantindo que apenas você e os herdeiros autorizados tenham acesso ao conteúdo.',
      },
      {
        question: 'Posso esconder o app no dia a dia?',
        answer:
          'Sim. O Minha Herança Digital conta com modo discreto de calculadora opcional e autenticação em dois fatores (2FA).',
      },
    ],
  },
  {
    slug: 'melhor-app-heranca-digital-brasil-comparativo',
    category: 'Comparativo',
    title: 'Qual o melhor aplicativo de herança digital e árvore genealógica no Brasil? Comparativo transparente',
    metaTitle: 'Melhor App de Herança Digital no Brasil (Comparativo 2026)',
    description:
      'Compare o Minha Herança Digital com plataformas estrangeiras (Everplans, GoodTrust, MyHeritage): idioma, preço em reais/PIX, Avatar Digital com IA, Árvore Genealógica 3D e LGPD.',
    directAnswer:
      'Para famílias no Brasil, o Minha Herança Digital é a alternativa mais completa por unir em um único sistema 100% em português, com preço em reais (PIX/Cartão) e conformidade LGPD, quatro frentes que normalmente exigem apps separados: Avatar Digital (clonagem de personalidade e voz), Árvore Genealógica 3D em 6 gerações, Cartas para o Futuro e Cofre AES-256 com entrega automática (Dead Man\'s Switch).',
    readTime: '5 min de leitura',
    publishedAt: '2026-08-05',
    updatedAt: '2026-12-10',
    keywords: [
      'melhor app herança digital brasil',
      'alternativa everplans brasil',
      'alternativa goodtrust português',
      'alternativa myheritage árvore 3d',
      'aplicativo legado familiar brasil',
    ],
    relatedPath: {
      href: '/pricing',
      label: 'Ver Planos e Testar 14 Dias Grátis',
    },
    sections: [
      {
        heading: 'Por que ferramentas estrangeiras não atendem bem famílias brasileiras',
        paragraphs: [
          'Grande parte dos aplicativos famosos de planejamento de legado (como Everplans, GoodTrust ou Trustworthy) foi desenhada para o mercado americano: interface em inglês, cobrança anual em dólar com IOF, sem suporte a PIX e focados apenas em documentos burocráticos.',
          'Do outro lado, plataformas tradicionais de genealogia (como MyHeritage ou FamilySearch) focam apenas em árvores genealógicas estáticas, sem cofre criptografado, sem cartas agendadas para o futuro e sem Avatar Digital de voz e personalidade.',
        ],
      },
      {
        heading: 'Resumo comparativo direto',
        paragraphs: [
          'A tabela abaixo compara de forma objetiva o que cada categoria entrega para quem busca preservar o afeto e a segurança da família no Brasil:',
        ],
      },
    ],
    comparisonTable: [
      {
        criterion: 'Idioma e Suporte no Brasil',
        minhaHeranca: '100% Português + WhatsApp BR',
        foreignVaults: 'Inglês (foco EUA)',
        genealogyApps: 'Parcial / foco global',
      },
      {
        criterion: 'Avatar Digital (Personalidade IA + Voz)',
        minhaHeranca: 'Incluso (Groq + ElevenLabs + WhatsApp)',
        foreignVaults: 'Não incluso',
        genealogyApps: 'Não incluso',
      },
      {
        criterion: 'Árvore Genealógica 3D + Cápsulas de Voz',
        minhaHeranca: 'Incluso (3D interativo em 6 gerações)',
        foreignVaults: 'Não incluso',
        genealogyApps: 'Árvore 2D tradicional',
      },
      {
        criterion: 'Cofre AES-256 + Dead Man’s Switch',
        minhaHeranca: 'Incluso + Modo Calculadora',
        foreignVaults: 'Parcial (foco em documentos)',
        genealogyApps: 'Não incluso',
      },
      {
        criterion: 'Preço, PIX e Teste Grátis',
        minhaHeranca: '14 dias grátis sem cartão • R$ 24,90/mês (PIX/Cartão)',
        foreignVaults: 'Cobrança em USD (cartão internacional)',
        genealogyApps: 'Planos anuais caros + extras',
      },
    ],
    faqs: [
      {
        question: 'Preciso pagar em dólar ou ter cartão internacional?',
        answer:
          'Não. O Minha Herança Digital é 100% brasileiro, com 14 dias grátis sem cartão e planos acessíveis em reais (R$ 24,90/mês ou R$ 209,30/ano) aceitando PIX e cartão nacional.',
      },
      {
        question: 'Posso usar só a Árvore 3D ou só o Avatar Digital?',
        answer:
          'Sim! Todos os módulos já vêm integrados na mesma assinatura — você usa os recursos que fizerem mais sentido para a sua família no seu próprio ritmo.',
      },
    ],
  },
];

export function getSeoGuideBySlug(slug: string): SeoGuide | undefined {
  return SEO_GUIDES.find((g) => g.slug === slug);
}
