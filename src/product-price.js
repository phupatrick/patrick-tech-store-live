import { isOutOfStock } from './catalog-text.js';

export const CHECKOUT_URL = 'https://telegram-account-shop-reset.vercel.app/mua/';

// "Từ 100.000" is a starting price: the shop has to quote before anyone pays.
export function isStartingPrice(product) {
  return /^\s*(?:từ|from)(?!\p{L})/iu.test(product?.priceText ?? '');
}

export function isPayable(product) {
  return Number.isSafeInteger(product?.price) && product.price > 0 && !isStartingPrice(product) &&
    product.priceMode !== 'contact' && !/liên hệ|contact/iu.test(product.priceText ?? '') && !isOutOfStock(product.priceText);
}

export function checkoutUrl(product) {
  return isPayable(product) ? `${CHECKOUT_URL}?sp=${encodeURIComponent(product.id)}` : null;
}

export function splitTitle(title) {
  const match = /^\[([^\]]{1,40})\]\s*(.+)$/su.exec(title ?? '');
  return match ? { tag: match[1], name: match[2] } : { tag: '', name: title ?? '' };
}

// Prices, additions and removals made in /quanly/ win over the Zalo catalog.
export function applyStorefrontChanges(products, changes) {
  const items = new Map(products.map((product) => [String(product.id), product]));
  for (const { section, id, content, removed } of Array.isArray(changes) ? changes : []) {
    if (section !== 'products') continue;
    if (removed) items.delete(String(id));
    else items.set(String(id), { ...items.get(String(id)), ...content, id: String(id) });
  }
  return [...items.values()].filter((product) => product.title);
}
