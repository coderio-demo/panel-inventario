export type AdjustmentType = 'in' | 'out';

export interface AdjustFormValues {
  type: AdjustmentType;
  quantity: string;
  reason: string;
  operator: string;
}

export function parseQuantity(raw: string): number | null {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return value > 0 ? value : null;
}

export function computeNewOnHand(current: number, type: AdjustmentType, quantity: number): number {
  return type === 'in' ? current + quantity : current - quantity;
}

export function validateAdjustForm(values: AdjustFormValues, current: number): string | null {
  const quantity = parseQuantity(values.quantity);
  if (quantity === null) return 'Ingresa una cantidad entera mayor a cero';
  if (values.type === 'out' && quantity > current) {
    return 'No hay existencias suficientes para esa salida';
  }
  if (values.reason.trim() === '') return 'Indica el motivo del ajuste';
  if (values.operator.trim() === '') return 'Indica quien realiza el ajuste';
  return null;
}
