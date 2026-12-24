export const TestId = {
  HERO_ID: 'heroId',
  HERO_IMG: 'heroImage',
  HERO_NAME: 'heroName',
  HERO_STATS: 'heroStats',
};

export interface IHeroStat {
  value: string;
  label: string;
}

export const content = {
  stacks: ['React', 'Next.js', 'TypeScript', 'Node.js', 'NestJS', 'LLM APIs'],
  stats: [
    { value: '4+', label: 'years shipping production software' },
    { value: 'LSEG', label: 'partner platform I engineer' },
    { value: '180s', label: 'AI jobs streamed live over SSE' },
    { value: '5', label: 'production sites running AI assistants' },
  ] as IHeroStat[],
  domains: [
    'AI Products',
    'LLM Integration',
    'Fintech',
    'Banking-as-a-Service',
    'SaaS Platforms',
    'EdTech',
    'Mobility',
    'Healthcare',
  ],
};
