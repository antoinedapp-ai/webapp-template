import { describe, it, expect } from 'vitest'
import { calculateQuote } from '../engine/quoteEngine.ts'
import type { QuoteInput } from '../engine/quoteEngine.ts'
import type { CatalogItem } from '../data/demoCatalog.ts'

const CATALOG: CatalogItem[] = [
  { id: 'a', label: 'A', unitPrice: 100 },
  { id: 'b', label: 'B', unitPrice: 10.5 },
]

function makeInput(overrides: Partial<QuoteInput> = {}): QuoteInput {
  return { quantities: {}, discount: 0, vatRate: 0.2, ...overrides }
}

describe('calculateQuote', () => {
  it('returns zero for an empty quote', () => {
    const result = calculateQuote(CATALOG, makeInput())
    expect(result.lines).toHaveLength(0)
    expect(result.total).toBe(0)
  })

  it('sums lines, then applies discount, then VAT', () => {
    const result = calculateQuote(CATALOG, makeInput({ quantities: { a: 2, b: 2 }, discount: 0.1 }))
    expect(result.subtotal).toBeCloseTo(221, 2)
    expect(result.discountAmount).toBeCloseTo(22.1, 2)
    expect(result.vatAmount).toBeCloseTo(39.78, 2)
    expect(result.total).toBeCloseTo(238.68, 2)
  })

  it('ignores unknown items, negative and fractional quantities', () => {
    const result = calculateQuote(CATALOG, makeInput({ quantities: { a: -3, b: 1.9, zzz: 5 } }))
    expect(result.lines.map((l) => l.itemId)).toEqual(['b'])
    expect(result.lines[0].quantity).toBe(1)
  })

  it('clamps discount between 0 and 1', () => {
    const tooHigh = calculateQuote(CATALOG, makeInput({ quantities: { a: 1 }, discount: 5 }))
    expect(tooHigh.total).toBe(0)
    const negative = calculateQuote(CATALOG, makeInput({ quantities: { a: 1 }, discount: -1 }))
    expect(negative.subtotal).toBe(100)
    expect(negative.discountAmount).toBe(0)
  })
})
