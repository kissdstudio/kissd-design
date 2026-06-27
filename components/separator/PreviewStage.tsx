'use client'

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { SeparatorRenderer } from '@/lib/separator/webgl/renderer'
import { aspectFraction } from '@/lib/separator/dimensions'
import { hexToRgb01 } from '@/lib/separator/palette'
import { selectAccentHex, selectHeadline, useSeparatorStore } from '@/store/useSeparatorStore'

const PREVIEW_MAX_EDGE = 2048
const SAMPLE_HEADLINE = ['TOP OF MIND,', 'BY INSTINCT']

export function PreviewStage() {
  const image = useSeparatorStore((s) => s.image)
  const aspect = useSeparatorStore((s) => s.aspect)
  const ghostAmp = useSeparatorStore((s) => s.ghostAmp)
  const grain255 = useSeparatorStore((s) => s.grain255)
  const clamp = useSeparatorStore((s) => s.clamp)
  const targetLum = useSeparatorStore((s) => s.targetLum)
  const seed = useSeparatorStore((s) => s.seed)
  const showHeadlines = useSeparatorStore((s) => s.showHeadlines)
  const ensureStats = useSeparatorStore((s) => s.ensureStats)
  const accentHex = useSeparatorStore(selectAccentHex)
  const headline = useSeparatorStore(selectHeadline)

  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const rendererRef = useRef<SeparatorRenderer | null>(null)
  const [avail, setAvail] = useState({ w: 0, h: 0 })
  const [glError, setGlError] = useState<string | null>(null)

  const frame = useMemo(() => {
    const ar = aspectFraction(aspect)
    if (!avail.w || !avail.h) return { w: 0, h: 0 }
    let w = avail.w
    let h = w / ar
    if (h > avail.h) {
      h = avail.h
      w = h * ar
    }
    return { w: Math.round(w), h: Math.round(h) }
  }, [avail, aspect])

  useLayoutEffect(() => {
    if (!canvasRef.current) return
    try {
      rendererRef.current = new SeparatorRenderer(canvasRef.current)
    } catch (e) {
      setGlError((e as Error).message)
    }
    return () => {
      rendererRef.current?.dispose()
      rendererRef.current = null
    }
  }, [])

  useEffect(() => {
    const el = stageRef.current
    if (!el) return
    const ro = new ResizeObserver(() => {
      setAvail({ w: el.clientWidth, h: el.clientHeight })
    })
    ro.observe(el)
    setAvail({ w: el.clientWidth, h: el.clientHeight })
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const r = rendererRef.current
    if (!r || !image) return
    r.setImage(image.bitmap, image.width, image.height)
  }, [image])

  useEffect(() => {
    const r = rendererRef.current
    if (!r || !image || frame.w === 0 || frame.h === 0) return
    const stats = ensureStats(aspect)
    if (!stats) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let bw = Math.round(frame.w * dpr)
    let bh = Math.round(frame.h * dpr)
    const long = Math.max(bw, bh)
    if (long > PREVIEW_MAX_EDGE) {
      const k = PREVIEW_MAX_EDGE / long
      bw = Math.round(bw * k)
      bh = Math.round(bh * k)
    }

    r.render(
      {
        accent: hexToRgb01(accentHex),
        lo: stats.lo,
        hi: stats.hi,
        gMean: stats.gMean,
        ghostAmp,
        grain: grain255 / 255,
        seed,
        clamp,
        targetLum,
      },
      bw,
      bh,
    )
  }, [image, aspect, accentHex, ghostAmp, grain255, clamp, targetLum, seed, frame, ensureStats])

  const fontPx = Math.max(14, Math.round(frame.w * 0.052))

  return (
    <div
      ref={stageRef}
      className="flex h-full w-full items-center justify-center bg-[var(--tool-bg)] p-6 md:p-10"
    >
      <div
        className="checker relative overflow-hidden rounded-md shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ring-1 ring-[var(--tool-line)]"
        style={{
          width: frame.w || undefined,
          height: frame.h || undefined,
          backgroundColor: accentHex,
        }}
      >
        <canvas
          ref={canvasRef}
          className="block h-full w-full"
          style={{ display: image ? 'block' : 'none' }}
        />

        {!image ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <p
              className="px-6 font-light uppercase"
              style={{
                color: headline === 'white' ? '#F7F4EB' : '#191919',
                fontSize: Math.max(13, fontPx * 0.42),
                lineHeight: 1,
                letterSpacing: '0.02em',
              }}
            >
              Drop a base photo
              <br />
              to start
            </p>
          </div>
        ) : null}

        {image && showHeadlines ? (
          <div
            className="pointer-events-none absolute inset-0 flex flex-col justify-end gap-[0.6em] p-[5%]"
            style={{ fontSize: fontPx }}
          >
            <HeadlineSample color="#191919" label="black" />
            <HeadlineSample color="#F7F4EB" label="white" />
          </div>
        ) : null}

        {glError ? (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 p-6 text-center text-xs text-[var(--tool-accent)]">
            {glError}
          </div>
        ) : null}
      </div>
    </div>
  )
}

function HeadlineSample({ color, label }: { color: string; label: string }) {
  return (
    <div>
      <div
        className="mb-[0.4em] font-mono uppercase"
        style={{ color, fontSize: '0.2em', letterSpacing: '0.18em', opacity: 0.7 }}
      >
        {label} headline
      </div>
      <div
        className="font-light uppercase"
        style={{ color, lineHeight: 0.7, letterSpacing: '-0.01em' }}
      >
        {SAMPLE_HEADLINE.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
    </div>
  )
}
