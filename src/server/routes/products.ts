import { Router, type NextFunction, type Request, type Response } from 'express';
import type { AdjustDeps } from '../stock/adjust.js';
import { adjustStock } from '../stock/adjust.js';
import { buildLowStockAlerts } from '../stock/alerts.js';
import { StockError } from '../stock/errors.js';
import { sortMovements, summarizeMovements } from '../stock/history.js';
import { searchProducts } from '../stock/search.js';

type Handler = (req: Request, res: Response) => Promise<void>;

function wrap(handler: Handler) {
  return (req: Request, res: Response, next: NextFunction) => {
    handler(req, res).catch(next);
  };
}

export function createProductsRouter(deps: AdjustDeps): Router {
  const { store } = deps;
  const router = Router();

  router.get(
    '/products',
    wrap(async (req, res) => {
      const query = typeof req.query.q === 'string' ? req.query.q : '';
      const limit = Math.min(Number(req.query.limit) || 8, 50);
      const products = await store.listProducts();
      res.json({ results: searchProducts(products, query, limit) });
    }),
  );

  router.get(
    '/products/:id',
    wrap(async (req, res) => {
      const id = String(req.params.id);
      const product = await store.getProduct(id);
      if (!product) throw new StockError('PRODUCT_NOT_FOUND', `No existe el producto ${id}`);
      res.json(product);
    }),
  );

  router.get(
    '/products/:id/movements',
    wrap(async (req, res) => {
      const id = String(req.params.id);
      const product = await store.getProduct(id);
      if (!product) throw new StockError('PRODUCT_NOT_FOUND', `No existe el producto ${id}`);
      const movements = sortMovements(await store.listMovements(id));
      res.json({ movements, summary: summarizeMovements(movements) });
    }),
  );

  router.post(
    '/products/:id/adjustments',
    wrap(async (req, res) => {
      const result = await adjustStock(deps, String(req.params.id), req.body ?? {});
      res.status(201).json(result);
    }),
  );

  router.get(
    '/alerts/low-stock',
    wrap(async (_req, res) => {
      const products = await store.listProducts();
      res.json({ alerts: buildLowStockAlerts(products) });
    }),
  );

  return router;
}
