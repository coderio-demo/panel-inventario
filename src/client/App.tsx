import { useState } from 'react';
import { httpApi } from './api.js';
import { LowStockPanel } from './components/LowStockPanel.js';
import { ProductDetail } from './components/ProductDetail.js';
import { SearchBox } from './components/SearchBox.js';
import { useLowStock } from './hooks/useLowStock.js';

export function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const { alerts, error, refresh } = useLowStock(httpApi);

  return (
    <div className="layout">
      <header className="top">
        <h1>Panel de inventario</h1>
      </header>
      <main>
        <SearchBox api={httpApi} onSelect={(product) => setSelectedId(product.id)} />
        {selectedId ? (
          <ProductDetail
            key={selectedId}
            api={httpApi}
            productId={selectedId}
            onChanged={() => void refresh()}
          />
        ) : (
          <p className="hint">Busca un producto para ver su ficha y registrar movimientos.</p>
        )}
      </main>
      <LowStockPanel alerts={alerts} error={error} onSelect={(p) => setSelectedId(p.id)} />
    </div>
  );
}
