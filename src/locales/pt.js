export const pt = {
  nav: {
    label: "Navegação principal",
    home: "Rafael Menezes, voltar ao início",
    about: "Sobre",
    experience: "Experiência",
    projects: "Projetos",
    contact: "Contato",
  },
  hero: {
    greeting: "Olá, eu sou o",
    role: "Desenvolvedor Fullstack Jr.",
    animatedText: "Desenvolvendo soluções em Java, Spring, React...",
    description: "Desenvolvedor Fullstack com foco em Back-End Java. Construo APIs com Spring Boot e Spring Security, automatizo esteiras de CI/CD com verificações de segurança (DevSecOps) e cuido de observabilidade e deploy com Docker e Linux. No Front-end, crio interfaces modernas com React e TypeScript.",
    currentlyLabel: "Agora",
    currently: "Desenvolvedor na SEDUC-TO, responsável pela esteira de CI/CD e DevSecOps do Certifica.",
    location: "Palmas, Tocantins · Brasil",
    downloadCv: "Baixar Currículo (CV)",
    viewProjects: "Ver projetos",
  },
  about: {
    eyebrow: "Sobre mim",
    title: "Back-end sólido, entrega automatizada e segura.",
    paragraphs: [
      "Sou desenvolvedor Java no Governo do Estado do Tocantins, construindo e sustentando sistemas governamentais com Spring Boot, Spring Security, Hibernate/JPA e APIs RESTful sobre PostgreSQL e MySQL.",
      "No sistema Certifica, fui o responsável individual pela esteira de CI/CD e pelo DevSecOps: build, testes e verificações de segurança automatizadas no GitHub Actions e diretrizes de desenvolvimento. A observabilidade está em andamento, com logs estruturados e monitoramento.",
      "Também crio interfaces com React e TypeScript, estudo IA aplicada (Spring AI, RAG e embeddings) e uso Claude Code com SDD no dia a dia. Aplico Clean Code e SOLID e documento o que construo.",
    ],
    facts: ["Palmas, TO", "Inglês intermediário (B1)", "IFTO · Sistemas para Internet"],
    skillsTitle: "Competências",
    skills: [
      {
        id: "backend",
        title: "Back-end",
        items: ["Java", "Spring Boot", "Spring Security", "Hibernate/JPA", "APIs RESTful", "JUnit", "Mockito", "Python (FastAPI)"],
      },
      {
        id: "data",
        title: "Bancos de dados",
        items: ["PostgreSQL", "MySQL", "SQL/JPQL", "pgvector", "Modelagem relacional", "Prevenção do N+1"],
      },
      {
        id: "cicd",
        title: "CI/CD e DevOps",
        items: ["GitHub Actions", "Git (PRs e rulesets)", "Docker multi-stage", "Docker Compose", "Nginx", "Linux"],
      },
      {
        id: "security",
        title: "DevSecOps e observabilidade",
        items: ["Semgrep (SAST)", "Trivy (SCA)", "gitleaks", "Gestão de segredos", "Logs estruturados", "Health e readiness"],
      },
      {
        id: "ai",
        title: "IA aplicada",
        items: ["Spring AI", "RAG", "Embeddings", "Ollama", "Google Gemini", "Claude Code + SDD"],
      },
      {
        id: "frontend",
        title: "Front-end",
        items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML e CSS"],
      },
    ],
  },
  scrollShowcase: {
    eyebrow: "Portfólio",
    titleTop: "Do back-end à interface,",
    titleBottom: "projetos que estão no ar.",
    caption: "Commit Engenharia e Energia · Landing page institucional",
    imageAlt: "Página inicial do site da Commit Engenharia e Energia",
  },
  footer: {
    eyebrow: "Contato",
    title: "Precisa de alguma solução ou tem alguma ideia que queira tirar do papel? Vamos conversar!",
    subtitle: "Respondo por e-mail ou pelas redes abaixo.",
    emailCta: "Enviar e-mail",
    copyright: "Rafael Menezes de Santana, Desenvolvedor Fullstack Jr.",
    builtWith: "Feito com React, Tailwind CSS e Framer Motion.",
  },
  showcase: {
    title: "Projetos & Atuação",
    subtitle: "Uma seleção de sistemas governamentais, plataformas web e projetos de IA aplicada.",
    badges: {
      live: "Live",
      comingSoon: "Em Breve",
      openSource: "No GitHub"
    },
    carousel: {
      cta: "Ver projeto",
      previous: "Projeto anterior",
      next: "Próximo projeto",
      pause: "Pausar rotação automática",
      play: "Retomar rotação automática",
      navigation: "Carrossel de projetos"
    }
  },
  multiAgent: {
    eyebrow: "Desenvolvimento multiagente",
    title: "Times de agentes de IA, com decisão humana.",
    description: "Organizo times de agentes de IA no back-end e no front-end. Cada agente tem um papel separado e limites claros sobre o que pode fazer.",
    rolesTitle: "Papéis dos agentes",
    roles: [
      { id: "supervisor", name: "Supervisor", description: "Planeja e divide o trabalho em tarefas com critérios de aceite." },
      { id: "developer", name: "Desenvolvedor", description: "Implementa a tarefa, com testes." },
      { id: "qa", name: "QA", tag: "só leitura", description: "Valida padrões e segurança, sem alterar o código." },
      { id: "searcher", name: "Buscador", description: "Localiza informações com um modelo leve, para poupar contexto." },
      { id: "messenger", name: "Mensageiro", description: "Avisa a outra equipe das mudanças no contrato OpenAPI." },
    ],
    rulesTitle: "Regras do processo",
    rules: [
      { id: "docs", title: "Documentação como fonte da verdade", description: "Os agentes seguem o que está documentado, não suposições." },
      { id: "approval", title: "Aprovação humana", description: "Commit, PR e merge só acontecem depois da minha aprovação." },
    ],
  },
  timeline: {
    eyebrow: "Trajetória",
    title: "Por onde passei",
    subtitle: "Experiências, projetos e formação, do mais recente ao mais antigo.",
    current: "Atual",
    items: [
      {
        id: "seduc",
        kind: "Trabalho",
        current: true,
        org: "SEDUC-TO",
        orgFull: "Governo do Estado do Tocantins · Gerência de Sistemas",
        role: "Desenvolvedor Fullstack (foco Back-End Java)",
        period: "Mar 2026 · Presente",
        bullets: [
          "Desenvolvimento, manutenção e sustentação de sistemas com Java, Spring Boot, Spring Security, Hibernate/JPA, React e TypeScript, incluindo a construção de um sistema novo desde a base, em equipe.",
          "Regras de negócio complexas e APIs RESTful; otimização de consultas SQL com Hibernate/JPA (Join Fetch, paginação e prevenção do N+1).",
          "Testes unitários e de integração com JUnit e Mockito, controle de acesso por perfis (RBAC com Spring Security) e deploy em servidor Linux.",
        ],
        highlight: {
          title: "Projeto Certifica · CI/CD e DevSecOps",
          bullets: [
            "Implementei, de forma individual, a esteira de CI/CD com GitHub Actions: build, testes automatizados e validações antes da integração do código.",
            "Defini diretrizes de segurança e de desenvolvimento, com verificações de segurança automatizadas na esteira.",
            "Observabilidade em andamento: logs estruturados e monitoramento, para apoiar o diagnóstico de falhas.",
          ],
        },
        tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "GitHub Actions", "Docker", "React"],
      },
      {
        id: "freelance",
        kind: "Projetos",
        current: true,
        org: "Independente",
        orgFull: "Clientes e projetos próprios",
        role: "Desenvolvedor Web",
        period: "Fev 2025 · Presente",
        bullets: [
          "Landing pages institucionais para a Commit Engenharia e Energia e a Bi2B Consultoria, com foco em performance, SEO e captação de leads.",
          "Bendito Doce (em desenvolvimento): sistema de fidelidade com back-end em Spring Boot, MySQL e Docker e interface gamificada em React.",
          "Decida: plataforma cívica gratuita em React e TypeScript, com toda a lógica de pontuação no navegador e 99 fontes citadas.",
        ],
        tags: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "MySQL", "Docker"],
      },
      {
        id: "ifto",
        kind: "Formação",
        current: true,
        org: "IFTO",
        orgFull: "Instituto Federal do Tocantins",
        role: "Tecnologia em Sistemas para Internet",
        period: "Set 2024 · Jun 2028 (previsão)",
        bullets: [
          "Aprofundamento acadêmico e técnico em desenvolvimento web, arquitetura e engenharia de software.",
        ],
        tags: [],
      },
      {
        id: "assistente",
        kind: "Trabalho",
        current: false,
        org: "C.E.M. Tiradentes",
        orgFull: "Centro de Ensino Médio Tiradentes",
        role: "Assistente Administrativo",
        period: "Ago 2023 · Fev 2026",
        bullets: [
          "Gestão de bases de dados acadêmicas, documentação institucional e análise de dados com Excel.",
          "Organização de fluxos de trabalho, suporte operacional e comunicação com diferentes públicos.",
        ],
        tags: [],
      },
    ]
  },
  projectDetails: {
    backToPortfolio: "Voltar para o Portfólio",
    role: "Atuação:",
    period: "Período:",
    accessProject: "Acessar Projeto",
    viewRepo: "Ver no GitHub",
    problem: "O Problema",
    solution: "A Solução e Intuito",
    nextProject: "Próximo Projeto:",
    screenshot: "Tela",
    openImage: "Ampliar imagem",
    closeImage: "Fechar imagem",
    testimonials: {
      title: "Avaliações do Projeto",
      subtitle: "Veja o impacto e o feedback de quem utiliza esta solução no dia a dia.",
      badge: "Aprovado por Clientes",
      dot: "Ver depoimento"
    }
  },
  notFound: {
    title: "Página não encontrada",
    description: "A página que você procura pode ter sido movida ou não existe. Se precisar de algum serviço ou quiser conversar, entre em contato pelas redes sociais abaixo.",
    goHome: "Voltar ao Início",
    contact: "Precisa de ajuda? Fale comigo:"
  }
};
