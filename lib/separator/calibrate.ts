// Per-color auto-calibration for the separator ghost.
//
// The image needs to read on EVERY field, so every color gets a solid baseline
// ghost. Very dark colors (red, black) additionally get a boost, because their
// limited headroom / channel structure hides the photo — but the result is capped
// so dark fields don't clip into mush. Bright colors (lime, off-white) are NOT
// penalized: a bright, saturated field like lime needs a full baseline ghost or the
// photo washes out. The field always renders true to its brand hex (no clamp).

export const GHOST_BASE = 0.55 // baseline ghost at full strength for mid/bright colors
export const GHOST_PIVOT = 0.5 // luminance below which a color gets extra ghost
export const GHOST_DARK_BOOST = 1.6 // how strongly the darkest colors are boosted
export const GHOST_MAX = 0.9 // hard cap so dark fields don't clip into mush

/**
 * Map an image-strength (0..1) and a color's luminance (0..1) to the ghost amount
 * fed to the shader: a flat baseline for mid/bright colors, boosted below the pivot
 * for dark colors, then capped.
 */
export function computeGhostAmp(colorLuminance: number, imageStrength: number): number {
  const darkBoost = 1 + GHOST_DARK_BOOST * Math.max(0, (GHOST_PIVOT - colorLuminance) / GHOST_PIVOT)
  const raw = imageStrength * GHOST_BASE * darkBoost
  return Math.min(Math.max(raw, 0), GHOST_MAX)
}
