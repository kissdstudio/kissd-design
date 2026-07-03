import { describe, expect, it } from 'vitest'
import { evaluateHeadline, nearestBrandColor, wcagContrast } from '@/lib/separator/pairing'
import { PALETTE } from '@/lib/separator/palette'

describe('wcagContrast', () => {
  it('white on black is 21:1', () => {
    expect(wcagContrast('#FFFFFF', '#000000')).toBeCloseTo(21, 1)
  })
  it('is symmetric', () => {
    expect(wcagContrast('#E1FF1C', '#191919')).toBeCloseTo(wcagContrast('#191919', '#E1FF1C'), 6)
  })
})

describe('nearestBrandColor', () => {
  it('matches exact brand hexes', () => {
    expect(nearestBrandColor(PALETTE.lime)).toBe('lime')
    expect(nearestBrandColor(PALETTE.red_kissd)).toBe('red')
    expect(nearestBrandColor(PALETTE.off_white)).toBe('offwhite')
  })
  it('matches near misses within tolerance', () => {
    expect(nearestBrandColor('#E0FE1B')).toBe('lime')
  })
  it('returns null for off-palette colors', () => {
    expect(nearestBrandColor('#777777')).toBe(null)
    expect(nearestBrandColor('#0044FF')).toBe(null)
  })
})

describe('evaluateHeadline — canon-aware recommendation', () => {
  it('every exact brand field resolves to an APPROVED display pairing', () => {
    for (const hex of Object.values(PALETTE)) {
      const r = evaluateHeadline(hex)
      expect(r.brandMatch).not.toBe(null)
      expect(r.approved).toBe(true)
    }
  })
  it('lime field takes black type only', () => {
    const r = evaluateHeadline(PALETTE.lime)
    expect(r.headline).toBe('black')
    expect(r.brandMatch).toBe('lime')
  })
  it('black field takes the off-white headline', () => {
    const r = evaluateHeadline(PALETTE.black)
    expect(r.headline).toBe('white')
    expect(r.approved).toBe(true)
  })
  it('off-palette custom: pairing law does not apply, contrast is surfaced', () => {
    const r = evaluateHeadline('#3355AA')
    expect(r.brandMatch).toBe(null)
    expect(r.approved).toBe(false)
    expect(r.contrast).toBeGreaterThan(3)
  })
  it('chosen headline always clears the 3:1 display floor', () => {
    for (const hex of ['#191919', '#FA4900', '#FB6DFD', '#E1FF1C', '#F7F4EB', '#B5ADA8', '#808080', '#123456']) {
      expect(evaluateHeadline(hex).contrast).toBeGreaterThanOrEqual(3)
    }
  })
})
