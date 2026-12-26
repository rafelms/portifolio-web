/** Tecnologias da dock e os projetos (slugs) em que cada uma aparece, conferidos nos repositórios. */
export interface Technology {
  id: string;
  name: string;
  icon: string;
  /** Logo escuro, que fica branco no tema escuro */
  mono?: boolean;
  projects: string[];
}

const ALL = ["decida", "edurag", "voice-ai-budgeting", "commit-engenharia", "bi2b-consultoria", "certifica", "bendito-doce"];

export const technologies: Technology[] = [
  { id: "java", name: "Java", icon: "/tech-icons/java-svgrepo-com.svg", projects: ["voice-ai-budgeting", "certifica", "bendito-doce"] },
  { id: "spring", name: "Spring Boot", icon: "/tech-icons/spring-svgrepo-com.svg", projects: ["voice-ai-budgeting", "certifica", "bendito-doce"] },
  { id: "python", name: "Python", icon: "/tech-icons/python.svg", projects: ["edurag"] },
  { id: "fastapi", name: "FastAPI", icon: "/tech-icons/fastapi.svg", projects: ["edurag"] },
  { id: "typescript", name: "TypeScript", icon: "/tech-icons/typescript.svg", projects: ["decida", "edurag", "commit-engenharia", "certifica", "bendito-doce"] },
  { id: "react", name: "React", icon: "/tech-icons/react-svgrepo-com.svg", projects: ["decida", "edurag", "commit-engenharia", "bi2b-consultoria", "bendito-doce"] },
  { id: "tailwind", name: "Tailwind CSS", icon: "/tech-icons/tailwind-svgrepo-com.svg", projects: ["decida", "edurag", "commit-engenharia", "bi2b-consultoria", "bendito-doce"] },
  { id: "postgresql", name: "PostgreSQL", icon: "/tech-icons/postgresql-logo-svgrepo-com.svg", projects: ["edurag", "certifica", "bendito-doce"] },
  { id: "mysql", name: "MySQL", icon: "/tech-icons/mysql-svgrepo-com.svg", mono: true, projects: ["certifica"] },
  { id: "docker", name: "Docker", icon: "/tech-icons/docker-svgrepo-com.svg", projects: ["edurag", "bendito-doce"] },
  { id: "actions", name: "GitHub Actions", icon: "/tech-icons/github-color-svgrepo-com.svg", projects: ["edurag", "certifica"] },
  { id: "terraform", name: "Terraform", icon: "/tech-icons/terraform.svg", projects: ["edurag"] },
  { id: "aws", name: "AWS", icon: "/tech-icons/aws.svg", mono: true, projects: ["edurag"] },
  { id: "git", name: "Git", icon: "/tech-icons/git-svgrepo-com.svg", projects: ALL },
  { id: "linux", name: "Linux", icon: "/tech-icons/linux-simpleicons.svg", mono: true, projects: ["edurag", "certifica"] },
];
