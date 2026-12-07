'use client'

import { motion } from 'framer-motion'
import { CAPABILITY_DOMAINS } from '@/data/portfolio'
import type { CapabilityDomain } from '@/types/portfolio'

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const

const DOMAIN_TOP_ACCENT: Record<CapabilityDomain['accent'], string> = {
  cobalt: 'border-t-[#116dff]',
  violet: 'border-t-[#674fe6]',
  emerald: 'border-t-[#008463]',
  amber: 'border-t-[#faad4d]',
  ink: 'border-t-[#111115]',
}

export function SkillsSection(): React.ReactElement {
  return (
    <section id="stack" className="border-t border-[var(--border-light)] bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span className="font-mono-meta text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-violet)]">
            Technical Stack
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.02em] text-[var(--ink-dark)] sm:text-5xl">
            Tools I build &amp; debug with daily.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            Full-stack TypeScript &amp; React/Next.js at the core, paired with production Docker,
            PostgreSQL, Flutter, plus foundational Java Spring Boot, Python, and Rust.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITY_DOMAINS.map((group, idx) => (
            <motion.div
              key={group.domain}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_STUDIO }}
              className={`rounded-3xl border border-[var(--border-light)] border-t-4 bg-white p-6 shadow-[0_6px_24px_rgba(17,17,21,0.03)] ${DOMAIN_TOP_ACCENT[group.accent]} ${
                idx === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[var(--ink-dark)]">
                  {group.domain}
                </h3>
                <span className="font-mono-meta text-xs text-[var(--ink-muted)]">{group.index}</span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">{group.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--border-light)] bg-white px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-dark)] transition-colors hover:border-[var(--accent-cobalt)] hover:text-[var(--accent-cobalt)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
