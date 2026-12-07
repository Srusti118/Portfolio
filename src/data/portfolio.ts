import type {
  ArchiveBuild,
  CapabilityDomain,
  DeveloperProfile,
  JourneyMilestone,
  ShowcaseProject,
  SnapshotMetric,
  SocialChannel,
} from '@/types/portfolio'

export const PROFILE: DeveloperProfile = {
  brandName: 'Srusti',
  name: 'Srusti Patel',
  fullName: 'Srusti Deepak Patel',
  role: 'Full Stack Engineer',
  location: 'Ahmedabad, India',
  availability: 'Open to SWE Internships & Full-Stack Roles',
  headline: "I'm Srusti Patel — Full Stack Engineer turning what-ifs into production software.",
  subheadline: 'Full-stack TypeScript, offline-first PWAs & real-time architectures.',
  bio: 'Computer Engineering undergraduate at LJIET , Focused on clean architecture, strict validation, and software that holds up under human review.',
  email: 'patelsrusti455@gmail.com',
  phone: '+91 7984376191',
}

export const SOCIAL_CHANNELS: readonly SocialChannel[] = [
  {
    label: 'GitHub',
    handle: 'github.com/Srusti118',
    href: 'https://github.com/Srusti118',
    kind: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'in/srusti-patel-b8302b333',
    href: 'https://www.linkedin.com/in/srusti-patel-b8302b333/',
    kind: 'linkedin',
  },
  {
    label: 'Email',
    handle: 'patelsrusti455@gmail.com',
    href: 'mailto:patelsrusti455@gmail.com',
    kind: 'email',
  },
]

export const SNAPSHOT_METRICS: readonly SnapshotMetric[] = [
  {
    index: '01',
    label: 'Production',
    value: '6 Months',
    note: 'Full Stack Intern · Tezi App',
    accent: 'cobalt',
  },
  {
    index: '02',
    label: 'Academics',
    value: '10.00 SPI',
    note: 'Sem 4 · LJIET Computer Eng.',
    accent: 'violet',
  },
  {
    index: '03',
    label: 'Community',
    value: '1,200+',
    note: 'Co-Founder · BinaryBrains',
    accent: 'emerald',
  },
  {
    index: '04',
    label: 'Foundation',
    value: '94.34 %ile',
    note: 'JEE Mains · Olympiad Qualifier',
    accent: 'amber',
  },
]

