import type { AddressInfo } from 'node:net';
import type { Server } from 'node:http';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../../src/server/app.js';
import { createSeededStore } from '../../src/server/stock/seed.js';

let server: Server;
let base: string;

beforeEach(async () => {
  const app = createApp({ store: createSeededStore() });
  server = await new Promise<Server>((resolve) => {
    const started = app.listen(0, () => resolve(started));
  });
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;
});

afterEach(async () => {
  await new Promise((resolve) => server.close(resolve));
});

describe('inventory API', () => {
  it('searches products', async () => {
    const response = await fetch(`${base}/products?q=martillo`);
    const body = (await response.json()) as { results: { sku: string }[] };
    expect(response.status).toBe(200);
    expect(body.results[0]?.sku).toBe('MAR-UNI');
  });

  it('adjusts stock and exposes the movement', async () => {
    const post = await fetch(`${base}/products/p012/adjustments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newOnHand: 20, reason: 'Reposicion', operator: 'Luis' }),
    });
    expect(post.status).toBe(201);
    const history = (await (await fetch(`${base}/products/p012/movements`)).json()) as {
      movements: { delta: number }[];
    };
    expect(history.movements[0]?.delta).toBe(11);
    expect(history.movements).toHaveLength(2);
  });

  it('validates the adjustment payload', async () => {
    const response = await fetch(`${base}/products/p012/adjustments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newOnHand: 'mucho', reason: 'x', operator: 'y' }),
    });
    expect(response.status).toBe(400);
  });

  it('lists low stock alerts', async () => {
    const body = (await (await fetch(`${base}/alerts/low-stock`)).json()) as { alerts: unknown[] };
    expect(body.alerts.length).toBeGreaterThan(3);
  });
});
