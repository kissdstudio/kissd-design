'use client'

import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { Dropzone } from './Dropzone'
import { BatchPanel } from './BatchPanel'
import { Chip, LabeledSlider, Section, Toggle } from './ui'
import {
  ASPECT_LABEL,
  ASPECT_ORDER,
  outputDims,
  RESOLUTION_LABEL,
  RESOLUTION_ORDER,
} from '@/lib/separator/dimensions'
import {
  hexToRgb01,
  normalizeHex,
  PALETTE,
  PALETTE_LABEL,
  PALETTE_ORDER,
} from '@/lib/separator/palette'
import { renderToBlob } from '@/lib/separator/webgl/renderer'
import { downloadBlob, separatorFilename } from '@/lib/separator/download'
import {
  selectAccentHex,
  selectColorSlug,
  selectGhostAmp,
  selectHeadlinePairing,
  useSeparatorStore,
} from '@/store/useSeparatorStore'

export function Controls() {
  const store = useSeparatorStore()
  const accentHex = useSeparatorStore(selectAccentHex)
  const pairing = selectHeadlinePairing(store)
  const headline = pairing.headline
  const { w: outW, h: outH } = outputDims(store.aspect, store.resolution)
  const [hexDraft, setHexDraft] = useState(store.customHex)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onExport = async () => {
    if (!store.image || busy) return
    setError(null)
    setBusy(true)
    try {
      const stats = store.ensureStats(store.aspect)
      if (!stats) return
      const { w, h } = outputDims(store.aspect, store.resolution)
      const ext = store.exportFormat
      const type = ext === 'png' ? 'image/png' : 'image/jpeg'
      const blob = await renderToBlob(
        store.image.bitmap,
        store.image.width,
        store.image.height,
        {
          accent: hexToRgb01(accentHex),
          lo: stats.lo,
          hi: stats.hi,
          gMean: stats.gMean,
          ghostAmp: selectGhostAmp(store),
          grain: store.grain255 / 255,
          seed: store.seed,
        },
        w,
        h,
        type,
        0.95,
      )
      downloadBlob(blob, separatorFilename(selectColorSlug(store), w, h, ext))
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  const commitHex = (raw: string) => {
    const norm = normalizeHex(raw)
    if (norm) {
      store.setCustomHex(norm)
      store.setColorKey('custom')
      setHexDraft(norm)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-5">
        <h2 className="tool-subheading">Separator studio</h2>
        <p className="mt-1 text-[11px] text-[var(--tool-faint)]">
          Flat brand-color type beds · photo dropped to a ghost
        </p>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto">
        <div className="px-5 pb-4">
          <Dropzone />
        </div>

        <Section title="Brand color">
          <div className="grid grid-cols-6 gap-1.5">
            {PALETTE_ORDER.map((key) => {
              const active = store.colorKey === key
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => store.setColorKey(key)}
                  title={`${PALETTE_LABEL[key]} ${PALETTE[key]}`}
                  aria-label={`${PALETTE_LABEL[key]} ${PALETTE[key]}`}
                  aria-pressed={active}
                  className={`aspect-square rounded transition ${
                    active
                      ? 'ring-2 ring-[var(--tool-ink)] ring-offset-2 ring-offset-[var(--tool-panel)]'
                      : 'ring-1 ring-[var(--tool-line-strong)] hover:ring-[var(--tool-muted)]'
                  }`}
                  style={{ backgroundColor: PALETTE[key] }}
                />
              )
            })}
          </div>

          <div className="mt-3 flex items-center gap-2">
            <label
              className={`flex items-center gap-2 rounded px-2 py-1.5 ring-1 transition ${
                store.colorKey === 'custom'
                  ? 'ring-[var(--tool-muted)]'
                  : 'ring-[var(--tool-line-strong)] hover:ring-[var(--tool-muted)]'
              }`}
            >
              <input
                type="color"
                value={accentHex}
                onChange={(e) => commitHex(e.target.value)}
                aria-label="Custom accent color"
                className="h-5 w-5 cursor-pointer rounded border-0 bg-transparent p-0"
                style={{ appearance: 'none' }}
              />
              <span className="text-[10px] uppercase tracking-wide text-[var(--tool-faint)]">
                custom
              </span>
            </label>
            <input
              type="text"
              value={hexDraft}
              onChange={(e) => setHexDraft(e.target.value)}
              onBlur={(e) => commitHex(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitHex((e.target as HTMLInputElement).value)
              }}
              spellCheck={false}
              aria-label="Custom hex color"
              className="tool-input font-mono text-xs"
              placeholder="#FB6DFD"
            />
          </div>

          <div className="mt-3 rounded bg-[var(--tool-panel-2)] px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-[var(--tool-muted)]">Recommended headline</span>
              <span className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-full ring-1 ring-[var(--tool-line-strong)]"
                  style={{ backgroundColor: headline === 'white' ? '#F7F4EB' : '#191919' }}
                />
                <span className="text-xs text-[var(--tool-ink)]">{headline}</span>
              </span>
            </div>
            <p className="mt-1 text-[10px] leading-relaxed text-[var(--tool-faint)]">
              {pairing.brandMatch
                ? pairing.approved
                  ? `${headline === 'white' ? 'off-white' : 'black'} on ${pairing.brandMatch} — approved pairing`
                  : `✕ ${pairing.note ?? 'no approved display pairing'}`
                : 'off-palette custom — the pairing law does not apply'}
              {` · contrast ${pairing.contrast.toFixed(1)}:1`}
              {pairing.approved && pairing.note ? ` · ${pairing.note}` : ''}
            </p>
          </div>
        </Section>

        <Section title="Treatment">
          <div className="flex flex-col gap-4">
            <LabeledSlider
              label="Image strength"
              value={store.imageStrength}
              display={`${Math.round(store.imageStrength * 100)}%`}
              min={0}
              max={1}
              step={0.01}
              onChange={store.setImageStrength}
            />
            <LabeledSlider
              label="Grain"
              value={store.grain255}
              display={`σ ${store.grain255.toFixed(0)}`}
              min={0}
              max={24}
              step={0.5}
              onChange={store.setGrain255}
            />
          </div>
        </Section>

        <Section title="Format" hint={`${outW}×${outH}`}>
          <div className="flex flex-col gap-2.5">
            <div className="flex gap-1.5">
              {ASPECT_ORDER.map((a) => (
                <Chip key={a} active={store.aspect === a} onClick={() => store.setAspect(a)}>
                  {ASPECT_LABEL[a]}
                </Chip>
              ))}
            </div>
            <div className="flex gap-1.5">
              {RESOLUTION_ORDER.map((r) => (
                <Chip
                  key={r}
                  active={store.resolution === r}
                  onClick={() => store.setResolution(r)}
                >
                  {RESOLUTION_LABEL[r]}
                </Chip>
              ))}
            </div>
          </div>
        </Section>

        <Section title="Preview">
          <Toggle
            label="Headline overlay"
            hint="sample black + white type"
            checked={store.showHeadlines}
            onChange={store.setShowHeadlines}
          />
        </Section>

        <Section title="Batch">
          <BatchPanel />
        </Section>
      </div>

      <div className="border-t border-[var(--tool-line)] bg-[var(--tool-panel)] p-4">
        <div className="mb-2.5 flex gap-1.5">
          <Chip
            active={store.exportFormat === 'png'}
            onClick={() => store.setExportFormat('png')}
          >
            PNG
          </Chip>
          <Chip
            active={store.exportFormat === 'jpg'}
            onClick={() => store.setExportFormat('jpg')}
          >
            JPG
          </Chip>
        </div>
        <button
          type="button"
          onClick={onExport}
          disabled={!store.image || busy}
          className="tool-button-primary w-full disabled:cursor-not-allowed disabled:opacity-30"
        >
          {busy ? <Loader2 size={15} className="animate-spin" /> : <Download size={15} />}
          {busy ? 'Rendering…' : 'Export'}
        </button>
        {error ? (
          <span className="mt-1 block text-[10px] text-[var(--tool-accent)]">{error}</span>
        ) : null}
        <p className="mt-2 text-center font-mono text-[10px] text-[var(--tool-faint)]">
          sep_{selectColorSlug(store)}_{outW}x{outH}.{store.exportFormat}
        </p>
      </div>
    </div>
  )
}
