// Aspect ratio + resolution tier -> exact output pixel dimensions.

export type AspectRatio = '16:9' | '1:1' | '4:5' | '9:16'
export type ResolutionTier = '1k' | '2k' | '4k'

export const ASPECT_ORDER: AspectRatio[] = ['16:9', '1:1', '4:5', '9:16']
export const ASPECT_LABEL: Record<AspectRatio, string> = {
  '16:9': '16:9',
  '1:1': '1:1',
  '4:5': '4:5',
  '9:16': '9:16',
}

export const RESOLUTION_ORDER: ResolutionTier[] = ['1k', '2k', '4k']
export const RESOLUTION_LABEL: Record<ResolutionTier, string> = {
  '1k': '1K',
  '2k': '2K',
  '4k': '4K',
}

// Long-edge target per tier. 2K -> 2560 keeps 16:9 at 2560x1440 (matches the
// Python reference W,H = 2560,1440).
const LONG_EDGE: Record<ResolutionTier, number> = {
  '1k': 1280,
  '2k': 2560,
  '4k': 3840,
}

function even(n: number): number {
  const r = Math.round(n)
  return r % 2 === 0 ? r : r + 1
}

export function aspectFraction(aspect: AspectRatio): number {
  const [w, h] = aspect.split(':').map(Number)
  return w / h
}

/** Exact output dimensions for an aspect + resolution tier. */
export function outputDims(
  aspect: AspectRatio,
  tier: ResolutionTier,
): { w: number; h: number } {
  const longEdge = LONG_EDGE[tier]
  const [aw, ah] = aspect.split(':').map(Number)
  if (aw >= ah) {
    return { w: even(longEdge), h: even((longEdge * ah) / aw) }
  }
  return { w: even((longEdge * aw) / ah), h: even(longEdge) }
}
