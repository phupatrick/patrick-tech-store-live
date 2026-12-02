// Fetch Zalo catalog products at build time and write a static catalog.json.
// GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
import { writeFile } from 'node:fs/promises';
import { getCatalogProducts } from '../api/_lib/zalo.js';

const OUT = new URL('../public/catalog.json', import.meta.url);

try {
  const data = await getCatalogProducts();
  if (data.errors.length) {
    throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
  }
  const payload = {
    source: data.source,
    catalogName: data.catalogName,
    catalogs: data.catalogs,
    errors: data.errors,
    total: data.total,
    syncedAt: data.syncedAt,
    products: data.products,
  };
  await writeFile(OUT, JSON.stringify(payload), 'utf8');
  console.log(`catalog.json written: ${payload.total} products, ${payload.errors.length} catalog errors`);
} catch (error) {
  // Keep the last successful GitHub Pages deployment when Zalo is unavailable.
  console.error('catalog build failed:', error?.message || error);
  process.exitCode = 1;
}
