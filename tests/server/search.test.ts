import { describe, expect, it } from 'vitest';
import { normalizeText, searchProducts } from '../../src/server/stock/search.js';
import { seedProducts } from '../../src/server/stock/seed.js';

const products = seedProducts();

describe('searchProducts', () => {
  it('normalizes accents and case', () => {
    expect(normalizeText('  Tornillería ')).toBe('tornilleria');
  });

  it('returns nothing for an empty query', () => {
    expect(searchProducts(products, '   ')).toEqual([]);
  });

  it('ranks name prefixes first', () => {
    const results = searchProducts(products, 'tornillo');
    expect(results.length).toBeGreaterThan(2);
    expect(results.every((product) => product.name.toLowerCase().startsWith('tornillo'))).toBe(true);
  });

  it('matches by sku and respects the limit', () => {
    expect(searchProducts(products, 'TUE-M8')[0]?.sku).toBe('TUE-M8');
    expect(searchProducts(products, 'm', 3)).toHaveLength(3);
  });

  it('requires every token to match', () => {
    const results = searchProducts(products, 'tornillo m8');
    expect(results.map((product) => product.sku)).toEqual(['TOR-M8-40']);
  });
});
