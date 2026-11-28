import type { Product, StockAlert } from '../../shared/types.js';

export function buildLowStockAlerts(products: Product[]): StockAlert[] {
  const alerts: StockAlert[] = [];
  for (const product of products) {
    if (product.onHand > product.reorderLevel) continue;
    alerts.push({
      product,
      level: product.onHand === 0 ? 'out' : 'low',
      missing: product.reorderLevel - product.onHand,
    });
  }
  return alerts.sort((a, b) => {
    if (a.level !== b.level) return a.level === 'out' ? -1 : 1;
    return b.missing - a.missing;
  });
}
