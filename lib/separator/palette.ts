// The official kissd palette + brand-rule helpers.
// kissd is ALWAYS lowercase or UPPERCASE — never title case. Labels here are
// UPPERCASE for headline/UI use.

export const PALETTE = {
  black: '#191919',
  red_kissd: '#FA4900', // orange
  magenta: '#FB6DFD', // pink
  lime: '#E1FF1C', // acid
  off_white: '#F7F4EB',
  grey: '#B5ADA8',
} as const

export type PaletteKey = keyof typeof PALETTE

// Display order in the swatch rail.
export const PALETTE_ORDER: PaletteKey[] = [
  'black',
  'red_kissd',
  'magenta',
  'lime',
  'off_white',
  'grey',
]

// UPPERCASE display labels (brand rule).
export const PALETTE_LABEL: Record<PaletteKey, string> = {
  black: 'BLACK',
  red_kissd: 'RED KISSD',
  magenta: 'MAGENTA',
  lime: 'LIME',
  off_white: 'OFF WHITE',
  grey: 'GREY',
}

// Filename-safe slug per color.
export const PALETTE_SLUG: Record<PaletteKey, string> = {
  black: 'black',
  red_kissd: 'red_kissd',
  magenta: 'magenta',
  lime: 'lime',
  off_white: 'off_white',
  grey: 'grey',
}

export type HeadlineColor = 'black' | 'white'

export function normalizeHex(input: string): string | null {
  let h = input.trim().replace(/^#/, '')
  if (/^[0-9a-fA-F]{3}$/.test(h)) {
    h = h
      .split('')
      .map((c) => c + c)
      .join('')
  }
  if (!/^[0-9a-fA-F]{6}$/.test(h)) return null
  return '#' + h.toUpperCase()
}

/** hex -> [r,g,b] in 0..1 */
export function hexToRgb01(hex: string): [number, number, number] {
  const h = (normalizeHex(hex) ?? '#000000').slice(1)
  return [
    parseInt(h.slice(0, 2), 16) / 255,
    parseInt(h.slice(2, 4), 16) / 255,
    parseInt(h.slice(4, 6), 16) / 255,
  ]
}

/** hex -> [r,g,b] in 0..255 (integers) */
export function hexToRgb255(hex: string): [number, number, number] {
  const [r, g, b] = hexToRgb01(hex)
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)]
}

/**
 * Luminance used for the ghost math AND the headline recommendation — matches
 * the Python reference exactly: L = 0.299r + 0.587g + 0.114b (on 0..1 channels).
 */
export function luminance01(rgb01: [number, number, number]): number {
  return 0.299 * rgb01[0] + 0.587 * rgb01[1] + 0.114 * rgb01[2]
}

/** < ~0.5 luminance -> white headline, else black. Reproduces the reference TEXT_FOR map. */
export function recommendHeadline(hex: string): HeadlineColor {
  return luminance01(hexToRgb01(hex)) < 0.5 ? 'white' : 'black'
}
