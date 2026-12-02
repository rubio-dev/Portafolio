import { useRef, useState } from 'react' // Section root reference and work filter state
import type { CSSProperties } from 'react' // Typing for inline CSS custom properties

import { runSmoothTransition, useEnterAnimation } from '../animations.ts' // Filter cross-fade and section entrance
import { useLanguage } from '../i18n/language.ts' // Active language copy

// CONSTANTS
// Logo box area as a fraction of the stage width squared; every logo gets the same visual area
const LOGO_AREA = 0.11
const REFERENCE_DENSITY = 0.35 // Typical ink coverage; thinner marks (PS2, PSP) get a little more area
const MAX_LOGO_WIDTH = 0.92 // Never wider than 92% of the stage

const WORK_FILTERS: WorkFilter[] = ['all', 'restore', 'mod'] // Filter buttons, in display order

// Ratio and density were measured from each SVG's drawn area; tint is the brand color shown on hover
const RESTORED_DEVICES: DeviceItem[] = [
  {
    name: 'PS2',
    year: '2000',
    logo: '/devices/ps2.svg',
    tint: '#3D8BFF',
    ratio: 6,
    density: 0.153,
    work: ['mod'],
  },
  {
    name: 'GameCube',
    year: '2001',
    logo: '/devices/gamecube.svg',
    tint: '#8C7BE0',
    ratio: 4.428,
    density: 0.315,
    opticalScale: 1.12, // Small lettering next to the cube reads smaller than its area suggests
    work: ['restore', 'mod'],
  },
  {
    name: 'iPod Classic / Mini',
    year: '2001',
    logo: '/devices/ipod.svg',
    tint: '#F4F4F5',
    ratio: 2.308,
    density: 0.41,
    work: ['restore', 'mod'],
  },
  {
    name: 'Nintendo DS',
    year: '2004',
    logo: '/devices/nintendo-ds.svg',
    tint: '#C9CCD1',
    ratio: 7.221,
    density: 0.314,
    work: ['restore', 'mod'],
  },
  {
    name: 'PSP',
    year: '2004',
    logo: '/devices/psp.svg',
    tint: '#3D8BFF',
    ratio: 6,
    density: 0.146,
    work: ['restore', 'mod'],
  },
  {
    name: 'Xbox 360',
    year: '2005',
    logo: '/devices/xbox-360.svg',
    tint: '#9BCB3C',
    ratio: 5.86,
    density: 0.357,
    work: ['mod'],
  },
  {
    name: 'PS3',
    year: '2006',
    logo: '/devices/ps3.svg',
    tint: '#3D8BFF',
    ratio: 4.8,
    density: 0.291,
    work: ['restore', 'mod'],
  },
  {
    name: 'Wii',
    year: '2006',
    logo: '/devices/wii.svg',
    tint: '#5BC3F0',
    ratio: 2.3,
    density: 0.436,
    work: ['mod'],
  },
  {
    name: 'Nintendo 3DS',
    year: '2011',
    logo: '/devices/nintendo-3ds.svg',
    tint: '#E5323B',
    ratio: 8.447,
    density: 0.337,
    work: ['mod'],
  },
  {
    name: 'PS Vita',
    year: '2011',
    logo: '/devices/ps-vita.svg',
    tint: '#3D8BFF',
    ratio: 6,
    density: 0.335,
    work: ['mod'],
  },
  {
    name: 'Wii U',
    year: '2012',
    logo: '/devices/wii-u.svg',
    tint: '#19A3D8',
    ratio: 3.529,
    density: 0.441,
    work: ['mod'],
  },
]

// TYPES
type WorkType = 'restore' | 'mod' // Restoration (repair, rebuild) or modification (hardware and software mods)

type WorkFilter = 'all' | WorkType

type DeviceItem = {
  name: string // Visible console or device name
  year: string // Reference release year
  logo: string // Public folder path of the single-color platform logo
  tint: string // Brand color the logo takes on hover
  ratio: number // Width divided by height of the drawn logo
  density: number // Share of the logo box covered by ink (0 to 1)
  opticalScale?: number // Manual correction for logos that still read too small or large
  work: WorkType[] // Kind of work done on this platform
}

