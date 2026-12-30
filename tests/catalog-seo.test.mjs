import test from 'node:test';
import assert from 'node:assert/strict';
import { cleanCatalogText, isOutOfStock, preorderLabel } from '../src/catalog-text.js';
import { productSlug, selectSeoProducts, stripThirdPartyLinks } from '../scripts/build-seo.mjs';

test('cleanCatalogText decodes entities, preserves paragraphs and fixes catalog typos', () => {
  assert.equal(cleanCatalogText('[VIP]Antigrafity &amp;  Websibe,,  1 months\r\nGói'), '[VIP] Antigravity & Website, 1 month\nGói');
});

test('isOutOfStock only matches unavailable price labels', () => {
  for (const label of [' Hết hàng ', 'TẠM HẾT.', 'Tạm ngưng']) assert.equal(isOutOfStock(label), true);
  for (const label of ['', 'Liên hệ', '19.000 ₫', 'Sắp hết']) assert.equal(isOutOfStock(label), false);
});

test('pre-order status uses the confirmed lead time without changing the price', () => {
  const product = { availability: 'preorder', leadTimeHours: 24, priceText: '595.000 đ' };
  assert.equal(preorderLabel(product), 'Đặt trước · Giao trong vòng 24 giờ');
  assert.equal(preorderLabel(product, 'en'), 'Pre-order · Delivery within 24 hours');
  assert.equal(preorderLabel({ ...product, priceText: 'Tạm hết' }), '');
  assert.equal(preorderLabel({ ...product, availability: undefined }), '');
});

test('productSlug is accent-free, disambiguates identical titles and preserves published slugs', () => {
  const product = { id: 'zalo:12345', title: '[Cấp riêng] Đồ họa & Thiết kế' };
  const slug = productSlug(product);
  assert.match(slug, /^cap-rieng-do-hoa-thiet-ke-[a-f\d]{10}$/u);
  assert.equal(productSlug({ ...product, price: 12000 }), slug);
  assert.equal(productSlug({ ...product, title: 'Đổi tên' }, slug), slug);
  assert.notEqual(productSlug({ ...product, id: 'zalo:54321' }), slug);
});

test('stripThirdPartyLinks masks URLs and bare domains without modifying original catalog text', () => {
  const input = 'Mở https://miraiapi.com/usage/#redeem hoặc tinyhost.shop để kích hoạt.\nBảo hành 1 tháng.';
  assert.equal(stripThirdPartyLinks(input),
    'Mở (hướng dẫn kích hoạt gửi kèm đơn hàng) hoặc (hướng dẫn kích hoạt gửi kèm đơn hàng) để kích hoạt.\nBảo hành 1 tháng.');
  assert.equal(stripThirdPartyLinks('Xem https://docs.example.net/a?b=1&amp;c=2'), 'Xem (hướng dẫn kích hoạt gửi kèm đơn hàng)');
  assert.match(input, /tinyhost\.shop/);
});

test('selectSeoProducts excludes social from the SEO catalog only', () => {
  const catalog = [{ id: '1', catalogCategory: 'premium' }, { id: '2', catalogCategory: 'social' }, { id: '3', catalogCategory: 'ai' }];
  assert.deepEqual(selectSeoProducts(catalog).map(({ id }) => id), ['1', '3']);
  assert.equal(catalog.length, 3);
});

test('only fixed prices link to the checkout page, and shop changes win over the catalog', async () => {
  const { applyStorefrontChanges, checkoutUrl, isPayable, splitTitle } = await import('../src/product-price.js');
  const product = { id: 'cat:1', title: '[Cấp riêng] Gói thử', price: 15000, priceText: '15.000 đ' };
  assert.equal(checkoutUrl(product), 'https://telegram-account-shop-reset.vercel.app/mua/?sp=cat%3A1');
  for (const priceText of ['Từ 100.000', 'Liên hệ', 'Tạm hết']) assert.equal(isPayable({ ...product, priceText }), false, priceText);
  assert.equal(isPayable({ ...product, price: null }), false);
  assert.deepEqual(splitTitle(product.title), { tag: 'Cấp riêng', name: 'Gói thử' });
  const changed = applyStorefrontChanges([product, { id: 'cat:2', title: 'Gói hai' }], [
    { section: 'products', id: 'cat:1', content: { price: 9000, priceText: '9.000đ' } },
    { section: 'products', id: 'cat:2', removed: true },
    { section: 'documents', id: 'cat:1', removed: true },
  ]);
  assert.deepEqual(changed.map(({ id, title, price }) => [id, title, price]), [['cat:1', product.title, 9000]]);
});
