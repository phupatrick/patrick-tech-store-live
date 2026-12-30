import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { cleanCatalogProduct, cleanCatalogText, isOutOfStock, preorderLabel } from '../src/catalog-text.js';
import { checkoutUrl, isStartingPrice } from '../src/product-price.js';
import {
  BRAND_NOTE, categories, googleFormUrl, MEDIA_URL, pages, SOCIAL_PROFILES,
  STORE_LOGO, STORE_URL, TELEGRAM_LINK, ZALO_LINK,
} from '../src/store-metadata.js';

const name = 'Patrick Tech Store';
const socialImage = STORE_URL + '/store-social.png';
const organizationId = STORE_URL + '/#organization';
const schemaUrl = 'https://schema.org';
const activationNote = '(hướng dẫn kích hoạt gửi kèm đơn hàng)';
const categoryPath = (category) => '/danh-muc/' + category.slug + '/';
const productPath = (slug) => '/san-pham/' + slug + '/';
const escapeHtml = (value) => String(value).replace(/[&<">]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
})[char]);

export function stripThirdPartyLinks(text) {
  return cleanCatalogText(text).replace(
    /(?:https?:\/\/|ftp:\/\/|\/\/)[^\s<>"')\]}]+|(?<![\p{L}\p{N}_.-])(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}(?![a-z\d-])(?::\d+)?(?:[/?#][^\s<>"')\]}]*)?/giu,
    activationNote,
  ).replace(/\)(?:\s+\(hướng dẫn kích hoạt gửi kèm đơn hàng\))+/g, ')');
}

export function productSlug(product, previous) {
  if (typeof previous === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(previous)) return previous;
  const title = cleanCatalogText(product.title).toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 75).replace(/-+$/g, '');
  const idSuffix = createHash('sha256').update(String(product.id)).digest('hex').slice(0, 10);
  return (title || 'san-pham') + '-' + idSuffix;
}

export function selectSeoProducts(products) {
  return products.filter((product) => product.catalogCategory !== 'social');
}

function excerpt(text, limit) {
  if (text.length <= limit) return text;
  const prefix = text.slice(0, limit - 1);
  const boundary = prefix.lastIndexOf(' ');
  return (boundary >= limit - 15 ? prefix.slice(0, boundary) : prefix).trimEnd() + '…';
}

