import {
  IconAward,
  IconBolt,
  IconChartBar,
  IconHeartHandshake,
  IconLeaf,
  IconMail,
  IconNews,
  IconUsers,
  IconWorld,
} from '@tabler/icons-react';

export const MEDIA_KITS = [
  { value: 'ENTERPRISE_CORPORATE', file: '/downloads/enterprise-corporate-media-kit.pdf' },
  { value: 'PUBLISHER_MEDIA_PARTNER', file: '/downloads/publisher-media-partner-kit.pdf' },
  { value: 'DEMAND_GEN_AGENCY', file: '/downloads/demand-gen-agency-capability-kit.pdf' },
  { value: 'LEAD_GEN_SPONSORSHIP', file: '/downloads/lead-gen-campaign-sponsorship-kit.pdf' },
];

export const MEDIA_KIT_TYPES = MEDIA_KITS.map((kit) => kit.value);

export const MEDIA_KIT_CATEGORIES = [
  {
    id: 'audience',
    icon: IconUsers,
    stats: [
      { key: 'teams', value: '15,000+' },
      { key: 'readers', value: '48K' },
      { key: 'decisionMakers', value: '62%' },
    ],
    highlights: [
      { key: 'subscribers', icon: IconMail },
      { key: 'operations', icon: IconUsers },
      { key: 'openRate', icon: IconChartBar },
      { key: 'energy', icon: IconBolt },
      { key: 'countries', icon: IconWorld },
    ],
  },
  {
    id: 'reach',
    icon: IconWorld,
    stats: [
      { key: 'visits', value: '2.4M' },
      { key: 'press', value: '120+' },
      { key: 'countries', value: '18' },
    ],
    highlights: [
      { key: 'articles', icon: IconNews },
      { key: 'visits', icon: IconWorld },
      { key: 'time', icon: IconChartBar },
      { key: 'inboxes', icon: IconMail },
      { key: 'followers', icon: IconUsers },
    ],
  },
  {
    id: 'impact',
    icon: IconLeaf,
    stats: [
      { key: 'capacity', value: '340 MW' },
      { key: 'co2', value: '1.2M t' },
      { key: 'projects', value: '210+' },
    ],
    highlights: [
      { key: 'installed', icon: IconBolt },
      { key: 'co2', icon: IconLeaf },
      { key: 'projects', icon: IconChartBar },
      { key: 'countries', icon: IconWorld },
      { key: 'communities', icon: IconUsers },
    ],
  },
  {
    id: 'partners',
    icon: IconHeartHandshake,
    stats: [
      { key: 'partners', value: '85+' },
      { key: 'awards', value: '12' },
      { key: 'repeat', value: '94%' },
    ],
    highlights: [
      { key: 'partners', icon: IconHeartHandshake },
      { key: 'awards', icon: IconAward },
      { key: 'repeat', icon: IconChartBar },
      { key: 'reports', icon: IconNews },
      { key: 'events', icon: IconUsers },
    ],
  },
];
