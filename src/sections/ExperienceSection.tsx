// CONSTANTS
const AUTOMOTIVE_STACK = [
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
]

const CUSTOMS_STACK = ['PHP', 'MySQL', 'Linux', 'Apache']

// ENTRY POINT
// Work experience view with editorial layout and tech stack badges
export function ExperienceSection() {
  return (
    <section id="experience" className="space-y-6">
      <div
        className="space-y-2 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Experiencia
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          Experiencia práctica en modernización de aplicaciones empresariales y mantenimiento de
          sistemas web en producción.
        </p>
      </div>

      <div className="space-y-6">
        <article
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
                Taller Automotriz
              </span>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                Pasantía — Desarrollo de Software
              </h3>
            </div>
            <p className="font-display text-sm font-medium text-[var(--text-muted)]">
              <time dateTime="2026-07">Julio 2026</time> –{' '}
              <time dateTime="2026-12">Diciembre 2026</time>
            </p>
          </div>

          <p className="leading-relaxed text-[var(--text-secondary)]">
            Participé en la migración del sistema interno de gestión de un taller automotriz de .NET
            Framework a .NET, adoptando una arquitectura desacoplada de API y frontend web.
          </p>

          <ul className="list-disc space-y-1.5 pl-5 text-[var(--text-secondary)]">
            <li>Migré componentes y lógica de negocio a .NET con C#.</li>
            <li>Desarrollé pantallas y componentes en el frontend con React, TypeScript y Vite.js.</li>
            <li>Configuré el entorno de desarrollo local con Podman sin root sobre WSL2.</li>
            <li>Integré agentes de IA como apoyo en el flujo de desarrollo.</li>
          </ul>

          <div className="space-y-2.5 pt-2">
            <p className="text-xs font-semibold text-[var(--text-muted)]">Stack del proyecto</p>
            <ul className="flex flex-wrap gap-1.5">
              {AUTOMOTIVE_STACK.map((tech) => (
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

        <article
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
                Agente Aduanal
              </span>
              <h3 className="text-xl font-bold text-[var(--text-primary)]">
                Pasantía — Desarrollo Web
              </h3>
            </div>
            <p className="font-display text-sm font-medium text-[var(--text-muted)]">
              <time dateTime="2025-08">Agosto 2025</time> –{' '}
              <time dateTime="2025-11">Noviembre 2025</time>
            </p>
          </div>

          <p className="leading-relaxed text-[var(--text-secondary)]">
            Colaboré en el desarrollo y mantenimiento de aplicaciones web internas sobre un entorno
            LAMP.
          </p>

          <ul className="list-disc space-y-1.5 pl-5 text-[var(--text-secondary)]">
            <li>Desarrollé y mantuve funcionalidades en el backend con PHP y MySQL.</li>
            <li>Apoyé en el despliegue y la configuración de servicios en Linux y Apache.</li>
            <li>Atendí correcciones de errores y mejoras sobre sistemas en producción.</li>
          </ul>

          <div className="space-y-2.5 pt-2">
            <p className="text-xs font-semibold text-[var(--text-muted)]">Stack del proyecto</p>
            <ul className="flex flex-wrap gap-1.5">
              {CUSTOMS_STACK.map((tech) => (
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
      </div>
    </section>
  )
}