// FUNCTIONS
// Returns the logo width as a percentage of the stage so every logo has the same optical size
function getLogoWidthPercent(device: DeviceItem): number {
  const densityBoost = Math.sqrt(REFERENCE_DENSITY / device.density)
  const width = Math.sqrt(LOGO_AREA * densityBoost * device.ratio) * (device.opticalScale ?? 1)

  return Math.min(MAX_LOGO_WIDTH, width) * 100
}

// COMPONENTS
// Card with the platform logo on a lit stage, its name, release year, and kind of work
function DeviceCard({ device }: { device: DeviceItem }) {
  const { messages } = useLanguage()

  // Logo path and hover tint travel as CSS variables consumed by the .logo-mark rules
  const logoStyle = {
    '--logo-url': `url(${device.logo})`,
    '--logo-tint': device.tint,
    '--logo-color': 'var(--text-primary)',
  } as CSSProperties

  return (
    <figure
      data-enter-item
      className="logo-card group overflow-hidden rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] transition-[translate,border-color] duration-300 ease-smooth hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      style={{
        ...logoStyle,
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="device-stage flex aspect-[2/1] items-center justify-center px-3">
        <span
          aria-hidden="true"
          className="logo-mark logo-lift"
          style={{ width: `${getLogoWidthPercent(device)}%`, aspectRatio: device.ratio }}
        />
      </div>
      <figcaption className="@container space-y-2 border-t border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5">
        <div className="flex flex-col gap-0.5 @[11rem]:flex-row @[11rem]:items-center @[11rem]:justify-between @[11rem]:gap-2">
          <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {device.name}
          </span>
          <span className="font-display text-xs font-medium text-[var(--text-muted)]">
            {device.year}
          </span>
        </div>
        <ul className="flex flex-wrap gap-1.5">
          {device.work.map((work) => (
            <li
              key={work}
              className="rounded-md bg-[var(--bg-badge)] px-2 py-0.5 font-display text-[11px] font-semibold text-[var(--accent)]"
            >
              {messages.about.workLabels[work]}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  )
}

// ENTRY POINT
// Main profile view with Bento overview and hardware showcase
export function AboutSection() {
  const { messages } = useLanguage()
  const copy = messages.about
  const [workFilter, setWorkFilter] = useState<WorkFilter>('all')
  const sectionRef = useRef<HTMLElement>(null)
  useEnterAnimation(sectionRef)

  // Platforms with both kinds of work appear under either filter
  const visibleDevices =
    workFilter === 'all'
      ? RESTORED_DEVICES
      : RESTORED_DEVICES.filter((device) => device.work.includes(workFilter))

  return (
    <section ref={sectionRef} id="about" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <article
          data-enter
          className="space-y-4 rounded-2xl border border-[var(--border-main)] p-6 md:col-span-2 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            {copy.title}
          </h2>
          {copy.paragraphs.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-[var(--text-secondary)]">
              {paragraph}
            </p>
          ))}
        </article>

        <aside
          data-enter
          className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-main)] p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)]">{copy.summaryTitle}</h3>
            <dl className="space-y-4">
              {copy.highlights.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-[var(--border-main)] pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="text-xs font-medium text-[var(--text-muted)]">{item.label}</dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </aside>
      </div>

      <div
        data-enter
        className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            {copy.devicesTitle}
          </h3>

          <div className="flex flex-wrap gap-2" role="group" aria-label={copy.workFilterLabel}>
            {WORK_FILTERS.map((filter) => {
              const isSelected = filter === workFilter

              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => runSmoothTransition(() => setWorkFilter(filter))}
                  className={
                    isSelected
                      ? 'cursor-pointer rounded-lg bg-[var(--accent)] px-3.5 py-1.5 font-display text-xs font-semibold text-neutral-950 transition-colors'
                      : 'cursor-pointer rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-3.5 py-1.5 font-display text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                  }
                >
                  {copy.workFilters[filter]}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {visibleDevices.map((device) => (
            <DeviceCard key={device.name} device={device} />
          ))}
        </div>
      </div>
    </section>
  )
}
