// @vitest-environment jsdom
import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useProductSearch } from '../../src/client/hooks/useProductSearch.js';
import { seedProducts } from '../../src/server/stock/seed.js';

const products = seedProducts();

describe('useProductSearch', () => {
  it('does not search below the minimum length', async () => {
    const search = vi.fn().mockResolvedValue([]);
    const { result } = renderHook(() => useProductSearch(search, { debounceMs: 0 }));
    act(() => result.current.setQuery('t'));
    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(search).not.toHaveBeenCalled();
    expect(result.current.results).toEqual([]);
  });

  it('loads results after the debounce', async () => {
    const search = vi.fn().mockResolvedValue(products.slice(0, 2));
    const { result } = renderHook(() => useProductSearch(search, { debounceMs: 0 }));
    act(() => result.current.setQuery('torn'));
    await waitFor(() => expect(result.current.results).toHaveLength(2));
    expect(search).toHaveBeenCalledWith('torn');
    expect(result.current.status).toBe('idle');
  });

  it('reports an error status when the search fails', async () => {
    const search = vi.fn().mockRejectedValue(new Error('boom'));
    const { result } = renderHook(() => useProductSearch(search, { debounceMs: 0 }));
    act(() => result.current.setQuery('torn'));
    await waitFor(() => expect(result.current.status).toBe('error'));
  });
});
