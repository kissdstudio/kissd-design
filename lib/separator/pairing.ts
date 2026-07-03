// Canon-aware headline pairing for the separator field. Consumes the real
// pairing law from tokens/semantic.json so the tool can never quietly
// recommend a combination the canon forbids — including custom hexes that sit
// close to a brand color. (For truly off-palette customs the pairing law does
// not apply; the WCAG contrast of the chosen headline is surfaced instead.)
import semantic from '@/tokens/semantic.json'
import coreTokens from '@/tokens/core.json'
import { hexToRgb01, luminance01, type HeadlineColor } from './palette'

const CORE_HEX: Record<string, string> = Object.fromEntries(
  Object.entries(coreTokens.color).map(([name, c]) => [name, (c as { hex: string }).hex]),
)

const FORBIDDEN = semantic.pairings.forbidden as [string, string][]
const APPROVED_DISPLAY = semantic.pairings.approvedDisplay as [string, string][]

// The headline overlay renders in canon colors: black #191919, white = off-white.
const HEADLINE_TOKEN: Record<HeadlineColor, string> = { black: 'black', white: 'offwhite' }

/** WCAG relative-luminance contrast between two hexes (mirrors validate-contrast.mjs). */
export function wcagContrast(aHex: string, bHex: string): number {
  const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const relLum = (hex: string) => {
    const [r, g, b] = hexToRgb01(hex).map(lin)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const a = relLum(aHex)
  const b = relLum(bHex)
  const [hi, lo] = a > b ? [a, b] : [b, a]
  return (hi + 0.05) / (lo + 0.05)
}

/** Nearest brand color when the hex sits within tolerance (max channel Δ ≤ 24/255). */
export function nearestBrandColor(hex: string): string | null {
  const [r, g, b] = hexToRgb01(hex)
  let best: string | null = null
  let bestD = Infinity
  for (const [name, brandHex] of Object.entries(CORE_HEX)) {
    const [br, bg, bb] = hexToRgb01(brandHex)
    const d = Math.max(Math.abs(r - br), Math.abs(g - bg), Math.abs(b - bb))
    if (d < bestD) {
      bestD = d
      best = name
    }
  }
  return bestD <= 24 / 255 ? best : null
}

const isPair = (list: [string, string][], fg: string, bg: string) =>
  list.some(([a, b]) => a === fg && b === bg)

export interface HeadlinePairing {
  headline: HeadlineColor
  /** WCAG contrast of the chosen headline against the field. */
  contrast: number
  /** Core color token the field matches (≈), if any. */
  brandMatch: string | null
  /** True when the chosen pairing is in the approved display list. */
  approved: boolean
  /** Canon note when the luminance pick had to be overridden or is forbidden. */
  note: string | null
}

/**
 * Luminance recommendation, corrected by the pairing law when the field is
 * (near) a brand color: if the luminance pick is not display-approved for that
 * color, flip to the approved option and say why.
 */
export function evaluateHeadline(fieldHex: string): HeadlinePairing {
  const lumPick: HeadlineColor = luminance01(hexToRgb01(fieldHex)) < 0.5 ? 'white' : 'black'
  const brand = nearestBrandColor(fieldHex)
  let pick = lumPick
  let note: string | null = null
  let approved = false

  if (brand) {
    const token = HEADLINE_TOKEN[pick]
    if (isPair(APPROVED_DISPLAY, token, brand)) {
      approved = true
    } else {
      const other: HeadlineColor = pick === 'black' ? 'white' : 'black'
      const otherToken = HEADLINE_TOKEN[other]
      if (isPair(APPROVED_DISPLAY, otherToken, brand)) {
        const reason = isPair(FORBIDDEN, token, brand)
          ? 'a forbidden pairing'
          : 'not display-approved'
        note = `${token} on ${brand} is ${reason} — headline set to ${other}`
        pick = other
        approved = true
      } else if (isPair(FORBIDDEN, token, brand)) {
        note = `${token} on ${brand} is a forbidden pairing`
      }
    }
  }

  const headlineHex = pick === 'white' ? CORE_HEX.offwhite : CORE_HEX.black
  return {
    headline: pick,
    contrast: wcagContrast(headlineHex, fieldHex),
    brandMatch: brand,
    approved,
    note,
  }
}
