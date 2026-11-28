import productsData from '../../../data/products.json';
import type { Movement, Product } from '../../shared/types.js';
import { InventoryStore, type LatencyHook } from './store.js';

const SEED_DATE = '2026-01-05T08:00:00.000Z';

export function seedProducts(): Product[] {
  return (productsData as Product[]).map((product) => ({ ...product }));
}

export function seedMovements(products: Product[]): Movement[] {
  return products.map((product, index) => ({
    id: `m${String(index + 1).padStart(5, '0')}`,
    productId: product.id,
    delta: product.onHand,
    balanceAfter: product.onHand,
    reason: 'Inventario inicial',
    operator: 'Sistema',
    at: SEED_DATE,
  }));
}

export function createSeededStore(latency?: LatencyHook): InventoryStore {
  const products = seedProducts();
  return new InventoryStore({ products, movements: seedMovements(products), latency });
}
