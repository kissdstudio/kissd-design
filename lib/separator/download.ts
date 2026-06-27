export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

/** sep_{color}_{w}x{h}.{ext} */
export function separatorFilename(
  colorSlug: string,
  w: number,
  h: number,
  ext: 'png' | 'jpg',
): string {
  return `sep_${colorSlug}_${w}x${h}.${ext}`
}