export const SHOWCASE_PROJECTS: readonly ShowcaseProject[] = [
  {
    id: 'leadx',
    index: '01',
    title: 'LeadX',
    tagline: 'Automated Lead Generation & Qualification Platform',
    year: '2026',
    role: 'Full Stack Developer',
    status: 'Private Repo',
    accent: 'cobalt',
    summary:
      'A focused lead-generation engine designed to convert raw outreach signals into structured, actionable prospect pipelines without noisy manual spreadsheets.',
    previewBadge: 'SIGNAL PIPELINE · ZOD VERIFIED',
    previewMetrics: [
      { label: 'Conversion Velocity', value: '3.4×' },
      { label: 'Schema Integrity', value: '99.4%' },
    ],
    previewSteps: [
      { step: '01', label: 'Discovery Capture', badge: 'INGESTED' },
      { step: '02', label: 'Zod Enrichment', badge: 'QUALIFIED' },
      { step: '03', label: 'Pipeline Handoff', badge: 'READY' },
    ],
    architecturePoints: [
      {
        label: 'Pipeline Clarity',
        detail:
          'Structured capture, enrichment, and qualification stages so operators move from discovery to follow-up in one unified workspace.',
      },
      {
        label: 'Contract Safety',
        detail:
          'Strict TypeScript validation across modular backend APIs ensuring clean prospect payloads before reaching the board.',
      },
      {
        label: 'Conversion Focus',
        detail:
          'Built around actionable conversion states and intent velocity rather than vanity analytics.',
      },
    ],
    stack: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Zod'],
  },
  {
    id: 'yappy',
    index: '02',
    title: 'Yappy',
    tagline: 'End-to-End Encrypted Messaging & WebRTC Calling',
    year: '2026',
    role: 'Creator & Full Stack Engineer',
    status: 'Live on Vercel',
    accent: 'emerald',
    summary:
      'Real-time chat, voice/video calling, and screen sharing where cryptographic keys never leave the client—keeping plaintext messages completely invisible to the server.',
    previewBadge: 'ECDH P-256 · AES-GCM-256',
    previewMetrics: [
      { label: 'Key Storage', value: 'IndexedDB JWK' },
      { label: 'Session Persistence', value: '30 Days' },
    ],
    previewSteps: [
      { step: '01', label: 'ECDH Handshake', badge: 'ENCRYPTED' },
      { step: '02', label: 'WebRTC Media', badge: 'P2P LIVE' },
      { step: '03', label: 'SW Offline Queue', badge: 'RESILIENT' },
    ],
    architecturePoints: [
      {
        label: 'Zero-Knowledge Crypto',
        detail:
          'ECDH P-256 key exchange paired with AES-GCM-256 via the Web Crypto API, persisting JWK keypairs inside IndexedDB.',
      },
      {
        label: 'Real-Time Media',
        detail:
          'Peer-to-peer WebRTC audio/video calls and screen sharing orchestrated over Socket.IO signaling with live mute and camera controls.',
      },
      {
        label: 'Resilient Sessions',
        detail:
          'Better Auth with 30-day Partitioned SameSite=None cookies for WebViews, Cloudinary media uploads, and a Service Worker offline queue.',
      },
    ],
    stack: ['React', 'Node.js', 'Socket.IO', 'WebRTC', 'Web Crypto', 'MongoDB', 'Better Auth'],
  },
  {
    id: 'dear-diary',
    index: '03',
    title: 'Dear Diary',
    tagline: 'Offline-First Journaling PWA with Custom Sync Engine',
    year: '2026',
    role: 'Creator & Full Stack Engineer',
    status: 'Live on Vercel',
    accent: 'amber',
    summary:
      'A Dockerized React 19 Progressive Web App engineered to behave reliably offline—compacting queued mutations, remapping temporary IDs, and delivering scheduled push reminders.',
    previewBadge: 'OFFLINE-FIRST · SYNC ENGINE',
    previewMetrics: [
      { label: 'Duplicate Writes', value: 'Zero' },
      { label: 'Push Delivery', value: 'VAPID + Cron' },
    ],
    previewSteps: [
      { step: '01', label: 'Queue Compact', badge: 'MERGED' },
      { step: '02', label: 'ID Remapping', badge: 'REWRITTEN' },
      { step: '03', label: 'PWA + Push', badge: 'SYNCED' },
    ],
    architecturePoints: [
      {
        label: 'Mutation Compaction',
        detail:
          'Custom IndexedDB sync engine collapses redundant offline edits before replay (create-then-delete cancels out, repeated patches merge).',
      },
      {
        label: 'In-Flight ID Remapping',
        detail:
          'Rewrites pending queued mutations dynamically once MongoDB issues canonical IDs—preventing orphaned or duplicate journal entries.',
      },
      {
        label: 'Hardened PWA Shell',
        detail:
          'Network-first navigation, query-agnostic asset matching, lazy-chunk offline recovery, Safari offline detection, and VAPID + Node-Cron push reminders.',
      },
    ],
    stack: ['React 19', 'Node.js', 'MongoDB', 'IndexedDB', 'Service Workers', 'VAPID Push', 'Docker'],
  },
]

export const ARCHIVE_BUILDS: readonly ArchiveBuild[] = [
  {
    title: 'Live Auction',
    stack: 'Next.js 15 · WebSocket · PostgreSQL · Orchid ORM',
    summary:
      'High-concurrency real-time bidding arena built with serialized single-winner resolution, anti-sniping extensions, and Express WebSockets.',
  },
  {
    title: 'BrainCrate',
    stack: 'Java · SQL · Productivity Kit',
    summary:
      'Developer productivity kit combining SQL triggers/functions, timed coding challenges, task tracking, and LinkedList-backed analytics.',
  },
  {
    title: 'ToDoAppJS',
    stack: 'TypeScript · React · Full Stack',
    summary:
      '15-day engineering sprint foundation built in strict TypeScript to master full-stack boundaries, validation, and state clarity.',
  },
]

