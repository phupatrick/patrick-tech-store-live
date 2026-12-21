import { decodeHTMLStrict } from 'entities';

export function cleanCatalogText(value) {
  return typeof value === 'string' ? decodeHTMLStrict(value)
    .replace(/\r\n?/g, '\n')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/,(?: *,)+/g, ',')
    .replace(/\](?=[\p{L}\p{N}])/gu, '] ')
    .replace(/\bWebsibe\b/gi, 'Website')
    .replace(/\bAntigrafity\b/gi, 'Antigravity')
    .replace(/\b1 months\b/gi, '1 month')
    .trim() : '';
}

export function isOutOfStock(priceText) {
  return /^(?:hết(?: hàng)?|tạm hết(?: hàng)?|tạm ngưng)[.!]?$/iu.test(cleanCatalogText(priceText));
}

export function cleanCatalogProduct(product) {
  const priceText = cleanCatalogText(product.priceText);
  const description = cleanCatalogText(product.description)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/?[a-z][\w-]*(?:\s[^<>]*)?\/?>/gi, ' ')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => !isOutOfStock(priceText) || !/^(?:[✅✔✓*•\-]\s*)*Tình trạng\s*:\s*Sẵn hàng[.!]?$/iu.test(line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { ...product, title: cleanCatalogText(product.title), description, priceText };
}
