import express, { type ErrorRequestHandler, type Express } from 'express';
import { createProductsRouter } from './routes/products.js';
import { StockError } from './stock/errors.js';
import type { AdjustDeps } from './stock/adjust.js';

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof StockError) {
    res.status(error.status).json({ code: error.code, message: error.message });
    return;
  }
  console.error(error);
  res.status(500).json({ code: 'INTERNAL', message: 'Error interno del servidor' });
};

export function createApp(deps: AdjustDeps): Express {
  const app = express();
  app.use(express.json());
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok' });
  });
  app.use('/api', createProductsRouter(deps));
  app.use(errorHandler);
  return app;
}
