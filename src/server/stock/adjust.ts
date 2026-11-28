import type { AdjustRequest, AdjustResponse } from '../../shared/types.js';
import { StockError } from './errors.js';
import type { InventoryStore } from './store.js';

export interface AdjustDeps {
  store: InventoryStore;
  now?: () => Date;
  nextId?: () => string;
}

let counter = 0;
const defaultId = () => `m-${Date.now().toString(36)}-${(counter++).toString(36)}`;

export function validateAdjustRequest(input: Partial<AdjustRequest>): AdjustRequest {
  const { newOnHand, reason, operator } = input;
  if (typeof newOnHand !== 'number' || !Number.isInteger(newOnHand) || newOnHand < 0) {
    throw new StockError('INVALID_QUANTITY', 'La existencia debe ser un entero mayor o igual a cero');
  }
  if (typeof reason !== 'string' || reason.trim() === '') {
    throw new StockError('REASON_REQUIRED', 'Indica el motivo del ajuste');
  }
  if (typeof operator !== 'string' || operator.trim() === '') {
    throw new StockError('OPERATOR_REQUIRED', 'Indica quien realiza el ajuste');
  }
  return { newOnHand, reason: reason.trim(), operator: operator.trim() };
}

export async function adjustStock(
  deps: AdjustDeps,
  productId: string,
  input: Partial<AdjustRequest>,
): Promise<AdjustResponse> {
  const request = validateAdjustRequest(input);
  const { store } = deps;
  const now = deps.now ?? (() => new Date());
  const nextId = deps.nextId ?? defaultId;

  const product = await store.getProduct(productId);
  if (!product) {
    throw new StockError('PRODUCT_NOT_FOUND', `No existe el producto ${productId}`);
  }

  const delta = request.newOnHand - product.onHand;
  if (delta === 0) {
    throw new StockError('NO_CHANGE', 'La existencia indicada ya es la actual');
  }

  const updated = { ...product, onHand: request.newOnHand };
  await store.saveProduct(updated);

  const movement = {
    id: nextId(),
    productId,
    delta,
    balanceAfter: updated.onHand,
    reason: request.reason,
    operator: request.operator,
    at: now().toISOString(),
  };
  await store.appendMovement(movement);

  return { product: updated, movement };
}
