import { NavLink } from 'react-router' // Navigation links with active route state

import { XMB_COLOR_OPTIONS } from '../theme.ts' // Available tint presets for the XMB backdrop
import type { XmbColorId } from '../theme.ts' // Active XMB color identifier

// CONSTANTS
const NAVIGATION_ITEMS = [
  { to: '/', label: 'Perfil' },
  { to: '/experience', label: 'Experiencia' },
  { to: '/blog', label: 'Blog' },
  { to: '/skills', label: 'Habilidades' },
  { to: '/contact', label: 'Contacto' },
]

// TYPES
type HeaderSectionProps = {
  xmbColor: XmbColorId // Currently selected XMB color tint
  onXmbColorChange: (nextColor: XmbColorId) => void // Updates the XMB backdrop tint
}

// FUNCTIONS
// Returns sidebar link classes based on whether the route is active
function getNavigationLinkClass({ isActive }: { isActive: boolean }): string {
  if (isActive) {
    return 'flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-2.5 font-display text-sm font-semibold text-[var(--text-primary)] transition-colors'
  }

  return 'flex items-center rounded-lg border border-transparent px-3.5 py-2.5 font-display text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-main)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
}

// ENTRY POINT
// Sidebar with identity, primary navigation, and subtle XMB color selector
export function HeaderSection({ xmbColor, onXmbColorChange }: HeaderSectionProps) {
  return (
    <aside
      className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-main)] p-6 lg:sticky lg:top-10 lg:h-[calc(100dvh-5rem)]"
      style={{
        backgroundColor: 'var(--bg-rail)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="space-y-6">
        <div className="space-y-2 border-b border-[var(--border-main)] pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Emilio Rubio
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            Ingeniería Informática · Software, Sistemas y Tecnología
          </p>
        </div>

        <nav aria-label="Navegación principal">
          <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink className={getNavigationLinkClass} end={item.to === '/'} to={item.to}>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex items-center justify-between border-t border-[var(--border-main)] pt-5">
        <span className="text-xs font-medium text-[var(--text-muted)]">Color XMB</span>
        <div role="group" aria-label="Color de fondo XMB" className="flex items-center gap-2">
          {XMB_COLOR_OPTIONS.map((option) => {
            const isSelected = option.id === xmbColor

            return (
              <button
                key={option.id}
                type="button"
                aria-label={`Color ${option.label}`}
                aria-pressed={isSelected}
                title={option.label}
                onClick={() => onXmbColorChange(option.id)}
                className={
                  isSelected
                    ? 'h-5 w-5 cursor-pointer rounded-full ring-2 ring-white ring-offset-2 ring-offset-neutral-950 transition-transform'
                    : 'h-5 w-5 cursor-pointer rounded-full opacity-65 transition-opacity hover:opacity-100'
                }
                style={{ backgroundColor: option.swatch }}
              />
            )
          })}
        </div>
      </div>
    </aside>
  )
}
