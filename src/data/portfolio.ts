// ✏️  Edit this file to make the portfolio yours. Everything on the page comes from here.

export const profile = {
  name: 'Shahnad S',
  initials: 'SS',
  photo: './profile.jpg',
  headline: 'Team Lead · Senior Frontend Engineer · Full Stack Engineer',
  stackLine: 'React · TypeScript · Next.js · Node.js · Express.js · Python',
  roles: ['Team Lead', 'Frontend Engineer', 'React & TypeScript Expert', 'Full Stack Developer', 'AI-Driven Developer'],
  tagline:
    'I lead frontend teams and build fast, accessible React and TypeScript platforms for logistics, fintech and enterprise SaaS clients in Europe, the US, the UK and the UAE.',
  location: 'Kerala, India',
  relocation: 'Open to relocate to Dubai, UAE · Available in 15 days',
  email: 'nshahnad90@gmail.com',
  phone: '+91 85929 32234',
  resumeUrl: './resume.pdf',
  resumeFileName: 'Shahnad.S_FE_Lead_FullStack_Developer.pdf', // name the file saves as when downloaded
  // Free Web3Forms access key (https://web3forms.com): contact-form messages get emailed to you.
  // This key is meant to be public. Leave it empty to fall back to opening the visitor's email app.
  contactFormKey: 'd75fa361-fc33-4d37-91ca-f165d226704b',
  available: true,
  socials: {
    github: 'https://github.com/shahnad',
    linkedin: 'https://www.linkedin.com/in/shahnad-s-a8594bb7',
    stackoverflow: 'https://stackoverflow.com/users/9840345/shahnad-s',
    npm: 'https://www.npmjs.com/package/react-edit-to-html',
  },
}

export const about = {
  paragraphs: [
    "I'm a Team Lead and Senior Software Engineer with 8+ years of experience building React and TypeScript platforms in logistics, fintech and enterprise SaaS, for clients in Germany, the US, the UK, Portugal, India and Abu Dhabi.",
    'I lead a team of 5 developers, owning architecture, coding standards and sprint delivery while still building features hands-on. I use AI-driven development (Claude, Cursor, GitHub Copilot) with strict review gates to deliver 60% faster without lowering quality.',
    'I build fast, SEO-ready apps with Atomic Design and DRY principles, and follow global privacy regulations (GDPR, CCPA, COPPA, IT Rules).',
  ],
  stats: [
    { value: 8, suffix: '+', label: 'Years experience' },
    { value: 6, suffix: '', label: 'Client countries' },
    { value: 60, suffix: '%', label: 'Faster delivery with AI' },
    { value: 40, suffix: '%', label: 'Faster page loads' },
  ],
  education: {
    degree: 'B.Tech in Computer Science',
    period: '2013 – 2017',
    school: 'College of Engineering, Attingal (IHRD), Cochin University of Science and Technology (CUSAT)',
    note: 'UG degree attested by the UAE Embassy and NORKA Roots.',
  },
  certifications: [
    'Generative AI Overview for Project Managers — Project Management Institute',
    'Claude Code in Action — Anthropic Claude Academy',
    'Introduction to Claude Cowork — Anthropic Claude Academy',
    'Claude 101 — Anthropic Claude Academy',
    'Next-Gen Web Development: JavaScript & AI Essentials',
  ],
  languages: ['English — Professional', 'Malayalam — Native', 'Hindi — Intermediate', 'Tamil — Intermediate', 'Arabic — Beginner'],
}

export type SkillGroup = {
  title: string
  icon: 'code' | 'layers' | 'server' | 'sparkles' | 'wrench' | 'users'
  items: string[]
}

