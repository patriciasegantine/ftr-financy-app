import { describe, expect, it } from 'vitest'
import { formatMoney } from './money'

describe('formatMoney', () => {
  it('turns cents into pounds', () => {
    expect(formatMoney(425000)).toBe('£4,250.00')
  })

  it('keeps the cents', () => {
    expect(formatMoney(5)).toBe('£0.05')
  })
})
