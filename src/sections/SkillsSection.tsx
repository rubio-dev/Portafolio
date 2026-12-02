// CONSTANTS
const PRACTICAL_SKILLS: SkillItem[] = [
  { name: 'C#', image: '/tech/csharp.svg', alt: 'Logo de C#' },
  { name: '.NET', image: '/tech/dotnet.svg', alt: 'Logo de .NET' },
  { name: 'PHP', image: '/tech/php.svg', alt: 'Logo de PHP' },
  { name: 'SQL Server', image: '/tech/sqlserver.svg', alt: 'Logo de Microsoft SQL Server' },
  { name: 'HTML', image: '/tech/html5.svg', alt: 'Logo de HTML5' },
  { name: 'CSS', image: '/tech/css3.svg', alt: 'Logo de CSS3' },
  { name: 'JavaScript', image: '/tech/javascript.svg', alt: 'Logo de JavaScript' },
  { name: 'Servidores Linux', image: '/tech/linux.svg', alt: 'Logo de Linux' },
  { name: 'SSH', image: '/tech/ssh.svg', alt: 'Ícono de terminal segura para SSH' },
  { name: 'Apache', image: '/tech/apache.svg', alt: 'Logo de Apache HTTP Server' },
  { name: 'Windows Server', image: '/tech/windows.svg', alt: 'Logo de Windows Server' },
  { name: 'Cómputo en la Nube', image: '/tech/cloud.svg', alt: 'Ícono de cómputo en la nube' },
  { name: 'Podman', image: '/tech/podman.svg', alt: 'Logo de Podman' },
  { name: 'Docker', image: '/tech/docker.svg', alt: 'Logo de Docker' },
  { name: 'WSL2', image: '/tech/wsl.svg', alt: 'Ícono de terminal para WSL2' },
  { name: 'Git', image: '/tech/git.svg', alt: 'Logo de Git' },
  { name: 'pnpm', image: '/tech/pnpm.svg', alt: 'Logo de pnpm' },
  { name: 'GitHub Actions', image: '/tech/githubactions.svg', alt: 'Logo de GitHub Actions' },
  { name: 'Agentes de IA', image: '/tech/ai-agents.svg', alt: 'Ícono de orquestación de agentes de IA' },
]

const GENERAL_SKILLS: SkillItem[] = [
  { name: 'Node.js', image: '/tech/nodejs.svg', alt: 'Logo de Node.js' },
  { name: 'NestJS', image: '/tech/nestjs.svg', alt: 'Logo de NestJS' },
  { name: 'Fastify', image: '/tech/fastify.svg', alt: 'Logo de Fastify' },
  { name: 'Drizzle ORM', image: '/tech/drizzle.svg', alt: 'Logo de Drizzle ORM' },
  { name: 'Go', image: '/tech/go.svg', alt: 'Logo de Go' },
  { name: 'Rust', image: '/tech/rust.svg', alt: 'Logo de Rust' },
  { name: 'React', image: '/tech/react.svg', alt: 'Logo de React' },
  { name: 'React Native', image: '/tech/reactnative.svg', alt: 'Logo de React Native' },
  { name: 'Expo', image: '/tech/expo.svg', alt: 'Logo de Expo' },
  { name: 'TypeScript', image: '/tech/typescript.svg', alt: 'Logo de TypeScript' },
  { name: 'Vite', image: '/tech/vite.svg', alt: 'Logo de Vite' },
  { name: 'Tailwind CSS', image: '/tech/tailwindcss.svg', alt: 'Logo de Tailwind CSS' },
  { name: 'PostgreSQL', image: '/tech/postgresql.svg', alt: 'Logo de PostgreSQL' },
  { name: 'MySQL', image: '/tech/mysql.svg', alt: 'Logo de MySQL' },
  { name: 'SurrealDB', image: '/tech/surrealdb.svg', alt: 'Logo de SurrealDB' },
  { name: 'Meilisearch', image: '/tech/meilisearch.svg', alt: 'Logo de Meilisearch' },
  { name: 'Valkey', image: '/tech/valkey.svg', alt: 'Ícono de Valkey' },
  { name: 'SeaweedFS (S3)', image: '/tech/seaweedfs.svg', alt: 'Ícono de almacenamiento S3 SeaweedFS' },
  { name: 'EF Core y Dapper', image: '/tech/orm.svg', alt: 'Ícono de acceso a datos para EF Core y Dapper' },
  { name: 'Turborepo', image: '/tech/turborepo.svg', alt: 'Logo de Turborepo' },
  { name: 'xUnit', image: '/tech/xunit.svg', alt: 'Ícono de pruebas unitarias para xUnit' },
  { name: 'Vitest', image: '/tech/vitest.svg', alt: 'Logo de Vitest' },
  { name: 'Playwright', image: '/tech/playwright.svg', alt: 'Logo de Playwright' },
]

// TYPES
type SkillItem = {
  name: string // Visible technology name
  image: string // Public folder logo path
  alt: string // Descriptive alt text for accessibility
}

// COMPONENTS
// Card displaying a technology logo and name
function SkillCard({ skill }: { skill: SkillItem }) {
  return (
    <figure className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface-muted)] p-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--bg-icon)] p-2">
        <img
          src={skill.image}
          alt={skill.alt}
          loading="lazy"
          className="max-h-full max-w-full object-contain"
        />
      </div>
      <figcaption className="text-center text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
        {skill.name}
      </figcaption>
    </figure>
  )
}

// Bento container for a skill group with an item count badge
function SkillGroup({ title, skills }: { title: string; skills: SkillItem[] }) {
  return (
    <div
      className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--border-main)] pb-4">
        <h3 className="text-xl font-bold text-[var(--text-primary)]">{title}</h3>
        <span className="rounded-md bg-[var(--bg-badge)] px-2.5 py-0.5 font-display text-xs font-semibold text-[var(--accent)]">
          {skills.length}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {skills.map((skill) => (
          <SkillCard key={skill.name} skill={skill} />
        ))}
      </div>
    </div>
  )
}

// ENTRY POINT
// Technical skills view grouped by proficiency level
export function SkillsSection() {
  return (
    <section id="skills" className="space-y-6">
      <div
        className="space-y-2 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)]">
          Habilidades
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          Tecnologías con las que he trabajado en proyectos reales y herramientas que conozco de
          forma general.
        </p>
      </div>

      <SkillGroup title="Manejo Práctico" skills={PRACTICAL_SKILLS} />
      <SkillGroup title="Conocimiento General" skills={GENERAL_SKILLS} />
    </section>
  )
}
