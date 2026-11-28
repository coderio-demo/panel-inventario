import { describe, expect, it } from 'vitest';
import {
  computeNewOnHand,
  parseQuantity,
  validateAdjustForm,
} from '../../src/client/stock-math.js';

const form = { type: 'out' as const, quantity: '3', reason: 'Pedido 120', operator: 'Ana' };

describe('stock math', () => {
  it('parses positive integers only', () => {
    expect(parseQuantity(' 12 ')).toBe(12);
    expect(parseQuantity('0')).toBeNull();
    expect(parseQuantity('2.5')).toBeNull();
    expect(parseQuantity('abc')).toBeNull();
  });

  it('computes the resulting on-hand', () => {
    expect(computeNewOnHand(10, 'in', 5)).toBe(15);
    expect(computeNewOnHand(10, 'out', 4)).toBe(6);
  });

  it('validates the form', () => {
    expect(validateAdjustForm(form, 10)).toBeNull();
    expect(validateAdjustForm({ ...form, quantity: '11' }, 10)).toMatch(/suficientes/);
    expect(validateAdjustForm({ ...form, reason: '' }, 10)).toMatch(/motivo/);
  });
});
