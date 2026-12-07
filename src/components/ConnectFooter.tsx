'use client'

import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { PROFILE, SOCIAL_CHANNELS } from '@/data/portfolio'

export function ConnectFooter(): React.ReactElement {
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <footer
      id="connect"
      className="border-t border-[var(--border-light)] bg-white px-4 pb-14 pt-16 sm:px-6 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl rounded-[2rem] border border-[var(--border-light)] bg-white p-8 shadow-[0_12px_40px_rgba(17,17,21,0.04)] sm:p-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full border border-[var(--accent-cobalt)]/25 bg-[var(--accent-cobalt)]/5 px-3.5 py-1 font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--accent-cobalt)]">
              Let&apos;s Connect
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-[var(--ink-dark)] sm:text-5xl">
              Let&apos;s build something remarkable together.
            </h2>
            <p className="mt-4 max-w-lg text-base font-medium text-[var(--ink-muted)]">
              Open to full-stack software engineering internships and teams that value ownership,
              clean architecture, and reliable execution.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-cobalt)] px-6 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <Mail className="h-4 w-4" />
                Email Me
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-light-strong)] bg-white px-5 py-3.5 text-sm font-semibold text-[var(--ink-dark)] transition-colors hover:border-[var(--ink-dark)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-emerald)]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--ink-muted)]" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            <div className="space-y-4">
              <p className="font-mono-meta text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Social &amp; Direct Links
              </p>

              {SOCIAL_CHANNELS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.kind === 'email' ? undefined : '_blank'}
                  rel={link.kind === 'email' ? undefined : 'noopener noreferrer'}
                  className="flex items-center justify-between border-b border-[var(--border-light)] pb-3.5 text-sm font-semibold text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-cobalt)]"
                >
                  <span>{link.label}</span>
                  <span className="inline-flex items-center gap-1.5 font-mono-meta text-xs font-normal text-[var(--ink-muted)]">
                    {link.handle}
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              ))}

              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-between pt-1 text-sm font-semibold text-[var(--ink-dark)] transition-colors hover:text-[var(--accent-cobalt)]"
              >
                <span>Phone</span>
                <span className="inline-flex items-center gap-1.5 font-mono-meta text-xs font-normal text-[var(--ink-muted)]">
                  <Phone className="h-3.5 w-3.5" />
                  {PROFILE.phone}
                </span>
              </a>
            </div>

            <div className="mt-8 border-t border-[var(--border-light)] pt-5 font-mono-meta text-xs text-[var(--ink-muted)]">
              {PROFILE.fullName} · {PROFILE.location}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
