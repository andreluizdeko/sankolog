// ============================================================
// CONTEÚDO — SANKOLOG
// ============================================================
// Altere apenas os valores entre aspas.
// Não remova as aspas nem o ponto e vírgula no final da linha.
//
// Para textos longos, mantenha tudo dentro das aspas.
// { } são usados para organizar seções.
// [ ] são usados para listas de itens.
// ============================================================

const CONTEUDO = {

  // ============================================================
  // NAVEGAÇÃO
  // ============================================================

  nav: {
    cta: "Solicitar Orçamento",
    links: [
      { href: "#hero",         text: "Início" },
      { href: "#servicos",     text: "Serviços" },
      { href: "#frota",        text: "Frota" },
      { href: "#diferenciais", text: "Diferenciais" },
      { href: "#contato",      text: "Contato" }
    ]
  },

  // ============================================================
  // HERO
  // ============================================================

  hero: {
    title: "Soluções logísticas para empresas que não podem parar.",
    subtitle: "Agilidade, segurança e previsibilidade operacional em todo o Brasil. Fale com quem entende de logística B2B.",
    cta_primary: "Solicitar Orçamento",
    cta_secondary: "Falar com Consultor"
  },

  // ============================================================
  // QUEM SOMOS
  // ============================================================

  sobre: {
    title: "Mais que transporte. Parceria logística.",
    texto: [
      "A SankoLog nasceu para resolver o problema que toda empresa enfrenta: fazer a carga chegar no prazo, todos os dias, sem estresse.",
      "Especialistas em logística B2B, atendemos indústrias e distribuidores que precisam de previsibilidade, controle e comunicação transparente em cada etapa da operação.",
      "Não terceirizamos seu problema. Assumimos ele."
    ],
    numeros: [
      { valor: 12,  label: "anos de mercado" },
      { valor: 500, label: "empresas atendidas" },
      { valor: 15000, label: "entregas realizadas" }
    ]
  },

  // ============================================================
  // DORES
  // ============================================================

  dores: {
    title: "Os desafios que travam sua operação",
    subtitle: "Reconhece algum desses problemas?",
    cards: [
      {
        icon: "&#10060;",
        title: "Atrasos que geram prejuízo",
        text: "O cliente perde vendas, a operação para e o prejuízo acumula. Um dia parado custa caro."
      },
      {
        icon: "&#10060;",
        title: "Falta de controle das entregas",
        text: "Você não sabe onde está a carga, o motorista não atende e o cliente final cobra. Informação que não chega vira estresse."
      },
      {
        icon: "&#10060;",
        title: "Transportadoras que não respondem",
        text: "Abre chamado, ninguém responde. O problema se arrasta e a confiança desaparece."
      },
      {
        icon: "&#10060;",
        title: "Falta de flexibilidade operacional",
        text: "Sua demanda aumenta, o fornecedor não acompanha. Você perde oportunidades por falta de capacidade logística."
      },
      {
        icon: "&#10060;",
        title: "Risco de multas e falhas logísticas",
        text: "Carga extraviada, avariada ou entregue fora do prazo. Fora da especificação é fora do bolso."
      }
    ]
  },

  // ============================================================
  // SOLUÇÃO
  // ============================================================

  solucao: {
    title: "A resposta certa para cada desafio",
    subtitle: "A SankoLog não entrega apenas cargas. Entrega previsibilidade.",
    cta: "Quero uma solução para minha operação",
    items: [
      {
        numero: "01",
        title: "Controle e previsibilidade",
        text: "Você sabe onde está cada carga, em tempo real, sem precisar caçar informação."
      },
      {
        numero: "02",
        title: "Comunicação direta",
        text: "Sem chatbot. Sem protocolo. Você fala com quem resolve, rápido."
      },
      {
        numero: "03",
        title: "Rastreamento de cargas",
        text: "Monitoramento do início ao fim. Se acontecer algo, você sabe antes do problema virar crise."
      },
      {
        numero: "04",
        title: "Planejamento logístico",
        text: "A gente estuda sua operação e desenha a rota ideal. Não é frete genérico, é solução sob medida."
      },
      {
        numero: "05",
        title: "Flexibilidade operacional",
        text: "Precisa aumentar volume? Reduzir? Operação sazonal? A SankoLog se adapta ao seu negócio."
      }
    ]
  },

  // ============================================================
  // SERVIÇOS
  // ============================================================

  servicos: {
    title: "Soluções que se adaptam ao seu negócio",
    subtitle: "Do fracionado ao dedicado. Da indústria ao distribuidor. A SankoLog tem a frota e a estrutura certa para sua demanda.",
    badge: "🚀 Expansão logística em andamento — Em breve: soluções completas de armazenagem e operação.",
    cards: [
      {
        img: "imagens/servicos/fracionado.webp",
        title: "Transporte Fracionado",
        text: "Ideal para indústrias e distribuidores que precisam entregar cargas menores com a mesma confiabilidade de uma operação dedicada.",
        tags: ["Consolidação inteligente", "Rastreamento total", "Cobertura nacional"]
      },
      {
        img: "imagens/servicos/dedicado.webp",
        title: "Fretes Dedicados",
        text: "Operações programadas, sob demanda, com veículos exclusivos para sua operação. Previsibilidade de horário, rota e custo.",
        tags: ["Veículo dedicado", "Motorista fixo", "Prioridade na operação"]
      },
      {
        img: "imagens/servicos/empresas.webp",
        title: "Transporte para Empresas",
        text: "Flexibilidade operacional para diferentes segmentos. Atendemos indústria alimentícia, construção civil, autopeças, e-commerce e mais.",
        tags: ["Solução sob medida", "Adaptação sazonal", "Suporte direto"]
      }
    ]
  },

  // ============================================================
  // FROTA
  // ============================================================

  frota: {
    title: "Frota diversificada para qualquer demanda",
    subtitle: "Da entrega urbana à operação de grande porte. Temos o veículo certo para sua carga.",
    footer: "Atendemos desde pequenas entregas até operações logísticas de grande porte em todo o Brasil.",
    items: [
      { img: "imagens/frota/van.webp",        label: "Vans / Fiorino",   desc: "Entregas urbanas, pequenos volumes, última milha" },
      { img: "imagens/frota/sider.webp",       label: "3/4 e Sider",     desc: "Cargas médias, distribuição regional" },
      { img: "imagens/frota/truck.webp",       label: "Truck",           desc: "Operações de médio porte, longa distância" },
      { img: "imagens/frota/carreta.webp",     label: "Carreta",         desc: "Grande volume, transporte pesado" },
      { img: "imagens/frota/basculante.webp",  label: "Basculantes",     desc: "Entregas a granel, entulho, materiais" },
      { img: "imagens/frota/container.webp",   label: "Container",       desc: "Logística internacional, cargas conteinerizadas" }
    ]
  },

  // ============================================================
  // DIFERENCIAIS
  // ============================================================

  diferenciais: {
    title: "Por que centenas de empresas escolhem a SankoLog",
    items: [
      { title: "Compromisso com prazos",        text: "Se aceitamos o frete, entregamos no prazo combinado. Não existe \"tentativa de entrega\"." },
      { title: "Comunicação rápida",            text: "WhatsApp respondido por gente de verdade. Sem robô, sem espera." },
      { title: "Rastreamento de cargas",         text: "Acompanhamento em tempo real do início ao fim da operação." },
      { title: "Flexibilidade operacional",     text: "Crescemos junto com sua demanda. Não deixamos você na mão na alta temporada." },
      { title: "Atendimento próximo",           text: "Você tem um contato direto na SankoLog, não um 0800 anônimo." },
      { title: "Foco em resolver problemas",    text: "Se algo sai do esperado, a gente resolve. Não empurra com a barriga." }
    ]
  },

  // ============================================================
  // PILARES
  // ============================================================

  pilares: {
    title: "Mais do que transportar cargas. Trabalhamos para manter sua operação em movimento.",
    cards: [
      {
        icon: "imagens/icones/seguranca.svg",
        title: "Segurança Operacional",
        text: "Processos organizados e acompanhamento das cargas para garantir mais segurança, previsibilidade e confiança em cada entrega. Sua carga segurada do início ao fim."
      },
      {
        icon: "imagens/icones/comunicacao.svg",
        title: "Agilidade & Comunicação",
        text: "Atendimento rápido, suporte próximo e comunicação clara durante toda a operação logística. Quando você precisa de resposta, ela vem. Na hora."
      },
      {
        icon: "imagens/icones/parceria.svg",
        title: "Parceria Estratégica",
        text: "Mais do que um fornecedor, atuamos como parceiros da sua operação. Buscamos soluções eficientes para cada necessidade porque o seu negócio é o nosso negócio."
      }
    ]
  },

  // ============================================================
  // CTA FINAL
  // ============================================================

  cta_final: {
    title: "Vamos fechar negócio?",
    subtitle: "Eficiência logística para operações que não podem parar. Movemos cargas com responsabilidade para impulsionar seu negócio.",
    local: "Curitiba — PR",
    cobertura: "Atendimento em todo o Brasil",
    cta_whatsapp: "💬 FALAR NO WHATSAPP",
    cta_email: "📧 Enviar E-mail"
  },

  // ============================================================
  // FOOTER
  // ============================================================

  footer: {
    descricao: "Soluções logísticas para empresas que não podem parar.",
    copyright: "\u00A9 {ano} SankoLog. Todos os direitos reservados.",
    colunas: [
      {
        title: "Institucional",
        links: [
          { href: "#hero",         text: "Início" },
          { href: "#sobre",        text: "Quem Somos" },
          { href: "#diferenciais", text: "Diferenciais" }
        ]
      },
      {
        title: "Serviços",
        links: [
          { href: "#servicos", text: "Transporte Fracionado" },
          { href: "#servicos", text: "Fretes Dedicados" },
          { href: "#servicos", text: "Transporte para Empresas" }
        ]
      },
      {
        title: "Contato",
        links: [
          { href: "mailto:negocios@sankolog.com.br", text: "negocios@sankolog.com.br" },
          { href: "tel:+5541995797212",              text: "(41) 99579-7212" },
          { href: "#contato",                        text: "📍 Curitiba — PR" }
        ]
      }
    ]
  },

  // ============================================================
  // SEO
  // ============================================================

  seo: {
    meta_descricao: "SankoLog — Soluções logísticas para empresas que não podem parar. Transporte fracionado, fretes dedicados e operações sob demanda em todo o Brasil.",
    og_title: "SankoLog — Soluções Logísticas para Empresas",
    og_descricao: "Soluções logísticas para empresas que não podem parar. Agilidade, segurança e previsibilidade operacional em todo o Brasil."
  }

};
