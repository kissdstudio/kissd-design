// Pure CPU mirror of the fragment-shader math. Used for unit tests and the
// in-app acceptance check (true-color field mean == brand hex). Keep this in
// lockstep with lib/webgl/shaders.ts.

import type { ImageStats } from './stats'

export interface SeparatorParams {
  accent: [number, number, number] // 0..1
  ghostAmp: number
  clamp: boolean
  targetLum: number
}

/** Per-pixel treatment (pre-grain), matching the shader. base rgb + stats -> out rgb (0..1). */
export function treatPixel(
  baseRgb: [number, number, number],
  stats: ImageStats,
  params: SeparatorParams,
): [number, number, number] {
  const L = 0.299 * baseRgb[0] + 0.587 * baseRgb[1] + 0.114 * baseRgb[2]
  const g = clamp01((L - stats.lo) / Math.max(stats.hi - stats.lo, 1e-6))
  const dev = g - stats.gMean
  const a = params.accent
  let out: [number, number, number] = [
    a[0] * (1 + dev * params.ghostAmp),
    a[1] * (1 + dev * params.ghostAmp),
    a[2] * (1 + dev * params.ghostAmp),
  ]
  if (params.clamp) {
    const accentLum = 0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]
    const factor = params.targetLum / Math.max(accentLum, 1e-6)
    out = [out[0] * factor, out[1] * factor, out[2] * factor]
  }
  return [clamp01(out[0]), clamp01(out[1]), clamp01(out[2])]
}

/**
 * Mean output RGB (0..255) over a luminance histogram, pre-grain. In true-color
 * mode (clamp off, no edge clipping) this equals the accent exactly because
 * dev is mean-zero. Returns the [r,g,b] the rendered field should average to.
 */
export function fieldMeanRGB255(
  hist: Float64Array,
  total: number,
  stats: ImageStats,
  params: SeparatorParams,
): [number, number, number] {
  let r = 0
  let gg = 0
  let b = 0
  const span = Math.max(stats.hi - stats.lo, 1e-6)
  const a = params.accent
  const accentLum = 0.299 * a[0] + 0.587 * a[1] + 0.114 * a[2]
  const factor = params.clamp ? params.targetLum / Math.max(accentLum, 1e-6) : 1
  for (let bin = 0; bin < 256; bin++) {
    const count = hist[bin]
    if (count === 0) continue
    const L = bin / 255
    const g = clamp01((L - stats.lo) / span)
    const dev = g - stats.gMean
    const m = (1 + dev * params.ghostAmp) * factor
    r += clamp01(a[0] * m) * count
    gg += clamp01(a[1] * m) * count
    b += clamp01(a[2] * m) * count
  }
  return [(r / total) * 255, (gg / total) * 255, (b / total) * 255]
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x
}
