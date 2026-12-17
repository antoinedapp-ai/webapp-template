export interface CatalogItem {
  id: string
  label: string
  unitPrice: number
}

// Demo data only: replace with your own (never commit confidential prices).
export const DEMO_CATALOG: readonly CatalogItem[] = [
  { id: 'widget-a', label: 'Widget A', unitPrice: 120 },
  { id: 'widget-b', label: 'Widget B', unitPrice: 85.5 },
  { id: 'service-day', label: 'Service day', unitPrice: 900 },
]

export const VAT_RATE = 0.2
