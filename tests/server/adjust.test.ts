import { describe, expect, it } from 'vitest';
import { adjustStock } from '../../src/server/stock/adjust.js';
import { StockError } from '../../src/server/stock/errors.js';
import { createSeededStore } from '../../src/server/stock/seed.js';

const clock = () => new Date('2026-02-01T10:00:00.000Z');

function setup() {
  const store = createSeededStore();
  let n = 0;
  return { store, deps: { store, now: clock, nextId: () => `t${++n}` } };
}

const base = { reason: 'Conteo', operator: 'Marta' };

describe('adjustStock', () => {
  it('updates on-hand and records a movement', async () => {
    const { store, deps } = setup();
    const before = (await store.getProduct('p001'))!;
    const result = await adjustStock(deps, 'p001', { ...base, newOnHand: before.onHand + 30 });
    expect(result.product.onHand).toBe(before.onHand + 30);
    expect(result.movement).toMatchObject({ delta: 30, balanceAfter: before.onHand + 30 });
    expect((await store.getProduct('p001'))!.onHand).toBe(before.onHand + 30);
  });

  it('keeps history and on-hand consistent over sequential adjustments', async () => {
    const { store, deps } = setup();
    const start = (await store.getProduct('p010'))!.onHand;
    await adjustStock(deps, 'p010', { ...base, newOnHand: start + 5 });
    await adjustStock(deps, 'p010', { ...base, newOnHand: start + 2 });
    await adjustStock(deps, 'p010', { ...base, newOnHand: start + 12 });
    const movements = await store.listMovements('p010');
    const total = movements.reduce((sum, movement) => sum + movement.delta, 0);
    expect(total).toBe((await store.getProduct('p010'))!.onHand);
  });

  it('rejects unknown products', async () => {
    const { deps } = setup();
    await expect(adjustStock(deps, 'nope', { ...base, newOnHand: 1 })).rejects.toMatchObject({
      code: 'PRODUCT_NOT_FOUND',
    });
  });

  it('rejects negative or fractional quantities', async () => {
    const { deps } = setup();
    await expect(adjustStock(deps, 'p001', { ...base, newOnHand: -1 })).rejects.toBeInstanceOf(StockError);
    await expect(adjustStock(deps, 'p001', { ...base, newOnHand: 2.5 })).rejects.toMatchObject({
      code: 'INVALID_QUANTITY',
    });
  });

  it('requires a reason and an operator', async () => {
    const { deps } = setup();
    await expect(
      adjustStock(deps, 'p001', { newOnHand: 5, reason: ' ', operator: 'Ana' }),
    ).rejects.toMatchObject({ code: 'REASON_REQUIRED' });
    await expect(
      adjustStock(deps, 'p001', { newOnHand: 5, reason: 'Conteo', operator: '' }),
    ).rejects.toMatchObject({ code: 'OPERATOR_REQUIRED' });
  });

  it('rejects an adjustment that changes nothing', async () => {
    const { store, deps } = setup();
    const current = (await store.getProduct('p001'))!.onHand;
    await expect(adjustStock(deps, 'p001', { ...base, newOnHand: current })).rejects.toMatchObject({
      code: 'NO_CHANGE',
    });
  });
});
