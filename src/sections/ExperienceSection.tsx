import { useRef } from 'react' // Section root reference for the entrance animation

import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { useLanguage } from '../i18n/language.ts' // Active language copy

// CONSTANTS
// Language-independent job data; visible text lives in messages.experience.jobs[id]
const JOBS: JobItem[] = [
  {
    id: 'automotive',
    start: '2026-07',
    end: '2026-12',
    stack: [
      '.NET 10',
      'C#',
      'ASP.NET Core',
      'EF Core',
      'Dapper',
      'PostgreSQL 18',
      'React 19',
      'TypeScript',
      'Vite 8',
      'Tailwind CSS 4',
      'Podman',
      'SeaweedFS (S3)',
      'xUnit',
      'Testcontainers',
      'Vitest',
      'Playwright',
      'OpenAPI',
    ],
  },
  {
    id: 'customs',
    start: '2025-08',
    end: '2025-11',
    stack: ['PHP', 'MySQL', 'Linux', 'Apache'],
  },
]

// TYPES
type JobItem = {
  id: 'automotive' | 'customs' // Key into the localized job copy
  start: string // ISO year-month for the <time> element
  end: string // ISO year-month for the <time> element
  stack: string[] // Technologies used in the project
}

// COMPONENTS
// Card with a single job: company badge, role, period, summary, highlights, and stack
function JobCard({ job }: { job: JobItem }) {
  const { messages } = useLanguage()
  const copy = messages.experience.jobs[job.id]

  return (
    <article
      data-enter
      className="space-y-4 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-main)] pb-4 sm:flex-row sm:items-start">
        <div className="space-y-1.5">
          <span className="inline-block rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display text-xs font-semibold text-[var(--accent)]">
            {copy.company}
          </span>
          <h3 className="text-xl font-bold text-[var(--text-primary)]">{copy.role}</h3>
        </div>
        <p className="font-display text-sm font-medium text-[var(--text-muted)]">
          <time dateTime={job.start}>{copy.start}</time> –{' '}
          <time dateTime={job.end}>{copy.end}</time>
        </p>
      </div>

      <p className="leading-relaxed text-[var(--text-secondary)]">{copy.summary}</p>

      <ul className="list-disc space-y-1.5 pl-5 text-[var(--text-secondary)]">
        {copy.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>

      <div className="space-y-2.5 pt-2">
        <p className="text-xs font-semibold text-[var(--text-muted)]">
          {messages.experience.stackLabel}
        </p>
        <ul className="flex flex-wrap gap-1.5">
          {job.stack.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

// ENTRY POINT
// Work experience view with editorial layout and tech stack badges
export function ExperienceSection() {
  const { messages } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  return (
    <section ref={sectionRef} id="experience" className="space-y-6">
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
          {messages.experience.title}
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          {messages.experience.description}
        </p>
      </div>

      <div className="space-y-6">
        {JOBS.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </section>
  )
}
