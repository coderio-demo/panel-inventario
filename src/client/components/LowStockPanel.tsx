import type { Product, StockAlert } from '../../shared/types.js';
import { alertLabel } from '../format.js';

interface Props {
  alerts: StockAlert[];
  error: boolean;
  onSelect: (product: Product) => void;
}

export function LowStockPanel({ alerts, error, onSelect }: Props) {
  return (
    <aside className="alerts">
      <h2>Alertas de stock bajo</h2>
      {error && <p className="error">No se pudieron cargar las alertas.</p>}
      {!error && alerts.length === 0 && <p className="hint">Sin alertas por ahora.</p>}
      <ul>
        {alerts.map((alert) => (
          <li key={alert.product.id}>
            <button type="button" onClick={() => onSelect(alert.product)}>
              <span className={`badge ${alert.level}`}>{alertLabel(alert.level)}</span>
              <strong>{alert.product.name}</strong>
              <span>
                {alert.product.onHand} de {alert.product.reorderLevel} {alert.product.unit}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
