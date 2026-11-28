import type { InventoryApi } from '../api.js';
import { useProduct } from '../hooks/useProduct.js';
import { AdjustForm } from './AdjustForm.js';
import { MovementList } from './MovementList.js';

interface Props {
  api: InventoryApi;
  productId: string;
  onChanged: () => void;
}

export function ProductDetail({ api, productId, onChanged }: Props) {
  const { product, movements, summary, loading, error, reload } = useProduct(api, productId);

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p className="hint">{loading ? 'Cargando producto...' : ''}</p>;

  return (
    <article className="detail">
      <header>
        <h2>{product.name}</h2>
        <p className="hint">
          {product.sku} - {product.category} - Ubicacion {product.location}
        </p>
      </header>
      <dl className="facts">
        <div>
          <dt>Existencias</dt>
          <dd data-testid="on-hand">
            {product.onHand} {product.unit}
          </dd>
        </div>
        <div>
          <dt>Punto de reposicion</dt>
          <dd>{product.reorderLevel}</dd>
        </div>
      </dl>
      <AdjustForm
        api={api}
        product={product}
        onAdjusted={() => {
          void reload();
          onChanged();
        }}
      />
      <MovementList movements={movements} summary={summary} />
    </article>
  );
}
