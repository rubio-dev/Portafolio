import { useRef } from 'react' // Section root reference for the entrance animation

import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { useLanguage } from '../i18n/language.ts' // Active language copy

// ENTRY POINT
// Personal projects view; shows an empty state until the first project is added
export function ProjectsSection() {
  const { messages } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  return (
    <section ref={sectionRef} id="projects" className="space-y-6">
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
          {messages.projects.title}
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          {messages.projects.description}
        </p>
      </div>

      <div
        data-enter
        className="rounded-2xl border border-dashed border-[var(--border-strong)] p-6"
        style={{ backgroundColor: 'var(--bg-surface)' }}
      >
        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {messages.projects.empty}
        </p>
      </div>
    </section>
  )
}
