import './guide.css'
import { GUIDE_HTML } from './guide-markup'
import { GuideClient } from './guide-client'

export const metadata = {
  title: 'kissd — design system',
  description: 'The KISSD design system: colors, type, spacing, motion, patterns.',
  robots: { index: false },
}

export default function SystemPage() {
  return (
    <div className="guide-root" style={{ background: 'var(--color-kissd-black)', minHeight: 'calc(100vh - 57px)' }}>
      <div dangerouslySetInnerHTML={{ __html: GUIDE_HTML }} />
      <GuideClient />
    </div>
  )
}
