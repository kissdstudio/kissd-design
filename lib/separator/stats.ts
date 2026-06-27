// CPU image statistics — the calibration step. These are computed ONCE per
// (image, aspect) and fed to the shader so the rendered field's mean equals the
// brand color exactly.
//
// Faithful to kissd_separator.py:
//   1. cover-fit the base to the target aspect (same crop the shader samples)
//   2. L = 0.299r + 0.587g + 0.114b   (on 0..1 channels)
//   3. lo, hi = 2nd / 98th percentile of L
//   4. g = clamp((L - lo) / (hi - lo), 0, 1)
//   5. gMean = mean(g) over the cover region
//
// Because dev = g - gMean is mean-zero over exactly these pixels, and the shader
// applies outRGB = accent * (1 + dev * ghost), the field's mean collapses to the
// accent itself.

export interface ImageStats {
  lo: number // 0..1
  hi: number // 0..1
  gMean: number // 0..1
}

// Resolution we sample the cover region at for stats. Percentiles/means are
// stable under downscale; this keeps it fast while staying faithful.
const STATS_LONG_EDGE = 1024

/**
 * Compute calibration stats for a bitmap cover-fit to `aspect` (w/h).
 * Runs on a 2D canvas readback — browser only.
 */
export function computeStats(
  bitmap: ImageBitmap | HTMLCanvasElement | HTMLImageElement,
  aspectWByH: number,
): ImageStats {
  const srcW = 'width' in bitmap ? bitmap.width : (bitmap as HTMLImageElement).naturalWidth
  const srcH = 'height' in bitmap ? bitmap.height : (bitmap as HTMLImageElement).naturalHeight

  // cover-fit crop rectangle in source space.
  const srcAspect = srcW / srcH
  let cropW = srcW
  let cropH = srcH
  if (srcAspect > aspectWByH) {
    // source wider -> crop the sides
    cropW = Math.round(srcH * aspectWByH)
  } else {
    cropH = Math.round(srcW / aspectWByH)
  }
  const cropX = Math.round((srcW - cropW) / 2)
  const cropY = Math.round((srcH - cropH) / 2)

  // target sample size at STATS_LONG_EDGE on the long edge
  const longEdge = Math.max(cropW, cropH)
  const scale = Math.min(1, STATS_LONG_EDGE / longEdge)
  const dw = Math.max(1, Math.round(cropW * scale))
  const dh = Math.max(1, Math.round(cropH * scale))

  const canvas = document.createElement('canvas')
  canvas.width = dw
  canvas.height = dh
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) throw new Error('Could not get 2D context for stats')
  ctx.drawImage(bitmap, cropX, cropY, cropW, cropH, 0, 0, dw, dh)
  const { data } = ctx.getImageData(0, 0, dw, dh)

  return statsFromRGBA(data)
}

/** 256-bin luminance histogram -> percentile lo/hi + gMean. Exported for tests. */
export function statsFromRGBA(data: Uint8ClampedArray): ImageStats {
  const hist = new Float64Array(256)
  let total = 0
  for (let i = 0; i < data.length; i += 4) {
    // L in 0..255, matches Python's (0.299r+0.587g+0.114b) before /255
    const l = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]
    const bin = Math.min(255, Math.max(0, Math.round(l)))
    hist[bin] += 1
    total += 1
  }
  if (total === 0) return { lo: 0, hi: 1, gMean: 0.5 }

  const loBin = percentileBin(hist, total, 0.02)
  const hiBin = percentileBin(hist, total, 0.98)
  const lo = loBin / 255
  const hi = hiBin / 255
  const span = Math.max(hi - lo, 1e-6)

  // gMean computed from the same histogram for an exact mean-zero deviation.
  let gSum = 0
  for (let bin = 0; bin < 256; bin++) {
    const count = hist[bin]
    if (count === 0) continue
    const L = bin / 255
    const g = Math.min(1, Math.max(0, (L - lo) / span))
    gSum += g * count
  }
  return { lo, hi, gMean: gSum / total }
}

// Linear-interpolated percentile over a histogram, mirroring numpy.percentile's
// 'linear' method closely enough for calibration (integer-bin domain).
function percentileBin(hist: Float64Array, total: number, q: number): number {
  if (total <= 1) {
    for (let b = 0; b < 256; b++) if (hist[b] > 0) return b
    return 0
  }
  const rank = q * (total - 1) // 0-based fractional rank
  let cum = 0
  for (let b = 0; b < 256; b++) {
    const c = hist[b]
    if (c === 0) continue
    const start = cum // rank of first sample in this bin
    const end = cum + c - 1 // rank of last sample in this bin
    if (rank <= end) {
      // rank falls inside (or before) this bin's run of identical values
      return b
    }
    cum += c
  }
  return 255
}
