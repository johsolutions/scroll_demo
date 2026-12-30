export interface ServiceItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  deliverables: string[];
  metricValue: string;
  metricLabel: string;
  stack: string[];
}

export interface CaseStudy {
  id: string;
  num: string;
  category: string;
  client: string;
  title: string;
  summary: string;
  challenge: string;
  architecture: string;
  image: string;
  impactPrimary: string;
  impactLabel: string;
  secondaryMetrics: { value: string; label: string }[];
  stack: string[];
}

export interface PipelineStage {
  step: string;
  role: string;
  title: string;
  detail: string;
  telemetry: string;
}

export interface ComparisonRow {
  dimension: string;
  traditional: string;
  johSolutions: string;
}

export interface SquadPillar {
  role: string;
  title: string;
  focus: string;
  metric: string;
}

export const NAV_LINKS = [
  { label: 'Capabilities', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Growth Loop', href: '#systems' },
  { label: 'Team Joh', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const HERO_METRICS = [
  { value: '4.2x+', label: 'Blended Meta ROAS', highlight: true },
  { value: '< 2s', label: 'AI Agent Lead Reply', highlight: false },
  { value: '50+', label: 'Sites & Funnels Live', highlight: false },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'sites',
    num: '01',
    tag: 'WEB & FUNNELS',
    title: 'Digital Marketing Websites',
    tagline: 'Conversion-engineered brand sites & high-speed landing funnels.',
    description:
      'We architect bespoke websites designed around buyer clarity, sub-second loads, and clean tracking — turning paid social clicks into booked calls and purchases.',
    image: '/assets/project-velora-site.jpg',
    deliverables: [
      'Conversion-First UI/UX & Persuasive Copywriting',
      'Sub-Second React / Next.js Builds & Fluid Motion',
      'Meta Pixel, Conversions API & GA4 Server Tracking',
      'Offer Landing Pages, Quiz Funnels & Lead Magnets',
    ],
    metricValue: '+215%',
    metricLabel: 'Avg. Funnel Lift',
    stack: ['Next.js', 'Tailwind CSS', 'CAPI', 'Technical SEO'],
  },
  {
    id: 'meta-ads',
    num: '02',
    tag: 'PAID ACQUISITION',
    title: 'Meta Ads Scaling Engine',
    tagline: 'Full-funnel Instagram & Facebook campaigns built on creative velocity.',
    description:
      'From scroll-stopping hook testing to disciplined CBO/ABO scaling and retargeting sequences, we turn Meta Ads into a predictable, measurable revenue channel.',
    image: '/assets/project-meta-ads.jpg',
    deliverables: [
      'Weekly Creative Angles & Hook Testing Sprints',
      'Full-Funnel Architecture (Cold, Warm & Retargeting)',
      'Server-Side CAPI Attribution & Event Match Quality',
      'Transparent Live ROAS & CPA Performance Reporting',
    ],
    metricValue: '4.2x',
    metricLabel: 'Blended ROAS',
    stack: ['Meta Ads', 'Conversions API', 'Creative Lab', 'Retargeting'],
  },
  {
    id: 'ai-agents',
    num: '03',
    tag: 'AUTONOMOUS AI',
    title: '24/7 AI Agents & Automation',
    tagline: 'Intelligent digital staff qualifying leads across WhatsApp, IG & Web.',
    description:
      'We train custom AI agents on your offers, pricing, and brand voice — replying in under 2 seconds, qualifying buyer intent, booking meetings, and syncing your CRM automatically.',
    image: '/assets/project-apex-ai.jpg',
    deliverables: [
      'WhatsApp Cloud API, Instagram DM & Web AI Agents',
      'Automated Qualification, Pricing Q&A & Booking',
      'CRM Pipeline Sync, Follow-Up Drips & Alerts',
      'Custom Multi-Agent Workflows via n8n & LLMs',
    ],
    metricValue: '86%',
    metricLabel: 'Inquiries Automated',
    stack: ['OpenAI / Gemini', 'WhatsApp API', 'n8n', 'CRM Webhooks'],
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'velora-d2c',
    num: '01',
    category: 'META ADS + FUNNEL SITE',
    client: 'D2C Lifestyle Brand',
    title: 'High-Velocity Storefront & Meta Ads Scale-Up',
    summary:
      'Rebuilt the mobile buying funnel for sub-second speed, fixed server-side Meta CAPI attribution, and launched weekly UGC creative sprints.',
    challenge:
      'Ad spend was plateauing at 1.9x ROAS due to slow 4.8s mobile page loads and lost iOS attribution events.',
    architecture:
      'Custom React conversion landing page (0.65s LCP) + Conversions API deduplication + 12 new video hooks per month.',
    image: '/assets/project-velora-site.jpg',
    impactPrimary: '4.8x ROAS',
    impactLabel: 'Scaled from 1.9x in 60 days',
    secondaryMetrics: [
      { value: '+168%', label: 'Checkout CVR' },
      { value: '-34%', label: 'Cost Per Purchase' },
    ],
    stack: ['Next.js Funnel', 'Meta Ads', 'Server CAPI', 'Creative Sprints'],
  },
  {
    id: 'apex-realty-ai',
    num: '02',
    category: 'AI AGENTS + META LEADS',
    client: 'Luxury Real Estate Group',
    title: 'WhatsApp AI Sales Concierge & Viewing Engine',
    summary:
      'Connected Click-to-WhatsApp Meta Ads directly to a multilingual AI Agent that qualifies buyer budgets, sends floor plans, and books site visits.',
    challenge:
      'Over 65% of evening and weekend Meta leads went cold because sales reps replied 6–12 hours later.',
    architecture:
      'Click-to-WhatsApp Meta Funnel → WhatsApp Cloud API AI Agent → Automated budget qualification → HubSpot + Calendar booking.',
    image: '/assets/project-apex-ai.jpg',
    impactPrimary: '3.1x',
    impactLabel: 'More Qualified Site Visits',
    secondaryMetrics: [
      { value: '1.9s', label: 'Avg. Reply Time' },
      { value: '91%', label: 'Auto-Qualified' },
    ],
    stack: ['WhatsApp AI Agent', 'Meta CTWA', 'n8n', 'HubSpot Sync'],
  },
  {
    id: 'aura-clinics',
    num: '03',
    category: 'META ADS + AI BOOKING',
    client: 'Multi-Location Aesthetic Clinic',
    title: 'Paid Social Engine & 24/7 Instagram DM Booking Agent',
    summary:
      'Paired local Meta video retargeting with an intelligent Instagram DM & web AI receptionist that answers treatment questions and fills appointment calendars.',
    challenge:
      'High ad clicks on Instagram reels were flooding DMs faster than the front desk could answer, wasting ad budget.',
    architecture:
      'Hyper-local Meta Ads + Instant IG DM AI Concierge trained on treatment packages + automated reminder sequences.',
    image: '/assets/project-aura-site.jpg',
    impactPrimary: '420+',
    impactLabel: 'Monthly Bookings Automated',
    secondaryMetrics: [
      { value: '-62%', label: 'Lower Ad CPL' },
      { value: '24/7', label: 'Zero Missed DMs' },
    ],
    stack: ['Meta Retargeting', 'IG DM AI Agent', 'Conversion Site'],
  },
  {
    id: 'kinetix-b2b',
    num: '04',
    category: 'FULL GROWTH STACK',
    client: 'B2B Tech & Advisory Firm',
    title: 'Unified Digital Portfolio, Retargeting & AI Intake',
    summary:
      'Engineered an interactive flagship website connected to full-funnel Meta retargeting and an autonomous AI qualification agent synced to Slack & Calendly.',
    challenge:
      'High-ticket prospects visited the site once and bounced without booking, leaving leadership guessing which channels drove revenue.',
    architecture:
      'Interactive conversion web studio + retargeting pixel cohorts + AI intake assistant qualifying scope before calendar unlock.',
    image: '/assets/project-kinetix-site.jpg',
    impactPrimary: '$180K+',
    impactLabel: 'Attributed Pipeline / Qtr',
    secondaryMetrics: [
      { value: '5.4%', label: 'Visitor-to-Lead' },
      { value: '14 hrs', label: 'Saved / Week' },
    ],
    stack: ['Web Architecture', 'Meta Retargeting', 'AI Intake Agent'],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: '01',
    role: 'ACQUISITION',
    title: 'Precision Meta Ads Capture Demand',
    detail:
      'Scroll-stopping creatives reach high-intent buyers across Instagram & Facebook, routing qualified traffic with clean UTM and server-side CAPI telemetry.',
    telemetry: 'CTR 2.9% · CAPI MATCH 9.4/10',
  },
  {
    step: '02',
    role: 'CONVERSION',
    title: 'High-Speed Marketing Site Converts',
    detail:
      'Prospects land on a bespoke Joh Solutions digital storefront built for instant clarity, authority, and zero checkout or lead-form friction.',
    telemetry: 'LOAD 0.65s · CVR 6.4%',
  },
  {
    step: '03',
    role: 'AUTONOMY',
    title: '24/7 AI Agent Qualifies & Books',
    detail:
      'Within 2 seconds of an inquiry on WhatsApp, Instagram DM, or Web, our AI Agent answers questions, qualifies budget, and books the meeting.',
    telemetry: 'REPLY 1.8s · 24/7 ACTIVE',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: 'Lead Response Speed',
    traditional: '4–18 hours manual follow-up (cold leads)',
    johSolutions: 'Under 2 seconds via 24/7 Autonomous AI Agents',
  },
  {
    dimension: 'Web & Ad Alignment',
    traditional: 'Disconnected freelancer site + generic ads',
    johSolutions: 'Unified funnel, CAPI tracking & ad creative lab',
  },
  {
    dimension: 'Reporting & Focus',
    traditional: 'Vanity reach, clicks & opaque PDFs',
    johSolutions: 'Live ROAS, qualified bookings & net revenue',
  },
];

export const SQUAD_PILLARS: SquadPillar[] = [
  {
    role: 'DIVISION 01',
    title: 'Conversion Web Studio',
    focus: 'Custom React/Next.js digital marketing sites, interactive landing funnels, and speed-first UI architecture.',
    metric: '< 0.8s Load',
  },
  {
    role: 'DIVISION 02',
    title: 'Meta Performance Lab',
    focus: 'Hook-driven ad creatives, full-funnel Meta Ads scaling, Conversions API setup, and disciplined ROAS growth.',
    metric: '4.2x+ ROAS',
  },
  {
    role: 'DIVISION 03',
    title: 'AI Agents Engineering',
    focus: '24/7 WhatsApp, Instagram DM & Web AI sales agents, n8n workflows, and automated CRM pipelines.',
    metric: '24/7 Active',
  },
];

export const SERVICE_OPTIONS = [
  'Digital Marketing Website',
  'Meta Ads Scaling',
  'Autonomous AI Agents',
  'Complete Growth System',
];
