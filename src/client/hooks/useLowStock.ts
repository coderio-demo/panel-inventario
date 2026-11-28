import { useCallback, useEffect, useState } from 'react';
import type { StockAlert } from '../../shared/types.js';
import type { InventoryApi } from '../api.js';

export function useLowStock(api: InventoryApi) {
  const [alerts, setAlerts] = useState<StockAlert[]>([]);
  const [error, setError] = useState(false);

  const refresh = useCallback(async () => {
    try {
      setAlerts(await api.getLowStock());
      setError(false);
    } catch {
      setError(true);
    }
  }, [api]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { alerts, error, refresh };
}
