import type {
  AdjustRequest,
  AdjustResponse,
  MovementsResponse,
  Product,
  StockAlert,
} from '../shared/types.js';

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export interface InventoryApi {
  searchProducts(query: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product>;
  getMovements(id: string): Promise<MovementsResponse>;
  adjustStock(id: string, request: AdjustRequest): Promise<AdjustResponse>;
  getLowStock(): Promise<StockAlert[]>;
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...init?.headers },
  });
  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;
  if (!response.ok) {
    throw new ApiError(
      response.status,
      String(body.code ?? 'UNKNOWN'),
      String(body.message ?? 'No se pudo completar la solicitud'),
    );
  }
  return body as T;
}

export const httpApi: InventoryApi = {
  async searchProducts(query) {
    const data = await request<{ results: Product[] }>(
      `/api/products?q=${encodeURIComponent(query)}&limit=8`,
    );
    return data.results;
  },
  getProduct(id) {
    return request<Product>(`/api/products/${encodeURIComponent(id)}`);
  },
  getMovements(id) {
    return request<MovementsResponse>(`/api/products/${encodeURIComponent(id)}/movements`);
  },
  adjustStock(id, body) {
    return request<AdjustResponse>(`/api/products/${encodeURIComponent(id)}/adjustments`, {
      method: 'POST',
      body: JSON.stringify(body),
    });
  },
  async getLowStock() {
    const data = await request<{ alerts: StockAlert[] }>('/api/alerts/low-stock');
    return data.alerts;
  },
};
