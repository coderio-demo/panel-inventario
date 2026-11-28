import { createApp } from './app.js';
import { createSeededStore } from './stock/seed.js';
import { fixedLatency } from './stock/store.js';

const port = Number(process.env.PORT) || 3001;
const store = createSeededStore(fixedLatency(25));
const app = createApp({ store });

app.listen(port, () => {
  console.log(`API de inventario escuchando en http://localhost:${port}`);
});
