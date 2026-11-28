import type { AlertLevel } from '../shared/types.js';

export function formatDelta(delta: number): string {
  return delta > 0 ? `+${delta}` : String(delta);
}

export function formatDateTime(iso: string): string {
  const date = new Date(iso);
  return new Intl.DateTimeFormat('es', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'UTC',
  }).format(date);
}

export function alertLabel(level: AlertLevel): string {
  return level === 'out' ? 'Agotado' : 'Stock bajo';
}
