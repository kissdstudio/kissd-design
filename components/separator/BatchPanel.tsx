'use client'

import { useState } from 'react'
import { Download, Loader2 } from 'lucide-react'
import { renderBatchZip } from '@/lib/separator/batch'
import { downloadBlob } from '@/lib/separator/download'
import { useSeparatorStore } from '@/store/useSeparatorStore'

export function BatchPanel() {
  const store = useSeparatorStore()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = async () => {
    if (!store.image || busy) return
    setError(null)
    setBusy(true)
    try {
      const stats = store.ensureStats(store.aspect)
      if (!stats) return
      const { blob, filename } = await renderBatchZip({
        image: store.image,
        stats,
        aspect: store.aspect,
        resolution: store.resolution,
        ghostAmp: store.ghostAmp,
        grain255: store.grain255,
        seed: store.seed,
        clamp: store.clamp,
        targetLum: store.targetLum,
        exportFormat: store.exportFormat,
      })
      downloadBlob(blob, filename)
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <p className="text-[11px] text-[var(--tool-faint)]">
        This base × all 6 colors, exported together.
      </p>
      <button
        type="button"
        onClick={run}
        disabled={!store.image || busy}
        className="tool-button-secondary w-full disabled:cursor-not-allowed disabled:opacity-40"
      >
        {busy ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
        {busy ? 'Rendering set…' : 'Generate set → .zip'}
      </button>
      {error ? <span className="text-[10px] text-[var(--tool-accent)]">{error}</span> : null}
    </div>
  )
}
