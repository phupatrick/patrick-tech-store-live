// Fetch Zalo catalog products at build time and write a static catalog.json.
// GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
import { readFile, writeFile } from 'node:fs/promises';
import { getCatalogProducts } from '../api/_lib/zalo.js';
import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';

const OUT = new URL('../public/catalog.json', import.meta.url);

try {
  const data = await getCatalogProducts();
  if (data.errors.length) {
    throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
  }
  const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
  const products = data.products.map((product) => {
    const sourceTitle = cleanCatalogText(product.title);
    const sourceDescription = cleanCatalogText(product.description);
    if (/bảo hành\s+\d+\s+ngày/iu.test(sourceTitle)) {
      const mismatch = sourceDescription.split('\n').find((line) => /bảo hành\s+full/iu.test(line));
      if (mismatch) console.warn(`Cảnh báo bảo hành [${product.id}] ${sourceTitle} | ${mismatch.trim()}`);
    }
    const override = overrides[product.id];
    return cleanCatalogProduct({
      ...product,
      title: override?.title ?? product.title,
      description: override?.description ?? product.description,
    });
  });
  const payload = {
    source: data.source,
    catalogName: data.catalogName,
    catalogs: data.catalogs,
    errors: data.errors,
    total: data.total,
    syncedAt: data.syncedAt,
    products,
  };
  await writeFile(OUT, JSON.stringify(payload), 'utf8');
  console.log(`catalog.json written: ${payload.total} products, ${payload.errors.length} catalog errors`);
} catch (error) {
  // Keep the last successful GitHub Pages deployment when Zalo is unavailable.
  console.error('catalog build failed:', error?.message || error);
  process.exitCode = 1;
}
