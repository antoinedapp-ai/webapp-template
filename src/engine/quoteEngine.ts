import type { CatalogItem } from '../data/demoCatalog.ts'

export interface QuoteInput {
  /** itemId -> quantity (non-negative integers) */
  quantities: Record<string, number>
  /** Discount as a fraction between 0 and 1 */
  discount: number
  vatRate: number
}

export interface QuoteLine {
  itemId: string
  label: string
  quantity: number
  lineTotal: number
}

export interface QuoteResult {
  lines: QuoteLine[]
  subtotal: number
  discountAmount: number
  vatAmount: number
  total: number
}

const round2 = (value: number): number => Math.round(value * 100) / 100

/** Pure function: same input always gives the same output, no side effects. */
export function calculateQuote(catalog: readonly CatalogItem[], input: QuoteInput): QuoteResult {
  const discount = Math.min(Math.max(input.discount, 0), 1)

  const lines: QuoteLine[] = catalog
    .map((item) => ({ item, quantity: Math.max(0, Math.floor(input.quantities[item.id] ?? 0)) }))
    .filter(({ quantity }) => quantity > 0)
    .map(({ item, quantity }) => ({
      itemId: item.id,
      label: item.label,
      quantity,
      lineTotal: round2(item.unitPrice * quantity),
    }))

  const subtotal = round2(lines.reduce((sum, line) => sum + line.lineTotal, 0))
  const discountAmount = round2(subtotal * discount)
  const netAmount = subtotal - discountAmount
  const vatAmount = round2(netAmount * input.vatRate)

  return { lines, subtotal, discountAmount, vatAmount, total: round2(netAmount + vatAmount) }
}
