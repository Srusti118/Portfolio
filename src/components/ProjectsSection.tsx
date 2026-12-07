'use client'

import { AnimatePresence, motion } from 'framer-motion'
import { Layers, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ProjectPreviewCard } from '@/components/ProjectPreviewCard'
import { ARCHIVE_BUILDS, SHOWCASE_PROJECTS } from '@/data/portfolio'
import type { ShowcaseProject } from '@/types/portfolio'

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const

export function ProjectsSection(): React.ReactElement {
  const [activeProject, setActiveProject] = useState<ShowcaseProject | null>(null)

  useEffect(() => {
    if (!activeProject) return

    const handleKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setActiveProject(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeProject])

  return (
    <section
      id="work"
      className="border-t border-[var(--border-light)] bg-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-cobalt)]">
            Selected Work
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink-dark)] sm:text-5xl">
            Featured projects &amp; engineering builds.
          </h2>
        </div>

        {/* Horizontal Full-Width Flagship Cards */}
        <div className="mt-12 space-y-7">
          {SHOWCASE_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_STUDIO }}
              className="grid gap-7 rounded-3xl border border-[var(--border-light)] bg-white p-6 shadow-[0_8px_30px_rgba(17,17,21,0.04)] transition-shadow hover:shadow-[0_18px_48px_rgba(17,17,21,0.08)] sm:p-8 lg:grid-cols-12 lg:items-center"
            >
              <div className="lg:col-span-6">
                <ProjectPreviewCard project={project} />
              </div>

              <div className="flex flex-col justify-between lg:col-span-6">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-meta text-xs font-semibold text-[var(--accent-cobalt)]">
                      PROJECT {project.index} · {project.year}
                    </span>
                    <span className="rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono-meta text-[11px] font-medium text-[var(--ink-muted)]">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[var(--ink-muted)]">
                    {project.tagline}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-light)] bg-white px-3 py-1 font-mono-meta text-[11px] font-medium text-[var(--ink-dark)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-end border-t border-[var(--border-light)] pt-5">
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light-strong)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink-dark)] transition-colors hover:border-[var(--accent-cobalt)] hover:bg-[var(--accent-cobalt)] hover:text-white"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Case Study
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Smaller Builds & Explorations */}
        <div className="mt-14">
          <p className="font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--ink-muted)]">
            Smaller Builds &amp; Explorations
          </p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {ARCHIVE_BUILDS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-light)] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[var(--ink-dark)]"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink-dark)]">
                    {item.title}
                  </h3>
                  <span className="mt-2 inline-block rounded-full border border-[var(--border-light)] bg-white px-2.5 py-0.5 font-mono-meta text-[11px] font-medium text-[var(--ink-muted)]">
                    {item.stack}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.summary}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeProject ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_STUDIO }}
              onClick={(event) => event.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
                    Case Study · {activeProject.index} · {activeProject.role}
                  </span>
                  <h3
                    id="case-study-title"
                    className="mt-1.5 font-display text-3xl font-bold text-[var(--ink-dark)]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="text-sm font-medium text-[var(--ink-muted)]">
                    {activeProject.tagline}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close case study"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--ink-dark)] transition-colors hover:bg-black/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5">
                <ProjectPreviewCard project={activeProject} />
              </div>

              <p className="mt-5 text-base leading-relaxed text-[var(--ink-dark)]">
                {activeProject.summary}
              </p>

              <div className="mt-5 space-y-3 border-t border-[var(--border-light)] pt-5">
                <p className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                  Engineering Decisions
                </p>
                {activeProject.architecturePoints.map((point) => (
                  <div
                    key={point.label}
                    className="rounded-2xl border border-[var(--border-light)] bg-white p-4"
                  >
                    <p className="text-sm font-semibold text-[var(--ink-dark)]">{point.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {point.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