function metaSummary(primary, secondary) {
  const plain = primary.replace(/[*#_]+/g, '').replace(/\s+/g, ' ').trim();
  const summary = plain.length >= 140 ? plain : [plain, secondary].filter(Boolean).join(' ');
  const padded = summary.length >= 140 ? summary
    : summary + ' Liên hệ Patrick Tech để xác nhận giá, tình trạng, cách bàn giao và chính sách hỗ trợ áp dụng cho sản phẩm.';
  const result = excerpt(padded, 160);
  return result.length >= 140 ? result : excerpt(padded + ' Xem thêm thông tin tại Patrick Tech Store.', 160);
}

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name,
  alternateName: ['Patrick Tech', 'Patrick Tech Co.'],
  url: STORE_URL + '/',
  logo: STORE_URL + STORE_LOGO,
  founder: { '@type': 'Person', name: 'Nguyễn Hoàng Phú' },
  foundingDate: '2020',
  contactPoint: [ZALO_LINK, TELEGRAM_LINK].map((url) => ({
    '@type': 'ContactPoint', contactType: 'customer support', telephone: '+84933684560', availableLanguage: 'vi', url,
  })),
  sameAs: [MEDIA_URL, ZALO_LINK, TELEGRAM_LINK, ...SOCIAL_PROFILES],
};

const website = {
  '@type': 'WebSite', '@id': STORE_URL + '/#website', name, url: STORE_URL + '/',
  publisher: { '@id': organizationId }, inLanguage: 'vi',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: STORE_URL + '/?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
};

const brand = `<p>${escapeHtml(BRAND_NOTE)} · <a href="${MEDIA_URL}">patricktechmedia.com</a></p>`;
const faq = [
  ['Đặt hàng như thế nào?', 'Chọn gói rồi bấm Mua ngay, nhập số Zalo nhận hàng và thanh toán qua PayOS. Với gói cần báo giá hoặc bạn muốn hỏi tình trạng hàng trước, hãy nhắn Zalo hoặc Telegram.'],
  ['Cửa hàng nhận thanh toán bằng tiền gì?', 'Thanh toán bằng VNĐ. Giá USD ở giao diện tiếng Anh là quy đổi tham khảo. Trang thanh toán hiện tổng tiền VNĐ trước khi bạn chuyển khoản.'],
  ['Tôi nhận sản phẩm sau bao lâu?', 'Thời gian bàn giao tùy sản phẩm, tình trạng hàng và bước kích hoạt cần thực hiện. Hỏi cửa hàng về thời gian dự kiến trước khi thanh toán nếu bạn cần dùng gấp.'],
  ['Bảo hành là gì và gửi yêu cầu ở đâu?', 'Bảo hành là hỗ trợ theo điều kiện ghi cho gói đã mua. Mở trang Bảo hành để gửi biểu mẫu bảo hành. Biểu mẫu yêu cầu đăng nhập Google. Chuẩn bị thông tin đơn mua và mô tả sự cố.'],
  ['Gói Chính chủ là gì?', 'Thông thường gói này được kích hoạt trên tài khoản của bạn. Đọc mô tả để biết cửa hàng sẽ nâng cấp trực tiếp hay gửi hướng dẫn kích hoạt cho gói cụ thể.'],
  ['Cấp riêng và Dùng chung khác nhau thế nào?', 'Cấp riêng thường là tài khoản hoặc quyền truy cập được bàn giao riêng. Dùng chung có thể chia sẻ tài khoản, quyền truy cập hoặc hạn mức. Xem mô tả gói để biết các giới hạn.'],
  ['Nếu sản phẩm tạm hết thì sao?', 'Dùng nút Báo tôi khi có hàng hoặc nhắn Zalo với tên sản phẩm. Cửa hàng sẽ xác nhận tình trạng khi có thông tin cập nhật.'],
  ['Liên hệ cửa hàng qua đâu?', 'Bạn có thể nhắn Zalo số 0933 684 560 hoặc Telegram @Patrick_Tech_Fullapp. Nếu đang hỏi về đơn đã mua, hãy nói rõ tên sản phẩm và thông tin đơn để cửa hàng tra cứu.'],
  ['Tôi có cần gửi mật khẩu hoặc mã OTP để được hỗ trợ không?', 'Không gửi mật khẩu, mã OTP hay thông tin thanh toán qua biểu mẫu hỗ trợ. Nếu cần kích hoạt, hãy hỏi cửa hàng về các bước an toàn áp dụng cho gói đã chọn.'],
];

function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([label, href], index) => ({
      '@type': 'ListItem', position: index + 1, name: label, item: STORE_URL + href,
    })),
  };
}

function breadcrumbHtml(items) {
  const list = items.map(([label, href], index) => index === items.length - 1
    ? `<li aria-current="page">${escapeHtml(label)}</li>`
    : `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`);
  return `<nav class="seo-breadcrumb" aria-label="Đường dẫn"><ol>${list.join('')}</ol></nav>`;
}

function listProducts(products) {
  return `<ul class="seo-products">${products.map((p) =>
    `<li><a href="${p.route}">${escapeHtml(p.title)}</a><span>${escapeHtml(p.priceLabel)}</span></li>`
  ).join('\n')}</ul>`;
}

function staticShell(content, kind) {
  return `<div class="static-store-shell${kind === 'home' ? ' static-home' : ''}">
    <header class="site-header"><div class="nav-wrap">
      <a class="logo" href="/"><img src="${STORE_LOGO}" width="34" height="34" alt="" /><span>${name}</span></a>
      <div class="header-controls"><a class="header-support" href="/ticket/">Bảo hành</a></div>
    </div></header>
    <main>${content}</main>
    <footer class="seo-static-footer">${brand}<a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
  </div>`;
}

function landing(route, title, content) {
  return `<article class="seo-landing" data-store-landing="${route}" data-store-title="${escapeHtml(title)}">${content}</article>`;
}

function safeImage(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : socialImage;
  } catch {
    return socialImage;
  }
}

