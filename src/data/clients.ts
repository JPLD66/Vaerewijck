export type Client = {
  name: string;
  role: string;
  highlight: string;
  points: string[];
  link?: { label: string; href: string };
};

// Leadership roles get the wide cards at the top of the track record.
export const leadership: Client[] = [
  {
    name: 'Prepper Disk',
    role: 'CMO & Marketing Director · 2026',
    highlight: 'Fixed the leaky bucket before scaling traffic',
    points: [
      'Rebuilt the landing page and guarantee messaging',
      'Scenario-based ad creatives, tested on Meta first, then Reddit',
      'Repaired Meta pixel and event tracking',
    ],
  },
  {
    name: 'PureFlow / ImReadyCo',
    role: 'Interim Head of Marketing',
    highlight: 'Crossed $1M/day in ad spend',
    points: ['Led marketing during the month the brand broke $1M a day in ad spend'],
  },
  {
    name: 'Darius Lukas',
    role: 'CMO, then Head of Copy & Conversions',
    highlight: '7-figure AI info products',
    points: ['Launched 5 new funnels in 10 months', 'New products, Spanish-language launch, membership overhaul'],
  },
];

export const clients: Client[] = [
  {
    name: '4Patriots',
    role: 'Video Script Copywriter',
    highlight: '$1M+ monthly ad spend',
    link: { label: 'Watch one of my ads', href: 'https://www.youtube.com/watch?v=TqyBg4tG77s' },
    points: [
      'Dozens of long-form YouTube ad scripts for this 8-figure DTC brand',
      'Millions of views and thousands of sales',
    ],
  },
  {
    name: 'Survival Frog',
    role: 'Email Strategist',
    highlight: '4,000%+ email ROI',
    points: ['Hundreds of record-setting eCommerce emails', 'High-converting sales pages'],
  },
  {
    name: 'ShopSolar',
    role: 'Funnel Strategy',
    highlight: 'Full-stack marketing',
    points: [
      'eCom landing pages and offer consulting',
      'Solar Academy and EMP-proof offer bundles',
      'Ad creative copy and email marketing',
    ],
  },
  {
    name: 'LifeVac',
    role: 'Ad Copywriter',
    highlight: 'Control-beating ads',
    points: ['Wrote multiple winning ad controls', 'Created their new brand tagline'],
  },
  {
    name: 'Sava Bros',
    role: 'VSL Copywriter',
    highlight: 'Millions in sales',
    points: ['Dozens of survival VSLs', 'Sales pages and upsells'],
  },
];
