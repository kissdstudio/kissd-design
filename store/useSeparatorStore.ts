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
  PALETTE,
  recommendHeadline,
  type HeadlineColor,
  type PaletteKey,
} from '@/lib/separator/palette'

export type ColorSelection = PaletteKey | 'custom'

interface SeparatorState {
  // ---- source ----
  image: LoadedImage | null
  statsByAspect: Partial<Record<AspectRatio, ImageStats>>

  // ---- color ----
  colorKey: ColorSelection
  customHex: string

  // ---- treatment params ----
  ghostAmp: number
  grain255: number // grain sigma in 0..255 units (UI-facing); /255 for the shader
  aspect: AspectRatio
  resolution: ResolutionTier
  clamp: boolean
  targetLum: number
  seed: number

  // ---- ui ----
  showHeadlines: boolean
  exportFormat: 'png' | 'jpg'

  // ---- actions ----
  setImage: (img: LoadedImage) => void
  clearImage: () => void
  setColorKey: (k: ColorSelection) => void
  setCustomHex: (hex: string) => void
  setGhostAmp: (v: number) => void
  setGrain255: (v: number) => void
  setAspect: (a: AspectRatio) => void
  setResolution: (r: ResolutionTier) => void
  setClamp: (v: boolean) => void
  setTargetLum: (v: number) => void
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

  ghostAmp: 0.42,
  grain255: 7,
  aspect: '16:9',
  resolution: '2k',
  clamp: false,
  targetLum: 0.62,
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
  setGhostAmp: (v) => set({ ghostAmp: v }),
  setGrain255: (v) => set({ grain255: v }),
  setAspect: (a) => {
    set({ aspect: a })
    get().ensureStats(a)
  },
  setResolution: (r) => set({ resolution: r }),
  setClamp: (v) => set({ clamp: v }),
  setTargetLum: (v) => set({ targetLum: v }),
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

export function selectHeadline(s: SeparatorState): HeadlineColor {
  return recommendHeadline(selectAccentHex(s))
}

export function selectColorSlug(s: SeparatorState): string {
  return s.colorKey === 'custom'
    ? selectAccentHex(s).replace('#', '').toLowerCase()
    : s.colorKey
}
