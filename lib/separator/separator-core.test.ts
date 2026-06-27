import { describe, expect, it } from 'vitest'
import { statsFromRGBA, type ImageStats } from './stats'
import { fieldMeanRGB255, treatPixel } from './separator-core'
import {
  hexToRgb01,
  hexToRgb255,
  PALETTE,
  PALETTE_ORDER,
  recommendHeadline,
  type PaletteKey,
} from './palette'
import { outputDims } from './dimensions'

// Build an RGBA buffer with a given list of gray luminance values (r=g=b=v).
function grayBuffer(values: number[]): Uint8ClampedArray {
  const out = new Uint8ClampedArray(values.length * 4)
  values.forEach((v, i) => {
    out[i * 4] = v
    out[i * 4 + 1] = v
    out[i * 4 + 2] = v
    out[i * 4 + 3] = 255
  })
  return out
}

function histFromValues(values: number[]): { hist: Float64Array; total: number } {
  const hist = new Float64Array(256)
  for (const v of values) hist[Math.min(255, Math.max(0, Math.round(v)))] += 1
  return { hist, total: values.length }
}

// A full 0..255 luminance ramp — worst case for clipping at the rails.
const RAMP = Array.from({ length: 256 }, (_, i) => i)

describe('palette — headline recommendation reproduces the reference TEXT_FOR map', () => {
  const expected: Record<PaletteKey, 'black' | 'white'> = {
    black: 'white',
    red_kissd: 'white',
    magenta: 'black',
    lime: 'black',
    off_white: 'black',
    grey: 'black',
  }
  for (const key of PALETTE_ORDER) {
    it(`${key} -> ${expected[key]}`, () => {
      expect(recommendHeadline(PALETTE[key])).toBe(expected[key])
    })
  }
})

describe('dimensions — exact output sizes', () => {
  it('16:9 2K == 2560x1440 (matches Python W,H)', () => {
    expect(outputDims('16:9', '2k')).toEqual({ w: 2560, h: 1440 })
  })
  it('16:9 1K / 4K', () => {
    expect(outputDims('16:9', '1k')).toEqual({ w: 1280, h: 720 })
    expect(outputDims('16:9', '4k')).toEqual({ w: 3840, h: 2160 })
  })
  it('portrait + square', () => {
    expect(outputDims('9:16', '2k')).toEqual({ w: 1440, h: 2560 })
    expect(outputDims('4:5', '2k')).toEqual({ w: 2048, h: 2560 })
    expect(outputDims('1:1', '4k')).toEqual({ w: 3840, h: 3840 })
  })
})

describe('calibration — the centering invariant', () => {
  it('gMean equals the true mean of g, so dev is exactly mean-zero', () => {
    const stats = statsFromRGBA(grayBuffer(RAMP))
    const { hist, total } = histFromValues(RAMP)
    const span = Math.max(stats.hi - stats.lo, 1e-6)
    let meanDev = 0
    for (let bin = 0; bin < 256; bin++) {
      const c = hist[bin]
      if (!c) continue
      const g = Math.min(1, Math.max(0, (bin / 255 - stats.lo) / span))
      meanDev += (g - stats.gMean) * c
    }
    meanDev /= total
    expect(Math.abs(meanDev)).toBeLessThan(1e-9)
  })

  it('PRE-CLIP field mean equals the brand color exactly, for every palette color', () => {
    const stats = statsFromRGBA(grayBuffer(RAMP))
    const { hist, total } = histFromValues(RAMP)
    const span = Math.max(stats.hi - stats.lo, 1e-6)
    for (const key of PALETTE_ORDER) {
      const accent = hexToRgb01(PALETTE[key])
      // pre-clip linear mean: accent_c * 255 * (1 + ghost * meanDev) == accent_c*255
      let r = 0
      let g = 0
      let b = 0
      for (let bin = 0; bin < 256; bin++) {
        const c = hist[bin]
        if (!c) continue
        const gn = Math.min(1, Math.max(0, (bin / 255 - stats.lo) / span))
        const dev = gn - stats.gMean
        const m = 1 + dev * 0.42
        r += accent[0] * m * c
        g += accent[1] * m * c
        b += accent[2] * m * c
      }
      const mean = [(r / total) * 255, (g / total) * 255, (b / total) * 255]
      const target = hexToRgb255(PALETTE[key])
      for (let i = 0; i < 3; i++) expect(Math.abs(mean[i] - target[i])).toBeLessThan(0.02)
    }
  })
})

describe('field mean (clipped) — true-color tolerance', () => {
  const stats: ImageStats = statsFromRGBA(grayBuffer(RAMP))
  const { hist, total } = histFromValues(RAMP)

  it('ghost = 0 (flat field) hits the brand hex exactly, every color', () => {
    for (const key of PALETTE_ORDER) {
      const accent = hexToRgb01(PALETTE[key])
      const mean = fieldMeanRGB255(hist, total, stats, {
        accent,
        ghostAmp: 0,
        clamp: false,
        targetLum: 0.62,
      })
      const target = hexToRgb255(PALETTE[key])
      for (let i = 0; i < 3; i++) expect(Math.abs(mean[i] - target[i])).toBeLessThanOrEqual(1)
    }
  })

  it('grey (fully interior color) stays within ±2 at the default ghost 0.42', () => {
    const accent = hexToRgb01(PALETTE.grey)
    const mean = fieldMeanRGB255(hist, total, stats, {
      accent,
      ghostAmp: 0.42,
      clamp: false,
      targetLum: 0.62,
    })
    const target = hexToRgb255(PALETTE.grey)
    for (let i = 0; i < 3; i++) expect(Math.abs(mean[i] - target[i])).toBeLessThanOrEqual(2)
  })
})

describe('treatPixel — matches the shader formula shape', () => {
  it('a pixel at gMean luminance returns the accent untouched (true-color)', () => {
    // craft stats where a mid pixel maps to g == gMean -> dev 0 -> out == accent
    const stats: ImageStats = { lo: 0, hi: 1, gMean: 0.5 }
    const accent = hexToRgb01(PALETTE.magenta)
    const midGray: [number, number, number] = [0.5, 0.5, 0.5]
    const out = treatPixel(midGray, stats, {
      accent,
      ghostAmp: 0.42,
      clamp: false,
      targetLum: 0.62,
    })
    for (let i = 0; i < 3; i++) expect(Math.abs(out[i] - accent[i])).toBeLessThan(1e-6)
  })
})
