'use client'

import { useEffect } from 'react'

export function GuideClient() {
  useEffect(() => {
    const searchInput = document.querySelector<HTMLInputElement>('#token-search')
    const searchable = [
      ...document.querySelectorAll<HTMLElement>(
        '.token-searchable, .specimen, .pattern-card, .token-table tr, .demo-card, .accent-card, .mode-card, .icon-cell',
      ),
    ]

    const onSearch = () => {
      const query = (searchInput?.value ?? '').trim().toLowerCase()
      for (const node of searchable) {
        const haystack =
          `${node.textContent || ''} ${node.dataset.search || ''}`.toLowerCase()
        node.hidden = Boolean(query && !haystack.includes(query))
      }
    }
    searchInput?.addEventListener('input', onSearch)

    const onClick = async (event: MouseEvent) => {
      const button = (event.target as HTMLElement).closest<HTMLElement>('[data-copy]')
      if (!button) return
      const isIcon = button.querySelector('svg') !== null
      try {
        const old = button.textContent
        await navigator.clipboard.writeText(button.dataset.copy ?? '')
        if (isIcon) {
          button.classList.add('copied')
          window.setTimeout(() => button.classList.remove('copied'), 900)
        } else {
          button.textContent = 'Copied'
          window.setTimeout(() => {
            button.textContent = old
          }, 900)
        }
      } catch {
        if (isIcon) {
          button.classList.add('copy-failed')
          window.setTimeout(() => button.classList.remove('copy-failed'), 900)
        } else {
          button.textContent = 'Copy failed'
        }
      }
    }
    document.addEventListener('click', onClick)

    return () => {
      searchInput?.removeEventListener('input', onSearch)
      document.removeEventListener('click', onClick)
    }
  }, [])

  return null
}
