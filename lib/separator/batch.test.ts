import { describe, expect, it } from 'vitest'
import { batchZipName } from '@/lib/separator/batch'

describe('batchZipName', () => {
  it('names the zip by output dimensions', () => {
    expect(batchZipName(2560, 1440)).toBe('kissd-separators_2560x1440.zip')
  })
})
