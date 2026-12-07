'use client'

import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { PROFILE } from '@/data/portfolio'

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Stack', href: '#stack' },
] as const

export function FloatingNav(): React.ReactElement {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-light)] bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#top"
          className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-[var(--ink-dark)] transition-opacity hover:opacity-80"
        >
          <span>{PROFILE.brandName}</span>
          <span className="h-2 w-2 rounded-full bg-[var(--accent-cobalt)]" />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-dark)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://github.com/Srusti118"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--ink-dark)]"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <a
            href="#connect"
            className="inline-flex items-center rounded-full bg-[var(--ink-dark)] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-cobalt)]"
          >
            Get in Touch
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-light)] text-[var(--ink-dark)] md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[var(--border-light)] bg-white px-4 py-5 md:hidden">
          <div className="flex flex-col gap-3.5">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-semibold text-[var(--ink-dark)]"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-3 border-t border-[var(--border-light)] pt-4">
              <a
                href="https://github.com/Srusti118"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-light-strong)] px-4 py-2 text-xs font-semibold text-[var(--ink-dark)]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href="#connect"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center rounded-full bg-[var(--accent-cobalt)] px-5 py-2 text-xs font-semibold text-white"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  )
}
