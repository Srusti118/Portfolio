// Single source of truth for every word on the site.
// Edit here; components only render.

export const profile = {
  first: 'Srusti',
  last: 'Patel',
  fullName: 'Srusti Deepak Patel',
  role: 'Full-Stack Engineer',
  location: 'Ahmedabad, India',
  status: 'Open to SWE internships & full-stack roles',
  intro:
    'Computer Engineering student at LJIET who already shipped to production. I like the unglamorous parts: offline sync, end-to-end encryption, strict types and code that survives review.',
  email: 'patelsrusti455@gmail.com',
  phone: '+91 7984376191',
  phoneHref: 'tel:+917984376191',
  github: 'https://github.com/Srusti118',
  linkedin: 'https://www.linkedin.com/in/srusti-patel-b8302b333/',
} as const

export type Mock = 'afterhours' | 'yappy' | 'diary'

export interface Project {
  id: Mock
  name: string
  kicker: string
  line: string
  summary: string
  points: readonly { title: string; body: string }[]
  stack: readonly string[]
  cardImage?: string
  image?: string
  logo: string
  live?: string
  code?: string
  tone: 'violet' | 'mint' | 'peach'
}

export const projects: readonly Project[] = [
  {
    id: 'yappy',
    name: 'Yappy',
    kicker: 'E2E encrypted chat · WebRTC',
    line: 'Chat where the server never sees a single message.',
    summary:
      'Real-time messaging, voice and video calls, and screen sharing. Keys are generated and kept on the client, so the backend only ever relays ciphertext.',
    points: [
      { title: 'Zero-knowledge crypto', body: 'ECDH P-256 key exchange + AES-GCM-256 via Web Crypto, keypairs stored as JWK in IndexedDB.' },
      { title: 'Peer-to-peer media', body: 'WebRTC calls and screen share, signalled over Socket.IO, with live mute and camera controls.' },
      { title: 'Sessions that stick', body: 'Better Auth with 30-day partitioned cookies (works in WebViews) and a service-worker offline queue.' },
    ],
    stack: ['React', 'Node.js', 'Socket.IO', 'WebRTC', 'Web Crypto', 'MongoDB', 'Better Auth'],
    cardImage: '/images/yappy-card.jpg',
    image: '/images/yappy-interface.jpeg',
    logo: '/images/yappy-logo.jpeg',
    code: 'https://github.com/Srusti118/Yappy',
    tone: 'violet',
  },
  {
    id: 'diary',
    name: 'Dear Diary',
    kicker: 'Offline-first PWA · custom sync engine',
    line: 'A journal that keeps working when the Wi-Fi doesn’t.',
    summary:
      'A Dockerised React 19 PWA with a hand-written sync engine. Write offline for a week and it replays cleanly, with no duplicates and no orphaned entries.',
    points: [
      { title: 'Mutation compaction', body: 'Queued offline edits collapse before replay: create-then-delete cancels out, repeated patches merge.' },
      { title: 'In-flight ID remapping', body: 'Temporary client IDs are rewritten across the pending queue the moment the server issues real ones.' },
      { title: 'Hardened PWA shell', body: 'Network-first navigation, lazy-chunk recovery, Safari offline detection, VAPID push reminders on cron.' },
    ],
    stack: ['React 19', 'Node.js', 'MongoDB', 'IndexedDB', 'Service Workers', 'Web Push', 'Docker'],
    cardImage: '/images/deardiary-card.jpg',
    image: '/images/DearDiary-interface.jpg',
    logo: '/images/deardiary-logo.png',
    code: 'https://github.com/Srusti118/DearDiary-JournalApp',
    tone: 'mint',
  },
  {
    id: 'afterhours',
    name: 'AfterHours',
    kicker: 'Full-stack OTT platform · Adaptive HLS',
    line: 'Adaptive video streaming with multi-language audio & signed streams.',
    summary:
      'An open-source OTT streaming platform built with Next.js 16 and Prisma. Streams 1080p/720p/480p HLS ladders with mid-scene audio switching, WebVTT captions, sprite timeline previews, Kids Mode profiles, and tier-gated JWT stream tokens.',
    points: [
      { title: 'Adaptive HLS & hls.js', body: '1080p/720p/480p ladder with demuxed 4-language audio switching, WebVTT captions, and FFmpeg sprite-sheet previews.' },
      { title: 'Signed streams & plans', body: 'Short-lived scoped JWT stream tokens, HTTP Range serving, household profiles with Kids Mode, and FREE/PLUS/CINEMA gating.' },
      { title: 'Studio QoE analytics', body: 'Tracks time to first frame, rebuffer ratio, bitrate, and playback heartbeats for Continue Watching and Up Next.' },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'hls.js', 'FFmpeg'],
    cardImage: '/images/afterhours-home.jpg',
    image: '/images/afterhours-player.jpg',
    logo: '/images/afterhours-logo.svg',
    live: 'https://afterhours-n5pa.onrender.com/',
    code: 'https://github.com/Srusti118/AfterHours',
    tone: 'peach',
  },
]

export interface WorkbenchBuild {
  name: string
  body: string
  stack: string
  href: string
  badge?: string
}

export const moreBuilds: readonly WorkbenchBuild[] = [
  {
    name: 'ToDoAppJS',
    body: 'The 15-day sprint app: one new full-stack concept every day, in strict TypeScript.',
    stack: 'TypeScript · React · Node.js',
    href: 'https://github.com/Srusti118/ToDoAppJS',
  },
  {
    name: 'Arkodee',
    badge: 'Group project',
    body: 'Real-time 1v1 gamified coding battle arena with Action Points, live sabotages, ELO ratings and a sandboxed runner.',
    stack: 'React · Django REST · Socket.IO · PostgreSQL',
    href: 'https://github.com/ARKodee/ARKodee',
  },
  {
    name: 'Live Auction',
    body: 'Real-time bidding with single-winner resolution and anti-sniping extensions.',
    stack: 'Next.js · WebSockets · PostgreSQL · Orchid ORM',
    href: 'https://github.com/Srusti118/Live_Auction',
  },
  {
    name: 'BrainCrate',
    body: 'Developer productivity kit: SQL triggers, timed coding challenges, task tracking.',
    stack: 'Java · SQL',
    href: 'https://github.com/Srusti118/BrainCrate---the-developer-productivity-kit',
  },
]

