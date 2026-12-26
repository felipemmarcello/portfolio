import type { SiteDictionary } from './types';

export const pt: SiteDictionary = {
  locale: 'pt-br',
  htmlLang: 'pt-BR',
  dateLocale: 'pt-BR',
  meta: {
    home: {
      title: 'Felipe Moraes — Engenharia da Computação, Software & Hardware',
      description:
        'Portfólio técnico de Felipe Moraes, Engenheiro da Computação (UniFacens, 2024). Desenvolvimento de software, análise de dados, infraestrutura de redes e manutenção de hardware em Sorocaba/SP.',
    },
    projects: {
      title: 'Projetos & GitHub — Felipe Moraes',
      description:
        'Repositórios públicos de Felipe Moraes sincronizados com o GitHub via Cloudflare Worker em Rust, com distribuição real de linguagens de programação.',
    },
    hardware: {
      title: 'Manutenção de Hardware — Felipe Moraes (Sorocaba/SP)',
      description:
        'Serviços técnicos de bancada em Sorocaba/SP: troca de pasta térmica, limpeza geral preventiva/corretiva, instalação de novas peças, upgrades e diagnóstico.',
    },
    experience: {
      title: 'Trajetória & Competências — Felipe Moraes',
      description:
        'Experiência profissional na Toyota Ramires Motors e Yees!, graduação em Engenharia da Computação pela UniFacens e matriz de competências técnicas.',
    },
  },
  nav: {
    skipToContent: 'Pular para o conteúdo principal',
    primaryLabel: 'Navegação principal',
    openMenu: 'Menu',
    closeMenu: 'Fechar',
    switchLangLabel: 'Alternar para inglês',
    items: {
      home: { index: '01', label: 'Início' },
      projects: { index: '02', label: 'Projetos' },
      hardware: { index: '03', label: 'Hardware' },
      experience: { index: '04', label: 'Trajetória' },
    },
  },
  home: {
    kicker: 'Engenharia da Computação · UniFacens 2024',
    headline: 'Software, dados, infraestrutura e manutenção de hardware.',
    lead: 'Sou Felipe Moraes, formado em Engenharia da Computação pela UniFacens em 2024 e com quase 4 anos de atuação em T.I. em Sorocaba/SP. Trabalho entre desenvolvimento de software, análise de dados (Power BI, ETL), redes corporativas e bancada técnica de hardware.',
    ctaProjects: 'Ver projetos no GitHub',
    ctaHardware: 'Manutenção de hardware',
    specTitle: 'Folha de Especificação',
    specCode: 'REV 2026.1',
    specs: [
      { label: 'Nome', value: 'Felipe Moraes Marcello' },
      { label: 'Formação', value: 'Engenharia da Computação — UniFacens (2020–2024)' },
      { label: 'Atuação Atual', value: 'Analista de Suporte de T.I. Jr. · Toyota Ramires Motors' },
      { label: 'Base', value: 'Sorocaba, São Paulo — Brasil' },
      { label: 'Frentes', value: 'Software · Dados/BI · Redes/ERP · Hardware' },
      { label: 'Idiomas', value: 'Português (nativo) · Inglês (intermediário)' },
    ],
    featuredKicker: '01 // Repositórios em Destaque',
    featuredTitle: 'Projetos conectados ao GitHub',
    featuredLead:
      'Catálogo sincronizado por uma API de borda escrita em Rust no Cloudflare Workers, exibindo a composição real de linguagens de cada repositório público.',
    viewAllProjects: 'Abrir catálogo completo de projetos',
    hardwareKicker: '02 // Bancada Técnica · Sorocaba/SP',
    hardwareTitle: 'Manutenção preventiva, corretiva e upgrades de hardware',
    hardwareLead:
      'Além do software, realizo manutenção cuidadosa em desktops e notebooks: troca de pasta térmica, limpeza interna completa, instalação de novas peças e testes de estabilidade.',
    viewHardwarePage: 'Consultar especificações e orçamento de hardware',
    careerKicker: '03 // Experiência Comprovada',
    careerTitle: 'Trajetória em T.I. e Engenharia',
    careerLead:
      'Evolução contínua desde suporte e gestão de ativos até análise de dados, automação em Python, sistemas ERP e infraestrutura de redes corporativas.',
    viewExperiencePage: 'Ver trajetória completa e competências',
  },
  projects: {
    kicker: '02 // Repositórios Públicos',
    title: 'Projetos & Linguagens',
    lead: 'Projetos públicos vinculados à conta felipemmarcello no GitHub, incluindo o código-fonte aberto deste próprio portfólio. As porcentagens de linguagem são agregadas em tempo real pelo Worker Rust.',
    filterLabel: 'Filtrar projetos por linguagem',
    filterAll: 'Todas',
    statusSyncing: 'Sincronizando GitHub via Rust Worker…',
    statusLive: 'GitHub ao vivo · Rust Edge API',
    statusFallback: 'Snapshot local verificado',
    featuredBadge: 'Destaque',
    openRepo: 'Código no GitHub',
    openDemo: 'Acessar site',
    updatedLabel: 'Atualizado',
    starsLabel: 'estrelas',
    countAnnouncement: (shown, total, filter) =>
      `Exibindo ${shown} de ${total} projetos (filtro: ${filter}).`,
    emptyFilter: 'Nenhum projeto corresponde ao filtro selecionado.',
    githubProfileCta: 'Ver perfil completo no GitHub',
  },
  hardware: {
    kicker: '03 // Serviço Técnico de Bancada',
    title: 'Manutenção de Hardware',
    lead: 'Atendimento técnico em desktops e notebooks com procedimentos padronizados de bancada, peças verificadas e validação térmica antes da entrega.',
    serviceAreaBadge: 'Atendimento em Sorocaba / SP e região',
    services: [
      {
        code: 'HW-01',
        title: 'Troca de Pasta Térmica',
        summary:
          'Remoção do composto ressecado e reaplicação técnica de pasta térmica de alta condutividade para reduzir temperaturas e ruído.',
        checklist: [
          'Limpeza de die e dissipador com álcool isopropílico',
          'Aplicação controlada em CPU, GPU e notebooks',
          'Inspeção de thermal pads e fixação do cooler',
          'Medição de temperatura em repouso e sob carga',
        ],
        target: 'Desktops, workstations e notebooks',
      },
      {
        code: 'HW-02',
        title: 'Limpeza Geral Preventiva',
        summary:
          'Desmontagem criteriosa para remoção de poeira acumulada em dissipadores, ventoinhas e filtros, recuperando o fluxo de ar.',
        checklist: [
          'Limpeza de aletas de dissipadores, fans e filtros',
          'Remoção de poeira interna sem descarga estática',
          'Organização de cabos (cable management) no gabinete',
          'Inspeção visual de conectores e ventoinhas',
        ],
        target: 'Manutenção periódica a cada 6–12 meses',
      },
      {
        code: 'HW-03',
        title: 'Instalação de Novas Peças & Upgrades',
        summary:
          'Instalação física, verificação de compatibilidade e configuração de novos componentes ou montagem completa do zero.',
        checklist: [
          'SSD NVMe / SATA, memória RAM (perfil XMP/DOCP)',
          'Placa de vídeo (GPU), processador (CPU) e fonte (PSU)',
          'Air cooler, water cooler e ventoinhas de gabinete',
          'Clonagem ou instalação limpa de sistema e drivers',
        ],
        target: 'Upgrades pontuais ou montagem completa',
      },
      {
        code: 'HW-04',
        title: 'Diagnóstico & Estabilidade',
        summary:
          'Investigação de travamentos, superaquecimento, tela azul ou falha de inicialização com testes isolados por componente.',
        checklist: [
          'Análise térmica de CPU/GPU sob estresse controlado',
          'Testes de saúde de SSD/HD e integridade de memória RAM',
          'Ajuste e atualização de BIOS / UEFI quando aplicável',
          'Relatório direto do problema encontrado e opções de reparo',
        ],
        target: 'Máquinas lentas, instáveis ou sem vídeo',
      },
    ],
    checklistHeading: 'Procedimentos de bancada',
    targetLabel: 'Indicação',
    processKicker: 'Fluxo de Atendimento',
    processTitle: 'Como funciona na prática',
    processSteps: [
      {
        step: '01',
        title: 'Triagem inicial',
        detail: 'Você informa o modelo do equipamento, sintoma ou peças que pretende instalar pelo WhatsApp ou e-mail.',
      },
      {
        step: '02',
        title: 'Avaliação e orçamento',
        detail: 'Alinhamos compatibilidade, prazo e valor transparente antes de qualquer intervenção na máquina.',
      },
      {
        step: '03',
        title: 'Execução em bancada',
        detail: 'Limpeza, troca de pasta ou instalação das peças seguindo cuidados antiestáticos e acabamento limpo.',
      },
      {
        step: '04',
        title: 'Validação e entrega',
        detail: 'Testes de temperatura, reconhecimento de hardware e estabilidade antes de liberar o equipamento.',
      },
    ],
    ctaTitle: 'Precisa revisar ou atualizar sua máquina?',
    ctaLead:
      'Envie uma mensagem direta descrevendo o equipamento e o serviço desejado (troca de pasta térmica, limpeza ou upgrade).',
    whatsappButton: 'Pedir orçamento no WhatsApp',
    emailButton: 'Enviar por e-mail',
    copyEmailButton: 'Copiar e-mail',
    whatsappPrefill:
      'Olá Felipe! Vim pelo seu portfólio e gostaria de conversar sobre manutenção de hardware.',
    emailSubject: 'Orçamento de manutenção de hardware',
  },
  experience: {
    kicker: '04 // Currículo Técnico',
    title: 'Trajetória & Competências',
    lead: 'Experiência profissional consolidada em ambiente corporativo de T.I., graduação em Engenharia da Computação pela UniFacens e base técnica multidisciplinar.',
    workKicker: 'Experiência Profissional',
    workTitle: 'Atuação em empresas',
    companies: [
      {
        company: 'Toyota Ramires Motors',
        totalSpan: 'ago. 2023 – o momento',
        location: 'Sorocaba, SP · Presencial',
        roles: [
          {
            title: 'Analista de Suporte de T.I. Junior',
            employmentType: 'Tempo integral',
            period: 'out. 2024 – o momento',
            location: 'Sorocaba, SP',
            summary:
              'Atuação transversal em análise de dados, desenvolvimento de soluções internas, sustentação de ERP, redes corporativas e hardware.',
            focusAreas: [
              'Análise de Dados (Power BI, ETL)',
              'Desenvolvimento de Sistemas',
              'Python (Scripts e Aplicações Desktop)',
              'ERP',
              'Redes (Firewall, Wi-Fi, VPN)',
              'Windows Azure',
              'Gerenciamento de Ativos e Usuários',
              'Hardware',
            ],
          },
          {
            title: 'Estagiário de T.I.',
            employmentType: 'Estágio',
            period: 'ago. 2023 – out. 2024',
            location: 'Sorocaba, SP',
            summary:
              'Base prática em BI, automação de rotinas, suporte técnico de infraestrutura, servidores Linux e manutenção de estações.',
            focusAreas: [
              'Análise de Dados (BI)',
              'Scripts e Automação de Planilhas',
              'ERP',
              'Redes (Firewall, Wi-Fi)',
              'Servidor Linux',
              'Suporte Técnico & Configuração de Softwares',
              'Gerenciamento de Ativos e Usuários',
              'Manutenção de Máquinas',
            ],
          },
        ],
      },
      {
        company: 'Yees!',
        totalSpan: 'jul. 2022 – ago. 2023 · 1 ano 2 meses',
        location: 'Sorocaba, SP',
        roles: [
          {
            title: 'Estagiário de T.I.',
            employmentType: 'Estágio',
            period: 'jul. 2022 – ago. 2023',
            location: 'Sorocaba, SP',
            summary:
              'Atendimento técnico a usuários internos, controle de inventário de equipamentos e administração de acessos.',
            focusAreas: ['Suporte Técnico', 'Gerenciamento de Usuários e Ativos', 'Análise de Sistemas'],
          },
        ],
      },
    ],
    educationKicker: 'Formação Acadêmica',
    educationTitle: 'Graduação',
    education: [
      {
        institution: 'Centro Universitário Facens (UniFacens)',
        degree: 'Bacharelado em Engenharia da Computação',
        period: 'fev. 2020 – dez. 2024',
        location: 'Sorocaba, SP',
        notes:
          'Formação abrangendo algoritmos, sistemas computacionais, banco de dados, redes, estatística, engenharia de software e hardware.',
      },
    ],
    skillsKicker: 'Matriz de Competências',
    skillsTitle: 'Domínios técnicos',
    skillsLead:
      'Competências organizadas por área real de atuação — sem barras percentuais artificiais.',
    skillGroups: [
      {
        code: 'DOM-01',
        title: 'Dados & Business Intelligence',
        items: [
          { label: 'Microsoft Power BI' },
          { label: 'ETL (Extração, Transformação e Carga)' },
          { label: 'Bancos de Dados Relacionais / SQL', iconKey: 'sql' },
          { label: 'Dashboards & Analítica' },
          { label: 'Estatística & Microsoft Excel' },
        ],
      },
      {
        code: 'DOM-02',
        title: 'Desenvolvimento & Automação',
        items: [
          { label: 'Python (Scripts & Desktop)', iconKey: 'python' },
          { label: 'JavaScript / TypeScript', iconKey: 'typescript' },
          { label: 'Rust (Cloudflare Workers / WASM)', iconKey: 'rust' },
          { label: 'Java / Spring Boot', iconKey: 'java' },
          { label: 'Astro / HTML / CSS', iconKey: 'astro' },
          { label: 'Análise de Sistemas & ERP' },
        ],
      },
      {
        code: 'DOM-03',
        title: 'Infraestrutura & Redes',
        items: [
          { label: 'Firewalls, Wi-Fi & VPN' },
          { label: 'Windows Azure' },
          { label: 'Servidor Linux', iconKey: 'shell' },
          { label: 'Gerenciamento de Ativos e Usuários' },
          { label: 'Antivírus & Documentação Técnica' },
        ],
      },
      {
        code: 'DOM-04',
        title: 'Hardware & Bancada',
        items: [
          { label: 'Troca de Pasta Térmica' },
          { label: 'Limpeza Preventiva & Corretiva' },
          { label: 'Instalação de Peças & Upgrades' },
          { label: 'Diagnóstico Térmico & Estabilidade' },
          { label: 'Montagem & Suporte Técnico' },
        ],
      },
    ],
  },
  contact: {
    kicker: 'Contato Direto',
    title: 'Vamos conversar sobre projetos, oportunidades ou manutenção de hardware.',
    lead: 'Sem formulários burocráticos: acione diretamente pelos canais abaixo.',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Enviar E-mail',
    copyEmailLabel: 'Copiar E-mail',
    copiedFeedback: 'Endereço de e-mail copiado.',
    loadingFeedback: 'Abrindo canal seguro…',
    unavailableFeedback: 'Canal indisponível neste ambiente. Utilize LinkedIn ou GitHub.',
    whatsappGeneralPrefill:
      'Olá Felipe! Vim pelo seu portfólio e gostaria de conversar.',
    emailGeneralSubject: 'Contato via portfólio',
    colophon: 'Astro (estático) + Rust WASM · Cloudflare Workers Free Plan',
    privacyNote: 'Sem cookies de rastreamento. Contatos pessoais protegidos contra coleta automatizada.',
  },
  notFound: {
    code: 'ERRO 404',
    title: 'Rota não encontrada',
    lead: 'O endereço solicitado não corresponde a nenhuma seção deste portfólio.',
    backPt: 'Voltar ao início (PT-BR)',
    backEn: 'Go to Home (EN)',
  },
};
