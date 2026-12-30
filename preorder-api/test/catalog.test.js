import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createCatalogHandler } from '../lib/catalog.js';

const origin = 'https://patricktechmedia.store';
const google = { uid: 'demo', email_verified: true, firebase: { sign_in_provider: 'google.com' } };
const email = { ...google, firebase: { sign_in_provider: 'password' } };

async function call({ authorization, user, requestOrigin = origin, method = 'GET', upstream } = {}) {
  const result = { headers: {}, fetched: 0 };
  const handler = createCatalogHandler({
    verifyIdentity: async token => {
      assert.equal(token, 'fixture');
      if (!user) throw new Error('Rejected token');
      return user;
    },
    request: async url => {
      result.fetched += 1;
      assert.equal(url, origin + '/catalog.json');
      return upstream || Response.json({ products: [{
        id: '3358199', title: 'Google AI Ultra 20X', price: 595000, availability: 'preorder', leadTimeHours: 24,
        image: 'javascript:alert(1)', images: ['/product.jpg'], rawPrice: 'private'
      }] });
    }
  });
  await handler({ method, headers: { origin: requestOrigin, authorization } }, {
    setHeader(name, value) { result.headers[name] = value; },
    status(status) { result.status = status; return this; },
    end() { return this; },
    json(body) { result.body = body; return this; }
  });
  return result;
}

test('rejects unsigned, invalid or unverified sessions before fetching anything', async () => {
  for (const [authorization, user, status] of [
    [undefined, undefined, 401], ['Bearer invalid', undefined, 401],
    ['Bearer fixture', { ...email, email_verified: false }, 403],
    ['Bearer fixture', { ...google, firebase: { sign_in_provider: 'anonymous' } }, 403]
  ]) {
    const response = await call({ authorization, user });
    assert.equal(response.status, status);
    assert.equal(response.fetched, 0);
  }
});

test('serves the current storefront catalog for verified Google and email sessions', async () => {
  for (const user of [google, email]) {
    const response = await call({ authorization: 'Bearer fixture', user });
    assert.equal(response.status, 200);
    assert.equal(response.headers['Access-Control-Allow-Origin'], origin);
    assert.match(response.headers['Cache-Control'], /no-store/);
    const [product] = response.body.products;
    assert.deepEqual([product.id, product.price, product.availability, product.leadTimeHours],
      ['3358199', 595000, 'preorder', 24]);
    assert.equal(product.image, origin + '/product.jpg');
    assert.equal('rawPrice' in product, false);
  }
});

test('handles allowed preflight, denies other origins and does not cache catalog failures', async () => {
  const preflight = await call({ method: 'OPTIONS' });
  assert.equal(preflight.status, 204);
  assert.equal(preflight.headers['Access-Control-Allow-Headers'], 'Authorization');
  assert.equal((await call({ requestOrigin: 'https://example.com', method: 'OPTIONS' })).status, 403);
  const unavailable = await call({ authorization: 'Bearer fixture', user: email, upstream: new Response(null, { status: 503 }) });
  assert.equal(unavailable.status, 502);
  assert.match(unavailable.headers['Cache-Control'], /no-store/);
});
