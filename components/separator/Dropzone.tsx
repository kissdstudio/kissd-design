'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { imageFileFromDataTransfer, loadBaseImage } from '@/lib/separator/image'
import { useSeparatorStore } from '@/store/useSeparatorStore'

export function Dropzone() {
  const image = useSeparatorStore((s) => s.image)
  const setImage = useSeparatorStore((s) => s.setImage)
  const clearImage = useSeparatorStore((s) => s.clearImage)

  const inputRef = useRef<HTMLInputElement | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const ingest = useCallback(
    async (file: File | null) => {
      if (!file) return
      setError(null)
      setBusy(true)
      try {
        const loaded = await loadBaseImage(file)
        setImage(loaded)
      } catch (e) {
        setError(e instanceof Error ? e.message : String(e))
      } finally {
        setBusy(false)
      }
    },
    [setImage],
  )

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const file = imageFileFromDataTransfer(e.clipboardData)
      if (file) {
        e.preventDefault()
        void ingest(file)
      }
    }
    window.addEventListener('paste', onPaste)
    return () => window.removeEventListener('paste', onPaste)
  }, [ingest])

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between">
        <span className="tool-label">Base photo</span>
        {image ? (
          <button
            type="button"
            onClick={clearImage}
            className="flex items-center gap-1 text-[10px] text-[var(--tool-faint)] transition-colors hover:text-[var(--tool-accent)]"
          >
            <X size={11} /> remove
          </button>
        ) : null}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragOver(true)
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragOver(false)
          void ingest(imageFileFromDataTransfer(e.dataTransfer))
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        aria-label="Upload base photo"
        tabIndex={0}
        data-dropzone
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click()
        }}
        className={`group relative flex cursor-pointer items-center gap-3 rounded-[var(--tool-radius-card)] border border-dashed p-3 transition-colors ${
          dragOver
            ? 'border-[var(--tool-accent)] bg-[var(--tool-accent-soft)]'
            : 'border-[var(--tool-line-strong)] hover:border-[var(--tool-accent)]'
        }`}
      >
        {image ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={image.thumb}
              alt={image.name}
              className="h-14 w-14 shrink-0 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs text-[var(--tool-ink)]">{image.name}</div>
              <div className="text-[10px] text-[var(--tool-faint)]">
                {image.width}×{image.height}px · click to replace
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded bg-[var(--tool-panel-2)]">
              <ImagePlus size={20} className="text-[var(--tool-faint)]" />
            </div>
            <div className="flex-1">
              <div className="text-xs text-[var(--tool-muted)]">
                {busy ? 'Loading…' : 'Drop, paste, or click'}
              </div>
              <div className="text-[10px] text-[var(--tool-faint)]">PNG / JPG / WebP</div>
            </div>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            void ingest(e.target.files?.[0] ?? null)
            e.target.value = ''
          }}
        />
      </div>
      {error ? <span className="text-[10px] text-[var(--tool-accent)]">{error}</span> : null}
    </div>
  )
}