export const skills: SkillGroup[] = [
  {
    title: 'Frontend',
    icon: 'code',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'Redux', 'Zustand', 'React Query', 'Context API', 'Tailwind CSS', 'Material-UI', 'shadcn/ui', 'SCSS', 'Bootstrap', 'AG-Grid', 'HTML5', 'CSS3', 'Vite', 'Webpack'],
  },
  {
    title: 'Architecture & Performance',
    icon: 'layers',
    items: ['System Design', 'Microservices', 'Micro-Frontends', 'Design Systems', 'Performance Optimization', 'Accessibility (WCAG)', 'Unit & Integration Testing'],
  },
  {
    title: 'Backend & Data',
    icon: 'server',
    items: ['Node.js', 'Express.js', 'NestJS', 'Python', 'FastAPI', 'REST API', 'GraphQL', 'Socket.io', 'SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Firebase', 'Kafka', 'Temporal.io'],
  },
  {
    title: 'AI-Driven Development',
    icon: 'sparkles',
    items: ['Claude', 'Cursor', 'GitHub Copilot', 'OpenAI Codex', 'Prompt Engineering'],
  },
  {
    title: 'Quality & DevOps',
    icon: 'wrench',
    items: ['Jest', 'React Testing Library', 'Playwright', 'CI/CD', 'Git Flow', 'Docker', 'AWS'],
  },
  {
    title: 'Leadership & Delivery',
    icon: 'users',
    items: ['Team Leadership', 'Technical Mentoring', 'Code Review', 'Agile/Scrum', 'Sprint Planning', 'Task Estimation', 'Release Risk Management', 'Jira', 'Asana'],
  },
]

export const techMarquee = [
  'React', 'TypeScript', 'Redux', 'Zustand', 'Next.js', 'Node.js', 'GraphQL', 'Python', 'Vite',
  'Tailwind CSS', 'React Query', 'shadcn/ui', 'AG-Grid', 'Socket.io', 'PostgreSQL', 'MongoDB', 'NestJS', 'Docker',
  'AWS', 'Playwright', 'Jest', 'Claude', 'Cursor', 'Copilot',
]

