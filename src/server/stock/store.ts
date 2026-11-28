import type { Movement, Product } from '../../shared/types.js';

export type StoreOperation = 'read' | 'write';
export type LatencyHook = (operation: StoreOperation) => Promise<void>;

export interface StoreOptions {
  products?: Product[];
  movements?: Movement[];
  latency?: LatencyHook;
}

const immediate: LatencyHook = () => Promise.resolve();

export function fixedLatency(ms: number): LatencyHook {
  return () => new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * In-memory storage that mimics an asynchronous warehouse database.
 * Every call goes through the latency hook so tests can control timing.
 */
export class InventoryStore {
  private readonly products = new Map<string, Product>();
  private readonly movements: Movement[] = [];
  private readonly latency: LatencyHook;

  constructor(options: StoreOptions = {}) {
    this.latency = options.latency ?? immediate;
    for (const product of options.products ?? []) {
      this.products.set(product.id, { ...product });
    }
    for (const movement of options.movements ?? []) {
      this.movements.push({ ...movement });
    }
  }

  async getProduct(id: string): Promise<Product | undefined> {
    await this.latency('read');
    const found = this.products.get(id);
    return found ? { ...found } : undefined;
  }

  async listProducts(): Promise<Product[]> {
    await this.latency('read');
    return [...this.products.values()].map((product) => ({ ...product }));
  }

  async saveProduct(product: Product): Promise<void> {
    await this.latency('write');
    this.products.set(product.id, { ...product });
  }

  async appendMovement(movement: Movement): Promise<void> {
    await this.latency('write');
    this.movements.push({ ...movement });
  }

  async listMovements(productId: string): Promise<Movement[]> {
    await this.latency('read');
    return this.movements
      .filter((movement) => movement.productId === productId)
      .map((movement) => ({ ...movement }));
  }

  async countMovements(): Promise<number> {
    await this.latency('read');
    return this.movements.length;
  }
}
