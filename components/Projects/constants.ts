import * as uuid from 'uuid';
import { IProject } from '@/interfaces';

export const projectTimeline: IProject[] = [
  {
    id: uuid.v7(),
    title: 'IRB Forge',
    description:
      'A multi-tenant SaaS platform for mentorship communities that I designed and built solo, end to end. Organisations, role-based access, cohort programs, group channels and Stripe subscriptions behind a NestJS API with Redis/BullMQ job queues; a Feature-Sliced Design Next.js client; and a React Native app with native push notifications and silent token refresh.',
    imgPath: '/irb-forge.png',
    live: 'https://irb-forge-fe.vercel.app/',
    repos: [
      { label: 'Frontend', href: 'https://github.com/RB-Isiaq/irb-forge-fe' },
      { label: 'Backend', href: 'https://github.com/RB-Isiaq/irb-forge' },
      { label: 'Mobile', href: 'https://github.com/RB-Isiaq/irb-forge-mobile' },
      {
        label: 'Android APK',
        href: 'https://github.com/RB-Isiaq/irb-forge-mobile/releases/latest',
      },
    ],
    impact: 'Solo build: NestJS API · Next.js web · native mobile',
    stack: [
      'NestJS',
      'Next.js',
      'React Native',
      'Expo',
      'TypeScript',
      'TanStack Query',
      'Zustand',
      'PostgreSQL',
      'Redis',
      'Stripe',
    ],
    type: 'personal',
    featured: true,
  },
  {
    id: uuid.v7(),
    title: 'TradeTutor',
    description:
      'A trading-education platform launched in partnership with the London Stock Exchange Group. I own the frontend: AI strategy generation streamed over SSE with live progress, AI-powered signalling, leaderboards, a virtual-wallet credit system, KYC onboarding and VAT-aware billing — plus the admin console that drives plans and features without a release.',
    imgPath: '/tradetutor.png',
    live: 'https://www.londonstockexchange.com/personal-investing/tools/tradetutor-strategy-simulator/',
    impact: 'LSEG partnership · real-time AI streaming',
    stack: ['React', 'Vite', 'Redux Toolkit', 'React Query', 'SSE', 'Stripe'],
    type: 'client',
    featured: true,
  },
  {
    id: uuid.v7(),
    title: 'Endow',
    description:
      'A creator-focused financial management platform — tracking revenue across YouTube, Shopify, Patreon and Gumroad, with Banking-as-a-Service wallets (NGN/USD virtual accounts, cards, currency conversion, transfers), storefront and invoicing.',
    imgPath: '/endow.png',
    live: 'https://app.getendow.com/',
    impact: 'Banking-as-a-Service · multi-currency wallets',
    stack: ['Next.js', 'TypeScript', 'Redux Toolkit', 'Stripe', 'Flutterwave'],
    type: 'client',
  },
  {
    id: uuid.v7(),
    title: 'ClearWhy',
    description:
      'Interview practice for international students preparing for university credibility interviews. Timed mock interviews with video or audio recording, playback and a self-review rubric — privacy-first, with no accounts and recordings that never leave the browser.',
    imgPath: '/clearwhy.png',
    live: 'https://clearwhy.vercel.app',
    impact: 'Privacy-first: local-only recording & storage',
    stack: [
      'Next.js',
      'React',
      'TypeScript',
      'IndexedDB (Dexie)',
      'MediaRecorder API',
      'Playwright',
    ],
    type: 'personal',
  },
  {
    id: uuid.v7(),
    title: 'OurSpace',
    description:
      'A short-term rental marketplace I designed and built for a client — hosts list apartments, travellers discover and book them worldwide.',
    live: 'https://www.exploreourspace.com/',
    imgPath: '/ourspace.png',
    stack: ['React', 'Next.js', 'TypeScript'],
    type: 'client',
  },
  {
    id: uuid.v7(),
    title: 'AccessCare',
    description:
      'A healthcare solution providing convenient, accessible care — connecting patients with experienced healthcare professionals across the globe.',
    imgPath: '/access-care.png',
    live: 'https://accesscare.sfhaccess.com/',
    stack: ['React', 'TypeScript'],
    type: 'client',
  },
  {
    id: uuid.v7(),
    title: 'LekkiPort',
    description:
      'An operations and database management system built to explore, extract, transform and make data-driven decisions for the business.',
    imgPath: '/lekkiport.png',
    live: 'https://oms.lekkiportdw.com/',
    stack: ['React', 'TypeScript'],
    type: 'client',
  },
  {
    id: uuid.v7(),
    title: 'Knowledge Base Scraper',
    description:
      'A document-ingestion pipeline for AI knowledge bases. Scrapes blogs, newsletters and PDFs with bounded concurrency, strips boilerplate, converts to clean Markdown and chunks content by section, ready for embedding and retrieval (RAG).',
    imgPath: '/knowledge-base-scraper.png',
    github: 'https://github.com/RB-Isiaq/knowledge-base-scraper',
    live: 'https://web-knowledge-base-scraper.vercel.app/',
    impact: 'RAG-ready ingestion: scrape → clean → chunk',
    stack: ['Next.js', 'Express', 'TypeScript', 'Puppeteer', 'Cheerio'],
    type: 'personal',
  },
];

export const TestId = {
  PROJECTS_ID: 'projects_id',
  PROJECTS_CONTAINER_ID: 'project_container_id',
  PROJECT_ID: 'project_id',
};

export const types = ['all', 'client', 'personal'];

export const typeLabels: Record<string, string> = {
  all: 'All work',
  client: 'Client & employer',
  personal: 'Independent builds',
};