export interface CommunityStory {
  id: string
  name: string
  role: string
  when: string
  summary: string
  highlights: readonly string[]
  tags: readonly string[]
  image: string
  imageAlt: string
  imagePosition: string
}

export const community: readonly CommunityStory[] = [
  {
    id: 'binarybrains',
    name: 'BinaryBrains',
    role: 'Co-Founder · 1,200+ student developers',
    when: '2024 – now',
    summary:
      'Co-founded a peer-led student tech community around practical AI workshops, hands-on study cohorts, and sharing real internship and engineering journeys without the gatekeeping.',
    highlights: [
      'Hosted interactive AI & developer tooling workshops where students built and shipped live workflows together.',
      'Curated daily tech updates, peer-learning cohorts, and internship referral channels for 1,200+ members.',
    ],
    tags: ['AI workshops', 'Peer cohorts', 'Community building'],
    image: '/images/binarybrains-workshop.jpg',
    imageAlt: 'BinaryBrains AI workshop group photo with attendees smiling',
    imagePosition: 'object-center',
  },
  {
    id: 'jug',
    name: 'JUG Ahmedabad',
    role: 'Volunteer & Student Outreach',
    when: '2025 – now',
    summary:
      'Volunteering behind the scenes at Java User Group Ahmedabad — including Ahmedabad Community Day ’25 — helping connect local students with senior Java and backend engineers.',
    highlights: [
      'Supported event logistics, speaker coordination, and attendee check-in at Community Day ’25 for Java.',
      'Bridged campus developers with Ahmedabad’s wider backend and JVM engineering community.',
    ],
    tags: ['Community Day ’25', 'JUG Ahmedabad', 'Speaker ops'],
    image: '/images/jug-community-day.jpg',
    imageAlt: 'Srusti volunteering at Ahmedabad Community Day 25 for Java',
    imagePosition: 'object-[50%_28%]',
  },
]

export const resume = {
  pdfUrl: '/Srusti_Patel_Resume.pdf',
  fileName: 'Srusti_Deepak_Patel_Resume.pdf',
} as const

export const journey = [
  {
    when: 'Feb – Aug 2026',
    title: 'Full-Stack Developer Intern',
    org: 'Tezi App',
    body: 'Got in through a 15-day sprint, learning one core topic a day, then went straight to review-driven production work.',
    bullets: [
      'Built and shipped a full-stack To-Do app during a 15-day onboarding sprint: ORM modeling, Zod, Better Auth, Sentry, React Hook Form, and PWA fundamentals.',
      'Owned the UI, API integration, state, Sentry and migrations for HelioCoach, launched on Product Hunt.',
      'Learned Flutter & Dart on the job to port HelioCoach from PWA to native mobile.',
    ],
    tags: ['oRPC', 'Orchid ORM', 'PostgreSQL', 'Docker', 'Sentry', 'Flutter'],
  },
  {
    when: '2024 – now',
    title: 'B.E. Computer Engineering',
    org: 'LJ Institute of Engineering & Technology',
    body: 'Climbing every semester while co-founding BinaryBrains, a 1,200+ student developer community, and volunteering with JUG Ahmedabad.',
    bullets: [
      'BinaryBrains: daily tech updates, peer-learning cohorts, AI meetups, workshops and internship referrals.',
      'Java User Group: meetup volunteering, speaker coordination, student outreach.',
    ],
    tags: ['BinaryBrains', 'JUG Ahmedabad', 'AI workshops'],
  },
  {
    when: 'until 2024',
    title: 'School & competitive prep',
    org: 'Doon International Public School',
    body: 'Olympiads and JEE taught me the habit I still use: find the gap, show up daily, keep going.',
    bullets: [
      'State-level Olympiad qualifier: gold in maths (school), silver interschool.',
      'JEE Mains 94.34 percentile; JEE Advanced 92 against a 98 cutoff.',
    ],
    tags: ['Olympiad gold', 'JEE Mains 94.34'],
  },
] as const

export const spi = [
  { sem: 'S1', value: 9.5 },
  { sem: 'S2', value: 8.89 },
  { sem: 'S3', value: 9.75 },
  { sem: 'S4', value: 10 },
] as const

export const stack = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'Java', 'Dart', 'Python', 'Rust (basics)'] },
  { group: 'Frontend', items: ['React', 'Next.js', 'Flutter', 'Three.js'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'oRPC', 'REST APIs', 'Socket.IO', 'WebRTC', 'Server Sent Events', 'Spring Boot'] },
  { group: 'Databases & ORMs', items: ['PostgreSQL', 'MongoDB', 'Redis', 'Orchid ORM', 'Mongoose', 'IndexedDB'] },
  { group: 'DevOps & Tools', items: ['Git', 'GitHub', 'Docker', 'AWS', 'Vercel', 'Cloudinary', 'Sentry', 'Swagger', 'Linux'] },
  { group: 'Libraries', items: ['Better Auth', 'Zod', 'Zustand', 'TanStack Query', 'React Hook Form', 'Ethers.js'] },
  { group: 'AI', items: ['Claude', 'Codex', 'Antigravity', 'Cursor', 'Custom Skills', 'Working with Plugins'] },
] as const
