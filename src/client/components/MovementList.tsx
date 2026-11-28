import type { Movement, MovementSummary } from '../../shared/types.js';
import { formatDateTime, formatDelta } from '../format.js';

interface Props {
  movements: Movement[];
  summary: MovementSummary | null;
}

export function MovementList({ movements, summary }: Props) {
  return (
    <section className="movements">
      <h3>Historial de movimientos</h3>
      {summary && (
        <p className="hint">
          Entradas: {summary.entries} - Salidas: {summary.exits} - Neto: {formatDelta(summary.net)}
        </p>
      )}
      <table>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Cambio</th>
            <th>Saldo</th>
            <th>Motivo</th>
            <th>Operario</th>
          </tr>
        </thead>
        <tbody>
          {movements.map((movement) => (
            <tr key={movement.id}>
              <td>{formatDateTime(movement.at)}</td>
              <td className={movement.delta > 0 ? 'in' : 'out'}>{formatDelta(movement.delta)}</td>
              <td>{movement.balanceAfter}</td>
              <td>{movement.reason}</td>
              <td>{movement.operator}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