function formatProduct(source, slugs) {
  const product = cleanCatalogProduct(source);
  const slug = productSlug(product, slugs[product.id]);
  slugs[product.id] = slug;
  const category = categories[product.catalogCategory] ?? categories.software;
  const starting = isStartingPrice(product);
  const price = Number(product.price) > 0 ? Number(product.price) : null;
  const out = isOutOfStock(product.priceText);
  const preorder = preorderLabel(product);
  const title = stripThirdPartyLinks(product.title) || 'Sản phẩm Patrick Tech';
  const clean = stripThirdPartyLinks(product.description);
  const description = clean === stripThirdPartyLinks(product.priceText) ? '' : clean;
  return {
    id: String(product.id), route: productPath(slug), category, title, description, price,
    image: safeImage(product.image || product.images?.[0]),
    priceLabel: price ? (starting ? 'Từ ' : '') + new Intl.NumberFormat('vi-VN').format(price) + ' ₫' : 'Liên hệ báo giá',
    checkout: checkoutUrl(product),
    status: preorder || (out ? 'Tạm hết' : price && !starting ? 'Còn hàng' : 'Liên hệ xác nhận tình trạng'),
    availability: out ? 'OutOfStock' : preorder ? 'PreOrder' : price ? 'InStock' : undefined,
  };
}