export const JOURNEY_TIMELINE: readonly JourneyMilestone[] = [
  {
    id: 'school-foundations',
    year: '— 2024',
    stage: '01 · School & Competitive Foundations',
    title: 'Doon International Public School',
    organization: 'Amrit Jyoti School → Doon International Public School',
    location: 'Ahmedabad · Olympiads & JEE Preparation',
    summary:
      'Years of disciplined analytical preparation that shaped how I tackle tough problems: diagnose the gap, show up consistently, and keep pushing forward.',
    metrics: [
      { label: 'Math Olympiad (School)', value: 'Gold Rank' },
      { label: 'Interschool Olympiad', value: 'Silver' },
      { label: 'JEE Mains', value: '94.34 %ile' },
      { label: 'JEE Advanced', value: '92 / 98 Cutoff' },
    ],
    highlights: [
      'Completed early schooling at Amrit Jyoti School (preschool through Std 3) and Std 4–12 at Doon International Public School.',
      'Qualified for State-Level Olympiads, earning a Gold Rank in Mathematics at the school level and Silver in interschool competition.',
      'Qualified for JEE Advanced with 94.34 percentile in JEE Mains and scored 92 marks in JEE Advanced against a 98-mark cutoff.',
    ],
    tags: ['State Olympiad Qualifier', 'Math Gold & Silver', 'JEE Mains 94.34%', 'JEE Advanced 92/98'],
  },
  {
    id: 'college-communities',
    year: '2024 — Present',
    stage: '02 · College, BinaryBrains & JUG',
    title: 'B.E. Computer Engineering & Community Leadership',
    organization: 'LJ Institute of Engineering & Technology (LJIET)',
    location: 'Ahmedabad · BinaryBrains · Java User Group (JUG)',
    summary:
      'Consistent upward academic momentum alongside building a 1,200+ student developer collective and contributing to Ahmedabad’s Java & AI tech communities.',
    metrics: [
      { label: 'Semester 1', value: '9.50 SPI' },
      { label: 'Semester 2', value: '8.89 SPI' },
      { label: 'Semester 3', value: '9.75 SPI' },
      { label: 'Semester 4', value: '10.00 SPI' },
    ],
    highlights: [
      'Maintained strong academic progression from Sem 1 (9.50) and Sem 2 (8.89) to 9.75 in Sem 3 and a perfect 10.00 SPI in Sem 4.',
      'Co-Founded BinaryBrains at LJIET and grew it to 1,200+ members through daily technology updates, peer-learning cohorts, AI meetups, hands-on workshops, and internship referral pipelines.',
      'Active with JUG (Java User Group) and Ahmedabad tech communities—volunteering across developer meetups, coordinating speakers, and supporting student engagement.',
    ],
    tags: ['LJIET · 10.00 SPI', 'BinaryBrains (1,200+)', 'JUG Community', 'AI Workshops'],
  },
  {
    id: 'tezi-internship',
    year: 'Feb 2026 — Aug 2026',
    stage: '03 · Industry Production',
    title: 'Full Stack Developer Intern',
    organization: 'Tezi App',
    location: '6 Months · Production Releases & Flutter Migration',
    summary:
      'Entered through a relentless 15-day engineering sprint—mastering one core topic every single day—before moving straight onto review-driven production releases.',
    metrics: [
      { label: 'Entry Sprint', value: '15 Days' },
      { label: 'Production Tenure', value: '6 Months' },
      { label: 'Launch', value: 'HelioCoach' },
      { label: 'Mobile Port', value: 'PWA → Flutter' },
    ],
    highlights: [
      '15-Day Consistency Sprint: Built a full-stack journal/to-do application from scratch across React, Node.js, TypeScript, ORMs, validation, IndexedDB, offline sync, WebSockets, PWA, and Docker.',
      'First Production PR (Journal App): Shipped features using oRPC, Orchid ORM, Better Auth, PostgreSQL, and Docker inside a strict review-driven staging workflow.',
      'HelioCoach (Product Hunt Launch, Feb 2026): Owned end-to-end UI, Swagger-backed API integration, state management, Sentry observability, Docker containers, and database migrations.',
      'PWA to Flutter Migration: Learned Flutter and Dart on the job to port owned HelioCoach features from Progressive Web App to native mobile.',
    ],
    tags: ['oRPC', 'Orchid ORM', 'PostgreSQL', 'Docker', 'Swagger', 'Sentry', 'Flutter & Dart'],
  },
]

export const CAPABILITY_DOMAINS: readonly CapabilityDomain[] = [
  {
    index: '01',
    domain: 'Languages',
    summary: 'Primary fluency in TypeScript & Java; expanding in systems languages',
    accent: 'cobalt',
    items: ['TypeScript', 'JavaScript', 'Java', 'Dart', 'Python (basics)', 'Rust (basics)', 'Solidity (basics)'],
  },
  {
    index: '02',
    domain: 'Frontend & Mobile',
    summary: 'Clean interfaces, offline-first PWAs, and cross-platform Flutter',
    accent: 'violet',
    items: ['React 19', 'Next.js (App Router)', 'Flutter', 'Tailwind CSS', 'Progressive Web Apps', 'Framer Motion'],
  },
  {
    index: '03',
    domain: 'Backend & Real-Time',
    summary: 'Type-safe RPCs, WebSockets, WebRTC media, and REST architectures',
    accent: 'emerald',
    items: ['Node.js', 'Express.js', 'oRPC', 'Socket.IO', 'WebSockets', 'WebRTC', 'Server-Sent Events', 'Spring Boot'],
  },
  {
    index: '04',
    domain: 'Databases & Client Storage',
    summary: 'Transactional schemas, migrations, and offline mutation engines',
    accent: 'amber',
    items: ['PostgreSQL', 'MongoDB', 'Redis', 'Orchid ORM', 'Mongoose', 'IndexedDB'],
  },
  {
    index: '05',
    domain: 'Infrastructure & Craft',
    summary: 'Production observability, containers, auth, and verification workflows',
    accent: 'ink',
    items: ['Docker', 'Git & GitHub', 'Sentry', 'Swagger / OpenAPI', 'Better Auth', 'Zod', 'TanStack Query', 'Zustand', 'AWS & Vercel', 'Linux'],
  },
]
