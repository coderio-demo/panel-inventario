export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  onHand: number;
  reorderLevel: number;
  location: string;
  unit: string;
}

export interface Movement {
  id: string;
  productId: string;
  delta: number;
  balanceAfter: number;
  reason: string;
  operator: string;
  at: string;
}

export interface MovementSummary {
  entries: number;
  exits: number;
  net: number;
}

export interface MovementsResponse {
  movements: Movement[];
  summary: MovementSummary;
}

export type AlertLevel = 'out' | 'low';

export interface StockAlert {
  product: Product;
  level: AlertLevel;
  missing: number;
}

export interface AdjustRequest {
  newOnHand: number;
  reason: string;
  operator: string;
}

export interface AdjustResponse {
  product: Product;
  movement: Movement;
}
