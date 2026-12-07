export interface SocialChannel {
  label: string
  handle: string
  href: string
  kind: 'github' | 'linkedin' | 'email'
}

export interface DeveloperProfile {
  brandName: string
  name: string
  fullName: string
  role: string
  location: string
  availability: string
  headline: string
  subheadline: string
  bio: string
  email: string
  phone: string
}

export interface SnapshotMetric {
  index: string
  label: string
  value: string
  note: string
  accent: 'cobalt' | 'violet' | 'emerald' | 'amber'
}

export interface ArchitecturePoint {
  label: string
  detail: string
}

export interface PreviewMetric {
  label: string
  value: string
}

export interface ShowcaseProject {
  id: 'leadx' | 'yappy' | 'dear-diary'
  index: string
  title: string
  tagline: string
  year: string
  role: string
  status: string
  accent: 'cobalt' | 'emerald' | 'amber'
  summary: string
  previewBadge: string
  previewMetrics: readonly PreviewMetric[]
  previewSteps: readonly { step: string; label: string; badge: string }[]
  architecturePoints: readonly ArchitecturePoint[]
  stack: readonly string[]
}

export interface ArchiveBuild {
  title: string
  stack: string
  summary: string
}

export interface JourneyMetric {
  label: string
  value: string
}

export interface JourneyMilestone {
  id: string
  year: string
  stage: string
  title: string
  organization: string
  location: string
  summary: string
  metrics?: readonly JourneyMetric[]
  highlights: readonly string[]
  tags: readonly string[]
}

export interface CapabilityDomain {
  index: string
  domain: string
  summary: string
  accent: 'cobalt' | 'violet' | 'emerald' | 'amber' | 'ink'
  items: readonly string[]
}
