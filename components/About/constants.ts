export interface IStackGroup {
  id: number;
  label: string;
  items: string[];
}

export interface ICredential {
  id: number;
  title: string;
  detail: string;
}

export const stackGroups: IStackGroup[] = [
  {
    id: 1,
    label: 'Languages',
    items: ['TypeScript', 'JavaScript', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 2,
    label: 'Frontend & Mobile',
    items: [
      'React',
      'Next.js',
      'React Native',
      'Expo',
      'Redux Toolkit',
      'React Query',
      'Zustand',
      'Tailwind CSS',
    ],
  },
  {
    id: 3,
    label: 'Backend & Data',
    items: [
      'Node.js',
      'NestJS',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'BullMQ',
      'Supabase',
    ],
  },
  {
    id: 4,
    label: 'AI Engineering',
    items: [
      'LLM integration',
      'SSE streaming',
      'RAG',
      'AI agents',
      'Prompt engineering',
      'Fine-tuning (QLoRA)',
    ],
  },
  {
    id: 5,
    label: 'Infrastructure & Quality',
    items: [
      'Docker',
      'GitHub Actions',
      'CI/CD',
      'Stripe',
      'Firebase',
      'Jest',
      'Lighthouse',
      'Error monitoring',
    ],
  },
];

export const credentials: ICredential[] = [
  {
    id: 1,
    title: 'Employee of the Year · Team Player · 2× Culture Champion',
    detail: 'Analytics Intelligence, 2025 – 2026',
  },
  {
    id: 2,
    title: 'AI Engineer Core Track — LLM Engineering, RAG, QLoRA, Agents',
    detail: 'Udemy',
  },
  {
    id: 3,
    title:
      'Mentor, Uptick Talent Fellowship · Tutor, The Mouthpiece Techsphere',
    detail: '2025 — Present',
  },
  {
    id: 4,
    title: 'B.Sc. Biochemistry, Second Class Upper',
    detail: 'University of Ilorin',
  },
];

export const about = `I'm a senior software engineer with 4+ years building production systems across AI, fintech, SaaS, mobility, healthcare and education. As Senior Frontend Engineer at an AI company, I've designed and shipped the streaming infrastructure, analytics data layer and AI-assisted experiences behind products like TradeTutor — a platform launched with the London Stock Exchange Group.\nI started out in Biochemistry, and I still work like a scientist: form a hypothesis, measure it, then make it reliable. That's why I care about the things that make software trustworthy in production — clear architecture, observability, performance budgets and honest error states.\nToday I work across the stack — NestJS APIs, Next.js web apps and React Native mobile — and I'm going deeper on AI engineering: LLM integration, retrieval-augmented generation and agentic workflows. I also mentor engineers coming up behind me.`;

export const TestId = {
  ABOUT_ID: 'about',
  ABOUT_DESC: 'description',
  TOOLS: 'tools__container',
  TOOL: 'tool',
  CREDENTIALS: 'credentials',
};
