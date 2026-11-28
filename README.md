# Panel de inventario

Aplicacion web para el equipo de un almacen: permite buscar productos con autocompletado, consultar su
ficha, registrar entradas y salidas de existencias, revisar el historial de movimientos y ver las alertas
de stock bajo. API con Express y interfaz con React y Vite, todo en TypeScript. Los datos viven en memoria
y se cargan desde `data/products.json` al iniciar; no requiere base de datos.

## Requisitos

- Node 22 o superior y npm.

## Puesta en marcha

```bash
npm ci
npm run dev
```

La interfaz queda en http://localhost:5173 y la API en http://localhost:3001 (la interfaz redirige `/api`
a la API). Para levantar solo la API: `npm start`.

## Scripts

| Script | Descripcion |
|---|---|
| `npm run dev` | API y interfaz en modo desarrollo |
| `npm start` | Solo la API |
| `npm run lint` | ESLint |
| `npm test` | Pruebas con Vitest |
| `npm run build` | Revision de tipos y compilacion de la interfaz |

## API

- `GET /api/products?q=texto&limit=8` busca productos.
- `GET /api/products/:id` ficha de un producto.
- `GET /api/products/:id/movements` historial y resumen de movimientos.
- `POST /api/products/:id/adjustments` registra un ajuste de existencias.
- `GET /api/alerts/low-stock` productos agotados o bajo su punto de reposicion.

## Estructura

```
data/                    productos semilla
src/shared/              tipos compartidos
src/server/              API Express
  stock/                 logica de dominio: busqueda, ajustes, historial, alertas, almacen en memoria
  routes/                rutas HTTP
src/client/              interfaz React
  hooks/                 busqueda, ficha, ajuste y alertas
  components/            componentes de la pantalla
tests/                   pruebas de servidor y cliente
```
