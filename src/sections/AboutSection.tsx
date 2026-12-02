// CONSTANTS
const RESTORED_DEVICES: DeviceItem[] = [
  { name: 'PS2', year: '2000', image: '/devices/ps2.jpg', alt: 'Consola Sony PlayStation 2' },
  { name: 'GameCube', year: '2001', image: '/devices/gamecube.jpg', alt: 'Consola Nintendo GameCube' },
  { name: 'PSP', year: '2004', image: '/devices/psp.jpg', alt: 'Consola portátil Sony PSP' },
  { name: 'Xbox 360', year: '2005', image: '/devices/xbox-360.jpg', alt: 'Consola Microsoft Xbox 360' },
  { name: 'iPods', year: '2005', image: '/devices/ipod.jpg', alt: 'Reproductor Apple iPod Classic' },
  { name: 'PS3', year: '2006', image: '/devices/ps3.jpg', alt: 'Consola Sony PlayStation 3' },
  { name: 'Wii', year: '2006', image: '/devices/wii.jpg', alt: 'Consola Nintendo Wii' },
  { name: 'PS Vita', year: '2011', image: '/devices/ps-vita.jpg', alt: 'Consola portátil Sony PS Vita' },
  { name: 'Wii U', year: '2012', image: '/devices/wii-u.png', alt: 'Consola Nintendo Wii U y GamePad' },
]

const PROFILE_HIGHLIGHTS = [
  { label: 'Enfoque', value: 'Software, Sistemas y Hardware' },
  { label: 'Hardware', value: 'Restauración y modificaciones' },
  { label: 'Consolas e iPods', value: '9 plataformas' },
]

// TYPES
type DeviceItem = {
  name: string // Visible console or device name
  year: string // Reference release year
  image: string // Public folder image path
  alt: string // Descriptive alt text for accessibility
}

// COMPONENTS
// Card displaying a real photo, device name, and release year
function DeviceCard({ device }: { device: DeviceItem }) {
  return (
    <figure
      className="group overflow-hidden rounded-xl border border-[var(--border-main)] bg-[var(--bg-surface)] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)]"
      style={{
        boxShadow: 'var(--surface-shadow)',
        backdropFilter: 'blur(var(--surface-blur))',
      }}
    >
      <div className="flex aspect-[4/3] items-center justify-center bg-white p-4">
        <img
          src={device.image}
          alt={device.alt}
          loading="lazy"
          className="max-h-full max-w-full object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </div>
      <figcaption className="flex items-center justify-between border-t border-[var(--border-main)] bg-[var(--bg-surface-muted)] px-3.5 py-2.5">
        <span className="font-display text-sm font-semibold text-[var(--text-primary)]">
          {device.name}
        </span>
        <span className="font-display text-xs font-medium text-[var(--text-muted)]">
          {device.year}
        </span>
      </figcaption>
    </figure>
  )
}

// ENTRY POINT
// Main profile view with Bento overview and hardware showcase
export function AboutSection() {
  return (
    <section id="about" className="space-y-6">
      <div className="grid gap-6 md:grid-cols-3">
        <article
          className="space-y-4 rounded-2xl border border-[var(--border-main)] p-6 md:col-span-2 sm:p-8"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Código, servidores y hardware.
          </h2>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            Mi trabajo combina el desarrollo de software, la administración de sistemas y la
            restauración de hardware clásico. Me muevo con la misma comodidad entre código,
            servidores y el trabajo directo sobre equipos físicos.
          </p>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            En el lado de software e infraestructura he trabajado en el mantenimiento de
            aplicaciones web sobre entornos LAMP, en la modernización de sistemas empresariales con
            .NET, React y PostgreSQL, y en la configuración de servidores Linux, Windows Server,
            contenedores y cómputo en la nube.
          </p>
          <p className="leading-relaxed text-[var(--text-secondary)]">
            A la par, me dedico a reconstruir, reparar y realizar modificaciones de hardware y
            software en consolas clásicas e iPods.
          </p>
        </article>

        <aside
          className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--border-main)] p-6"
          style={{
            backgroundColor: 'var(--bg-surface)',
            boxShadow: 'var(--surface-shadow)',
            backdropFilter: 'blur(var(--surface-blur))',
          }}
        >
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[var(--text-primary)]">Resumen</h3>
            <dl className="space-y-4">
              {PROFILE_HIGHLIGHTS.map((item) => (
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

          <p className="rounded-lg border border-[var(--border-main)] bg-[var(--bg-surface-muted)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
            Espacio personal en evolución: desarrollo, infraestructura y bitácoras de hardware.
          </p>
        </aside>
      </div>

      <div
        className="space-y-5 rounded-2xl border border-[var(--border-main)] p-6 sm:p-8"
        style={{
          backgroundColor: 'var(--bg-surface)',
          boxShadow: 'var(--surface-shadow)',
          backdropFilter: 'blur(var(--surface-blur))',
        }}
      >
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            Plataformas que restauro y modifico
          </h3>
          <span className="font-display text-sm font-medium text-[var(--text-muted)]">
            {RESTORED_DEVICES.length} plataformas
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {RESTORED_DEVICES.map((device) => (
            <DeviceCard key={device.name} device={device} />
          ))}
        </div>

        <p className="text-xs text-[var(--text-muted)]">
          Fotografías de referencia procedentes de Wikimedia Commons.
        </p>
      </div>
    </section>
  )
}
