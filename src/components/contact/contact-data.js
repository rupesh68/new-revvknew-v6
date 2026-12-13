import { IconFileAnalytics, IconKey, IconScan, IconShieldCheck } from '@tabler/icons-react';

export const AVATARS = [1, 2, 3].map((n) => `/home/cta/avatar-${n}.jpg`);

export const AUDIENCE = { value: '5.3K', label: 'B2B audience connections' };

export const STATS = [
  { value: '82%', label: 'Manual tasks eliminated' },
  { value: '99.9%', label: 'Design consistency' },
  { value: '520K+', label: 'Assets created' },
];

export const SECURITY_FEATURES = [
  { icon: IconShieldCheck, title: 'SOC 2 Type II', description: 'Certified security controls.' },
  {
    icon: IconKey,
    title: 'Scoped OAuth',
    description: 'Least-privilege access, per tool and per user.',
  },
  {
    icon: IconFileAnalytics,
    title: 'Every action logged',
    description: 'User, team, project, action, and outcome.',
  },
  {
    icon: IconScan,
    title: 'SSO & SCIM',
    description: 'Single sign-on with directory-synced access.',
  },
];
