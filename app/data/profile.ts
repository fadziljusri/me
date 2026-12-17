// Professional profile data. Source of truth: CV V1.2.
// Keep titles, dates and links here so every page stays consistent.

export const profile = {
  name: 'Fadzil Jusri',
  title: 'Full-Stack Software Engineer',
  location: 'Malaysia',
  siteUrl: 'https://fadziljusri.com',

  // Professional career start, used to calculate years of experience
  careerStart: { year: 2017, month: 10 },

  // Permanent public CV. Updated through Google Drive versioning; never change this URL.
  resumeUrl: 'https://drive.google.com/file/d/0B74ktrbYaAtobExsWTljZEtZYmM/view',

  email: 'fadziljusri@gmail.com',

  social: {
    github: 'https://github.com/fadziljusri',
    linkedin: 'https://www.linkedin.com/in/fadziljusri',
  },

  languages: 'English (fluent) · Bahasa Malaysia (native)',
} as const

export interface Role {
  title: string
  period: string
  summary: string[]
}

export interface Employer {
  company: string
  roles: Role[]
}

export const career: Employer[] = [
  {
    company: 'Mindvalley, Inc.',
    roles: [
      {
        title: 'Full-Stack Engineer',
        period: 'Aug 2025 – Present',
        summary: [
          'Owned delivery of a reusable Payment Component SDK (Vue, Stripe Elements, PayPal), adopted across seven payment pages and processing about US$89K in its first three months.',
          'Built the Stripe Checkout Sessions integration for a next-generation custom checkout that processed over US$11M in its first six months, and helped drive the subscription plan change architecture.',
          'Implemented Auth0 social authentication and Elixir backend features for PayPal subscription upgrades.',
        ],
      },
      {
        title: 'Frontend Developer',
        period: 'Mar 2023 – Jul 2025',
        summary: [
          "Built the frontend of Mindvalley's first custom checkout experience with Stripe. The production checkout processed over US$132M in gross payment volume over approximately 2.5 years.",
          'Led a production Vue 2 to Vue 3 migration and design system migrations across applications.',
          'Established automated quality gates with ESLint, Jest and Vue Test Utils in CI.',
        ],
      },
    ],
  },
  {
    company: 'SOCAR Mobility Malaysia',
    roles: [
      {
        title: 'Full-Stack Engineer',
        period: 'Feb 2020 – Mar 2023',
        summary: [
          'Served as interim team lead for seven fellow full-stack engineers across different teams (five full-time employees, two outsourced contributors).',
          'Developed backend APIs for SOCAR and TREVO with Node.js, NestJS, Express.js and gRPC, and a worker platform for scheduled notifications, delayed jobs and analytics.',
          'Built the DASH and Buddy Driver dashboards with Nuxt and Apollo GraphQL, and CMS-enabled business websites deployed with AWS Amplify.',
        ],
      },
    ],
  },
  {
    company: 'Kidocode',
    roles: [
      {
        title: 'Junior Software Developer',
        period: 'Oct 2017 – Jan 2020',
        summary: [
          'Built a responsive scheduling application (Vue.js, Flask), an internal food ordering app (Angular, Flask) and a Telegram bot with its admin dashboard.',
        ],
      },
    ],
  },
  {
    company: 'MCSB Systems',
    roles: [
      {
        title: 'Developer Intern',
        period: 'May 2016 – Dec 2016',
        summary: ['Developed software to automate payroll reporting.'],
      },
    ],
  },
]

// The engineering focus, shown as the positioning line on Home. Payments lead as the strongest specialty.
export const positioning = ['Payments and Subscriptions', 'Software Architecture', 'AI-Driven Engineering'] as const

// Each highlight leads with a figure: a real, verifiable metric, or where there's none, a factual term from the
// work itself. Never a count made up from examples. The text adds context without repeating it.
export interface Highlight {
  title: string
  context: string
  figure?: string
  figureLabel?: string
  text: string
}

export const highlights: readonly Highlight[] = [
  {
    title: 'Custom Checkout',
    context: 'Mindvalley',
    figure: 'US$132M+',
    figureLabel: 'gross payment volume over approximately 2.5 years',
    text: "Built the frontend of Mindvalley's first custom checkout with Stripe. Later built the Stripe Checkout Sessions integration for its successor, which passed US$11M in six months.",
  },
  {
    title: 'Payment Component SDK',
    context: 'Mindvalley',
    figure: '7+',
    figureLabel: 'sales and embedded payment pages, and counting',
    text: 'Delivered a reusable Vue and Stripe Elements payment SDK with PayPal support. It processed about US$89K in its first three months.',
  },
  {
    title: 'Interim Lead Across Teams',
    context: 'SOCAR Mobility Malaysia',
    figure: '7 engineers',
    figureLabel: 'full-stack peers led across different teams',
    text: 'Stepped in as interim team lead for a group of five full-time employees and two outsourced contributors.',
  },
  {
    title: 'Mobility Platform Engineering',
    context: 'SOCAR Mobility Malaysia',
    figure: '100,000',
    figureLabel: 'jobs created in DASH in its first year',
    text: 'Built backend APIs, a worker platform for scheduled and delayed jobs, and operational dashboards, including DASH.',
  },
]

export const coreSkills = ['JavaScript', 'TypeScript', 'Vue.js', 'Nuxt', 'Node.js', 'NestJS'] as const

export const skillGroups = [
  {
    name: 'Frontend',
    items: ['Vue 2 & 3', 'Tailwind CSS', 'Vite', 'Webpack', 'Design systems'],
    extra: { label: 'Additional experience', items: ['React', 'Next.js', 'Angular'] },
  },
  {
    name: 'Backend & APIs',
    items: ['Express.js', 'Elixir', 'Phoenix', 'Laravel', 'Flask', 'REST', 'GraphQL', 'gRPC'],
  },
  {
    name: 'Architecture & Data',
    items: ['Microservices', 'SDKs', 'MySQL', 'PostgreSQL', 'MongoDB', 'Cloud Firestore'],
  },
  {
    name: 'Payments & Auth',
    items: ['Stripe', 'PayPal', 'Klarna', 'Auth0'],
  },
  {
    name: 'Quality & DevOps',
    items: ['Jest', 'Vue Test Utils', 'Cypress', 'Playwright', 'ESLint', 'AWS', 'GitHub Actions', 'CI/CD', 'Git', 'AppSignal', 'Honeycomb'],
  },
  {
    name: 'AI tools & workflows',
    items: ['Claude', 'Cursor', 'Custom AI agents', 'Agentic workflows', 'Model Context Protocol (MCP)'],
  },
  {
    name: 'Other languages',
    items: ['PHP', 'Python', 'HTML', 'CSS'],
  },
] as const

export const certification = {
  name: 'Stripe Professional Payments Developer',
  issuer: 'Stripe',
  year: 2025,
  url: 'https://stripecertifications.credential.net/65c8a645-6630-4242-a333-f31f4cbaec51#acc.I31v4cpq',
} as const

export const education = {
  degree: 'Bachelor of Technology (Information and Communication Technology)',
  school: 'Universiti Teknologi PETRONAS',
  period: '2014 – 2017',
} as const
