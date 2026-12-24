export interface ICapability {
  id: number;
  icon: string;
  title: string;
  summary: string;
  proof: string[];
  tags: string[];
}

export const capabilities: ICapability[] = [
  {
    id: 1,
    icon: '✦',
    title: 'AI Product Engineering',
    summary:
      'I turn LLM-powered features into reliable, observable products people pay for.',
    proof: [
      'SSE streaming pipeline that took 60–180s AI analysis past a 60s CDN timeout, with live progress',
      'AI chat assistants shipped across 5 production websites',
      'Credit, subscription and usage metering for AI products via Stripe',
    ],
    tags: ['LLM integration', 'SSE streaming', 'RAG', 'AI agents', 'Python'],
  },
  {
    id: 2,
    icon: '◈',
    title: 'Platform & Full-Stack Architecture',
    summary:
      'From API design to native mobile — systems built to scale with the team and the product.',
    proof: [
      'Multi-tenant SaaS with RBAC, billing and queues: NestJS API, Next.js web, React Native app',
      'Feature-Sliced Design frontends with typed data layers and server-state caching',
      'Custom analytics data layer instrumenting product, auth and error flows',
    ],
    tags: ['NestJS', 'PostgreSQL', 'Redis · BullMQ', 'Next.js', 'React Native'],
  },
  {
    id: 3,
    icon: '◎',
    title: 'Fintech & Payments',
    summary:
      'Money-moving interfaces where correctness, trust and compliance come first.',
    proof: [
      'Banking-as-a-Service wallets: NGN & USD virtual accounts, cards, FX and transfers',
      'KYC-gated onboarding and VAT-aware billing with prorated upgrades',
      'Storefronts, checkout, invoicing and payment links on Stripe and Flutterwave',
    ],
    tags: ['Stripe', 'Flutterwave', 'KYC', 'BaaS', 'Subscriptions'],
  },
  {
    id: 4,
    icon: '⬡',
    title: 'Production Quality & Leadership',
    summary: 'I raise the bar for the codebase and the people working in it.',
    proof: [
      'Audit-driven hardening: CSP rollout, error monitoring with PII scrubbing, Lighthouse budgets in CI',
      'Frontend planning, code reviews, architecture decisions and release handovers',
      'Mentor at Uptick Talent Fellowship · Employee of the Year 2025 · 2× Culture Champion',
    ],
    tags: ['CI/CD', 'Observability', 'Performance', 'Code review', 'Mentoring'],
  },
];

export const TestId = {
  CAPABILITIES_ID: 'capabilities',
  CAPABILITY: 'capability',
};
