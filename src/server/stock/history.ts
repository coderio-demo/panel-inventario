import type { Movement, MovementSummary } from '../../shared/types.js';

export function sortMovements(movements: Movement[]): Movement[] {
  return [...movements].sort((a, b) => {
    if (a.at !== b.at) return a.at < b.at ? 1 : -1;
    return a.id < b.id ? 1 : -1;
  });
}

export function summarizeMovements(movements: Movement[]): MovementSummary {
  let entries = 0;
  let exits = 0;
  for (const movement of movements) {
    if (movement.delta > 0) entries += movement.delta;
    else exits += -movement.delta;
  }
  return { entries, exits, net: entries - exits };
}
