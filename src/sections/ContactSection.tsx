import { useRef, useState } from 'react' // Section root reference and email copy confirmation state

import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { useLanguage } from '../i18n/language.ts' // Active language copy

// CONSTANTS
const CONTACT_EMAIL = 'rubio.devv@gmail.com' // Primary contact email address

// ENTRY POINT
// Contact view with direct links and one-click email copy
export function ContactSection() {
  const [copied, setCopied] = useState(false)
  const { messages } = useLanguage()
  const copy = messages.contact
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  // Copy email address to clipboard with temporary confirmation
  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      // Log clipboard failure when browser permissions or context block access
      console.error('Failed to copy email address to clipboard:', error)
    }
  }

  return (
    <section ref={sectionRef} id="contact" className="space-y-6">
      <div
        data-enter
        className="space-y-2 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          {copy.title}
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">{copy.description}</p>
      </div>

      <address className="grid gap-4 not-italic sm:grid-cols-2">
        <div
          data-enter
          className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-main)] p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">{copy.emailLabel}</p>
            <a
              className="block break-all text-lg font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
              href={`mailto:${CONTACT_EMAIL}`}
            >
              {CONTACT_EMAIL}
            </a>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-fit cursor-pointer rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-3.5 py-2 font-display text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            {copied ? copy.emailCopied : copy.copyEmail}
          </button>
        </div>

        <a
          data-enter
          href="https://github.com/rubio-dev"
          className="group flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-main)] p-6 transition-[translate,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[var(--text-muted)]">GitHub</p>
            <p className="text-lg font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]">
              github.com/rubio-dev
            </p>
          </div>

          <span className="font-display text-sm font-semibold text-[var(--accent)]">
            {copy.viewRepositories}
          </span>
        </a>
      </address>
    </section>
  )
}