function productPage(product, env) {
  const { route, category, title, description, image, price, priceLabel, status, availability, checkout } = product;
  const headTitle = excerpt(title, 60 - (name.length + 3)) + ' | ' + name;
  const trail = [['Trang chủ', '/'], [category.vi, categoryPath(category)], [title, route]];
  const order = googleFormUrl(env.VITE_ORDER_FORM_URL, title, env.VITE_ORDER_FORM_PRODUCT_ENTRY);
  const support = '/ticket/?product=' + encodeURIComponent(title);
  const note = description || 'Liên hệ Patrick Tech để xác nhận cách bàn giao và hỗ trợ cho gói này.';
  const body = `${breadcrumbHtml(trail)}
    <div class="seo-product-detail">
      <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" width="420" height="420" />
      <div>
        <p class="section-kicker">${escapeHtml(category.vi)}</p>
        <h1>${escapeHtml(title)}</h1>
        <dl class="seo-product-facts">
          <div><dt>Giá VNĐ</dt><dd>${escapeHtml(priceLabel)}</dd></div>
          <div><dt>Tình trạng</dt><dd>${escapeHtml(status)}</dd></div>
        </dl>
        <div class="seo-contact">
          ${checkout ? `<a class="button button-primary" href="${escapeHtml(checkout)}">Mua ngay</a>` : ''}
          <a class="button ${checkout ? 'button-outline' : 'button-primary'}" href="${escapeHtml(ZALO_LINK)}">${status === 'Tạm hết' ? 'Báo tôi khi có hàng qua Zalo' : checkout ? 'Hỏi qua Zalo' : 'Liên hệ Zalo'}</a>
          <a class="button button-outline" href="${escapeHtml(TELEGRAM_LINK)}">Telegram</a>
          ${checkout ? '' : `<a class="button button-outline" href="${escapeHtml(order && status !== 'Tạm hết' ? order : support)}">${status === 'Tạm hết' ? 'Hỗ trợ / Bảo hành' : 'Biểu mẫu đặt hàng'}</a>`}
        </div>
      </div>
    </div>
    <section class="seo-description"><h2>Mô tả sản phẩm</h2>${note.split(/\n+/).map((line) => `<p>${escapeHtml(line.replace(/^\s*(?:#+|\*+)\s+/, '').replace(/\*\*/g, ''))}</p>`).join('\n')}</section>`;
  return {
    title: headTitle,
    description: metaSummary(description || title + '.', `Xem giá, tình trạng và cách đặt ${excerpt(title, 55)} tại Patrick Tech Store. Liên hệ qua Zalo hoặc Telegram để hỏi về bàn giao và hỗ trợ sau mua.`),
    type: 'product', image,
    body: landing(route, headTitle, body),
    schema: [
      {
        '@type': 'Product', '@id': STORE_URL + route + '#product', url: STORE_URL + route, name: title,
        sku: product.id, image, description: note, category: category.vi,
        offers: {
          '@type': 'Offer', url: STORE_URL + route, price: price ?? undefined, priceCurrency: 'VND',
          availability: availability && `${schemaUrl}/${availability}`,
          seller: { '@id': organizationId },
        },
      },
      breadcrumbs(trail),
    ],
  };
}

function categoryPage(category, products) {
  const route = categoryPath(category);
  const title = category.vi + ' | ' + name;
  const trail = [['Trang chủ', '/'], [category.vi, route]];
  return {
    title, description: metaSummary(category.intro, ''), type: 'website',
    body: landing(route, title, `${breadcrumbHtml(trail)}<h1>${escapeHtml(category.vi)}</h1>
      <p class="seo-intro">${escapeHtml(category.intro)}</p>${listProducts(products)}`),
    schema: [breadcrumbs(trail)],
  };
}

function fixedLanding(route, content) {
  const meta = pages[route];
  return landing(route, meta.title, content);
}

function headHtml(route, meta, env) {
  const url = STORE_URL + route;
  const image = meta.image || socialImage;
  const schema = JSON.stringify({ '@context': schemaUrl, '@graph': [organization, ...(meta.schema ?? [])] }).replace(/</g, '\\u003c');
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    '<meta property="og:locale" content="vi_VN" />',
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  if (image === socialImage) tags.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
  for (const [name, value] of [
    ['google-site-verification', env.VITE_GOOGLE_SITE_VERIFICATION], ['msvalidate.01', env.VITE_BING_SITE_VERIFICATION],
  ]) {
    if (value?.trim()) tags.push(`<meta name="${name}" content="${escapeHtml(value.trim())}" />`);
  }
  tags.push(`<script type="application/ld+json">${schema}</script>`);
  return tags.join('\n    ');
}

async function previousSlugs() {
  if (process.env.PAGES_REUSE_PRODUCT_SLUGS !== '1') return {};
  const url = STORE_URL + '/product-slugs.json?t=' + Date.now();
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (response.status === 404) return {};
  if (!response.ok) throw new Error('Cannot preserve published product slugs: HTTP ' + response.status);
  const slugs = await response.json();
  if (!slugs || typeof slugs !== 'object' || Array.isArray(slugs)) throw new Error('Invalid published product slug map');
  return slugs;
}

export async function writeStoreSeo(root, template, env = {}) {
  const catalogFile = resolve(root, 'catalog.json');
  const catalog = JSON.parse(await readFile(process.env.CATALOG_INPUT || catalogFile, 'utf8'));
  const slugs = Object.assign(Object.create(null), await previousSlugs());
  const indexed = selectSeoProducts(catalog.products);
  for (const product of catalog.products) {
    if (product.catalogCategory === 'social') delete slugs[product.id];
  }
  const products = indexed.map((product) => formatProduct(product, slugs));
  const byId = new Map(products.map(({ id, route }) => [id, route]));
  await writeFile(catalogFile, JSON.stringify({
    ...catalog,
    products: catalog.products.map((p) => ({ ...p, seoPath: byId.get(String(p.id)) ?? null })),
  }));

  const routes = new Map(Object.entries(pages));
  const categoryLinks = [];
  for (const category of Object.values(categories).filter((item) => item.slug)) {
    const items = products.filter((product) => product.category === category);
    if (!items.length) continue;
    routes.set(categoryPath(category), categoryPage(category, items));
    categoryLinks.push([category.vi, categoryPath(category)]);
  }
  for (const product of products) {
    if (routes.has(product.route)) throw new Error('Duplicate product URL: ' + product.route);
    routes.set(product.route, productPage(product, env));
  }

  routes.set('/', {
    ...pages['/'],
    body: `<section class="seo-landing"><h1>${name}</h1><p>${escapeHtml(pages['/'].description)}</p>
      <p>${categoryLinks.map(([label, url]) => `<a href="${url}">${escapeHtml(label)}</a>`).join(' · ')}</p>
      <h2 id="products">Danh sách sản phẩm</h2>${listProducts(products)}</section>`,
    schema: [website, {
      '@type': 'ItemList',
      itemListElement: products.map(({ route }, index) => ({ '@type': 'ListItem', position: index + 1, url: STORE_URL + route })),
    }],
  });
  const about = '/gioi-thieu/';
  routes.set(about, {
    ...pages[about],
    body: fixedLanding(about, `<h1>Giới thiệu Patrick Tech Store</h1>${brand}
      <p>Patrick Tech Store là cửa hàng của Patrick Tech Co. trong hệ sinh thái Patrick Tech Media. Patrick Tech Co. được Nguyễn Hoàng Phú (Patrick) sáng lập năm 2020.</p>
      <h2>Cách mua</h2><p>Chọn gói trong danh mục để xem giá VNĐ, thời hạn và hình thức bàn giao. Bấm Mua ngay, nhập số Zalo nhận hàng và thanh toán qua PayOS. Bạn cũng có thể nhắn cửa hàng để hỏi trước khi đặt.</p>
      <h2>Hỗ trợ và bảo hành</h2><p>Điều kiện bảo hành phụ thuộc vào từng sản phẩm và thông tin đã xác nhận khi đặt hàng. Khi cần hỗ trợ, gửi tên sản phẩm, thông tin đơn và mô tả sự cố qua biểu mẫu bảo hành hoặc kênh liên hệ của cửa hàng.</p>
      <p><a href="${ZALO_LINK}">Zalo 0933 684 560</a> · <a href="${TELEGRAM_LINK}">Telegram @Patrick_Tech_Fullapp</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></p>`),
  });
  const faqRoute = '/cau-hoi-thuong-gap/';
  routes.set(faqRoute, {
    ...pages[faqRoute],
    body: fixedLanding(faqRoute, `<h1>Câu hỏi thường gặp</h1><div class="seo-faq">${faq.map(([question, answer]) =>
      `<section><h2>${escapeHtml(question)}</h2><p>${escapeHtml(answer)}</p></section>`
    ).join('\n')}</div><p><a href="/ticket/">Bảo hành và hỗ trợ</a> · <a href="${ZALO_LINK}">Zalo</a> · <a href="${TELEGRAM_LINK}">Telegram</a></p>`),
    schema: [{
      '@type': 'FAQPage',
      mainEntity: faq.map(([question, text]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text } })),
    }],
  });

  for (const [route, meta] of routes) {
    const dest = resolve(root, '.' + route + 'index.html');
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => headHtml(route, meta, env))
      .replace('<div id="root"></div>', () => `<div id="root">${meta.body ? staticShell(meta.body, route === '/' ? 'home' : 'landing') : ''}</div>`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, html);
  }

  for (const [file, route, title, description] of [
    ['404.html', '/404.html', 'Không tìm thấy trang | Patrick Tech Store', 'Trang bạn tìm không còn ở địa chỉ này. Mở Patrick Tech Store để xem sản phẩm, truy cập thư viện và liên hệ Zalo hoặc Telegram khi cần được hỗ trợ.'],
    ['quanly/index.html', '/quanly/', 'Quản lý cửa hàng | Patrick Tech Store', 'Trang đăng nhập quản lý của Patrick Tech Store dành cho người phụ trách nội dung cửa hàng, danh mục và các cấu hình hỗ trợ hoạt động bán tài nguyên số.'],
  ]) {
    const dest = resolve(root, file);
    const html = (await readFile(dest, 'utf8')).replace(/<title>[^<]*<\/title>/,
      () => '<meta name="color-scheme" content="light" />\n    ' + headHtml(route, { title, description, type: 'website' }, {}));
    await writeFile(dest, html);
  }

  const date = new Date(catalog.syncedAt).toISOString();
  const urls = Array.from(routes.keys(), (route) => `  <url><loc>${STORE_URL}${route}</loc><lastmod>${date}</lastmod></url>`);
  await writeFile(resolve(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', '',
  ].join('\n'));

  const llms = [
    '# ' + name, '', '> ' + pages['/'].description, '', BRAND_NOTE + ' · ' + MEDIA_URL, '',
    '## Trang chính',
    ...[['Trang chủ', '/'], ['Giới thiệu', about], ['Câu hỏi thường gặp', faqRoute],
      ['Thư viện tài liệu', '/courses/'], ['Bảo hành và hỗ trợ', '/ticket/']].map(([label, path]) => `- [${label}](${STORE_URL}${path})`),
    '', '## Danh mục', ...categoryLinks.map(([label, path]) => `- [${label}](${STORE_URL}${path})`), '',
    '## Liên hệ', `- [Zalo](${ZALO_LINK})`, `- [Telegram](${TELEGRAM_LINK})`,
    `- [Danh sách sản phẩm đầy đủ](${STORE_URL}/llms-full.txt)`, '',
  ].join('\n');
  await writeFile(resolve(root, 'llms.txt'), llms);
  await writeFile(resolve(root, 'llms-full.txt'), [
    llms, '## Sản phẩm', 'Tên | Giá VNĐ | Tình trạng | Link',
    ...products.map(({ title, priceLabel, status, route }) => `${title.replace(/[\n|]/g, ' ')} | ${priceLabel} | ${status} | ${STORE_URL}${route}`), '',
  ].join('\n'));
  await writeFile(resolve(root, 'product-slugs.json'), JSON.stringify(slugs));
  console.log(`Sitemap: ${routes.size} URLs; products: ${products.length}; social excluded: ${catalog.products.length - products.length}`);
}
