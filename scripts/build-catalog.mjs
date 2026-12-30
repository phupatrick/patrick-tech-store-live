// Fetch Zalo catalog products at build time and write a static catalog.json.
// GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
import { readFile, writeFile } from 'node:fs/promises';
import { getCatalogProducts } from '../api/_lib/zalo.js';
import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';
import { applyStorefrontChanges } from '../src/product-price.js';

const OUT = process.argv[2] || new URL('../public/catalog.json', import.meta.url);

function duration(text) {
  const match = text.replace(/\*/g, '').split(/bảo hành/i)[0].match(/(\d+)\s*(ngày|tuần|tháng|năm)(?![\p{L}\p{N}])/iu);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const normalized = { ngày: `${amount}d`, tuần: `${amount * 7}d`, tháng: `${amount}m`, năm: `${amount * 12}m` };
  return { amount: normalized[unit], label: `${amount} ${unit}` };
}

function dollars(text) {
  return [...text.matchAll(/(?:US\$|\$)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:\$|USD\b)/gi)]
    .map((match) => Number((match[1] || match[2]).replace(',', '.')));
}

function warnCatalogDifferences(product) {
  const title = cleanCatalogText(product.title);
  const lines = cleanCatalogText(product.description).split('\n').map((line) => line.trim()).filter(Boolean);
  const prefix = `[${product.id}] ${title}`;
  const expected = duration(title);
  const seen = new Set();
  if (expected) {
    const candidates = lines.filter((line) => /^\W{0,8}Thời hạn(?: sử dụng)?\s*(?:\*+)?\s*:?/iu.test(line));
    const lead = lines[0];
    if (lead && lead === lead.toUpperCase() && /\p{Lu}/u.test(lead)) candidates.unshift(lead);
    for (const line of candidates) {
      const actual = duration(line);
      if (actual && actual.amount !== expected.amount && !seen.has(actual.amount)) {
        seen.add(actual.amount);
        console.warn(`Cảnh báo thời hạn ${prefix} | ${expected.label} ≠ ${actual.label} | ${line}`);
      }
    }
  }
  const titleDollars = dollars(title);
  const descriptionDollars = lines.flatMap(dollars);
  if (titleDollars.length === 1 && descriptionDollars.length && !descriptionDollars.includes(titleDollars[0])) {
    const evidence = lines.find((line) => dollars(line).length);
    console.warn(`Cảnh báo USD ${prefix} | ${titleDollars[0]} USD ≠ ${[...new Set(descriptionDollars)].join('/')} USD | ${evidence}`);
  }
  if (/bảo hành\s+\d+\s+ngày/iu.test(title)) {
    const mismatch = lines.find((line) => /bảo hành\s+full/iu.test(line));
    if (mismatch) console.warn(`Cảnh báo bảo hành ${prefix} | ${mismatch}`);
  }
}

// Prices and removals from /quanly/ go into the static pages too. The browser still applies the newest ones.
async function storefrontChanges() {
  try {
    const response = await fetch('https://telegram-ticket-system.vercel.app/api/store-admin?public=1', { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return (await response.json()).changes;
  } catch (error) {
    console.warn('Chưa đọc được thay đổi từ trang quản lý:', error?.message || error);
    return [];
  }
}

try {
  const data = await getCatalogProducts();
  if (data.errors.length) {
    throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
  }
  const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
  const products = applyStorefrontChanges(data.products.map((product) => {
    warnCatalogDifferences(product);
    const override = overrides[product.id];
    return cleanCatalogProduct({
      ...product,
      title: override?.title ?? product.title,
      description: override?.description ?? product.description,
      availability: override?.availability ?? product.availability,
      leadTimeHours: override?.leadTimeHours ?? product.leadTimeHours,
    });
  }), await storefrontChanges()).map(cleanCatalogProduct);
  const payload = {
    source: data.source,
    catalogName: data.catalogName,
    catalogs: data.catalogs,
    errors: data.errors,
    total: products.length,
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
