import JSZip from 'jszip'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { outputDims, type AspectRatio, type ResolutionTier } from '@/lib/separator/dimensions'
import { hexToRgb01, luminance01, PALETTE, PALETTE_ORDER, PALETTE_SLUG } from '@/lib/separator/palette'
import { computeGhostAmp } from '@/lib/separator/calibrate'
import { separatorFilename } from '@/lib/separator/download'
import type { LoadedImage } from '@/lib/separator/image'
import type { ImageStats } from '@/lib/separator/stats'

export interface BatchParams {
  image: LoadedImage
  stats: ImageStats
  aspect: AspectRatio
  resolution: ResolutionTier
  imageStrength: number
  grain255: number
  seed: number
  exportFormat: 'png' | 'jpg'
}

export function batchZipName(w: number, h: number): string {
  return `kissd-separators_${w}x${h}.zip`
}

/**
 * Render the base across all six brand colors at the current settings → a single zip.
 * @throws If any per-color render fails, the whole batch rejects (no partial zip is returned).
 */
export async function renderBatchZip(
  p: BatchParams,
): Promise<{ blob: Blob; filename: string }> {
  const { w, h } = outputDims(p.aspect, p.resolution)
  const type = p.exportFormat === 'png' ? 'image/png' : 'image/jpeg'
  const zip = new JSZip()

  for (const key of PALETTE_ORDER) {
    const accent = hexToRgb01(PALETTE[key])
    const blob = await renderToBlob(
      p.image.bitmap,
      p.image.width,
      p.image.height,
      {
        accent,
        lo: p.stats.lo,
        hi: p.stats.hi,
        gMean: p.stats.gMean,
        ghostAmp: computeGhostAmp(luminance01(accent), p.imageStrength),
        grain: p.grain255 / 255,
        seed: p.seed,
      },
      w,
      h,
      type,
      0.95,
    )
    zip.file(separatorFilename(PALETTE_SLUG[key], w, h, p.exportFormat), blob)
  }

  const blob = await zip.generateAsync({ type: 'blob' })
  return { blob, filename: batchZipName(w, h) }
}
