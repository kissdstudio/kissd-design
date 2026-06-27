// Base-image loading. Decodes a File/Blob into an ImageBitmap (uploaded straight
// to a GL texture) plus a small data-URL thumbnail for the source chip.
// Adapted from local-gen's lib/client-image.ts (kept the accept list + caps).

const MAX_EDGE = 4096 // cap the texture so 4K exports stay sharp without going silly
const MAX_RAW_BYTES = 48 * 1024 * 1024 // 48MB

export type AcceptedMimeType = 'image/png' | 'image/jpeg' | 'image/webp'

export function isAcceptedMimeType(m: string): m is AcceptedMimeType {
  return m === 'image/png' || m === 'image/jpeg' || m === 'image/webp'
}

export interface LoadedImage {
  bitmap: ImageBitmap
  width: number
  height: number
  thumb: string // small data URL
  name: string
}

export async function loadBaseImage(file: File): Promise<LoadedImage> {
  if (file.type && !isAcceptedMimeType(file.type)) {
    throw new Error(`Unsupported file type: ${file.type || 'unknown'}`)
  }
  if (file.size > MAX_RAW_BYTES) {
    throw new Error(`File too large (${(file.size / (1024 * 1024)).toFixed(1)}MB) — max 48MB`)
  }
  // Decode at full size first (no resize flag) so we keep orientation handling.
  const full = await createImageBitmap(file, { imageOrientation: 'from-image' })
  const longest = Math.max(full.width, full.height)

  let bitmap = full
  let width = full.width
  let height = full.height
  if (longest > MAX_EDGE) {
    const scale = MAX_EDGE / longest
    width = Math.round(full.width * scale)
    height = Math.round(full.height * scale)
    bitmap = await createImageBitmap(full, {
      resizeWidth: width,
      resizeHeight: height,
      resizeQuality: 'high',
    })
    full.close()
  }

  const thumb = await makeThumb(bitmap, 320)
  return { bitmap, width, height, thumb, name: file.name || 'pasted-image' }
}

async function makeThumb(bitmap: ImageBitmap, edge: number): Promise<string> {
  const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height))
  const w = Math.max(1, Math.round(bitmap.width * scale))
  const h = Math.max(1, Math.round(bitmap.height * scale))
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  if (!ctx) return ''
  ctx.drawImage(bitmap, 0, 0, w, h)
  return canvas.toDataURL('image/jpeg', 0.82)
}

/** Pull a single image File out of a paste/drop event's items, if present. */
export function imageFileFromDataTransfer(dt: DataTransfer | null): File | null {
  if (!dt) return null
  if (dt.files && dt.files.length) {
    for (const f of Array.from(dt.files)) {
      if (!f.type || isAcceptedMimeType(f.type)) return f
    }
  }
  if (dt.items) {
    for (const it of Array.from(dt.items)) {
      if (it.kind === 'file') {
        const f = it.getAsFile()
        if (f && (!f.type || isAcceptedMimeType(f.type))) return f
      }
    }
  }
  return null
}
