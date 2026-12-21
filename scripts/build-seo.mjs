import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cleanCatalogProduct } from '../src/catalog-text.js';
import { pages, STORE_URL, TELEGRAM_LINK, ZALO_LINK } from '../src/store-metadata.js';

const escapeHtml = (value) => value.replace(/[&<">]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
})[char]);

function catalogSchema(products) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${STORE_URL}/#organization`,
        name: 'Patrick Tech Store',
        url: `${STORE_URL}/`,
        logo: `${STORE_URL}/patrick-tech-media-icon.svg`,
        sameAs: [ZALO_LINK, TELEGRAM_LINK],
      },
      {
        '@type': 'ItemList',
        itemListElement: products.map((source, index) => {
          const product = cleanCatalogProduct(source);
          const price = Number(product.price) || 0;
          return {
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: product.title,
              sku: String(product.id),
              description: product.description || undefined,
              image: product.image || product.images?.[0],
              url: product.path,
              offers: {
                '@type': 'Offer',
                price,
                priceCurrency: 'VND',
                availability: `https://schema.org/${price > 0 ? 'InStock' : 'OutOfStock'}`,
              },
            },
          };
        }),
      },
    ],
  };
}

export async function writeStoreSeo(root, template) {
  const { products } = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
  const schema = JSON.stringify(catalogSchema(products)).replace(/</g, '\\u003c');
  const image = `${STORE_URL}/store-social.png`;
  for (const [route, { title, description, type }] of Object.entries(pages)) {
    const url = STORE_URL + route;
    const head = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:type" content="${type}" />`,
      '<meta property="og:locale" content="vi_VN" />',
      `<meta property="og:image" content="${image}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ];
    if (route === '/') head.push(`<script type="application/ld+json">${schema}</script>`);
    const html = template.replace(/<title>[^<]*<\/title>/, () => head.join('\n    '));
    await writeFile(resolve(root, `.${route}index.html`), html);
  }

  const urls = Object.keys(pages).map((route) => `  <url><loc>${STORE_URL}${route}</loc></url>`);
  await writeFile(resolve(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'));
}
