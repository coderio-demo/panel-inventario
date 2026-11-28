import { useState } from 'react';
import type { Product } from '../../shared/types.js';
import type { InventoryApi } from '../api.js';
import { useProductSearch } from '../hooks/useProductSearch.js';

interface Props {
  api: InventoryApi;
  onSelect: (product: Product) => void;
}

export function SearchBox({ api, onSelect }: Props) {
  const { query, setQuery, results, status } = useProductSearch(api.searchProducts);
  const [highlight, setHighlight] = useState(0);
  const [open, setOpen] = useState(false);

  const choose = (product: Product) => {
    setOpen(false);
    setQuery(product.name);
    onSelect(product);
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((current) => Math.min(current + 1, results.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((current) => Math.max(current - 1, 0));
    } else if (event.key === 'Enter') {
      const selected = results[highlight];
      if (selected) choose(selected);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div className="search">
      <label htmlFor="product-search">Buscar producto</label>
      <input
        id="product-search"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls="product-suggestions"
        autoComplete="off"
        placeholder="Nombre o codigo, por ejemplo tornillo"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setHighlight(0);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
      />
      {status === 'loading' && <p className="hint">Buscando...</p>}
      {status === 'error' && <p className="error">No se pudo buscar. Intenta de nuevo.</p>}
      {open && results.length > 0 && (
        <ul id="product-suggestions" role="listbox" className="suggestions">
          {results.map((product, index) => (
            <li
              key={product.id}
              role="option"
              aria-selected={index === highlight}
              className={index === highlight ? 'active' : undefined}
              onMouseDown={() => choose(product)}
            >
              <strong>{product.name}</strong>
              <span>
                {product.sku} - {product.onHand} {product.unit}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