export type Project = {
  title: string
  meta: string
  description: string
  tags: string[]
  gradient: [string, string]
  emoji: string
  /** Screenshots in /public/projects. A second image shows on hover. */
  images?: string[]
  live?: string
  liveLabel?: string
  code?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    title: 'Fredi Ecosystem (Fredi Admin & Fredi Web)',
    meta: 'Germany · BEO Software',
    description: 'A multi-carrier shipping management platform and centralized configuration panel. Streamlined logistics setup, carrier authorization, and end-to-end shipment handling across multiple destinations.',
    tags: ['React', 'Vite', 'Redux', 'Zustand', 'TypeScript', 'React Query', 'shadcn/ui', '.NET'],
    gradient: ['#7c5cff', '#00e0c6'],
    emoji: '🚚',
    images: ['./projects/fredi.jpg'],
    featured: true,
  },
  {
    title: 'RTSM',
    meta: 'India · Ateam Info Soft',
    description: 'A Randomization and Trial Supply Management platform used in clinical trials to manage patient allocation and control the supply chain for investigational products.',
    tags: ['React JS', 'Zustand', 'React-table', 'Tailwind', 'ExpressJS', 'REST API', 'PostgreSQL'],
    gradient: ['#00c6ff', '#0072ff'],
    emoji: '🧪',
    images: ['./projects/rtsm.jpg'],
  },
  {
    title: 'greytHR PRO',
    meta: 'India · Ateam Info Soft',
    description: 'A multi-client management platform that lets payroll service providers administer multiple greytHR accounts from one hub, with single sign-on and unified dashboards.',
    tags: ['React JS', 'Redux', 'AG-Grid', 'Tailwind', 'Socket.io', 'ExpressJS', 'GraphQL', 'MongoDB', 'Temporal.io'],
    gradient: ['#ff5c8a', '#ffb347'],
    emoji: '💼',
    images: ['./projects/greythr-pro.jpg'],
  },
  {
    title: 'MES (Manufacturing Execution System)',
    meta: 'Portugal · Ateam Info Soft',
    description: 'An end-to-end web application for managing complex manufacturing workflows, with real-time barcode scanning, inventory packing processes, live messaging, and secure payment processing.',
    tags: ['React', 'TypeScript', 'Node.js', 'Redux', 'Material-UI', 'SCSS', 'Socket.io', 'Stripe'],
    gradient: ['#f7971e', '#ffd200'],
    emoji: '🏭',
  },
  {
    title: 'TAB Surfaces (Admin & Customer Platform)',
    meta: 'India · Ateam Info Soft',
    description: 'An e-commerce and administrative platform for a global natural stone and quartz processor, giving admins tools for stock, special promotions, customer accounts, and secure checkout.',
    tags: ['React JS', 'Redux', 'Stripe', 'Bootstrap', 'SCSS', 'Firebase', 'Laravel'],
    gradient: ['#bdc3c7', '#2c3e50'],
    emoji: '🪨',
    images: ['./projects/tab-surfaces-customer.jpg', './projects/tab-surfaces-admin.jpg'],
  },
  {
    title: 'Field Master Console',
    meta: 'Abu Dhabi · Freelance',
    description: 'An automation platform for end-to-end management of complex fieldwork contracts, with interactive mapping, real-time tracking, and communication for field agents.',
    tags: ['React JS', 'Redux', 'Leaflet', 'Google Maps', 'Socket.io', 'SCSS', 'Python'],
    gradient: ['#11998e', '#38ef7d'],
    emoji: '🗺️',
    images: ['./projects/field-master.jpg'],
  },
  {
    title: 'MCGL Digital Library',
    meta: 'United States · Ateam Info Soft',
    description: 'A document and data portal for petroleum well records from the Oklahoma Corporation Commission, letting users explore map-based locations and securely purchase official well documents.',
    tags: ['React JS', 'Redux', 'Mapbox', 'Stripe', 'Material-UI', 'SCSS', 'Node'],
    gradient: ['#fc4a1a', '#f7b733'],
    emoji: '🛢️',
    images: ['./projects/mcgl.jpg'],
  },
  {
    title: 'SQL Mecha',
    meta: 'India · Ateam Info Soft',
    description: 'A secure internal developer tool for executing SQL queries tied to assigned Jira tickets based on permission levels, with high-performance data grids and real-time execution feedback.',
    tags: ['React JS', 'Redux', 'AG-Grid', 'Material-UI', 'Socket.io', 'JavaScript', 'SCSS', 'Node'],
    gradient: ['#4776e6', '#8e54e9'],
    emoji: '🗄️',
  },
  {
    title: 'NBFC, Chit Fund & Lending Software',
    meta: 'India · IGNOSI Enterprises',
    description: 'Core banking and financial management software for NBFC and Nidhi institutions, automating fixed/recurring deposits, gold, personal, vehicle and home loans, and alert/renewal systems.',
    tags: ['PHP', 'CodeIgniter', 'jQuery', 'Ajax', 'SCSS'],
    gradient: ['#134e5e', '#71b280'],
    emoji: '🏦',
  },
  {
    title: 'Build A Masjid',
    meta: 'Abu Dhabi · Ateam Info Soft',
    description: 'A global religious charity platform for international donations and transparent project tracking, with secure multi-gateway payments and real-time milestone progress analytics.',
    tags: ['React', 'GraphQL', 'Tailwind CSS', 'Redux', 'Stripe', 'PayPal', 'JavaScript'],
    gradient: ['#f857a6', '#7c5cff'],
    emoji: '🕌',
    images: ['./projects/build-a-masjid.jpg'],
  },
  {
    title: 'Leave Management System (LMS)',
    meta: 'India · Revyrieglobal',
    description: 'An employee portal for leave applications and tracking, team goal alignment, and peer-to-peer workplace communication.',
    tags: ['React', 'Next.js', 'Material-UI', 'TypeScript', 'Node.js'],
    gradient: ['#56ccf2', '#2f80ed'],
    emoji: '📅',
  },
  {
    title: 'Surreal Music',
    meta: 'United Kingdom · Revyrieglobal',
    description: 'A music streaming and e-commerce web application with membership subscription tiers, artist following, and merchandise purchases.',
    tags: ['Angular', 'Angular Material', 'TypeScript', 'Stripe', 'SCSS'],
    gradient: ['#da22ff', '#9733ee'],
    emoji: '🎵',
  },
  {
    title: 'Local Physio',
    meta: 'United States · Ateam Info Soft',
    description: 'A healthcare locator web application with nearest-hospital mapping, directory search, and online medical consultation booking.',
    tags: ['Vue', 'Nuxt.js', 'Node.js', 'TypeScript', 'SCSS'],
    gradient: ['#43cea2', '#185a9d'],
    emoji: '🩺',
  },
  {
    title: 'Reybex',
    meta: 'Germany · BEO Software',
    description: 'A messaging interface connecting internal tools with external customs clearance applications to streamline shipment processing workflows.',
    tags: ['React', 'Redux', 'JavaScript', 'CSS'],
    gradient: ['#ee0979', '#ff6a00'],
    emoji: '🛃',
  },
  {
    title: 'FYBR',
    meta: 'United States · Revyrieglobal',
    description: 'An administrative dashboard for managing, creating, and integrating custom nutritional plans and diet charts.',
    tags: ['React Admin', 'React JS', 'TypeScript', 'SCSS'],
    gradient: ['#a8e063', '#56ab2f'],
    emoji: '🥗',
  },
  {
    title: 'react-edit-to-html',
    meta: 'NPM Package · BEO Software',
    description: 'A customizable, responsive HTML editor and visual template builder for generating dynamic backend invoices, shipping lists, and email templates.',
    tags: ['TypeScript', 'HTML', 'CSS', 'NPM Package'],
    gradient: ['#cb3837', '#ff8a65'],
    emoji: '📦',
    live: 'https://www.npmjs.com/package/react-edit-to-html',
    liveLabel: 'View on npm',
  },
]

