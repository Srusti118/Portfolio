'use client'

import { motion } from 'framer-motion'
import { JOURNEY_TIMELINE } from '@/data/portfolio'

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const

export function JourneySection(): React.ReactElement {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-light)] bg-white py-20 text-[var(--ink-dark)] lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-cobalt)]">
            The Journey
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink-dark)] sm:text-5xl">
            From school olympiads to production engineering.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            Every chapter built on showing up daily—across competitive foundations, college
            communities, and shipping real software.
          </p>
        </div>

        {/* Scroll-Driven Chronological Timeline */}
        <div className="relative mt-14 pl-6 sm:pl-10">
          {/* Continuous Vertical Year Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-2 top-2 w-px bg-gradient-to-b from-[#116dff] via-black/15 to-transparent sm:left-3.5"
          />

          <div className="space-y-12">
            {JOURNEY_TIMELINE.map((milestone, idx) => (
              <motion.article
                key={milestone.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: EASE_STUDIO }}
                className="relative"
              >
                {/* Node Joining the Timeline Rail */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[22px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[var(--accent-cobalt)] bg-white sm:-left-[32px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-cobalt)]" />
                </span>

                <div className="rounded-3xl border border-[var(--border-light)] bg-white p-6 shadow-[0_8px_28px_rgba(17,17,21,0.03)] sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-light)] pb-5">
                    <div>
                      <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-cobalt)]">
                        {milestone.stage}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-bold text-[var(--ink-dark)] sm:text-3xl">
                        {milestone.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[var(--ink-muted)]">
                        {milestone.organization} · {milestone.location}
                      </p>
                    </div>

                    <span className="rounded-full border border-[var(--accent-cobalt)]/25 bg-[var(--accent-cobalt)]/5 px-4 py-1.5 font-mono-meta text-xs font-semibold text-[var(--accent-cobalt)]">
                      {milestone.year}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {milestone.summary}
                  </p>

                  {milestone.metrics && milestone.metrics.length > 0 ? (
                    <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                      {milestone.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="rounded-2xl border border-[var(--border-light)] bg-white px-4 py-3"
                        >
                          <p className="font-mono-meta text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                            {metric.label}
                          </p>
                          <p className="mt-1 font-display text-lg font-bold text-[var(--ink-dark)] sm:text-xl">
                            {metric.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-6 space-y-3">
                    {milestone.highlights.map((item, itemIdx) => (
                      <div
                        key={item}
                        className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-light)] bg-white p-4"
                      >
                        <span className="mt-0.5 font-mono-meta text-xs font-bold text-[var(--accent-cobalt)]">
                          0{itemIdx + 1}
                        </span>
                        <p className="text-sm leading-relaxed text-[var(--ink-dark)]">{item}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-light)] pt-5">
                    {milestone.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono-meta text-[11px] font-medium text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
