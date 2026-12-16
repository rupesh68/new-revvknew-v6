import {
  IconFileInvoice,
  IconBellRinging,
  IconChartLine,
  IconShieldCheck,
  IconRefresh,
  IconUsers,
  IconPalette,
  IconRocket,
  IconBrandStripe,
  IconPlug,
} from '@tabler/icons-react';

export const showcaseData = {
  testimonials: [
    {
      id: 0,
      name: 'Sarah Chen',
      designation: 'Finance Lead',
      parts: [
        { text: 'Paidin', highlight: true },
        {
          text: ' has completely changed how we collect payments. Reminders go out on their own and ',
        },
        { text: 'nothing slips through the cracks', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 1,
      name: 'Alex Rodriguez',
      designation: 'Agency Owner',
      parts: [
        { text: 'The ' },
        { text: 'dashboard', highlight: true },
        { text: ' is clear and consistent. I can see paid, pending and overdue invoices in ' },
        { text: 'seconds', highlight: true },
        { text: '.' },
      ],
    },
    {
      id: 2,
      name: 'David Kim',
      designation: 'Operations Manager',
      parts: [
        { text: 'After adopting ' },
        { text: 'Paidin', highlight: true },
        { text: ', our payouts arrived 35% faster and the ' },
        { text: 'reporting saves hours', highlight: true },
        { text: ' every month.' },
      ],
    },
  ],
  dashboard: {
    title: 'Intuitive dashboard experience',
    brand: 'Paidin',
    text: 'Simplify your billing workflow with a clean dashboard that gives you actionable insights out of the box.',
  },
  ecosystem: {
    title: 'Seamless integration ecosystem',
    brand: 'Paidin',
    text: 'Connect your favorite tools through a smart, API-ready architecture and remove data silos in seconds.',
    integrations: [
      {
        name: 'Stripe',
        desc: 'Accept cards and bank transfers with instant reconciliation',
        icon: IconBrandStripe,
      },
      {
        name: 'Zapier',
        desc: 'Automate workflows across thousands of connected apps',
        icon: IconPlug,
      },
      {
        name: 'Figma',
        desc: 'Import brand assets to style your invoice templates',
        icon: IconPalette,
      },
      {
        name: 'Vercel',
        desc: 'Deploy your payment pages globally in one click',
        icon: IconRocket,
      },
    ],
  },
  stats: [
    { value: '1,200+', label: 'Stars on GitHub' },
    { value: '22M', label: 'Active users' },
    { value: '500+', label: 'Powered apps' },
  ],
  quote: {
    text: 'Using Paidin has been like unlocking a new level of productivity. It is the perfect mix of simplicity and flexibility for our billing.',
    author: 'Saurabh, CEO',
    company: 'Northwind',
  },
};
export const heroStats = [
  { value: '$2.4M', label: 'Invoices recovered' },
  { value: '98%', label: 'On-time payments' },
  { value: '12,500', label: 'Active businesses' },
];

export const trustData = {
  quote:
    'Paidin cut our late payments in half within two months. We finally know where every invoice stands.',
  name: 'Anna Franklin',
  role: 'Owner, Lavis Studio',
  heading: 'More than 100k+ people trust our product.',
  lead: 'From freelancers to growing agencies, teams use Paidin to get paid faster and spend less time chasing invoices.',
  stats: [
    { value: '100k+', label: 'Users worldwide' },
    { value: '4.9', label: 'Average rating' },
    { value: '35%', label: 'Faster payouts' },
  ],
};

export const featureData = [
  {
    icon: IconFileInvoice,
    heading: 'Smart invoicing',
    paragraph: 'Create and send branded invoices in seconds with reusable templates.',
  },
  {
    icon: IconBellRinging,
    heading: 'Auto reminders',
    paragraph: 'Polite follow-ups go out automatically before and after the due date.',
  },
  {
    icon: IconChartLine,
    heading: 'Cash flow insights',
    paragraph: 'See what is paid, pending, and overdue on one clear dashboard.',
  },
  {
    icon: IconShieldCheck,
    heading: 'Secure payments',
    paragraph: 'Bank-grade encryption and fraud checks on every transaction.',
  },
  {
    icon: IconRefresh,
    heading: 'Recurring billing',
    paragraph: 'Set it once and let retainers and subscriptions bill themselves.',
  },
  {
    icon: IconUsers,
    heading: 'Team access',
    paragraph: 'Invite teammates and control who can view, edit, or approve.',
  },
];

export const insightsData = {
  eyebrow: 'Insights',
  heading: 'Make better business decisions with Paidin.',
  lead: 'Understand your revenue patterns, spot slow-paying clients early, and plan ahead with confidence.',
  points: [
    'Real-time revenue and aging reports',
    'Client payment behavior scoring',
    'Exportable reports for your accountant',
  ],
  tags: ['Reports', 'Forecasting', 'Analytics'],
};

export const paymentsData = {
  eyebrow: 'Payments',
  heading: 'Now it’s time to change how you get paid.',
  lead: 'Accept cards, bank transfers, and wallets from one payment link, with money in your account faster.',
  points: ['One-click payment links', 'Multi-currency support', 'Instant payout tracking'],
};