export const experience = [
  {
    role: 'Team Lead',
    company: 'BEO Software Private Limited · Ernakulam, India',
    summary: 'Logistics and shipping platforms for German clients',
    period: 'Sep 2025 — Present',
    points: [
      'Lead a team of 5 developers, owning architecture decisions, coding standards, sprint delivery and release risk management, and deliver 60% faster using AI-assisted workflows (Claude, Cursor, Copilot) enforced through code reviews and quality gates.',
      'Build hands-on features in React, TypeScript, Redux and Zustand (including the Fredi multi-carrier platform), using Atomic Design components and a shared library that follows accessibility (WCAG) and design-system standards across 3 projects.',
      'Define backend API contracts, develop REST APIs, and run end-to-end API testing and QA follow-up for timely releases.',
      'Implemented privacy compliance (GDPR, CCPA, COPPA) across 2 platforms, including cookie consent management and user data deletion and export requests, and published the react-edit-to-html NPM package for invoice, shipping list and email templates.',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Ateam Info Soft Solutions Private Limited · Thiruvananthapuram, India',
    summary: 'Client projects for the US, Portugal, India, UK and Abu Dhabi',
    period: 'Dec 2020 — Sep 2025',
    points: [
      'Built React and TypeScript applications for clients in manufacturing, charity, clinical research, HR and energy, delivering 4 major production releases and leading sprint planning and task estimation to keep them on schedule.',
      'Cut page load times by 40% via lazy loading, code splitting and memoization, while building reusable component libraries and Webpack/Vite/Babel pipelines.',
      'Integrated REST and GraphQL APIs, Stripe and PayPal payment gateways, and Socket.io real-time features across 3 client platforms.',
      'Designed ER and UML database schemas, built PoCs and authored technical documentation, and contributed to micro-frontend architecture on the greytHR PRO platform.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Revyrieglobal Private Limited · Thiruvananthapuram, India',
    summary: 'React, Angular and Next.js applications for clients in the UK, US and India',
    period: 'Aug 2019 — Dec 2020',
    points: [
      'Developed responsive, cross-browser applications using React, Angular and Next.js, optimizing rendering and asset bundling for faster page loads.',
      'Built reusable UI components and managed internal npm packages and shared dependencies, reused across 3 client projects.',
      'Integrated REST APIs with custom loading states, pagination and error handling for smooth asynchronous data fetching.',
      'Executed developer testing, fixed UI and functional bugs, and followed up with QA to ensure on-time releases.',
    ],
  },
  {
    role: 'PHP CodeIgniter Developer',
    company: 'IGNOSI Enterprises · Thiruvananthapuram, India',
    summary: 'Loan and deposit management software for financial institutions',
    period: 'Mar 2018 — Aug 2019',
    points: [
      'Built loan and deposit management software for chit fund, Nidhi and NBFC institutions, serving 4 institutions.',
      'Automated fixed and recurring deposits and gold, personal, vehicle and home loans, with alert and renewal systems.',
      'Built reusable CodeIgniter 3 components, REST APIs and third-party API integrations.',
      'Styled responsive PHP pages and built static websites for banks and financial institutions, and deployed CodeIgniter 3 applications to production and resolved post-release issues.',
    ],
  },
]
