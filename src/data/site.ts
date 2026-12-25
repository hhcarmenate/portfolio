/**
 * All portfolio copy lives here. Both layers of the page (the interface and the
 * code behind it) are rendered from this data.
 */

export const profile = {
  name: 'Henry Carmenate',
  roles: ['Senior Full-Stack Engineer', 'Backend Engineer', 'Fintech and Platform Engineer'],
  availability: 'Available for remote roles · Miami, FL',
  stack: 'PHP · Laravel · Vue.js · .NET · Angular · SQL · AWS',
};

/** Contact card in the hero */
export const heroContact = [
  { key: 'email', label: 'henrycarmenateg@gmail.com', href: 'mailto:henrycarmenateg@gmail.com', aria: 'Send email to Henry Carmenate' },
  { key: 'phone', label: '(786) 316-5465', href: 'tel:+1-786-316-5465', aria: 'Call +1 (786) 316-5465' },
  { key: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/henry-carmenate/', aria: 'Visit LinkedIn profile' },
  { key: 'github', label: 'GitHub', href: 'https://github.com/hhcarmenate', aria: 'Visit GitHub profile' },
];

export const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const stats = [
  { value: '15+', label: 'yrs in production', key: 'yearsInProduction' },
  { value: '40+', label: 'modules migrated', key: 'modulesMigrated' },
  { value: '35%', label: 'load-time win', key: 'loadTimeWin' },
];

export const summary = {
  highlights: [
    'Led the rebuild of a customer banking portal with Vue 3 and Vite at TBO Bank.',
    'Worked on a multi-brand lending platform at Hyphen and migrated legacy integrations from SOAP to REST.',
    'Now building insurance applications with .NET 10 and Angular 21 at Trulydata, with AI-assisted development in implementation, code review, and automated testing.',
  ],
  coreStack: [
    'PHP',
    'Laravel 11/12',
    'Vue 3 · Vite',
    'Pinia',
    'TypeScript',
    '.NET 10',
    'Angular 21',
    'REST APIs',
    'MySQL · PostgreSQL',
    'AWS',
    'Docker / CI/CD',
  ],
  trusted: [
    { name: 'TBO Bank', href: 'https://www.linkedin.com/company/the-bank-of-orrick/', logo: '/logos/the_bank_of_orrick_logo.jfif' },
    { name: 'Hyphen Finance', href: 'https://www.linkedin.com/company/hyphenfi/', logo: '/logos/hyphenfi_logo.jfif' },
    { name: 'OPENLANE', href: 'https://www.linkedin.com/company/openlane/', logo: '/logos/kar_auction_services_inc_logo.jfif' },
  ],
};

export const projectsIntro = {
  eyebrow: 'Selected work',
  title: 'What I’m building now',
  text: 'Personal projects in active development, built with the same care as client work.',
};

export const projects = [
  {
    file: 'quinvite.ts',
    kind: 'Personal project',
    title: 'Quinvite — Digital Invitations',
    description:
      'A personal project for quinceañeras and weddings, currently in development. Hosts can customize digital invitations, track RSVPs via WhatsApp, and arrange seating by table.',
    highlight: 'The API is built with Laravel and the web app with Vue 3 and Pinia.',
    decision:
      'Each invitation keeps the template version it was published with, so later design changes won’t affect invitations already sent.',
    tags: ['Laravel', 'PHP', 'Vue.js', 'TypeScript', 'REST APIs'],
    primary: { label: 'Ask about it', href: '#contact' },
    secondary: { label: 'See related skills', href: '#skills' },
    code: [
      'export const project: Project = {',
      '  name: "Quinvite",',
      '  kind: "Personal project",',
      '  events: ["quinceañeras", "weddings"],',
      '  features: {',
      '    invitations: "Customizable, versioned templates",',
      '    rsvp: "Tracked via WhatsApp",',
      '    seating: "Arranged by table",',
      '  },',
      '  stack: ["Laravel", "Vue 3", "Pinia", "TypeScript"],',
      '};',
    ],
  },
  {
    file: 'stet.ts',
    kind: 'Open-source project',
    title: 'Stet — AI Editorial Team',
    description:
      'An open-source command-line tool that turns a technical topic into a sourced LinkedIn draft. Separate AI sessions research, write and edit each post.',
    highlight:
      'Built in Go using only the standard library. Only the researcher can use the web; the writer and editor have no tools.',
    decision:
      'Each approval is tied to the exact text, so any later change voids it, and a person confirms the final draft.',
    tags: ['Go', 'AI Agents', 'Claude Code', 'CLI', 'Open source'],
    primary: { label: 'View on GitHub', href: 'https://github.com/hhcarmenate/stet' },
    secondary: { label: 'See related skills', href: '#skills' },
    code: [
      'export const project: Project = {',
      '  name: "Stet",',
      '  kind: "Open-source project",',
      '  roles: {',
      '    researcher: "Finds sources on the web",',
      '    writer: "Drafts from the research",',
      '    editor: "Approves or blocks the draft",',
      '  },',
      '  approval: "Tied to the exact text",',
      '  stack: ["Go", "Claude Code"],',
      '};',
    ],
  },
];

export const principles = [
  {
    title: 'Architecture First',
    text: 'API-driven design, clean service boundaries, and modular Laravel structures that scale.',
    file: 'architecture-first.ts',
    code: ['const design = "API-driven";', 'const boundaries = "clean service boundaries";', 'const structure = "modular Laravel";'],
  },
  {
    title: 'Performance Mindset',
    text: 'Measure first, optimize second. Frontend performance and backend resiliency are non-negotiable.',
    file: 'performance.ts',
    code: ['const order = ["measure", "optimize"];', 'const nonNegotiable = ["frontend performance", "backend resiliency"];'],
  },
  {
    title: 'Product-Oriented',
    text: 'I build with users in mind—balancing technical excellence with business impact.',
    file: 'product.ts',
    code: ['const balance = ["technical excellence", "business impact"];'],
  },
  {
    title: 'Long-Term Maintainability',
    text: 'Readable code, strong validation layers, and systems designed for future teams.',
    file: 'maintainability.ts',
    code: ['const code = "readable";', 'const validation = "strong layers";', 'const audience = "future teams";'],
  },
];

export const experienceIntro = {
  eyebrow: 'Experience',
  title: 'Production systems, measurable outcomes',
  text: 'Not a job listing—evidence of shipping, hardening, and improving software under real constraints: performance, integrations, and operational scale.',
};

interface Role {
  company: string;
  role: string;
  range: string;
  context: string;
  contributions: string[];
  impact?: { text: string; highlight?: string; after?: string }[];
  tech: string[];
}

export const roles: Role[] = [
  {
    company: 'Trulydata Technology Group',
    role: 'Full-Stack Developer',
    range: 'Oct 2026 – Present',
    context: 'Insurance applications built with .NET 10 and Angular 21—agent portal, back-office tools, and notifications.',
    contributions: [
      'Built a transactional notification system for an insurance portal covering proposals, applications, and policy milestones: about 30 email templates in English, Spanish, and Portuguese, configurable reminders, Hangfire jobs, and Azure Blob Storage.',
      'Integrated a third-party e-signature API with background processing, bounded retries, authenticated webhooks, and status tracking.',
      'Built a back-office tool to preview and test notifications with sample data, plus Angular landing pages and in-app notifications for insurance agents.',
      'Used Claude Code subagents for analysis, implementation, review, and testing; wrote xUnit tests with Moq and EF6 Code-First migrations, submitted through Azure DevOps pull requests.',
    ],
    tech: ['.NET 10', 'Angular 21', 'Hangfire', 'Azure Blob Storage', 'EF6', 'xUnit', 'Azure DevOps'],
  },
  {
    company: 'TBO Bank',
    role: 'Senior Full-Stack Engineer',
    range: 'Feb 2025 – Jan 2026',
    context:
      'White-label digital banking platform—modernizing customer-facing portals and operational workflows for production scale.',
    contributions: [
      'Led the full modernization of the customer banking portal, migrating from a legacy stack to Vue 3 + Vite and significantly improving maintainability and performance.',
      'Designed secure API-driven frontend architectures for internal banking services.',
      'Integrated high-volume loan lifecycle workflows via internal and third-party APIs.',
      'Implemented operational ticketing workflows and customer identity synchronization.',
      'Refactored backend services to improve validation layers, resiliency, and fault tolerance.',
    ],
    impact: [
      { text: 'Cut portal load times by roughly ', highlight: '~35%', after: ' after the rebuild.' },
      { text: 'Shipped production features across core banking modules with measurable UX and ops wins.' },
    ],
    tech: ['Laravel', 'Vue 3', 'Vite', 'AWS', 'MySQL', 'Tailwind'],
  },
  {
    company: 'Hyphen',
    role: 'Senior Full-Stack Engineer',
    range: 'Sep 2021 – Feb 2025',
    context:
      'Product-led lending technology—performance, multi-brand delivery, and services that scale with the business.',
    contributions: [
      'Designed and maintained a multi-brand white-label fintech platform, supporting multiple lenders under a single core system.',
      'Built and evolved the internal admin platform used by customer service teams to manage loans, tickets, and customer data.',
      'Developed customer-facing portals and multiple loan application journeys tailored to applicant types and business rules.',
      'Architected large-scale migrations from Vue 2 to Vue 3 + Vite across the platform ecosystem, covering 40+ modules.',
      'Built modular Laravel architectures integrated with AWS S3, SES, and SQS.',
    ],
    impact: [
      {
        text: 'Replaced legacy SOAP partner integrations with ',
        highlight: 'clean REST APIs',
        after: ', reducing onboarding complexity and long-term maintenance.',
      },
      { text: 'Delivered production-ready capabilities across lending modules with clear ownership from schema to UI.' },
    ],
    tech: ['Laravel', 'PHP', 'Vue', 'Vuetify', 'AWS', 'MySQL', 'Tailwind'],
  },
  {
    company: 'KAR Global (High Tech Locksmith)',
    role: 'Senior PHP / Full-Stack Engineer',
    range: 'Apr 2016 – Sep 2021',
    context:
      'E-commerce and field-service operations—real-time dispatch, mobile touchpoints, and mission-critical reliability.',
    contributions: [
      'Built a proprietary CRM platform from scratch using Laravel, Vue, MySQL, and Redis.',
      'Designed secure OAuth2 APIs integrating Android applications with Firebase Cloud Messaging.',
      'Developed real-time operational workflows using Node.js, Socket.io, and Redis.',
      'Integrated third-party SOAP services for electronic payment processing.',
      'Created scalable microservices with AWS Lambda.',
      'Optimized backend performance and database queries, increasing system reliability.',
    ],
    impact: [
      {
        text: 'Proprietary CRM and dispatch stack ',
        highlight: 'in daily field use',
        after: ', connecting Android apps, OAuth2 APIs, and Firebase messaging.',
      },
      { text: 'Raised backend throughput and reduced infra cost through focused service decomposition and observability.' },
    ],
    tech: ['Laravel', 'Vue', 'Node.js', 'Redis', 'MySQL', 'AWS'],
  },
  {
    company: 'Freelance',
    role: 'Software Engineer',
    range: 'Dec 2014 – Nov 2015',
    context: 'Custom web applications in Cuba—end-to-end delivery across the full SDLC.',
    contributions: [
      'Developed web applications using Symfony, Laravel, Doctrine ORM, and MySQL.',
      'Designed relational data models and secure authentication layers.',
      'Built responsive UIs with Bootstrap, jQuery, and AngularJS.',
      'Implemented PDF generation workflows and participated across the full SDLC.',
    ],
    tech: ['Symfony', 'Laravel', 'Doctrine ORM', 'MySQL', 'AngularJS'],
  },
  {
    company: 'Desoft / University of Medical Sciences',
    role: 'Software Engineer',
    range: 'Jan 2010 – Nov 2014',
    context: 'Healthcare web platforms in Villa Clara, Cuba—internal systems, sensitive data, and long-term maintainability.',
    contributions: [
      'Designed and developed healthcare web platforms using PHP, Symfony, MySQL, and Doctrine ORM.',
      'Built secure access control systems and relational data models.',
      'Created responsive user interfaces with Bootstrap and jQuery.',
      'Migrated applications from development to production and supported live systems.',
    ],
    impact: [
      { text: 'Improved trustworthiness and stability of internal tools used by faculty and administration.' },
    ],
    tech: ['PHP', 'Symfony', 'Doctrine ORM', 'MySQL', 'jQuery'],
  },
  {
    company: 'Radio Sagua',
    role: 'Software Developer',
    range: 'Sep 2008 – Dec 2009',
    context: 'Internal web systems for a regional radio station in Cuba.',
    contributions: [
      'Developed and maintained internal web systems for a regional radio station.',
      'Built full-stack features across UI, backend, and basic infrastructure layers.',
      'Supported production systems and resolved operational issues.',
    ],
    tech: [],
  },
];

export const education = {
  school: 'Universidad de las Ciencias Informáticas',
  degree: 'Engineering Degree, Computer Science and Engineering',
  range: '2003 – 2008',
};

export const skillsIntro = {
  eyebrow: 'Skills',
  title: 'A clear capability map',
  text: 'Structured strengths across the stack — how systems are designed, built, shipped, and kept reliable.',
};

export const skills = [
  {
    name: 'backend',
    title: 'Backend & Architecture',
    summary:
      'Designing scalable backend systems with clean architecture, modular design, and long-term maintainability.',
    tags: [
      'Laravel · PHP',
      '.NET · Hangfire',
      'Go',
      'API Design (REST)',
      'Modular Systems',
      'Event-driven design',
      'DDD principles',
      'Microservices',
    ],
  },
  {
    name: 'frontend',
    title: 'Frontend Systems',
    summary:
      'Building modern, high-performance interfaces with strong component architecture and maintainable UI systems.',
    tags: [
      'Vue 3 · Vite · Pinia',
      'Angular',
      'TypeScript',
      'Vuetify · Tailwind CSS',
      'Component Architecture',
      'Responsive UI',
      'Frontend Performance',
      'Testing (Vitest)',
    ],
  },
  {
    name: 'infrastructure',
    title: 'Data & Infrastructure',
    summary:
      'Managing data layers, integrations, and cloud services to support reliable, production-grade systems.',
    tags: [
      'MySQL · PostgreSQL',
      'AWS (S3 · SES · SQS · Lambda)',
      'Azure Blob Storage',
      'Docker',
      'Queues & background jobs',
      'CI/CD · Azure DevOps',
      'System integrations',
    ],
  },
  {
    name: 'workflows',
    title: 'Engineering & AI Workflows',
    summary:
      'Applying structured engineering practices and AI-assisted workflows to improve speed, quality, and system reliability.',
    tags: [
      'Clean Architecture',
      'Testing & Debugging',
      'Performance Optimization',
      'Code Reviews',
      'AI-assisted development',
      'Spec-driven workflows',
      'AI agents · Multi-agent workflows',
      'Claude Code · Subagents',
      'Agent skills & plugins',
      'Prompt design · Structured outputs',
      'Agent permissions · Human review',
    ],
  },
];

export const contact = {
  eyebrow: 'Contact',
  channelsLabel: 'Direct lines',
  title: 'Let’s build something that holds up in production',
  text: 'Roles, contracts, or technical collaboration — I read messages promptly and keep follow-ups concrete.',
  note: 'Prefer a quick thread first — share stack, timeline, and what “done” looks like; I’ll respond with clarity on fit and next steps.',
  formTitle: 'Send a message',
  formText: 'I’ll follow up by email. No spam — product talk only.',
  channels: [
    { key: 'email', label: 'Email', value: 'henrycarmenateg@gmail.com', href: 'mailto:henrycarmenateg@gmail.com' },
    { key: 'phone', label: 'Phone', value: '(786) 316-5465', href: 'tel:+1-786-316-5465' },
    { key: 'linkedin', label: 'LinkedIn', value: 'henry-carmenate', href: 'https://www.linkedin.com/in/henry-carmenate/' },
  ],
};

export const footer = {
  headline: 'Senior Full-Stack Engineer — production systems with Laravel, Vue.js, .NET, and Angular.',
  text: 'Based in Miami, FL. Open to remote roles and thoughtful contract work.',
  explore: [
    { href: '#projects', label: 'Projects' },
    { href: '#philosophy', label: 'Philosophy' },
    { href: '#experience', label: 'Experience' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
  ],
  connect: [
    { href: 'mailto:henrycarmenateg@gmail.com', label: 'Email', detail: 'henrycarmenateg@gmail.com' },
    { href: 'https://www.linkedin.com/in/henry-carmenate/', label: 'LinkedIn', detail: 'Profile & experience' },
    { href: 'https://github.com/hhcarmenate', label: 'GitHub', detail: 'Code & experiments' },
  ],
};
