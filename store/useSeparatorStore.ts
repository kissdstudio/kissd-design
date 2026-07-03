'use client'

import { create } from 'zustand'
import type { LoadedImage } from '@/lib/separator/image'
import { computeStats, type ImageStats } from '@/lib/separator/stats'
import {
  aspectFraction,
  type AspectRatio,
  type ResolutionTier,
} from '@/lib/separator/dimensions'
import {
  hexToRgb01,
  luminance01,
  PALETTE,
  type HeadlineColor,
  type PaletteKey,
} from '@/lib/separator/palette'
import { computeGhostAmp } from '@/lib/separator/calibrate'
import { evaluateHeadline, type HeadlinePairing } from '@/lib/separator/pairing'

export type ColorSelection = PaletteKey | 'custom'

interface SeparatorState {
  // ---- source ----
  image: LoadedImage | null
  statsByAspect: Partial<Record<AspectRatio, ImageStats>>

  // ---- color ----
  colorKey: ColorSelection
  customHex: string

  // ---- treatment params ----
  imageStrength: number // 0..1; per-color ghost is derived from this (see calibrate.ts)
  grain255: number // grain sigma in 0..255 units (UI-facing); /255 for the shader
  aspect: AspectRatio
  resolution: ResolutionTier
  seed: number

  // ---- ui ----
  showHeadlines: boolean
  exportFormat: 'png' | 'jpg'

  // ---- actions ----
  setImage: (img: LoadedImage) => void
  clearImage: () => void
  setColorKey: (k: ColorSelection) => void
  setCustomHex: (hex: string) => void
  setImageStrength: (v: number) => void
  setGrain255: (v: number) => void
  setAspect: (a: AspectRatio) => void
  setResolution: (r: ResolutionTier) => void
  setShowHeadlines: (v: boolean) => void
  setExportFormat: (f: 'png' | 'jpg') => void

  // ---- derived ----
  ensureStats: (aspect: AspectRatio) => ImageStats | null
}

export const useSeparatorStore = create<SeparatorState>((set, get) => ({
  image: null,
  statsByAspect: {},

  colorKey: 'magenta',
  customHex: '#FB6DFD',

  imageStrength: 0.6,
  grain255: 7,
  aspect: '16:9',
  resolution: '2k',
  seed: 7,

  showHeadlines: false,
  exportFormat: 'png',

  setImage: (img) => {
    set({ image: img, statsByAspect: {} })
    get().ensureStats(get().aspect)
  },
  clearImage: () => set({ image: null, statsByAspect: {} }),

  setColorKey: (k) => set({ colorKey: k }),
  setCustomHex: (hex) => set({ customHex: hex }),
  setImageStrength: (v) => set({ imageStrength: v }),
  setGrain255: (v) => set({ grain255: v }),
  setAspect: (a) => {
    set({ aspect: a })
    get().ensureStats(a)
  },
  setResolution: (r) => set({ resolution: r }),
  setShowHeadlines: (v) => set({ showHeadlines: v }),
  setExportFormat: (f) => set({ exportFormat: f }),

  ensureStats: (aspect) => {
    const { image, statsByAspect } = get()
    if (!image) return null
    const cached = statsByAspect[aspect]
    if (cached) return cached
    const stats = computeStats(image.bitmap, aspectFraction(aspect))
    set({ statsByAspect: { ...get().statsByAspect, [aspect]: stats } })
    return stats
  },
}))

// ---- selectors (plain helpers; call with store state) ----

export function selectAccentHex(s: SeparatorState): string {
  return s.colorKey === 'custom' ? s.customHex : PALETTE[s.colorKey]
}

export function selectAccentRgb01(s: SeparatorState): [number, number, number] {
  return hexToRgb01(selectAccentHex(s))
}

/** Canon-aware pairing verdict for the current field (see lib/separator/pairing.ts). */
export function selectHeadlinePairing(s: SeparatorState): HeadlinePairing {
  return evaluateHeadline(selectAccentHex(s))
}

export function selectHeadline(s: SeparatorState): HeadlineColor {
  return selectHeadlinePairing(s).headline
}

/** Per-color ghost amount derived from imageStrength + the accent's luminance. */
export function selectGhostAmp(s: SeparatorState): number {
  return computeGhostAmp(luminance01(selectAccentRgb01(s)), s.imageStrength)
}

export function selectColorSlug(s: SeparatorState): string {
  return s.colorKey === 'custom'
    ? selectAccentHex(s).replace('#', '').toLowerCase()
    : s.colorKey
}
