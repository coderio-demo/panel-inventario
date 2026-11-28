import { useState } from 'react';
import type { Product } from '../../shared/types.js';
import type { InventoryApi } from '../api.js';
import { useStockAdjust } from '../hooks/useStockAdjust.js';
import type { AdjustFormValues } from '../stock-math.js';

interface Props {
  api: InventoryApi;
  product: Product;
  onAdjusted: () => void;
}

const initial: AdjustFormValues = { type: 'in', quantity: '', reason: '', operator: '' };

export function AdjustForm({ api, product, onAdjusted }: Props) {
  const [values, setValues] = useState<AdjustFormValues>(initial);
  const { submit, saving, error } = useStockAdjust(api, product, onAdjusted);

  const update = <K extends keyof AdjustFormValues>(key: K, value: AdjustFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      className="adjust"
      onSubmit={async (event) => {
        event.preventDefault();
        const ok = await submit(values);
        if (ok) setValues((prev) => ({ ...initial, operator: prev.operator }));
      }}
    >
      <h3>Ajustar existencias</h3>
      <div className="row">
        <label>
          Tipo de movimiento
          <select value={values.type} onChange={(e) => update('type', e.target.value as 'in' | 'out')}>
            <option value="in">Entrada</option>
            <option value="out">Salida</option>
          </select>
        </label>
        <label>
          Cantidad ({product.unit})
          <input
            inputMode="numeric"
            value={values.quantity}
            onChange={(e) => update('quantity', e.target.value)}
          />
        </label>
      </div>
      <label>
        Motivo
        <input value={values.reason} onChange={(e) => update('reason', e.target.value)} />
      </label>
      <label>
        Operario
        <input value={values.operator} onChange={(e) => update('operator', e.target.value)} />
      </label>
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={saving}>
        {saving ? 'Guardando...' : 'Registrar ajuste'}
      </button>
    </form>
  );
}
