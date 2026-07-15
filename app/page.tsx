import Link from 'next/link'
import './landing.css'

const PALETTE = [
  { name: 'Black', hex: '#191919', ink: '#F7F4EB', border: true },
  { name: 'Red KISSD', hex: '#FA4900', ink: '#191919' },
  { name: 'Magenta', hex: '#FB6DFD', ink: '#191919' },
  { name: 'Lime', hex: '#E1FF1C', ink: '#191919' },
  { name: 'Off White', hex: '#F7F4EB', ink: '#191919' },
  { name: 'Grey', hex: '#B5ADA8', ink: '#191919' },
]

const TOOLS = [
  {
    href: '/system',
    title: 'Design system',
    body: 'Six colors, Helvetica Neue, the pairing law, motion, icons, the logo — the source of truth.',
    cta: 'Open the guide',
    accent: 'var(--color-kissd-red)',
    icon: (
      // eye
      <svg viewBox="165 308 281 175" className="lp-card-icon" fill="none" stroke="currentColor" strokeWidth={2} strokeMiterlimit={10} aria-hidden="true">
        <path d="M306,475.11c65.12,0,119.46-33.94,132.22-79.11-12.75-45.17-67.1-79.11-132.22-79.11s-119.46,33.94-132.22,79.11c12.75,45.17,67.1,79.11,132.22,79.11Z" />
        <circle cx="306" cy="396" r="58.11" />
        <circle cx="306" cy="396" r="25.61" />
      </svg>
    ),
  },
  {
    href: '/tools/separator',
    title: 'Separator studio',
    body: 'Flat brand-color type beds with a ghosted base photo. Every color auto-calibrated, batch-exported.',
    cta: 'Open the tool',
    accent: 'var(--color-kissd-lime)',
    icon: (
      // robot
      <svg viewBox="188 276 236 240" className="lp-card-icon" fill="none" stroke="currentColor" strokeWidth={2} strokeMiterlimit={10} aria-hidden="true">
        <rect x="196.06" y="350.19" width="219.87" height="157.69" rx="19.11" ry="19.11" />
        <rect x="242.77" y="434.05" width="126.47" height="39.29" rx="19.65" ry="19.65" />
        <rect x="265.85" y="284.12" width="80.29" height="39.29" rx="19.65" ry="19.65" />
        <rect x="328.31" y="379.81" width="53.06" height="29.71" rx="14.86" ry="14.86" />
        <rect x="230.62" y="379.81" width="53.06" height="29.71" rx="14.86" ry="14.86" />
        <line x1="273.01" y1="435.09" x2="273.01" y2="473.35" />
        <line x1="308.59" y1="435.09" x2="308.59" y2="473.35" />
        <line x1="344.16" y1="435.09" x2="344.16" y2="472.11" />
        <line x1="306" y1="323.42" x2="306" y2="350.28" />
      </svg>
    ),
  },
]

export default function HomePage() {
  return (
    <main className="landing-root">
      <section className="lp-hero">
        <svg
          className="lp-starburst"
          viewBox="186 276 240 240"
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeMiterlimit={10}
          aria-hidden="true"
        >
          <line x1="306" y1="507.88" x2="306" y2="418.38" />
          <line x1="250.06" y1="492.89" x2="294.81" y2="415.38" />
          <line x1="209.11" y1="451.94" x2="286.62" y2="407.19" />
          <line x1="194.12" y1="396" x2="283.63" y2="396" />
          <line x1="209.11" y1="340.06" x2="286.62" y2="384.81" />
          <line x1="250.06" y1="299.11" x2="294.81" y2="376.62" />
          <line x1="306" y1="284.12" x2="306" y2="373.62" />
          <line x1="361.94" y1="299.11" x2="317.19" y2="376.62" />
          <line x1="402.89" y1="340.06" x2="325.38" y2="384.81" />
          <line x1="417.88" y1="396" x2="328.37" y2="396" />
          <line x1="402.89" y1="451.94" x2="325.38" y2="407.19" />
          <line x1="361.94" y1="492.89" x2="317.19" y2="415.38" />
        </svg>

        <div className="lp-reveal">
          <p className="type-eyebrow lp-eyebrow">Kissd Design Hub</p>
          <h1 className="lp-title">
            One source of truth.
            <br />
            Every tool built on it.
          </h1>
          <p className="lp-sub">
            The KISSD design system and the tools built on top of it — one place to see the
            canon and put it to work.
          </p>
        </div>
      </section>

      <div className="lp-palette lp-reveal" style={{ ['--lp-delay' as string]: '0.08s' }}>
        {PALETTE.map((c) => (
          <div
            key={c.name}
            className="lp-swatch"
            style={{
              background: c.hex,
              color: c.ink,
              border: c.border ? '1px solid rgba(181,173,168,0.25)' : undefined,
            }}
          >
            <span className="lp-swatch-name">{c.name}</span>
            <span className="lp-swatch-hex">{c.hex}</span>
          </div>
        ))}
      </div>

      <div className="lp-cards lp-reveal" style={{ ['--lp-delay' as string]: '0.16s' }}>
        {TOOLS.map((t) => (
          <Link
            key={t.href}
            href={t.href}
            className="lp-card"
            style={{ ['--lp-accent' as string]: t.accent }}
          >
            {t.icon}
            <div className="lp-card-text">
              <h2 className="type-card-title">{t.title}</h2>
              <p className="type-body lp-card-body">{t.body}</p>
            </div>
            <span className="type-eyebrow lp-card-cta">{t.cta} →</span>
          </Link>
        ))}
      </div>
    </main>
  )
}
