import { Suspense, lazy, useEffect } from 'react' // Lazy routes and document side effects
import { Navigate, Route, Routes, useLocation } from 'react-router' // SPA routes and current location

import { AboutSection } from './sections/AboutSection.tsx' // General profile view
import { BlogSection } from './sections/BlogSection.tsx' // Personal blog list view
import { ContactSection } from './sections/ContactSection.tsx' // Contact view
import { ExperienceSection } from './sections/ExperienceSection.tsx' // Work experience and internships view
import { HeaderSection } from './sections/HeaderSection.tsx' // Sidebar identity and navigation
import { ProjectsSection } from './sections/ProjectsSection.tsx' // Personal projects view
import { SkillsSection } from './sections/SkillsSection.tsx' // Technical skills view
import { UtilitiesSection } from './sections/UtilitiesSection.tsx' // External links view
import { useLanguage } from './i18n/language.ts' // Active language copy
import { preloadSkillIcons } from './skills.ts' // Warms the cache with skill logos

// CONSTANTS
const WAVE_PRIMARY_COLOR = '#fb7185' // Light rose for the ribbon fills and edges
const WAVE_SECONDARY_COLOR = '#e11d48' // Deep red at the center of each ribbon stroke

// Markdown rendering is only needed when a post is opened, so it ships in its own chunk
const BlogPostSection = lazy(() =>
  import('./sections/BlogPostSection.tsx').then((module) => ({ default: module.BlogPostSection })),
)

// COMPONENTS
// Continuous silk-like waves inspired by the PSP and PS3 XMB backdrop
function XmbWaveBackdrop() {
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
                <stop offset="0%" stopColor={WAVE_PRIMARY_COLOR} stopOpacity="0.2" />
                <stop offset="100%" stopColor={WAVE_PRIMARY_COLOR} stopOpacity="0" />
              </linearGradient>
              <linearGradient id="xmb-stroke-1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor={WAVE_PRIMARY_COLOR} stopOpacity="0.4" />
                <stop offset="50%" stopColor={WAVE_SECONDARY_COLOR} stopOpacity="0.7" />
                <stop offset="100%" stopColor={WAVE_PRIMARY_COLOR} stopOpacity="0.4" />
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
                <stop offset="0%" stopColor={WAVE_SECONDARY_COLOR} stopOpacity="0.2" />
                <stop offset="100%" stopColor={WAVE_SECONDARY_COLOR} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              fill="url(#xmb-silk-2)"
              d="M0,150 C360,250 1080,50 1440,150 L1440,320 L0,320 Z"
            />
            <path
              fill="none"
              stroke={WAVE_PRIMARY_COLOR}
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
              stroke={WAVE_PRIMARY_COLOR}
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
  const location = useLocation()
  const { messages } = useLanguage()

  // Preload skill logos once the browser is idle so the skills view opens instantly
  useEffect(() => {
    // Safari lacks requestIdleCallback, so fall back to a short delay after the first paint
    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(preloadSkillIcons)

      return () => window.cancelIdleCallback(idleId)
    }

    const timeoutId = setTimeout(preloadSkillIcons, 1500) // Milliseconds after mount

    return () => clearTimeout(timeoutId)
  }, [])

  // Update the browser tab title based on the active route
  useEffect(() => {
    document.title = messages.meta.routeTitles[location.pathname] ?? messages.meta.fallbackTitle
  }, [location.pathname, messages])

  return (
    <div
      className="relative min-h-dvh text-[var(--text-primary)] antialiased"
      style={{ background: 'var(--bg-page)' }}
    >
      <XmbWaveBackdrop />

      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[var(--accent)] focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-neutral-950"
      >
        {messages.common.skipToContent}
      </a>

      <div className="relative z-10 mx-auto grid min-h-dvh max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[270px_1fr] lg:gap-8 lg:py-10">
        <HeaderSection />

        <main id="main" className="min-w-0">
          <Routes>
            <Route path="/" element={<AboutSection />} />
            <Route path="/experience" element={<ExperienceSection />} />
            <Route path="/projects" element={<ProjectsSection />} />
            <Route path="/blog" element={<BlogSection />} />
            <Route
              path="/blog/:slug"
              element={
                <Suspense
                  fallback={<p className="text-sm text-[var(--text-muted)]">{messages.common.loading}</p>}
                >
                  <BlogPostSection />
                </Suspense>
              }
            />
            <Route path="/skills" element={<SkillsSection />} />
            <Route path="/utilities" element={<UtilitiesSection />} />
            <Route path="/contact" element={<ContactSection />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
