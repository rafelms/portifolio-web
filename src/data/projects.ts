export type Locale = "pt" | "en";

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  link?: string;
  /** Repositório público do código */
  repo?: string;
  tags: string[];
  image: string;
  status: "live" | "coming_soon" | "open_source";
  role: "Frontend" | "Backend" | "Fullstack";
  period: string;
  problem: string;
  solution: string;
  gallery: string[];
  testimonials?: Testimonial[];
}

// Textos que mudam conforme o idioma
type ProjectText = Pick<Project, "title" | "category" | "description" | "period" | "problem" | "solution"> & {
  tags?: string[];
  testimonials?: Pick<Testimonial, "role" | "content">[];
};

// Dados independentes de idioma + textos por idioma
type ProjectSource = Omit<Project, keyof ProjectText | "testimonials"> & {
  tags: string[];
  testimonials?: Omit<Testimonial, "role" | "content">[];
  text: Record<Locale, ProjectText>;
};

const projects: ProjectSource[] = [
  {
    slug: "decida",
    link: "https://decida.social.br/",
    tags: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
    image: "/assets/projects/decida/Decida1.png",
    status: "live",
    role: "Frontend",
    gallery: [
      "/assets/projects/decida/Decida1.png",
      "/assets/projects/decida/Decida2.png",
      "/assets/projects/decida/Decida3.png",
      "/assets/projects/decida/Decida4.png",
      "/assets/projects/decida/Decida5.png",
      "/assets/projects/decida/Decida6.png",
    ],
    text: {
      pt: {
        title: "Decida",
        category: "Plataforma Cívica",
        description: "Site gratuito e sem fins lucrativos que ajuda quem nunca ligou para política a descobrir de qual lado do espectro político suas ideias se aproximam, por meio de 18 afirmações, com tudo embasado em fontes.",
        period: "2026 - atualmente",
        problem: "No 1º turno das eleições de 2026, 33,4 milhões de brasileiros (21,08% do eleitorado) não foram votar, a maior taxa de abstenção em um primeiro turno de eleição geral desde 1998. Muita gente olha para a política com um \"tanto faz\" ou \"depois eu vejo\", sem saber por onde começar e afastada por termos difíceis e conteúdo partidário.",
        solution: "Desenvolvi uma SPA em React + TypeScript, estilizada com Tailwind CSS em uma identidade neo-brutalista com modo escuro e uma abertura animada guiada pelo scroll (\"descer do muro\"). Toda a lógica de pontuação foi escrita em TypeScript: as 18 afirmações são divididas em blocos temáticos (economia, sociedade, comércio e relações internacionais) e as respostas geram uma posição numa escala de -36 a +36, que classifica o usuário em 5 lados (esquerda, centro-esquerda, centro, centro-direita e direita), com o detalhamento por bloco. A plataforma ainda conta com um glossário contextual para palavras difíceis, uma seção de comparação entre os lados com críticas e exemplos práticos, e 99 fontes acadêmicas, institucionais e jornalísticas. Não há backend nem coleta de dados: as respostas ficam apenas no navegador do usuário, e o projeto não tem vínculo com partidos, candidatos ou governos.",
      },
      en: {
        title: "Decida",
        category: "Civic Platform",
        description: "Free, non-profit website that helps people who never cared about politics find out which side of the political spectrum their ideas lean towards, through 18 statements, all backed by sources.",
        period: "2026 - currently",
        problem: "In the 1st round of Brazil's 2026 elections, 33.4 million Brazilians (21.08% of the electorate) did not vote, the highest abstention rate in a first round of a general election since 1998. Many people look at politics with a \"whatever\" or \"I'll see later\" attitude, not knowing where to start and pushed away by jargon and partisan content.",
        solution: "I developed a SPA in React + TypeScript, styled with Tailwind CSS in a neo-brutalist identity with dark mode and a scroll-driven animated opening (\"getting off the fence\"). All scoring logic was written in TypeScript: the 18 statements are split into thematic blocks (economy, society, trade and international relations) and the answers produce a position on a -36 to +36 scale, which places the user on one of 5 sides (left, center-left, center, center-right and right), with a per-block breakdown. The platform also features a contextual glossary for difficult words, a comparison section between the sides with criticisms and practical examples, and 99 academic, institutional and journalistic sources. There is no backend or data collection: answers stay only in the user's browser, and the project has no ties to parties, candidates or governments.",
      },
    },
  },
  {
    slug: "edurag",
    repo: "https://github.com/rafelms/EduRAG",
    tags: ["Python", "FastAPI", "PostgreSQL", "pgvector", "GitHub Actions", "Terraform"],
    image: "/assets/projects/edurag/edurag-fluxo.png",
    status: "open_source",
    role: "Fullstack",
    gallery: ["/assets/projects/edurag/edurag-fluxo.png"],
    text: {
      pt: {
        title: "EduRAG",
        category: "IA Aplicada · RAG",
        description: "API RAG em FastAPI que responde perguntas sobre PDFs educacionais citando a página da fonte, com PostgreSQL + pgvector e pipeline DevSecOps no GitHub Actions.",
        period: "Outubro/2026 - atualmente",
        problem: "Editais, regulamentos e materiais de curso são longos, e achar uma informação específica neles toma tempo. Uma resposta gerada por IA só ajuda se for possível conferir de onde ela saiu.",
        solution: "Desenvolvi uma API em FastAPI que indexa os PDFs no PostgreSQL com pgvector e responde citando a página. Se nenhum trecho for parecido o bastante com a pergunta, ela avisa que não encontrou a informação, sem chamar o modelo. Os embeddings rodam localmente no Ollama, e as respostas vêm do Ollama ou do Claude. No GitHub Actions, todo Pull Request passa por testes, gitleaks (segredos), Semgrep (SAST) e Trivy (dependências e imagens). A infraestrutura na AWS é escrita em Terraform. Em andamento: deploy na AWS e observabilidade com Prometheus + Grafana.",
      },
      en: {
        title: "EduRAG",
        category: "Applied AI · RAG",
        description: "RAG API in FastAPI that answers questions about educational PDFs and cites the source page, with PostgreSQL + pgvector and a DevSecOps pipeline on GitHub Actions.",
        period: "October/2026 - currently",
        problem: "Public notices, regulations and course materials are long, and finding one specific piece of information in them takes time. An AI-generated answer only helps if you can check where it came from.",
        solution: "I developed a FastAPI API that indexes the PDFs in PostgreSQL with pgvector and cites the page in each answer. If no passage is similar enough to the question, it says the information was not found, without calling the model. Embeddings run locally on Ollama, and answers come from Ollama or Claude. On GitHub Actions, every Pull Request goes through tests, gitleaks (secrets), Semgrep (SAST) and Trivy (dependencies and images). The AWS infrastructure is written in Terraform. In progress: deployment to AWS and observability with Prometheus + Grafana.",
      },
    },
  },
  {
    slug: "voice-ai-budgeting",
    repo: "https://github.com/rafelms/projeto-voice-ai",
    tags: ["Java 25", "Spring Boot 4", "Spring AI", "Google Gemini"],
    image: "/assets/projects/voice-ai-budgeting/voice-ai-fluxo.png",
    status: "open_source",
    role: "Backend",
    gallery: ["/assets/projects/voice-ai-budgeting/voice-ai-fluxo.png"],
    text: {
      pt: {
        title: "Voice AI Budgeting",
        category: "IA Aplicada · Voz",
        description: "Assistente financeiro por voz em Java 25 e Spring Boot 4: o Gemini entende o áudio, registra receitas e despesas por tool calling e a resposta volta em áudio.",
        period: "Agosto/2026",
        problem: "Anotar cada gasto à mão é um hábito difícil de manter. A proposta foi controlar as finanças pessoais apenas falando, sem formulários.",
        solution: "A API recebe um áudio e o envia direto ao Gemini pelo Spring AI, sem uma etapa separada de transcrição. O modelo interpreta o pedido e, por tool calling, escolhe a ferramenta Java que registra a transação ou consulta o saldo no banco com Spring Data JPA. A resposta é convertida em áudio em português e devolvida em MP3. O projeto foi desenvolvido como parte de um desafio técnico.",
      },
      en: {
        title: "Voice AI Budgeting",
        category: "Applied AI · Voice",
        description: "Voice-driven finance assistant in Java 25 and Spring Boot 4: Gemini understands the audio, records income and expenses through tool calling, and the reply comes back as audio.",
        period: "August/2026",
        problem: "Writing down every expense by hand is a hard habit to keep. The idea was to manage personal finances just by speaking, with no forms.",
        solution: "The API receives an audio file and sends it straight to Gemini through Spring AI, with no separate transcription step. The model interprets the request and, through tool calling, picks the Java tool that records the transaction or checks the balance in the database with Spring Data JPA. The reply is converted to Portuguese audio and returned as an MP3. The project was developed as part of a technical challenge.",
      },
    },
  },
  {
    slug: "commit-engenharia",
    link: "https://www.commitenergia.com.br/",
    tags: ["React", "Tailwind CSS", "Vite", "SEO"],
    image: "/assets/projects/commit-engenharia/Commit1.png",
    status: "live",
    role: "Frontend",
    gallery: [
      "/assets/projects/commit-engenharia/Commit1.png",
      "/assets/projects/commit-engenharia/Commit2.png",
      "/assets/projects/commit-engenharia/Commit3.png",
      "/assets/projects/commit-engenharia/Commit4.png",
    ],
    testimonials: [
      {
        id: 1,
        name: "Mikael Thiago",
        company: "Commit Engenharia",
        rating: 5,
        avatar: "/assets/projects/commit-engenharia/mikael.jpg",
      },
    ],
    text: {
      pt: {
        title: "Commit Engenharia e Energia",
        category: "Landing Page Institucional",
        description: "Plataforma web institucional desenvolvida para destacar os serviços de engenharia e energia solar da empresa. Foco em performance e conversão.",
        period: "02/2025 - finalizado",
        problem: "A empresa precisava de uma presença online moderna e otimizada para captar leads qualificados no setor de energia solar e engenharia, onde a concorrência exige alta velocidade de carregamento e clareza nas informações.",
        solution: "Desenvolvi uma Landing Page institucional com foco total em performance e SEO, utilizando React e Vite. A arquitetura foi pensada para maximizar a taxa de conversão através de formulários integrados e chamadas de ação claras.",
        testimonials: [
          {
            role: "Proprietário",
            content: "A criação dessa Landing Page foi um grande acerto para a nossa empresa. A nova plataforma melhorou significativamente a nossa apresentação digital e a forma como exibimos nossos serviços, além de se tornar uma ferramenta essencial e altamente eficiente na captação de novos leads.",
          },
        ],
      },
      en: {
        title: "Commit Engineering and Energy",
        category: "Institutional Landing Page",
        description: "Institutional web platform developed to highlight the company's engineering and solar energy services. Focus on performance and conversion.",
        period: "02/2025 - finished",
        problem: "The company needed a modern and optimized online presence to capture qualified leads in the solar energy and engineering sector, where competition requires high loading speeds and clear information.",
        solution: "I developed an institutional Landing Page with a total focus on performance and SEO, using React and Vite. The architecture was designed to maximize the conversion rate through integrated forms and clear calls to action.",
        testimonials: [
          {
            role: "Owner",
            content: "Creating this Landing Page was a great success for our company. The new platform significantly improved our digital presentation and how we showcase our services, in addition to becoming an essential and highly efficient tool for capturing new leads.",
          },
        ],
      },
    },
  },
  {
    slug: "bi2b-consultoria",
    link: "https://www.bi2bconsultoria.com.br/",
    tags: ["React", "Tailwind CSS", "Responsive Design"],
    image: "/assets/projects/bi2b-consultoria/Bi2b1.png",
    status: "live",
    role: "Frontend",
    gallery: [
      "/assets/projects/bi2b-consultoria/Bi2b1.png",
      "/assets/projects/bi2b-consultoria/Bi2b2.png",
      "/assets/projects/bi2b-consultoria/Bi2b3.png",
    ],
    text: {
      pt: {
        title: "Bi2B Consultoria",
        category: "Landing Page Institucional",
        description: "Site desenvolvido para consultoria B2B, estruturado para transmitir autoridade e facilitar o contato de leads qualificados.",
        period: "Novembro/2025 - Maio/2026",
        problem: "A consultoria necessitava de um canal digital que refletisse a senioridade e a autoridade dos seus consultores, facilitando o agendamento de reuniões B2B.",
        solution: "Criei um site responsivo e elegante, estruturado em seções que guiam o usuário pela proposta de valor da Bi2B. O design foi cuidadosamente alinhado com a identidade visual sóbria e corporativa do cliente.",
      },
      en: {
        title: "Bi2B Consulting",
        category: "Institutional Landing Page",
        description: "Website developed for a B2B consulting firm, structured to convey authority and facilitate contact from qualified leads.",
        period: "November/2025 - May/2026",
        problem: "The consulting firm needed a digital channel that reflected the seniority and authority of its consultants, facilitating the scheduling of B2B meetings.",
        solution: "I created a responsive and elegant website, structured in sections that guide the user through Bi2B's value proposition. The design was carefully aligned with the client's sober and corporate visual identity.",
      },
    },
  },
  {
    slug: "certifica",
    link: "https://certifica.seduc.to.gov.br/login",
    tags: ["Java", "Spring Boot", "PostgreSQL", "REST API", "GitHub Actions"],
    image: "/assets/projects/certifica/Certifica1.png",
    status: "live",
    role: "Backend",
    gallery: [
      "/assets/projects/certifica/Certifica1.png",
      "/assets/projects/certifica/certifica-front.png",
    ],
    text: {
      pt: {
        title: "Certifica",
        category: "Sistemas Governamentais",
        description: "API REST stateless responsável por processar regras de negócio relacionadas à submissão, análise e aprovação de certificados, para a progressão de servidores da área da educação da SEDUC-TO.",
        period: "Fevereiro/2026 - atualmente",
        problem: "O processo manual de validação de certificados para progressão de milhares de servidores da educação era moroso, propenso a erros e carecia de uma trilha de auditoria clara.",
        solution: "O sistema lida com alta carga e garante a integridade dos dados no PostgreSQL. Fui o responsável individual pela esteira de CI/CD com GitHub Actions (build, testes automatizados e validações antes da integração do código) e pelas diretrizes de segurança e de desenvolvimento com verificações automatizadas (DevSecOps). A observabilidade está em andamento, com logs estruturados e monitoramento para apoiar o diagnóstico de falhas. Também atuo na manutenção ativa, na refatoração arquitetural e na implementação de novas funcionalidades, garantindo que o ciclo de vida do sistema se mantenha saudável, seguro e pronto para absorver novas demandas sem indisponibilidades.",
      },
      en: {
        title: "Certifica",
        category: "Government Systems",
        description: "Stateless REST API responsible for processing business rules related to the submission, analysis, and approval of certificates for the progression of education servers at SEDUC-TO.",
        period: "February/2026 - currently",
        problem: "The manual process of validating certificates for the progression of thousands of education servers was slow, prone to errors, and lacked a clear audit trail.",
        solution: "The system handles high loads and ensures data integrity in PostgreSQL. I was solely responsible for the CI/CD pipeline with GitHub Actions (build, automated tests and validations before code integration) and for the security and development guidelines with automated checks (DevSecOps). Observability is in progress, with structured logs and monitoring to support failure diagnosis. I also work on active maintenance, architectural refactoring and the implementation of new features, ensuring that the system's lifecycle remains healthy, secure, and ready to absorb new demands without downtime.",
      },
    },
  },
  {
    slug: "sigplano",
    tags: ["Java", "Spring Boot"],
    image: "/assets/projects/sigplano.jpg",
    status: "coming_soon",
    role: "Backend",
    gallery: [
      "/assets/projects/gallery/sigplano-1.jpg",
      "/assets/projects/gallery/sigplano-2.jpg",
      "/assets/projects/gallery/sigplano-3.jpg",
    ],
    text: {
      pt: {
        title: "SIGPLANO",
        category: "Sistemas Governamentais",
        description: "Sistema governamental para gestão e planejamento estratégico. Em fase de desenvolvimento ativo.",
        period: "Maio/2026 - atualmente",
        problem: "A falta de uma ferramenta centralizada para o acompanhamento do planejamento estratégico estadual dificultava a tomada de decisão baseada em dados em tempo real.",
        solution: "Desenvolvimento ativo de uma plataforma integrada que consolida indicadores e metas governamentais em painéis intuitivos, garantindo alta disponibilidade e segurança com Spring Boot e banco de dados relacional.",
        tags: ["Java", "Spring Boot", "Banco de Dados"],
      },
      en: {
        title: "SIGPLANO",
        category: "Government Systems",
        description: "Government system for management and strategic planning. Currently in active development.",
        period: "May/2026 - currently",
        problem: "The lack of a centralized tool to track state strategic planning made it difficult to make decisions based on real-time data.",
        solution: "Active development of an integrated platform that consolidates government indicators and goals into intuitive dashboards, ensuring high availability and security with Spring Boot and a relational database.",
        tags: ["Java", "Spring Boot", "Database"],
      },
    },
  },
  {
    slug: "bendito-doce",
    tags: ["Java", "Spring Boot", "MySQL", "Docker", "React"],
    image: "/assets/projects/bendito-doce/Bendito1.png",
    status: "coming_soon",
    role: "Fullstack",
    gallery: [
      "/assets/projects/bendito-doce/Bendito1.png",
      "/assets/projects/bendito-doce/Bendito2.png",
      "/assets/projects/bendito-doce/Bendito3.png",
      "/assets/projects/bendito-doce/Bendito4.png",
      "/assets/projects/bendito-doce/Bendito5.png",
      "/assets/projects/bendito-doce/Bendito6.png",
    ],
    testimonials: [
      {
        id: 1,
        name: "Geovana Justino",
        company: "Bendito Doce",
        rating: 5,
        avatar: "/assets/projects/bendito-doce/geovana-justino.jpeg",
      },
    ],
    text: {
      pt: {
        title: "Bendito Doce (Fidelidade)",
        category: "Sistema Corporativo",
        description: "Plataforma de fidelidade em desenvolvimento, focada na aplicação prática de modelagem de banco de dados avançada e arquitetura limpa.",
        period: "07/2026 - atualmente",
        problem: "A falta de recorrência de clientes e a dificuldade de rastrear o histórico de compras gerava perda de engajamento a longo prazo e dificultava campanhas direcionadas.",
        solution: "Desenvolvimento de um sistema de fidelidade estruturado em arquitetura MVC. O backend em Spring Boot garante segurança e regras de negócio escaláveis, enquanto o React fornece uma interface dinâmica e atrativa (gamificação).",
        testimonials: [
          {
            role: "Proprietária",
            content: "Tínhamos dificuldade em encontrar uma forma de sistematizar e modernizar nosso programa de recompensas para as vendas em feiras. O sistema desenvolvido foi um verdadeiro divisor de águas: ele nos ajudou a atrair mais clientela, profissionalizar nosso atendimento e aumentar significativamente a fidelização aos nossos produtos.",
          },
        ],
      },
      en: {
        title: "Bendito Doce (Loyalty)",
        category: "Corporate System",
        description: "Loyalty platform under development, focused on the practical application of advanced database modeling and clean architecture.",
        period: "07/2026 - currently",
        problem: "The lack of customer recurrence and the difficulty in tracking purchase history caused a loss of long-term engagement and hindered targeted campaigns.",
        solution: "Development of a loyalty system structured in MVC architecture. The Spring Boot backend ensures security and scalable business rules, while React provides a dynamic and attractive interface (gamification).",
        testimonials: [
          {
            role: "Owner",
            content: "We struggled to find a way to systematize and modernize our rewards program for fair sales. The developed system was a real game-changer: it helped us attract more customers, professionalize our service, and significantly increase loyalty to our products.",
          },
        ],
      },
    },
  },
];

function localize({ text, testimonials, ...project }: ProjectSource, locale: Locale): Project {
  const { testimonials: testimonialText, ...fields } = text[locale];
  return {
    ...project,
    ...fields,
    testimonials: testimonials?.map((testimonial, i) => ({ ...testimonial, ...testimonialText![i] })),
  };
}

const cache = new Map<Locale, Project[]>();

/** Lista de projetos traduzida; o resultado é memorizado por idioma. */
export function getProjects(locale: string): Project[] {
  const key: Locale = locale === "en" ? "en" : "pt";
  if (!cache.has(key)) cache.set(key, projects.map((project) => localize(project, key)));
  return cache.get(key)!;
}
