import { useRef } from 'react' // Section root reference for the entrance animation

import { useEnterAnimation } from '../animations.ts' // Section entrance animation
import { localize, useLanguage } from '../i18n/language.ts' // Active language copy and localized link text
import type { LocalizedText } from '../i18n/language.ts' // Text written in every supported language

// CONSTANTS
// Add links here; title and description accept a plain string or { es, en }
const UTILITY_LINKS: UtilityLink[] = [
  {
    title: 'Wii Hacks Guide',
    description: {
      es: 'Guía completa para modificar la Wii, el modo vWii de la Wii U y la Wii mini.',
      en: "Complete guide to modding the Wii, the Wii U's vWii mode, and the Wii mini.",
    },
    url: 'https://wii.hacks.guide/',
  },
  {
    title: 'Wii U Hacks Guide',
    description: {
      es: 'Guía paso a paso para instalar homebrew y modificar la Wii U.',
      en: 'Step-by-step guide to installing homebrew and modding the Wii U.',
    },
    url: 'https://wiiu.hacks.guide/',
  },
  {
    title: 'Open Shop Channel',
    description: {
      es: 'Repositorio de código abierto con aplicaciones homebrew para Wii.',
      en: 'Open-source repository of homebrew apps for the Wii.',
    },
    url: 'https://oscwii.org/',
  },
  {
    title: 'TinyWiiBackupManager',
    description: {
      es: 'Gestor ligero de respaldos de juegos y aplicaciones homebrew para Wii.',
      en: 'Lightweight manager for Wii game backups and homebrew apps.',
    },
    url: 'https://github.com/mq1/TinyWiiBackupManager',
  },
  {
    title: 'MiNERVA Archive',
    description: {
      es: 'Archivo de preservación de videojuegos.',
      en: 'Video game preservation archive.',
    },
    url: 'https://minerva-archive.org/',
  },
  {
    title: 'Internet Archive',
    description: {
      es: 'Biblioteca digital sin fines de lucro con libros, software, videos y páginas web archivadas.',
      en: 'Nonprofit digital library of books, software, videos, and archived web pages.',
    },
    url: 'https://archive.org/',
  },
]

// TYPES
type UtilityLink = {
  title: string | LocalizedText // Visible link name
  description?: string | LocalizedText // Optional one-line explanation
  url: string // Full external address, including https://
}

// COMPONENTS
// External link card that opens in a new tab
function UtilityCard({ link }: { link: UtilityLink }) {
  const { language, messages } = useLanguage()

  return (
    <a
      data-enter-item
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-main)] p-5 transition-[translate,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      style={{
        backgroundColor: 'var(--bg-surface)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="space-y-1.5">
        <p className="font-display text-base font-semibold text-[var(--text-primary)] transition-colors duration-300 ease-smooth group-hover:text-[var(--accent)]">
          {localize(link.title, language)}
        </p>
        {link.description && (
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {localize(link.description, language)}
          </p>
        )}
      </div>
      <span className="truncate text-xs text-[var(--text-muted)]">
        {new URL(link.url).hostname} ↗
        <span className="sr-only"> {messages.utilities.opensInNewTab}</span>
      </span>
    </a>
  )
}

// ENTRY POINT
// Utilities view: a grid of external links, or an empty state while the list has none
export function UtilitiesSection() {
  const { messages } = useLanguage()
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  return (
    <section ref={sectionRef} id="utilities" className="space-y-6">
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
          {messages.utilities.title}
        </h2>
        <p className="max-w-2xl leading-relaxed text-[var(--text-secondary)]">
          {messages.utilities.description}
        </p>
      </div>

      {UTILITY_LINKS.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {UTILITY_LINKS.map((link) => (
            <UtilityCard key={link.url} link={link} />
          ))}
        </div>
      ) : (
        <div
          data-enter
          className="rounded-2xl border border-dashed border-[var(--border-strong)] p-6"
          style={{ backgroundColor: 'var(--bg-surface)' }}
        >
          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {messages.utilities.empty}
          </p>
        </div>
      )}
    </section>
  )
}
