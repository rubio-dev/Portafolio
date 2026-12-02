import { useEffect, useState } from 'react' // Active XMB color state and persistence
import { Navigate, Route, Routes, useLocation } from 'react-router' // SPA routes and current location

import { AboutSection } from './sections/AboutSection.tsx' // General profile view
import { BlogPostSection } from './sections/BlogPostSection.tsx' // Single Markdown blog post view
import { BlogSection } from './sections/BlogSection.tsx' // Personal blog list view
import { ContactSection } from './sections/ContactSection.tsx' // Contact view
import { ExperienceSection } from './sections/ExperienceSection.tsx' // Work experience and internships view
import { HeaderSection } from './sections/HeaderSection.tsx' // Sidebar identity and navigation
import { SkillsSection } from './sections/SkillsSection.tsx' // Technical skills view
import { DEFAULT_XMB_COLOR, XMB_COLOR_OPTIONS } from './theme.ts' // Available XMB color palettes
import type { XmbColorId, XmbColorOption } from './theme.ts' // XMB palette types

// CONSTANTS
const XMB_COLOR_STORAGE_KEY = 'portafolio-xmb-color' // Key in localStorage for the chosen XMB tint

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Emilio Rubio — Perfil',
  '/experience': 'Emilio Rubio — Experiencia',
  '/blog': 'Emilio Rubio — Blog',
  '/skills': 'Emilio Rubio — Habilidades',
  '/contact': 'Emilio Rubio — Contacto',
}

// FUNCTIONS
// Reads the persisted XMB tint when present and valid
function readInitialXmbColor(): XmbColorId {
  const savedColor = window.localStorage.getItem(XMB_COLOR_STORAGE_KEY)
  const isValidColor = XMB_COLOR_OPTIONS.some((option) => option.id === savedColor)

  if (isValidColor) {
    return savedColor as XmbColorId
  }

  return DEFAULT_XMB_COLOR
}

// COMPONENTS
// Continuous silk-like waves inspired by the PSP and PS3 XMB backdrop
function XmbWaveBackdrop({ palette }: { palette: XmbColorOption }) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="xmb-wave-breathe absolute inset-x-0 top-[14%] h-[420px] opacity-55">
        <div className="xmb-wave-track flex h-full w-[200%]">
          <svg
            className="h-full w-1/2 shrink-0"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="xmb-silk-1" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={palette.wavePrimary} stopOpacity="0.2" />
                <stop offset="100%" stopColor={palette.wavePrimary} stopOpacity="0" />
              </linearGradient>
              <linearGradient id="xmb-stroke-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={palette.wavePrimary} stopOpacity="0.4" />
                <stop offset="50%" stopColor={palette.waveSecondary} stopOpacity="0.7" />
                <stop offset="100%" stopColor={palette.wavePrimary} stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <path
              fill="url(#xmb-silk-1)"
              d="M0,160 C360,60 1080,260 1440,160 L1440,320 L0,320 Z"
            />
            <path
              fill="none"
              stroke="url(#xmb-stroke-1)"
              strokeWidth="2"
              d="M0,160 C360,60 1080,260 1440,160"
            />
          </svg>
          <svg
            className="h-full w-1/2 shrink-0"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="url(#xmb-silk-1)"
              d="M0,160 C360,60 1080,260 1440,160 L1440,320 L0,320 Z"
            />
            <path
              fill="none"
              stroke="url(#xmb-stroke-1)"
              strokeWidth="2"
              d="M0,160 C360,60 1080,260 1440,160"
            />
          </svg>
        </div>
      </div>

      <div className="xmb-wave-breathe absolute inset-x-0 top-[44%] h-[360px] opacity-40">
        <div className="xmb-wave-track-slow flex h-full w-[200%]">
          <svg
            className="h-full w-1/2 shrink-0"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="xmb-silk-2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={palette.waveSecondary} stopOpacity="0.2" />
                <stop offset="100%" stopColor={palette.waveSecondary} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              fill="url(#xmb-silk-2)"
              d="M0,150 C360,250 1080,50 1440,150 L1440,320 L0,320 Z"
            />
            <path
              fill="none"
              stroke={palette.wavePrimary}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              d="M0,150 C360,250 1080,50 1440,150"
            />
          </svg>
          <svg
            className="h-full w-1/2 shrink-0"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
          >
            <path
              fill="url(#xmb-silk-2)"
              d="M0,150 C360,250 1080,50 1440,150 L1440,320 L0,320 Z"
            />
            <path
              fill="none"
              stroke={palette.wavePrimary}
              strokeOpacity="0.4"
              strokeWidth="1.5"
              d="M0,150 C360,250 1080,50 1440,150"
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

// ENTRY POINT
// Asymmetric XMB layout with independent routes per section
export function App() {
  const [xmbColor, setXmbColor] = useState<XmbColorId>(readInitialXmbColor)
  const location = useLocation()

  // Resolve the active palette to tint the SVG wave ribbons
  const activePalette =
    XMB_COLOR_OPTIONS.find((option) => option.id === xmbColor) ?? XMB_COLOR_OPTIONS[0]

  // Sync the active XMB color with the document attribute and localStorage
  useEffect(() => {
    document.documentElement.dataset.xmb = xmbColor
    window.localStorage.setItem(XMB_COLOR_STORAGE_KEY, xmbColor)
  }, [xmbColor])

  // Update the browser tab title based on the active route
  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] ?? 'Emilio Rubio'
  }, [location.pathname])

  return (
    <div
      data-xmb={xmbColor}
      className="relative min-h-dvh text-[var(--text-primary)] antialiased transition-colors duration-300"
      style={{ background: 'var(--bg-page)' }}
    >
      <XmbWaveBackdrop palette={activePalette} />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-neutral-950"
      >
        Saltar al contenido principal
      </a>

      <div className="relative z-10 mx-auto grid min-h-dvh max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[270px_1fr] lg:gap-8 lg:py-10">
        <HeaderSection xmbColor={xmbColor} onXmbColorChange={setXmbColor} />

        <main id="main" className="min-w-0">
          <Routes>
            <Route path="/" element={<AboutSection />} />
            <Route path="/experience" element={<ExperienceSection />} />
            <Route path="/blog" element={<BlogSection />} />
            <Route path="/blog/:slug" element={<BlogPostSection />} />
            <Route path="/skills" element={<SkillsSection />} />
            <Route path="/contact" element={<ContactSection />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
