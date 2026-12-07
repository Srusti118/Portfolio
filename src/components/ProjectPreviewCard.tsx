import type { ShowcaseProject } from '@/types/portfolio'

export interface ProjectPreviewCardProps {
  project: ShowcaseProject
}

const ACCENT_SURFACE: Record<ShowcaseProject['accent'], string> = {
  cobalt: 'from-[#116dff]/14 via-[#674fe6]/8 to-transparent',
  emerald: 'from-[#008463]/14 via-[#116dff]/8 to-transparent',
  amber: 'from-[#faad4d]/18 via-[#116dff]/6 to-transparent',
}

const ACCENT_BADGE: Record<ShowcaseProject['accent'], string> = {
  cobalt: 'bg-[#116dff]/10 text-[#116dff]',
  emerald: 'bg-[#008463]/10 text-[#008463]',
  amber: 'bg-[#faad4d]/20 text-[#9a5b00]',
}

export function ProjectPreviewCard({ project }: ProjectPreviewCardProps): React.ReactElement {
  return (
    <div
      className={`h-full rounded-2xl border border-[var(--border-light)] bg-gradient-to-br ${ACCENT_SURFACE[project.accent]} p-4 sm:p-5`}
    >
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-light)] bg-white shadow-[0_12px_36px_rgba(17,17,21,0.06)]">
        {/* Studio Mockup Top Bar */}
        <div className="flex items-center justify-between border-b border-[var(--border-light)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#d4d4d8]" />
            <span className="h-2 w-2 rounded-full bg-[#d4d4d8]" />
            <span className="h-2 w-2 rounded-full bg-[#d4d4d8]" />
          </div>
          <span className="font-mono-meta text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            {project.previewBadge}
          </span>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-2 gap-3 border-b border-[var(--border-light)] bg-[var(--bg-soft)]/60 p-4">
          {project.previewMetrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-lg border border-[var(--border-light)] bg-white p-3"
            >
              <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                {metric.label}
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[var(--ink-dark)]">
                {metric.value}
              </p>
            </div>
          ))}
        </div>

        {/* Horizontal Flow Pipeline */}
        <div className="relative p-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-9 hidden h-px bg-[var(--border-light-strong)] sm:block"
          />
          <div className="relative grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {project.previewSteps.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-lg border border-[var(--border-light)] bg-white p-2.5"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono-meta text-[10px] font-semibold text-[var(--ink-muted)]">
                    {item.step}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono-meta text-[9px] font-semibold ${ACCENT_BADGE[project.accent]}`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs font-semibold text-[var(--ink-dark)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
