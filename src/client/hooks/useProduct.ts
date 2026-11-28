import { useCallback, useEffect, useState } from 'react';
import type { Movement, MovementSummary, Product } from '../../shared/types.js';
import type { InventoryApi } from '../api.js';

interface ProductState {
  product: Product | null;
  movements: Movement[];
  summary: MovementSummary | null;
  loading: boolean;
  error: string | null;
}

const empty: ProductState = {
  product: null,
  movements: [],
  summary: null,
  loading: false,
  error: null,
};

export function useProduct(api: InventoryApi, productId: string | null) {
  const [state, setState] = useState<ProductState>(empty);

  const load = useCallback(
    async (id: string) => {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      try {
        const [product, history] = await Promise.all([api.getProduct(id), api.getMovements(id)]);
        setState({
          product,
          movements: history.movements,
          summary: history.summary,
          loading: false,
          error: null,
        });
      } catch (error) {
        const message = error instanceof Error ? error.message : 'Error desconocido';
        setState({ ...empty, error: message });
      }
    },
    [api],
  );

  useEffect(() => {
    if (productId) void load(productId);
  }, [productId, load]);

  const reload = useCallback(() => {
    if (productId) return load(productId);
    return Promise.resolve();
  }, [productId, load]);

  return { ...(productId ? state : empty), reload };
}
