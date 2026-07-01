import { describe, expect, it } from 'vitest'
import { computeGhostAmp, GHOST_MAX } from '@/lib/separator/calibrate'
import { hexToRgb01, luminance01, PALETTE } from '@/lib/separator/palette'

const ghostFor = (hex: string, strength: number) =>
  computeGhostAmp(luminance01(hexToRgb01(hex)), strength)

describe('computeGhostAmp', () => {
  it('is zero at zero image strength', () => {
    expect(computeGhostAmp(0.5, 0)).toBe(0)
  })

  it('gives a darker color a larger ghost than a brighter one at equal strength', () => {
    expect(ghostFor(PALETTE.red_kissd, 0.6)).toBeGreaterThan(ghostFor(PALETTE.off_white, 0.6))
    expect(ghostFor(PALETTE.red_kissd, 0.6)).toBeGreaterThan(ghostFor(PALETTE.lime, 0.6))
  })

  it('increases monotonically with image strength', () => {
    expect(computeGhostAmp(0.5, 0.8)).toBeGreaterThan(computeGhostAmp(0.5, 0.3))
  })

  it('caps at GHOST_MAX for near-black colors', () => {
    expect(computeGhostAmp(0.02, 1)).toBe(GHOST_MAX)
    expect(ghostFor(PALETTE.black, 1)).toBe(GHOST_MAX)
  })
})
