import { useCallback, useState } from 'react';
import type { Product } from '../../shared/types.js';
import type { InventoryApi } from '../api.js';
import {
  computeNewOnHand,
  parseQuantity,
  validateAdjustForm,
  type AdjustFormValues,
} from '../stock-math.js';

export function useStockAdjust(api: InventoryApi, product: Product, onDone: () => void) {
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = useCallback(
    async (values: AdjustFormValues) => {
      const problem = validateAdjustForm(values, product.onHand);
      if (problem) {
        setError(problem);
        return false;
      }
      const quantity = parseQuantity(values.quantity) ?? 0;
      setSaving(true);
      setError(null);
      try {
        await api.adjustStock(product.id, {
          newOnHand: computeNewOnHand(product.onHand, values.type, quantity),
          reason: values.reason.trim(),
          operator: values.operator.trim(),
        });
        onDone();
        return true;
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : 'No se pudo guardar el ajuste');
        return false;
      } finally {
        setSaving(false);
      }
    },
    [api, product, onDone],
  );

  return { submit, saving, error };
}
