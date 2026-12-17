export const GITHUB_PROFILE_URL = 'https://github.com/sssmigolo';
export const GITHUB_REPOS_URL = 'https://github.com/sssmigolo?tab=repositories';

export type PageId = 'home' | 'projects' | 'education' | 'contact';
export type ProjectCategory = 'all' | 'local-ai' | 'web-mobile';

export interface FactItem {
  index: string;
  label: string;
  value: string;
  detail: string;
  href?: string;
}

export interface RepoProject {
  index: string;
  name: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  stack: string;
  summary: string;
  repoUrl: string;
  liveUrl?: string;
}

export interface StackDomain {
  index: string;
  domain: string;
  technologies: string;
  emphasis: string;
}

export const KEY_FACTS: FactItem[] = [
  {
    index: '01',
    label: 'University',
    value: 'KNUST, Kumasi',
    detail: 'Computer Engineering Student',
  },
  {
    index: '02',
    label: 'Focus',
    value: 'Production Apps',
    detail: 'Web, mobile, and backend builds',
  },
  {
    index: '03',
    label: 'AI Work',
    value: 'Local AI Models',
    detail: 'Offline assistants, RAG, and TFLite',
  },
  {
    index: '04',
    label: 'GitHub',
    value: 'github.com/sssmigolo',
    detail: 'Public repositories and code',
    href: GITHUB_PROFILE_URL,
  },
];

export const REPO_PROJECTS: RepoProject[] = [
  {
    index: '01',
    name: 'Offline-AI-Assistant-with_MCP',
    category: 'local-ai',
    categoryLabel: 'Local AI',
    stack: 'Python · Linux · Qwen3.5 · MCP · Gradio',
    summary:
      'A private local AI assistant running Qwen3.5 on an Intel Iris Xe GPU, paired with Model Context Protocol (MCP) file tools and a Gradio web UI.',
    repoUrl: 'https://github.com/sssmigolo/Offline-AI-Assistant-with_MCP',
  },
  {
    index: '02',
    name: 'RAG_agent',
    category: 'local-ai',
    categoryLabel: 'Local AI',
    stack: 'Python · Local RAG · Vector Search',
    summary:
      'A 100% offline AI knowledge assistant that indexes local documents so you can search and ask questions with answers and citations—without sending data to the cloud.',
    repoUrl: 'https://github.com/sssmigolo/RAG_agent',
  },
  {
    index: '03',
    name: 'infraguard-ai',
    category: 'web-mobile',
    categoryLabel: 'Web & Mobile',
    stack: 'Dart · Flutter · Next.js · Supabase · TFLite',
    summary:
      'An infrastructure platform for Ghana combining electricity grid monitoring and road condition detection using on-device AI, a mobile app, and a web dashboard.',
    repoUrl: 'https://github.com/sssmigolo/infraguard-ai',
    liveUrl: 'https://infraguard-ai.vercel.app',
  },
  {
    index: '04',
    name: 'learnix',
    category: 'web-mobile',
    categoryLabel: 'Web & Mobile',
    stack: 'TypeScript · React · Node.js · Vite',
    summary:
      'An education web application built with TypeScript, structured for clean local setup and production deployment.',
    repoUrl: 'https://github.com/sssmigolo/learnix',
  },
];

export const STACK_DOMAINS: StackDomain[] = [
  {
    index: '01',
    domain: 'Local AI & Models',
    technologies: 'Qwen3.5 · MCP · Local RAG · TFLite · Python',
    emphasis: 'Running & building offline AI',
  },
  {
    index: '02',
    domain: 'Web & Frontend',
    technologies: 'TypeScript · React · Next.js · Tailwind CSS · Gradio',
    emphasis: 'Web apps and user interfaces',
  },
  {
    index: '03',
    domain: 'Mobile & Backend',
    technologies: 'Flutter · Dart · Supabase · Node.js',
    emphasis: 'Cross-platform apps & data',
  },
  {
    index: '04',
    domain: 'Systems & Tooling',
    technologies: 'Linux · Intel GPU Setup · Git · Shell Scripting',
    emphasis: 'Hardware tuning & workflows',
  },
];

export const KNUST_COURSEWORK = [
  'Software Engineering',
  'Computer Architecture',
  'Data Structures & Algorithms',
  'Networks & Operating Systems',
];
