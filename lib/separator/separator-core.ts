// Pure CPU mirror of the fragment-shader math. Used for unit tests and the
// in-app acceptance check. Keep this in lockstep with lib/webgl/shaders.ts.
//
// Headroom-aware tone map: the photo modulates each channel only into its
// available range — bright pixels (m>0) push toward white by (1 - accent), dark
// pixels push toward black by (accent) — so no channel can exceed its ceiling and
// no color blows out. At dev == 0 the output is exactly the brand color.

import type { ImageStats } from './stats'

export interface SeparatorParams {
  accent: [number, number, number] // 0..1
  ghostAmp: number // auto-calibrated per color (see calibrate.ts)
}

/** Modulate one channel into its headroom by the (signed) amount m. */
function toneChannel(accent: number, m: number): number {
  const room = m > 0 ? 1 - accent : accent
  return clamp01(accent + m * room)
}

/** Per-pixel treatment (pre-grain), matching the shader. base rgb + stats -> out rgb (0..1). */
export function treatPixel(
  baseRgb: [number, number, number],
  stats: ImageStats,
  params: SeparatorParams,
): [number, number, number] {
  const L = 0.299 * baseRgb[0] + 0.587 * baseRgb[1] + 0.114 * baseRgb[2]
  const g = clamp01((L - stats.lo) / Math.max(stats.hi - stats.lo, 1e-6))
  const m = (g - stats.gMean) * params.ghostAmp
  const a = params.accent
  return [toneChannel(a[0], m), toneChannel(a[1], m), toneChannel(a[2], m)]
}

/**
 * Mean output RGB (0..255) over a luminance histogram, pre-grain. At ghost 0 this
 * equals the brand hex exactly; with a ghost the headroom map lets the mean drift
 * slightly toward mid (intentional — it never clips/blows out). Returns the [r,g,b]
 * the rendered field averages to.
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
  for (let bin = 0; bin < 256; bin++) {
    const count = hist[bin]
    if (count === 0) continue
    const L = bin / 255
    const g = clamp01((L - stats.lo) / span)
    const m = (g - stats.gMean) * params.ghostAmp
    r += toneChannel(a[0], m) * count
    gg += toneChannel(a[1], m) * count
    b += toneChannel(a[2], m) * count
  }
  return [(r / total) * 255, (gg / total) * 255, (b / total) * 255]
}

function clamp01(x: number): number {
  return x < 0 ? 0 : x > 1 ? 1 : x
}
