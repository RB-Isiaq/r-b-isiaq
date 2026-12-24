export type EmploymentType = 'Full-time' | 'Contract' | 'Freelance';

export interface IExperience {
  id: number;
  role: string;
  company: string;
  product?: string;
  location: string;
  period: string;
  type: EmploymentType;
  current?: boolean;
  highlights: string[];
  stack: string[];
  note?: string;
}

export const experience: IExperience[] = [
  {
    id: 1,
    role: 'Senior Frontend Engineer',
    company: 'AI Logic Ltd (Analytics Intelligence)',
    product: 'TradeTutor · DataAssistant · AI Academy',
    location: 'Remote — Nigeria',
    period: 'Nov 2023 — Present',
    type: 'Full-time',
    current: true,
    highlights: [
      'Own the frontend of TradeTutor, a trading-education platform launched in partnership with the London Stock Exchange Group — AI strategy generation, AI-powered signalling, leaderboards, virtual-wallet credits, KYC onboarding, VAT-aware billing and the admin console with role hierarchy and audit logging.',
      'Architected a server-sent events (SSE) streaming pipeline for long-running AI strategy generation, replacing a REST endpoint that timed out at the CDN layer (60s) — 60–180s deep-analysis requests now complete reliably with real-time progress.',
      'Evolved DataAssistant, an AI data-analysis product — Google authentication, Stripe subscriptions and credit management, and integration with internal AI APIs.',
      'Designed a custom analytics data layer (trackEvent) instrumenting chat, form, auth and support flows with event enrichment, session context and error-state tracking.',
      'Shipped AI-powered chat assistants across 5 company websites, wired to the Pulse API to track product events and improve discovery.',
      'Replaced a paid LMS (Kajabi) by integrating open-source Frappe LMS for AI Academy, and built its certificate verification system.',
      'Provide technical leadership through frontend planning, code reviews and architecture discussions with cross-functional engineering teams.',
    ],
    stack: [
      'React',
      'Next.js',
      'TypeScript',
      'SSE',
      'Redux Toolkit',
      'React Query',
      'Stripe',
    ],
    note: 'Employee of the Year & Team Player (2025) · Culture Champion (2025, 2026)',
  },
  {
    id: 2,
    role: 'Frontend Engineer',
    company: 'Epevs Studio Nigeria Limited',
    product: 'SimpliRide',
    location: 'Remote — Nigeria',
    period: 'Oct 2025 — Present',
    type: 'Contract',
    current: true,
    highlights: [
      'Develop and maintain the internal operations platform for SimpliRide — driver and rider management, trip and transaction administration, fare configuration, analytics and reporting.',
      'Built the fleet-management portal for partner organisations and an airport-partners portal — vehicles, drivers, bookings, live trips, fares and payouts.',
      'Drove production hardening from an engineering audit: Content-Security-Policy rollout, self-hosted error monitoring with PII scrubbing, Lighthouse performance budgets in CI, and on-demand Google Maps loading to cut bundle weight.',
      'Contributed to the revamped SimpliRide website, improving usability, responsiveness and frontend performance across platforms.',
    ],
    stack: [
      'Next.js',
      'TypeScript',
      'Redux Toolkit',
      'React Query',
      'Socket.IO',
      'Tailwind CSS',
    ],
  },
  {
    id: 3,
    role: 'Frontend Engineer',
    company: 'TIMA',
    product: 'Endow',
    location: 'Remote — Nigeria',
    period: 'Sept 2024 — Dec 2025',
    type: 'Contract',
    highlights: [
      'Built core features for Endow, a creator-focused financial platform consolidating revenue across YouTube, Shopify, Patreon and Gumroad.',
      'Shipped Banking-as-a-Service wallet features — NGN & USD virtual accounts, cards, currency conversion and transfers — on a platform processing significant transaction volume.',
      'Implemented storefront and checkout experiences with Flutterwave and Stripe payment integrations.',
      'Delivered invoicing, custom payment links, budgeting, reporting and expense tracking.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Redux', 'Stripe', 'Flutterwave'],
  },
  {
    id: 4,
    role: 'Software Engineer',
    company: 'Independent',
    product: 'AccessCare · OurSpace · LekkiPort',
    location: 'Remote',
    period: 'Nov 2022 — Present',
    type: 'Freelance',
    highlights: [
      'Deliver paid software projects end to end — requirements, implementation, integration, testing and iteration — independently and with other engineers.',
      'Designed and built OurSpace, a short-term rental marketplace connecting hosts with travellers worldwide.',
      'Built frontend for AccessCare (digital healthcare access) and LekkiPort operational management systems.',
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'Node.js'],
  },
];

export const TestId = {
  EXPERIENCE_ID: 'experience',
  EXPERIENCE_ITEM: 'experience_item',
};
