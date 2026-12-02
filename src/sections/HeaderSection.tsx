import { useEffect, useRef } from 'react' // Sidebar refs, first-load animation, and active link scrolling
import { NavLink, useLocation } from 'react-router' // Navigation links with active route state and current path

import { runSmoothTransition, useEnterAnimation } from '../animations.ts' // Cross-fades and first-load entrance

import { LANGUAGE_OPTIONS, useLanguage } from '../i18n/language.ts' // Language switcher options and active copy

// CONSTANTS
const NAVIGATION_ROUTES = ['/', '/experience', '/projects', '/blog', '/skills', '/utilities', '/contact'] // Labels come from the active language

// FUNCTIONS
// Returns sidebar link classes based on whether the route is active
function getNavigationLinkClass({ isActive }: { isActive: boolean }): string {
  if (isActive) {
    return 'flex items-center rounded-lg border border-[var(--border-strong)] bg-[var(--accent-soft)] px-3.5 py-2.5 font-display text-sm font-semibold whitespace-nowrap text-[var(--text-primary)] transition-colors'
  }

  return 'flex items-center rounded-lg border border-transparent px-3.5 py-2.5 font-display text-sm font-medium whitespace-nowrap text-[var(--text-secondary)] transition-colors hover:border-[var(--border-main)] hover:bg-[var(--bg-surface-muted)] hover:text-[var(--text-primary)]'
}

// ENTRY POINT
// Sidebar with identity, primary navigation, and the language switcher
export function HeaderSection() {
  const { language, messages, changeLanguage } = useLanguage()
  const { pathname } = useLocation()
  const asideRef = useRef<HTMLElement>(null)
  const navigationListRef = useRef<HTMLUListElement>(null)
  useEnterAnimation(asideRef)

  // On phones the menu is a sideways strip: keep the active link centered so it never sits off-screen
  useEffect(() => {
    const list = navigationListRef.current
    const activeLink = list?.querySelector<HTMLElement>('[aria-current="page"]')

    if (!list || !activeLink || list.scrollWidth <= list.clientWidth) {
      return
    }

    list.scrollTo({
      left: activeLink.offsetLeft - (list.clientWidth - activeLink.offsetWidth) / 2,
      behavior: 'smooth',
    })
  }, [pathname])

  return (
    <aside
      ref={asideRef}
      className="flex flex-col justify-between gap-5 rounded-2xl border border-[var(--border-main)] p-5 sm:gap-6 sm:p-6 lg:sticky lg:top-10 lg:h-[calc(100dvh-5rem)]"
      style={{
        backgroundColor: 'var(--bg-rail)',
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="space-y-4 sm:space-y-6">
        <div data-enter className="space-y-2 border-b border-[var(--border-main)] pb-4 sm:pb-5">
          <h1 className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
            Emilio Rubio
          </h1>
          <p className="text-sm leading-relaxed text-[var(--text-muted)]">
            {messages.header.tagline}
          </p>
        </div>

        <nav aria-label={messages.header.navigationLabel}>
          <ul
            ref={navigationListRef}
            className="nav-strip relative -mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 md:grid-cols-4 lg:grid-cols-1"
          >
            {NAVIGATION_ROUTES.map((route) => (
              <li key={route} data-enter-item>
                <NavLink
                  className={getNavigationLinkClass}
                  end={route === '/'}
                  to={route}
                  viewTransition
                >
                  {messages.header.navigation[route]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div data-enter className="border-t border-[var(--border-main)] pt-4 sm:pt-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--text-muted)]">
            {messages.header.languageLabel}
          </span>
          <div
            role="group"
            aria-label={messages.header.languageGroupLabel}
            className="flex rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface-muted)] p-0.5"
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const isSelected = option.id === language

              return (
                <button
                  key={option.id}
                  type="button"
                  lang={option.id}
                  aria-label={option.name}
                  aria-pressed={isSelected}
                  onClick={() => runSmoothTransition(() => changeLanguage(option.id))}
                  className={
                    isSelected
                      ? 'cursor-pointer rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-display text-xs font-semibold text-[var(--text-primary)] transition-colors'
                      : 'cursor-pointer rounded-md px-2.5 py-1 font-display text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]'
                  }
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </aside>
  )
}
