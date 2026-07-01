// Per-color auto-calibration for the separator ghost.
//
// The eye reads the ghost as a luminance variation in the field, roughly
// `colorLuminance × ghost`, so a fixed ghost amount is much weaker on dark colors
// (red, black) than on bright ones (lime, off-white). Dividing by the color's
// luminance holds the *perceived* ghost roughly constant across the brand palette:
// darker colors automatically get more ghost, brighter colors less. The field
// always renders true to its brand hex (no legibility clamp).

export const GHOST_K = 0.22 // target luminance-contrast at full image strength
export const LUM_FLOOR = 0.14 // floor so near-black colors don't explode the divisor
export const GHOST_MAX = 0.9 // hard cap on the resulting ghost amount

/**
 * Map an image-strength (0..1) and a color's luminance (0..1) to the ghost amount
 * fed to the shader. Inverse-luminance, floored and capped.
 */
export function computeGhostAmp(colorLuminance: number, imageStrength: number): number {
  const raw = (imageStrength * GHOST_K) / Math.max(colorLuminance, LUM_FLOOR)
  return Math.min(Math.max(raw, 0), GHOST_MAX)
}
