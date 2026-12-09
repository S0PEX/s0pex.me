// Source of truth: "Kenntnisse" in the LaTeX CV (lebenslauf/main.tex)
export const skillGroups = [
  {
    title: { de: 'Programmiersprachen', en: 'Programming Languages' },
    skills: ['Java', 'TypeScript', 'C++', 'Kotlin', 'Go', 'C#', 'Python'],
  },
  {
    title: { de: 'Backend', en: 'Backend' },
    skills: [
      'Spring Boot',
      'Quarkus',
      'Jetty',
      'Jersey',
      'NestJS',
      'ASP.NET Core',
      'Boost.Asio (C++)',
    ],
  },
  {
    title: { de: 'Schnittstellen & Protokolle', en: 'APIs & Protocols' },
    skills: ['REST', 'OIDC (Entra ID, Keycloak)'],
  },
  {
    title: { de: 'Frontend', en: 'Frontend' },
    skills: [
      'Angular',
      'NgRx',
      'React',
      'jQuery',
      'Vaadin Flow',
      'Oracle Forms',
    ],
  },
  {
    title: { de: 'Datenbanken & Persistenz', en: 'Databases & Persistence' },
    skills: [
      'PostgreSQL',
      'Oracle',
      'SAP MaxDB',
      'MySQL/MariaDB',
      'SQL',
      'JPA/Hibernate',
      'Flyway',
    ],
  },
  {
    title: { de: 'Infrastruktur', en: 'Infrastructure' },
    skills: [
      'Linux',
      'Ansible',
      'Proxmox',
      'Docker',
      'Kubernetes/OpenShift',
      'Helm',
      'Tilt',
      'Slurm',
      'Oracle Cloud (OCI)',
    ],
  },
  {
    title: { de: 'CI/CD & GitOps', en: 'CI/CD & GitOps' },
    skills: ['Git', 'Husky', 'GitLab CI/CD', 'GitHub Actions', 'Argo CD'],
  },
  {
    title: { de: 'Test & Analyse', en: 'Testing & Analysis' },
    skills: ['JUnit', 'Testcontainers', 'Playwright', 'Valgrind', 'Wireshark'],
  },
  {
    title: { de: 'Agentic Coding', en: 'Agentic Coding' },
    skills: [
      'Claude Code',
      'Codex',
      'Agent Skills (Ponytail, Superpowers, Impeccable)',
      'MCP',
      'Headroom',
    ],
  },
]
