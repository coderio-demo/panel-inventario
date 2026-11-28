import { useCallback, useEffect, useState } from 'react';
import type { Product } from '../../shared/types.js';

export type SearchStatus = 'idle' | 'loading' | 'error';

export interface ProductSearchOptions {
  debounceMs?: number;
  minChars?: number;
}

export function useProductSearch(
  search: (query: string) => Promise<Product[]>,
  options: ProductSearchOptions = {},
) {
  const { debounceMs = 200, minChars = 2 } = options;
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [status, setStatus] = useState<SearchStatus>('idle');

  const run = useCallback(
    async (text: string) => {
      setStatus('loading');
      try {
        const found = await search(text);
        setResults(found);
        setStatus('idle');
      } catch {
        setStatus('error');
      }
    },
    [search],
  );

  const active = query.trim().length >= minChars;

  useEffect(() => {
    if (!active) return;
    const text = query.trim();
    const timer = setTimeout(() => {
      void run(text);
    }, debounceMs);
    return () => clearTimeout(timer);
  }, [active, query, debounceMs, run]);

  return { query, setQuery, results: active ? results : [], status: active ? status : 'idle' };
}
