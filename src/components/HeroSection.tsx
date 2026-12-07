'use client'

import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { PROFILE, SNAPSHOT_METRICS } from '@/data/portfolio'
import type { SnapshotMetric } from '@/types/portfolio'

const EASE_STUDIO = [0.22, 1, 0.36, 1] as const

const METRIC_DOT_COLORS: Record<SnapshotMetric['accent'], string> = {
  cobalt: 'bg-[#116dff]',
  violet: 'bg-[#674fe6]',
  emerald: 'bg-[#008463]',
  amber: 'bg-[#faad4d]',
}

export function HeroSection(): React.ReactElement {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-white pb-16 pt-6 sm:pt-8 lg:pb-24 lg:pt-10"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_STUDIO }}
          className="flex flex-wrap items-center justify-center gap-3 text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light)] bg-[var(--bg-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--ink-dark)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-emerald)]" />
            </span>
            {PROFILE.availability}
          </span>

          <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
            {PROFILE.fullName} · {PROFILE.location}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.06, ease: EASE_STUDIO }}
          className="mx-auto mt-6 max-w-4xl text-center"
        >
          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-[var(--ink-dark)] sm:text-6xl lg:text-[4.5rem]">
            {PROFILE.headline}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {PROFILE.bio}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14, ease: EASE_STUDIO }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(17,109,255,0.28)] transition-transform hover:-translate-y-0.5"
          >
            Explore Selected Work
            <ArrowDownRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light-strong)] bg-white px-6 py-3.5 text-sm font-semibold text-[var(--ink-dark)] transition-colors hover:border-[var(--ink-dark)]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                Email Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
                Copy Email
              </>
            )}
          </button>

          <a
            href="https://www.linkedin.com/in/srusti-patel-b8302b333/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--bg-soft)] px-5 py-3.5 text-sm font-semibold text-[var(--ink-dark)] transition-colors hover:border-[var(--border-light-strong)]"
          >
            LinkedIn
            <ArrowUpRight className="h-4 w-4 text-[var(--accent-cobalt)]" />
          </a>
        </motion.div>

        {/* Wix-Style Studio Overview Window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.22, ease: EASE_STUDIO }}
          className="mt-12 rounded-3xl border border-[var(--border-light)] bg-white p-3 shadow-[0_18px_50px_rgba(17,17,21,0.05)] sm:p-4"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--border-light)] bg-white">
            <div className="flex items-center justify-between border-b border-[var(--border-light)] px-5 py-3.5">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#e4e4e7]" />
              </div>
              <span className="font-mono-meta text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                {PROFILE.subheadline}
              </span>
              <span className="hidden font-mono-meta text-[11px] font-semibold text-[var(--accent-cobalt)] sm:inline">
                PRODUCTION READY
              </span>
            </div>

            <div className="grid grid-cols-2 divide-x divide-y divide-[var(--border-light)] lg:grid-cols-4 lg:divide-y-0">
              {SNAPSHOT_METRICS.map((metric) => (
                <div key={metric.index} className="p-6 sm:p-7">
                  <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full ${METRIC_DOT_COLORS[metric.accent]}`} />
                    <span className="font-mono-meta text-[11px] uppercase tracking-[0.14em] text-[var(--ink-muted)]">
                      {metric.label}
                    </span>
                  </div>
                  <p className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--ink-dark)] sm:text-4xl">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-[var(--ink-muted)]">{metric.note}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
