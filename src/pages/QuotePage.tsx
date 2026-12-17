import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader.tsx'
import PageFooter from '../components/PageFooter.tsx'
import { DEMO_CATALOG, VAT_RATE } from '../data/demoCatalog.ts'
import { calculateQuote } from '../engine/quoteEngine.ts'

export default function QuotePage() {
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [discountPercent, setDiscountPercent] = useState(0)

  const result = useMemo(
    () => calculateQuote(DEMO_CATALOG, { quantities, discount: discountPercent / 100, vatRate: VAT_RATE }),
    [quantities, discountPercent],
  )

  return (
    <div className="page">
      <PageHeader />
      <main className="page-content">
        <section className="card">
          <h2>Items</h2>
          {DEMO_CATALOG.map((item) => (
            <label key={item.id} className="form-row">
              <span>{item.label} ({item.unitPrice.toFixed(2)})</span>
              <input
                type="number"
                min={0}
                value={quantities[item.id] ?? 0}
                onChange={(e) => setQuantities({ ...quantities, [item.id]: Number(e.target.value) })}
              />
            </label>
          ))}
          <label className="form-row">
            <span>Discount (%)</span>
            <input
              type="number"
              min={0}
              max={100}
              value={discountPercent}
              onChange={(e) => setDiscountPercent(Number(e.target.value))}
            />
          </label>
        </section>

        <section className="card">
          <h2>Result</h2>
          <dl className="result-list">
            <dt>Subtotal</dt><dd>{result.subtotal.toFixed(2)}</dd>
            <dt>Discount</dt><dd>-{result.discountAmount.toFixed(2)}</dd>
            <dt>VAT</dt><dd>{result.vatAmount.toFixed(2)}</dd>
            <dt>Total</dt><dd className="total">{result.total.toFixed(2)}</dd>
          </dl>
        </section>
      </main>
      <PageFooter />
    </div>
  )
}
