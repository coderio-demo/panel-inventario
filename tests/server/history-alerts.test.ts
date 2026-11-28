import { describe, expect, it } from 'vitest';
import { buildLowStockAlerts } from '../../src/server/stock/alerts.js';
import { sortMovements, summarizeMovements } from '../../src/server/stock/history.js';
import { seedMovements, seedProducts } from '../../src/server/stock/seed.js';

describe('history', () => {
  it('summarizes entries, exits and net', () => {
    const movements = [
      { id: 'a', productId: 'p', delta: 10, balanceAfter: 10, reason: '', operator: '', at: '2026-01-01T00:00:00Z' },
      { id: 'b', productId: 'p', delta: -4, balanceAfter: 6, reason: '', operator: '', at: '2026-01-02T00:00:00Z' },
    ];
    expect(summarizeMovements(movements)).toEqual({ entries: 10, exits: 4, net: 6 });
  });

  it('sorts newest first', () => {
    const movements = seedMovements(seedProducts()).slice(0, 2);
    movements[1] = { ...movements[1]!, at: '2026-03-01T00:00:00.000Z' };
    expect(sortMovements(movements)[0]?.id).toBe(movements[1]!.id);
  });
});

describe('low stock alerts', () => {
  const alerts = buildLowStockAlerts(seedProducts());

  it('lists out-of-stock products before low ones', () => {
    expect(alerts[0]?.level).toBe('out');
    expect(alerts[0]?.product.sku).toBe('TUE-M8');
  });

  it('only includes products at or under the reorder level', () => {
    expect(alerts.every((alert) => alert.product.onHand <= alert.product.reorderLevel)).toBe(true);
    expect(alerts.some((alert) => alert.product.sku === 'TOR-M6-30')).toBe(false);
  });
});
