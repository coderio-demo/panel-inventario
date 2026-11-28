import type { Product } from '../../shared/types.js';

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

function scoreProduct(product: Product, tokens: string[]): number {
  const name = normalizeText(product.name);
  const sku = normalizeText(product.sku);
  const words = name.split(/\s+/);
  let total = 0;
  for (const token of tokens) {
    if (name.startsWith(token)) total += 4;
    else if (sku.startsWith(token)) total += 4;
    else if (words.some((word) => word.startsWith(token))) total += 3;
    else if (name.includes(token) || sku.includes(token)) total += 1;
    else return 0;
  }
  return total;
}

export function searchProducts(products: Product[], query: string, limit = 8): Product[] {
  const tokens = normalizeText(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];
  return products
    .map((product) => ({ product, score: scoreProduct(product, tokens) }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name, 'es'))
    .slice(0, limit)
    .map((entry) => entry.product);
}
