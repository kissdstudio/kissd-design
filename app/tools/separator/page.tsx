'use client'

import { useEffect } from 'react'
import { Controls } from '@/components/separator/Controls'
import { PreviewStage } from '@/components/separator/PreviewStage'
import { ToolShell } from '@/components/hub/ToolShell'
import { useSeparatorStore } from '@/store/useSeparatorStore'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { outputDims, type AspectRatio, type ResolutionTier } from '@/lib/separator/dimensions'
import { hexToRgb01, luminance01 } from '@/lib/separator/palette'
import { computeGhostAmp } from '@/lib/separator/calibrate'

export default function SeparatorPage() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production') return
    const w = window as unknown as {
      __sep?: unknown
      __loadBaseFromUrl?: (url: string) => Promise<{ w: number; h: number }>
    }
    w.__sep = useSeparatorStore
    w.__loadBaseFromUrl = async (url: string) => {
      const { loadBaseImage } = await import('@/lib/separator/image')
      const res = await fetch(url)
      const blob = await res.blob()
      const file = new File([blob], url.split('/').pop() || 'base.png', {
        type: blob.type || 'image/png',
      })
      const loaded = await loadBaseImage(file)
      useSeparatorStore.getState().setImage(loaded)
      return { w: loaded.width, h: loaded.height }
    }
    ;(w as Record<string, unknown>).__exportTest = async (
      hex: string,
      aspect: AspectRatio,
      tier: ResolutionTier,
      grain = 0,
    ) => {
      const s = useSeparatorStore.getState()
      if (!s.image) return { error: 'no image' }
      const stats = s.ensureStats(aspect)
      if (!stats) return { error: 'no stats' }
      const { w: ow, h: oh } = outputDims(aspect, tier)
      const blob = await renderToBlob(
        s.image.bitmap,
        s.image.width,
        s.image.height,
        {
          accent: hexToRgb01(hex),
          lo: stats.lo,
          hi: stats.hi,
          gMean: stats.gMean,
          ghostAmp: computeGhostAmp(luminance01(hexToRgb01(hex)), s.imageStrength),
          grain: grain / 255,
          seed: s.seed,
        },
        ow,
        oh,
        'image/png',
        0.95,
      )
      const bmp = await createImageBitmap(blob)
      const c = document.createElement('canvas')
      c.width = bmp.width
      c.height = bmp.height
      const ctx = c.getContext('2d')!
      ctx.drawImage(bmp, 0, 0)
      const d = ctx.getImageData(0, 0, c.width, c.height).data
      let r = 0
      let g = 0
      let b = 0
      const n = c.width * c.height
      for (let i = 0; i < d.length; i += 4) {
        r += d[i]
        g += d[i + 1]
        b += d[i + 2]
      }
      return {
        dims: [bmp.width, bmp.height],
        bytes: blob.size,
        mean: [
          Math.round((r / n) * 10) / 10,
          Math.round((g / n) * 10) / 10,
          Math.round((b / n) * 10) / 10,
        ],
      }
    }
  }, [])

  return (
    <ToolShell breadcrumb="Tools / Separator studio">
      <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden md:flex-row">
        <aside className="flex w-full shrink-0 flex-col border-b border-[var(--tool-line)] bg-[var(--tool-panel)] md:h-full md:w-[300px] md:border-b-0 md:border-r">
          <Controls />
        </aside>
        <div className="min-h-[60vh] min-w-0 flex-1 md:min-h-0">
          <PreviewStage />
        </div>
      </div>
    </ToolShell>
  )
}
