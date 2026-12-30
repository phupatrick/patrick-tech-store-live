const website = 'https://patricktechmedia.store';
const source = website + '/catalog.json';

function httpsImage(value) {
  if (!value) return null;
  try {
    const url = new URL(value, website);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch {
    return null;
  }
}

function toProduct(product) {
  return {
    id: String(product.id ?? ''),
    title: String(product.title ?? ''),
    group: String(product.catalogLabelVi || 'Sản phẩm khác'),
    price: Number.isSafeInteger(product.price) && product.price > 0 ? product.price : null,
    priceText: String(product.priceText ?? ''),
    description: String(product.description ?? ''),
    image: httpsImage(product.image) || (Array.isArray(product.images) && product.images.map(httpsImage).find(Boolean)) || null,
    availability: product.availability,
    leadTimeHours: product.leadTimeHours,
  };
}

export function createCatalogHandler({ verifyIdentity, request = fetch, allowedOrigin = website }) {
  return async function catalog(req, res) {
    res.setHeader('Cache-Control', 'private, no-store, max-age=0');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Vary', 'Origin');

    const origin = req.headers.origin;
    if (origin && origin !== allowedOrigin) return res.status(403).end();
    if (origin) {
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Authorization');
    }
    if (req.method === 'OPTIONS') return res.status(204).end();
    if (req.method !== 'GET') {
      res.setHeader('Allow', 'GET, OPTIONS');
      return res.status(405).end();
    }

    const authorization = req.headers.authorization;
    const token = typeof authorization === 'string' && /^Bearer (\S{1,8192})$/.exec(authorization)?.[1];
    if (!token) return res.status(401).json({ error: 'SIGN_IN_REQUIRED' });

    let user;
    try {
      user = await verifyIdentity(token);
    } catch {
      return res.status(401).json({ error: 'SIGN_IN_REQUIRED' });
    }
    if (!user.uid || !user.email_verified || !['password', 'google.com'].includes(user.firebase?.sign_in_provider)) {
      return res.status(403).json({ error: 'VERIFIED_ACCOUNT_REQUIRED' });
    }

    try {
      const upstream = await request(source, { signal: AbortSignal.timeout(8000), redirect: 'error' });
      if (!upstream.ok) throw new Error('Catalog unavailable');
      const payload = await upstream.json();
      if (!Array.isArray(payload.products)) throw new Error('Invalid catalog');
      return res.status(200).json({
        products: payload.products.filter(item => item && item.id && item.title).map(toProduct)
      });
    } catch {
      return res.status(502).json({ error: 'CATALOG_UNAVAILABLE' });
    }
  };
}
