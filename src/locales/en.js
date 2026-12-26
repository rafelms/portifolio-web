export const en = {
  nav: {
    label: "Main navigation",
    home: "Rafael Menezes, back to top",
    about: "About",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
  },
  hero: {
    greeting: "Hi, I'm",
    role: "Junior Fullstack Developer",
    animatedText: "Building solutions in Java, Spring, React...",
    description: "Fullstack Developer focused on Java Back-End. I build APIs with Spring Boot and Spring Security, automate CI/CD pipelines with security checks (DevSecOps), and take care of observability and deployment with Docker and Linux. On the Front-end, I create modern interfaces with React and TypeScript.",
    currentlyLabel: "Now",
    currently: "Developer at SEDUC-TO, responsible for the CI/CD pipeline and DevSecOps of Certifica.",
    location: "Palmas, Tocantins · Brazil",
    downloadCv: "Download Resume (CV)",
    viewProjects: "View projects",
  },
  about: {
    eyebrow: "About me",
    title: "Solid back-end, automated and secure delivery.",
    paragraphs: [
      "I'm a Java developer at the Government of the State of Tocantins, building and maintaining government systems with Spring Boot, Spring Security, Hibernate/JPA and RESTful APIs on top of PostgreSQL and MySQL.",
      "On the Certifica system, I was solely responsible for the CI/CD pipeline and DevSecOps: build, tests and automated security checks on GitHub Actions, plus development guidelines. Observability is in progress, with structured logs and monitoring.",
      "I also build interfaces with React and TypeScript, study applied AI (Spring AI, RAG and embeddings) and use Claude Code with SDD every day. I apply Clean Code and SOLID and document what I build.",
    ],
    facts: ["Palmas, TO", "Intermediate English (B1)", "IFTO · Internet Systems"],
    skillsTitle: "Skills",
    skills: [
      {
        id: "backend",
        title: "Back-end",
        items: ["Java", "Spring Boot", "Spring Security", "Hibernate/JPA", "RESTful APIs", "JUnit", "Mockito", "Python (FastAPI)"],
      },
      {
        id: "data",
        title: "Databases",
        items: ["PostgreSQL", "MySQL", "SQL/JPQL", "pgvector", "Relational modeling", "N+1 prevention"],
      },
      {
        id: "cicd",
        title: "CI/CD & DevOps",
        items: ["GitHub Actions", "Git (PRs & rulesets)", "Docker multi-stage", "Docker Compose", "Nginx", "Linux"],
      },
      {
        id: "security",
        title: "DevSecOps & observability",
        items: ["Semgrep (SAST)", "Trivy (SCA)", "gitleaks", "Secrets management", "Structured logs", "Health & readiness"],
      },
      {
        id: "ai",
        title: "Applied AI",
        items: ["Spring AI", "RAG", "Embeddings", "Ollama", "Google Gemini", "Claude Code + SDD"],
      },
      {
        id: "frontend",
        title: "Front-end",
        items: ["React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML & CSS"],
      },
    ],
  },
  scrollShowcase: {
    eyebrow: "Portfolio",
    titleTop: "From back-end to interface,",
    titleBottom: "projects that are live.",
    caption: "Commit Engineering and Energy · Institutional landing page",
    imageAlt: "Home page of the Commit Engineering and Energy website",
  },
  footer: {
    eyebrow: "Contact",
    title: "Need a solution or have an idea you want to bring to life? Let's talk!",
    subtitle: "I reply by email or through the social links below.",
    emailCta: "Send an email",
    copyright: "Rafael Menezes de Santana, Junior Fullstack Developer.",
    builtWith: "Built with React, Tailwind CSS and Framer Motion.",
  },
  showcase: {
    title: "Projects & Experience",
    subtitle: "A selection of government systems, web platforms and applied AI projects.",
    badges: {
      live: "Live",
      comingSoon: "Coming Soon",
      openSource: "On GitHub"
    },
    carousel: {
      cta: "View project",
      previous: "Previous project",
      next: "Next project",
      pause: "Pause auto-rotation",
      play: "Resume auto-rotation",
      navigation: "Projects carousel"
    }
  },
  multiAgent: {
    eyebrow: "Multi-agent development",
    title: "Teams of AI agents, with human decisions.",
    description: "I organize teams of AI agents on the back-end and the front-end. Each agent has a separate role and clear limits on what it can do.",
    rolesTitle: "Agent roles",
    roles: [
      { id: "supervisor", name: "Supervisor", description: "Plans and splits the work into tasks with acceptance criteria." },
      { id: "developer", name: "Developer", description: "Implements the task, with tests." },
      { id: "qa", name: "QA", tag: "read-only", description: "Checks standards and security, without changing the code." },
      { id: "searcher", name: "Searcher", description: "Finds information with a lighter model, to save context." },
      { id: "messenger", name: "Messenger", description: "Tells the other team about OpenAPI contract changes." },
    ],
    rulesTitle: "Process rules",
    rules: [
      { id: "docs", title: "Documentation as the source of truth", description: "Agents follow what is documented, not assumptions." },
      { id: "approval", title: "Human approval", description: "Commits, PRs and merges only happen after I approve them." },
    ],
  },
  timeline: {
    eyebrow: "Journey",
    title: "Where I've been",
    subtitle: "Experience, projects and education, from most recent to oldest.",
    current: "Current",
    items: [
      {
        id: "seduc",
        kind: "Work",
        current: true,
        org: "SEDUC-TO",
        orgFull: "Government of the State of Tocantins · Systems Management",
        role: "Fullstack Developer (Java Back-End focus)",
        period: "Mar 2026 · Present",
        bullets: [
          "Development, maintenance and support of systems with Java, Spring Boot, Spring Security, Hibernate/JPA, React and TypeScript, including building a new system from the ground up as part of a team.",
          "Complex business rules and RESTful APIs; SQL query optimization with Hibernate/JPA (Join Fetch, pagination and N+1 prevention).",
          "Unit and integration tests with JUnit and Mockito, role-based access control (RBAC with Spring Security) and deployment on a Linux server.",
        ],
        highlight: {
          title: "Certifica project · CI/CD and DevSecOps",
          bullets: [
            "Single-handedly implemented the CI/CD pipeline with GitHub Actions: build, automated tests and validations before code integration.",
            "Defined security and development guidelines, with automated security checks in the pipeline.",
            "Observability in progress: structured logs and monitoring, to support failure diagnosis.",
          ],
        },
        tags: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "GitHub Actions", "Docker", "React"],
      },
      {
        id: "freelance",
        kind: "Projects",
        current: true,
        org: "Independent",
        orgFull: "Clients and personal projects",
        role: "Web Developer",
        period: "Feb 2025 · Present",
        bullets: [
          "Institutional landing pages for Commit Engineering and Energy and Bi2B Consulting, focused on performance, SEO and lead generation.",
          "Bendito Doce (in development): loyalty system with a Spring Boot, MySQL and Docker back-end and a gamified React interface.",
          "Decida: free civic platform in React and TypeScript, with all scoring logic in the browser and 99 cited sources.",
        ],
        tags: ["React", "TypeScript", "Tailwind CSS", "Spring Boot", "MySQL", "Docker"],
      },
      {
        id: "ifto",
        kind: "Education",
        current: true,
        org: "IFTO",
        orgFull: "Federal Institute of Tocantins",
        role: "Associate Degree in Internet Systems",
        period: "Sep 2024 · Jun 2028 (expected)",
        bullets: [
          "Academic and technical deepening in web development, software architecture and engineering.",
        ],
        tags: [],
      },
      {
        id: "assistente",
        kind: "Work",
        current: false,
        org: "C.E.M. Tiradentes",
        orgFull: "Tiradentes High School",
        role: "Administrative Assistant",
        period: "Aug 2023 · Feb 2026",
        bullets: [
          "Management of academic databases, institutional documentation and data analysis with Excel.",
          "Workflow organization, operational support and communication with different audiences.",
        ],
        tags: [],
      },
    ]
  },
  projectDetails: {
    backToPortfolio: "Back to Portfolio",
    role: "Role:",
    period: "Period:",
    accessProject: "Visit Project",
    viewRepo: "View on GitHub",
    problem: "The Problem",
    solution: "The Solution & Intent",
    nextProject: "Next Project:",
    screenshot: "Screen",
    openImage: "Enlarge image",
    closeImage: "Close image",
    testimonials: {
      title: "Project Testimonials",
      subtitle: "See the impact and feedback from those who use this solution daily.",
      badge: "Approved by Clients",
      dot: "View testimonial"
    }
  },
  notFound: {
    title: "Page not found",
    description: "The page you're looking for might have been moved or doesn't exist. If you need any service or want to chat, reach out through my social links below.",
    goHome: "Back to Home",
    contact: "Need help? Get in touch:"
  }
};
