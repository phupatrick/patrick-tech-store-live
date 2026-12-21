import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen } from 'lucide-react';

import { cleanEnglishDescription } from './utils/translationDictionary';
import { LuckyWheelBanner, LuckyWheelPage, luckyWheelPath, luckyWheelTitle } from './LuckyWheel.jsx';
import { RefundCalculator, refundPath, refundTitle } from './RefundCalculator.jsx';

const ZALO_LINK = 'https://zalo.me/0933684560';
const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
const TICKET_LINK = import.meta.env.VITE_TICKET_URL || 'https://telegram-ticket-system.vercel.app/';


function googleFormUrl(configuredUrl, product, productEntry) {
  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    const shortLink = url.hostname === 'forms.gle' && /^\/[A-Za-z0-9]+\/?$/.test(url.pathname);
    const responderLink = url.hostname === 'docs.google.com' && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);
    if (!shortLink && !responderLink) return null;
    if (responderLink && product && /^entry\.\d+$/.test(productEntry)) {
      url.searchParams.set(productEntry, product);
    }
    return url.href;
  } catch {
    return null;
  }
}

function getRequestForms(product) {
  const order = googleFormUrl(import.meta.env.VITE_ORDER_FORM_URL, product, import.meta.env.VITE_ORDER_FORM_PRODUCT_ENTRY);
  const warranty = googleFormUrl(import.meta.env.VITE_WARRANTY_FORM_URL, product, import.meta.env.VITE_WARRANTY_FORM_PRODUCT_ENTRY);
  return order && warranty && order !== warranty ? { order, warranty } : null;
}

const storefrontForms = getRequestForms();

const languagePreferenceKey = 'patrick-tech-store:language:v1';
const savedProductsKey = 'patrick-tech-store:saved-products:v1';

function readStorePreference(key) {
  try {
    return JSON.parse(window.localStorage.getItem(key));
  } catch {
    return null;
  }
}

function writeStorePreference(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // The current page still works when storage is unavailable.
  }
}

function readSavedProductIds() {
  const ids = readStorePreference(savedProductsKey);
  return new Set(Array.isArray(ids) ? ids.filter((id) => typeof id === 'string') : []);
}

const hashtags = ['#chatgpt', '#youtubepremium', '#canva', '#duolingo', '#adobe', '#capcut', '#notion', '#grok', '#office365', '#spotify', '#netflix', '#figma'];
const categories = {
  vi: ['Tài khoản Premium', 'API Key & AI', 'Mạng xã hội', 'Code, Tool & Phần mềm'],
  en: ['Premium Accounts', 'API Keys & AI', 'Social Growth', 'Code, Tools & Software'],
};

import { ResourceLibrary, resourceSections } from './ResourceLibrary.jsx';
import { ResourceDirectory } from './ResourceDirectory.jsx';

const copy = {
  vi: {
    language: 'English',
    visitSite: 'Sang patricktechmedia.com',
    heroTitle: 'Mua công cụ đúng.',
    heroAccent: 'Làm việc nhanh hơn.',
    heroText: 'Kho sản phẩm số đã xác thực, có sẵn link hỗ trợ qua Zalo và Telegram khi bạn cần mua nhanh.',
    search: 'Tìm voucher giảm giá, tài khoản hoặc phần mềm số...',
    find: 'Tìm kiếm',
    categories: 'Danh mục',
    featured: 'Sản phẩm của Patrick Tech',
    viewAll: 'Xem tất cả',
    fee: 'Phí nền tảng',
    verified: 'Đã xác thực',
    digital: 'Tài nguyên số',
    delivery: 'Giao online',
    close: 'Đóng',
    noResult: 'Sản phẩm không có sẵn trong kho, vui lòng liên hệ admin để đặt hàng.',
    loadingProducts: 'Đang tải sản phẩm, quý khách vui lòng đợi!',
    catalogError: 'Chưa tải được danh mục mới nhất. Vui lòng tải lại trang hoặc liên hệ qua Zalo.',
    footer: 'Nơi giao dịch tài nguyên số gọn gàng, minh bạch.',
    footerShop: 'Cửa hàng',
    footerProducts: 'Danh mục sản phẩm',
    footerResources: 'Thư viện tài liệu',
    footerSupport: 'Hỗ trợ khách hàng',
    footerContact: 'Liên hệ Patrick Tech Media',
    footerCompany: 'Patrick Tech Media',
    footerAbout: 'Giới thiệu',
    footerPrivacy: 'Quyền riêng tư',
    footerTerms: 'Điều khoản sử dụng',
    saved: 'sản phẩm đã lưu',
    headerOrder: 'Đặt hàng',
    contactToBuy: 'Liên hệ mua hàng',
    viewDescription: '\u004d\u00f4 t\u1ea3',
    priceLabel: 'Gi\u00e1',
    sellerLabel: 'Ng\u01b0\u1eddi b\u00e1n',
    catalogLink: 'Xem tr\u00ean catalog',
    noDescription: 'Catalog ch\u01b0a c\u00f3 m\u00f4 t\u1ea3 chi ti\u1ebft cho s\u1ea3n ph\u1ea9m n\u00e0y.',
    contactTitle: 'Chọn cách liên hệ để mua sản phẩm',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Chi tiết yêu cầu',
    supportWarranty: 'Hỗ trợ / Bảo hành',
    ticket: 'Gửi Ticket Hỗ Trợ / Đặt Hàng',
    ticketEn: 'Submit Ticket / Support',
    ticketTitle: 'Gửi yêu cầu trực tiếp',
    ticketIntro: 'Để lại thông tin, Patrick Tech sẽ tiếp nhận và phản hồi qua kênh bạn chọn.',
    chooseRequestForm: 'Bạn cần hỗ trợ gì?',
    openOrderForm: 'Mở biểu mẫu đặt hàng',
    openWarrantyForm: 'Mở biểu mẫu bảo hành',
    warrantySignIn: 'Biểu mẫu bảo hành yêu cầu đăng nhập Google.',
    ticketContactTitle: 'Cần hỗ trợ nhanh?',
    ticketContactSection: '1. Thông tin liên hệ nhận kết quả',
    ticketNamePlaceholder: 'Họ tên hoặc biệt danh',
    ticketTypeSection: '2. Phân loại yêu cầu',
    ticketWarrantyDetails: '3. Chi tiết bảo hành',
    ticketNewDetails: '3. Chi tiết yêu cầu mới',
    ticketServiceLabel: 'Tên dịch vụ / Gói tài khoản',
    ticketServiceNewLabel: 'Tên dịch vụ / Nội dung cần làm',
    ticketServicePlaceholder: 'Ví dụ: Canva Pro, tài khoản hoặc dịch vụ cần hỗ trợ',
    ticketPurchaseLabel: 'Ngày mua',
    ticketPurchasePlaceholder: 'Ví dụ: 01/09/2026',
    ticketWarrantyPeriodLabel: 'Hạn bảo hành',
    ticketWarrantyPeriodPlaceholder: 'Ví dụ: 30 ngày',
    ticketIssueLabel: 'Chi tiết lỗi / tình trạng',
    ticketIssuePlaceholder: 'Mô tả lỗi đang gặp, thời điểm xuất hiện và thông báo lỗi nếu có',
    ticketRequestLabel: 'Nội dung chi tiết',
    ticketDeadlineLabel: 'Thời hạn mong muốn',
    ticketDeadlinePlaceholder: 'Ví dụ: cần trong hôm nay',
    ticketName: 'Họ và tên',
    ticketContactType: 'Kênh liên hệ',
    ticketContactInfo: 'Thông tin liên hệ',
    ticketContactPlaceholder: 'Số điện thoại, username hoặc email',
    ticketRequestType: 'Loại yêu cầu',
    ticketWarranty: 'Bảo hành / hỗ trợ đơn hàng',
    ticketNewTask: 'Đặt hàng / yêu cầu mới',
    ticketDetails: 'Nội dung yêu cầu',
    ticketDetailsPlaceholder: 'Mô tả sản phẩm, vấn đề hoặc điều bạn cần hỗ trợ...',
    ticketSend: 'Gửi ticket',
    ticketSending: 'Đang gửi...',
    ticketSuccess: 'Đã tạo ticket',
    ticketSuccessText: 'Mã ticket của bạn là',
    ticketError: 'Chưa gửi được ticket. Vui lòng thử lại hoặc liên hệ qua Telegram.',
    storeNoteTitle: 'Sản phẩm của Patrick Tech',
    storeNoteText: 'Kho sản phẩm, phần mềm và web mẫu do Patrick Tech phát triển hoặc tuyển chọn, có hỗ trợ sau mua.',
  },
  en: {
    language: 'Tiếng Việt',
    visitSite: 'Go to patricktechmedia.com',
    heroTitle: 'Buy better tools.',
    heroAccent: 'Work faster.',
    heroText: 'A verified catalog of digital products with quick Zalo and Telegram contact when you want to buy fast.',
    search: 'Search discounts, accounts, or digital software...',
    find: 'Search',
    categories: 'Categories',
    featured: 'Patrick Tech Products',
    viewAll: 'View all',
    fee: 'Platform fee',
    verified: 'Verified',
    digital: 'Digital goods',
    delivery: 'Online delivery',
    close: 'Close',
    noResult: 'Products are not currently available in stock. Please contact an admin to place an order.',
    loadingProducts: 'Loading products, please wait!',
    catalogError: 'The latest catalog could not be loaded. Reload the page or contact us on Zalo.',
    footer: 'A clear marketplace for digital resources.',
    footerShop: 'Store',
    footerProducts: 'Product catalog',
    footerResources: 'Resource library',
    footerSupport: 'Customer support',
    footerContact: 'Contact Patrick Tech Media',
    footerCompany: 'Patrick Tech Media',
    footerAbout: 'About',
    footerPrivacy: 'Privacy',
    footerTerms: 'Terms of use',
    saved: 'saved products',
    headerOrder: 'Order',
    contactToBuy: 'Contact us to buy',
    viewDescription: 'Description',
    priceLabel: 'Price',
    sellerLabel: 'Seller',
    catalogLink: 'View on catalog',
    noDescription: 'This product does not have a detailed catalog description yet.',
    contactTitle: 'Choose a contact method to buy this product',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Request details',
    supportWarranty: 'Support / Warranty',
    ticket: 'Submit Ticket / Support',
    ticketEn: 'Submit Ticket / Support',
    ticketTitle: 'Send a request directly',
    ticketIntro: 'Leave your details and Patrick Tech will follow up through your chosen channel.',
    chooseRequestForm: 'How can we help?',
    openOrderForm: 'Open order form',
    openWarrantyForm: 'Open warranty form',
    warrantySignIn: 'The warranty form requires a Google sign-in.',
    ticketContactTitle: 'Need a quick reply?',
    ticketContactSection: '1. Contact information',
    ticketNamePlaceholder: 'Full name or nickname',
    ticketTypeSection: '2. Request type',
    ticketWarrantyDetails: '3. Warranty details',
    ticketNewDetails: '3. New request details',
    ticketServiceLabel: 'Service / Account package',
    ticketServiceNewLabel: 'Service / Task name',
    ticketServicePlaceholder: 'Example: Canva Pro, account, or service',
    ticketPurchaseLabel: 'Purchase date',
    ticketPurchasePlaceholder: 'Example: Sep 1, 2026',
    ticketWarrantyPeriodLabel: 'Warranty period',
    ticketWarrantyPeriodPlaceholder: 'Example: 30 days',
    ticketIssueLabel: 'Issue details / condition',
    ticketIssuePlaceholder: 'Describe the issue, when it started, and any error message',
    ticketRequestLabel: 'Request details',
    ticketDeadlineLabel: 'Preferred deadline',
    ticketDeadlinePlaceholder: 'Example: today',
    ticketName: 'Full name',
    ticketContactType: 'Contact channel',
    ticketContactInfo: 'Contact details',
    ticketContactPlaceholder: 'Phone number, username, or email',
    ticketRequestType: 'Request type',
    ticketWarranty: 'Warranty / order support',
    ticketNewTask: 'New order / request',
    ticketDetails: 'Request details',
    ticketDetailsPlaceholder: 'Describe the product, issue, or support you need...',
    ticketSend: 'Send ticket',
    ticketSending: 'Sending...',
    ticketSuccess: 'Ticket created',
    ticketSuccessText: 'Your ticket code is',
    ticketError: 'The ticket could not be sent. Please try again or contact us on Telegram.',
    storeNoteTitle: 'Patrick Tech Products',
    storeNoteText: 'Products, software, and web samples developed or curated by Patrick Tech with post-purchase support.',
  }
};

const VND_PER_USD = Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 26000;

// Catalog descriptions are authored in Vietnamese. Translate complete support
// sentences before individual terms so English product details remain readable.
const englishCatalogPhrases = [
  [/📦\s*Định dạng:\s*Link Ưu Đãi/gi, '📦 Format: Discount link'],
  [/⚠️\s*Lưu ý:/gi, '⚠️ Notes:'],
  [/Sản phẩm này không bảo hành\s*,?\s*dán link lên là nhận được Plan\.?/gi, 'This product has no warranty. Paste the link to receive the plan.'],
  [/Link nhận Plan Gemini AI Pro hạn\s*(\d+)\s*months?\.?/gi, 'Gemini AI Pro plan link valid for $1 months.'],
  [/Không cần thêm thẻ\s*,?\s*không cần sử dụng vpn\.?/gi, 'No card needs to be added and no VPN is required.'],
  [/Mua về chỉ cần login gmail\s*→\s*dán link\s*→\s*activation Plan\.?/gi, 'After purchase, sign in to Gmail, paste the link, and activate the plan.'],
  [/Bảo hành 24 giờ mua về sử dụng liền không bảo hành những trường hợp ngâm link quá 24h kể từ lúc mua\.?/gi, 'The link is covered for 24 hours after purchase. Links left unused for more than 24 hours are not covered.'],
  [/SẢN PHẨM NÀY KHÔNG BẢO HÀNH NẾU BỊ MẤT PLAN HOẶC BAN ACC, VÌ KHÔNG PHẢI ADD FAM MÀ LÀ NÂNG CẤP TRỰC TIẾP TRÊN ACC NÊN CÓ NGUY CƠ BỊ BAN ACC/gi, 'THIS PRODUCT IS NOT COVERED IF THE PLAN IS LOST OR THE ACCOUNT IS BANNED. IT IS A DIRECT ACCOUNT UPGRADE, NOT A FAMILY-PLAN ADDITION, SO ACCOUNT-BAN RISK MAY APPLY.'],
];

const englishTerms = [
  [/không bảo hành/gi, 'no warranty'],
  [/bảo hành/gi, 'warranty'],
  [/link ưu đãi/gi, 'discount link'],
  [/định dạng/gi, 'Format'],
  [/lưu ý/gi, 'Notes'],
  [/người dùng/gi, 'user'],
  [/người mua/gi, 'buyer'],
  [/sử dụng/gi, 'use'],
  [/không cần/gi, 'not required'],
  [/mua về/gi, 'after purchase'],
  [/mất plan/gi, 'lose the plan'],
  [/ban acc/gi, 'account ban'],
  [/nâng gói/gi, 'Upgrade'],
  [/tài khoản/gi, 'Account'],
  [/bản quyền/gi, 'License'],
  [/gói/gi, 'Plan'],
  [/giảm giá/gi, 'Discount'],
  [/phần mềm/gi, 'Software'],
  [/tháng/gi, 'months'],
  [/năm/gi, 'year'],
  [/liên hệ/gi, 'Contact us'],
  [/kích hoạt/gi, 'activation'],
  [/hỗ trợ/gi, 'support'],
  [/trọn đời/gi, 'lifetime'],
  [/chính hãng/gi, 'official'],
];

function translateCatalogText(text, language) {
  if (!text || language === 'vi') return text;
  const translatedPhrases = englishCatalogPhrases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
  const translatedTerms = englishTerms.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), translatedPhrases);
  return cleanEnglishDescription(translatedTerms);
}

const catalogCategoryLabels = {
  premium: { vi: 'Tài khoản Premium', en: 'Premium Accounts' },
  ai: { vi: 'API Key & AI', en: 'API Keys & AI' },
  social: { vi: 'Mạng xã hội', en: 'Social Growth' },
  software: { vi: 'Code, Tool & Phần mềm', en: 'Code, Tools & Software' },
};

const catalogCategoryOptions = {
  vi: [
    { id: 'all', label: 'Tất cả' },
    { id: 'premium', label: 'Tài khoản Premium' },
    { id: 'ai', label: 'API Key' },
    { id: 'social', label: 'Mạng xã hội' },
    { id: 'software', label: 'Sản phẩm Code & Tool' },
  ],
  en: [
    { id: 'all', label: 'All' },
    { id: 'premium', label: 'Premium Accounts' },
    { id: 'ai', label: 'API Keys' },
    { id: 'social', label: 'Social Growth' },
    { id: 'software', label: 'Code & Tools' },
  ],
};

function localizedCategory(product, language) {
  const category = product?.catalogCategory;
  return catalogCategoryLabels[category]?.[language] || (language === 'en' ? 'Digital products' : 'Sản phẩm số');
}

const formatPrice = (value, fallbackText, language) => {
  if (typeof value === 'number' && value > 0) {
    if (language === 'en') {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
    }
    return `${new Intl.NumberFormat('vi-VN').format(value)}đ`;
  }
  if (language === 'en') return 'Contact us';
  return fallbackText || 'Liên hệ';
};


function normalizeDescription(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[\t ]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isDescriptionNoise(text, priceText = '') {
  if (!text) return true;
  const normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();
  const normalizedPrice = (priceText || '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!normalized) return true;
  if (normalized === 'liên hệ' || normalized === 'lien he') return true;
  if (normalizedPrice && normalized === normalizedPrice) return true;
  return false;
}

const catalogEntity = /&(?:#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g;

function decodeCatalogTitle(title) {
  if (typeof title !== 'string') return '';
  if (!title.includes('&')) return title;
  const decoder = document.createElement('textarea');
  // Only entity tokens reach the parser. Product titles render as text.
  return title.replace(catalogEntity, (entity) => {
    decoder.innerHTML = entity;
    return decoder.value;
  });
}

function normalizeProduct(product) {
  const title = decodeCatalogTitle(product.title);
  const cleanedDescription = normalizeDescription(product.description);
  return {
    ...product,
    id: String(product.id ?? product.path ?? title),
    title,
    category: product.catalogCategory || 'software',
    image: product.image || product.images?.[0] || 'https://stc-zh5.zdn.vn/catalog/thumb-fail.png',
    badge: 'Sản phẩm của Patrick Tech',
    description: isDescriptionNoise(cleanedDescription, product.priceText) ? '' : cleanedDescription,
    sourceType: product.source === 'zalo-catalog' ? 'catalog' : 'web'
  };
}

function renderCatalogInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

function CatalogDescription({ text }) {
  return (
    <div className="catalog-description">
      {text.split(/\r?\n/).map((line, index) => {
        const value = line.trim();

        if (!value) return <div className="catalog-description-spacer" key={index} />;
        if (/^-{3,}$/.test(value)) return <hr key={index} />;
        if (/^#{1,3}\s+/.test(value)) {
          return <h3 key={index}>{renderCatalogInline(value.replace(/^#{1,3}\s+/, ''))}</h3>;
        }
        if (/^\*\s+/.test(value)) {
          return <p className="catalog-description-bullet" key={index}>{renderCatalogInline(value.replace(/^\*\s+/, ''))}</p>;
        }

        return <p key={index}>{renderCatalogInline(value)}</p>;
      })}
    </div>
  );
}
function Logo({ onClick }) {
  return (
    <a className="logo" href="/" onClick={onClick}>
      <img src="/patrick-tech-media-icon.svg" alt="" />
      <span>Patrick Tech Store</span>
    </a>
  );
}

function StoreFooter({ language, saved, onHome, onNavigate }) {
  const t = copy[language];
  const media = `https://patricktechmedia.com/${language}`;

  return (
    <footer className="store-footer">
      <div className="store-footer-grid">
        <div className="store-footer-brand">
          <Logo onClick={onHome} />
          <p>{t.footer}</p>
        </div>
        <section>
          <h2>{t.footerShop}</h2>
          <ul>
            <li><a href="/#products">{t.footerProducts}</a></li>
            <li><a href="/courses/" onClick={(event) => onNavigate(event, '/courses/')}>{t.footerResources}</a></li>
          </ul>
        </section>
        <section>
          <h2>{t.footerSupport}</h2>
          <ul>
            <li><a href="/ticket/" onClick={(event) => onNavigate(event, '/ticket/')}>{t.supportWarranty}</a></li>
            <li><a href={ZALO_LINK}>{t.zalo}</a></li>
            <li><a href={TELEGRAM_LINK}>{t.telegram}</a></li>
          </ul>
        </section>
        <section>
          <h2>{t.footerCompany}</h2>
          <ul>
            <li><a href={`${media}/about/`}>{t.footerAbout}</a></li>
            <li><a href={`${media}/contact/`}>{t.footerContact}</a></li>
            <li><a href={`${media}/privacy/`}>{t.footerPrivacy}</a></li>
            <li><a href={`${media}/terms/`}>{t.footerTerms}</a></li>
          </ul>
        </section>
      </div>
      <div className="store-footer-bottom">
        <small>© 2020 Patrick Tech Media</small>
        {saved > 0 && <small>{saved} {t.saved}</small>}
      </div>
    </footer>
  );
}

function ProductCard({ product, language, saved, onToggleSave, onBuy, onViewDescription, onTicket, buyLabel, descriptionLabel, ticketLabel }) {
  return (
    <article className="product-card">
      <div className="product-visual">
        <img src={product.image} alt={translateCatalogText(product.title, language)} loading="lazy" />
        <span className="badge verified-badge"><span className="badge-check">✓</span>{language === 'en' ? 'Patrick Tech product' : 'Sản phẩm của Patrick Tech'}</span>
        <button className={saved ? 'save-button is-saved' : 'save-button'} aria-label={language === 'en' ? 'Save product' : 'Lưu sản phẩm'} aria-pressed={saved} onClick={() => onToggleSave(product.id)}>♡</button>
      </div>
      <div className="product-info">
        <p>{localizedCategory(product, language)}</p>
        <h3>{translateCatalogText(product.title, language)}</h3>
        <strong>{formatPrice(product.price, product.priceText, language)}</strong>
        <div className="product-actions-row">
          <button className="description-button" aria-label={descriptionLabel} title={descriptionLabel} onClick={() => onViewDescription(product)}>{descriptionLabel}</button>
          <button className="buy-button" onClick={() => onBuy(product)}>{buyLabel}</button>
          <button className="ticket-button" onClick={() => onTicket(product)}>{ticketLabel}</button>
        </div>
      </div>
    </article>
  );
}

function ProductDialog({ closeLabel, onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      aria-labelledby="product-dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <section className="modal">
        <button className="modal-close" aria-label={closeLabel} onClick={() => dialog.current.close()}>×</button>
        {children}
      </section>
    </dialog>
  );
}

function TicketPage({ language, selectedProduct, productTitle, ticketCode, ticketSubmitting, onSubmit, onBack, onNavigate }) {
  const t = copy[language];
  const [requestType, setRequestType] = useState('warranty');
  const [channel, setChannel] = useState('Zalo');
  const [accountRows, setAccountRows] = useState([0]);
  const vi = t === copy.vi;
  const profileChannel = channel === 'Zalo' || channel === 'Telegram';
  const displayedProduct = selectedProduct?.title || productTitle;
  const supportOnly = !displayedProduct;
  const requestForms = getRequestForms(displayedProduct);
  return (
    <section className="ticket-page">
      <div className="ticket-page-intro">
        <p className="section-kicker">Patrick Tech Support</p>
        <h1>{supportOnly ? t.supportWarranty : t.ticketTitle}</h1>
        <p>{t.ticketIntro}</p>
        {supportOnly && (
          <a className="button button-outline" href={refundPath} onClick={(event) => onNavigate(event, refundPath)}>
            {refundTitle[language]} <b aria-hidden="true">↗</b>
          </a>
        )}
        <div className="ticket-contact-strip">
          <strong>{t.ticketContactTitle}</strong>
          <a href={TELEGRAM_LINK} target="_blank" rel="noreferrer">Telegram</a>
          <a href="https://wa.me/84933684560" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={ZALO_LINK} target="_blank" rel="noreferrer">Zalo</a>
          <a href="tel:0933684560">0933 684 560</a>
        </div>
        <button className="button button-text" onClick={onBack}>← {t.viewAll}</button>
      </div>
      <div className="ticket-page-form">
        {requestForms ? (
          <div className="ticket-form-section">
            <h2>{t.chooseRequestForm}</h2>
            {displayedProduct && <p className="contact-product ticket-selected-product">{displayedProduct}</p>}
            <div className="contact-links">
              <a className="button button-primary button-full" href={requestForms.order} target="_blank" rel="noreferrer">{t.openOrderForm}</a>
              <a className="button button-secondary button-full" href={requestForms.warranty} target="_blank" rel="noreferrer" aria-describedby="warranty-sign-in">{t.openWarrantyForm}</a>
            </div>
            <p id="warranty-sign-in">{t.warrantySignIn}</p>
          </div>
        ) : ticketCode ? (
          <div className="ticket-success">
            <p className="section-kicker">{t.ticketSuccess}</p>
            <h2>{t.ticketSuccess}</h2>
            <p>{t.ticketSuccessText} <strong>{ticketCode}</strong></p>
            <button className="button button-primary" onClick={onBack}>{t.viewAll}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            {displayedProduct ? <p className="contact-product ticket-selected-product">{displayedProduct}</p> : null}
            <div className="ticket-form-section">
              <h2>{t.ticketContactSection}</h2>
              <p>{vi ? 'Chọn kênh nhận phản hồi và điền tên hiển thị trên hồ sơ của bạn.' : 'Choose where to receive a reply and enter the name shown on your profile.'}</p>
              <div className="ticket-form-grid">
                <label>{t.ticketContactType}<select name="contact_type" value={channel} onChange={(event) => setChannel(event.target.value)} required>
                  {['Zalo', 'Telegram', 'WhatsApp', 'Facebook', 'Gmail', 'Điện thoại', 'Khác'].map((value) => (
                    <option key={value} value={value}>{!vi && value === 'Điện thoại' ? 'Phone' : !vi && value === 'Khác' ? 'Other' : value}</option>
                  ))}
                </select></label>
                <label>{profileChannel ? `${vi ? 'Tên hiển thị trên' : 'Display name on'} ${channel}` : t.ticketName}<input name="client_name" required autoComplete="nickname" placeholder="Minh Anh" /></label>
              </div>
              <label>{channel === 'Zalo' ? (vi ? 'Số điện thoại dùng Zalo' : 'Zalo phone number') : channel === 'Telegram' ? 'Username Telegram' : t.ticketContactInfo}
                <input key={channel} name="contact_info" required type={channel === 'Zalo' ? 'tel' : 'text'} placeholder={channel === 'Zalo' ? '09xx xxx xxx' : channel === 'Telegram' ? '@minhanh' : t.ticketContactPlaceholder} />
              </label>
            </div>
            {supportOnly ? <input type="hidden" name="request_type" value="warranty" /> : (
            <div className="ticket-form-section">
              <h2>{t.ticketTypeSection}</h2>
              <div className="ticket-choice-grid">
                <label className={requestType === 'warranty' ? 'ticket-choice is-selected' : 'ticket-choice'}><input type="radio" name="request_type" value="warranty" checked={requestType === 'warranty'} onChange={() => setRequestType('warranty')} />{t.ticketWarranty}</label>
                <label className={requestType === 'new_task' ? 'ticket-choice is-selected' : 'ticket-choice'}><input type="radio" name="request_type" value="new_task" checked={requestType === 'new_task'} onChange={() => setRequestType('new_task')} />{t.ticketNewTask}</label>
              </div>
            </div>
            )}
            {supportOnly || requestType === 'warranty' ? (
              <div className="ticket-form-section">
                <h2>{supportOnly ? t.supportDetails : t.ticketWarrantyDetails}</h2>
                <p>{vi ? 'Điền riêng từng tài khoản. Nếu chưa rõ ngày mua hoặc hạn bảo hành, bạn có thể để trống. Vui lòng giữ kín mật khẩu và mã OTP.' : 'Fill in a separate section for each account. Leave the purchase date or warranty blank if unknown. Keep passwords and one-time codes private.'}</p>
                {accountRows.map((id, index) => (
                  <fieldset className="ticket-account" key={id}>
                    <legend>{vi ? 'Tài khoản' : 'Account'} {index + 1}</legend>
                    {accountRows.length > 1 && <button className="button button-text" type="button" onClick={() => setAccountRows(rows => rows.filter(row => row !== id))}>{vi ? 'Xóa tài khoản' : 'Remove account'} {index + 1}</button>}
                    <label>{t.ticketServiceLabel}<input name="account_service" required placeholder={t.ticketServicePlaceholder} defaultValue={id === 0 ? displayedProduct : ''} /></label>
                    <label>{vi ? 'Email, tên đăng nhập hoặc mã đơn' : 'Email, username or order ID'}<input name="account_identifier" placeholder="minhanh@example.com" /></label>
                    <div className="ticket-form-grid">
                      <label>{t.ticketPurchaseLabel}<input name="account_purchase" placeholder={t.ticketPurchasePlaceholder} /></label>
                      <label>{t.ticketWarrantyPeriodLabel}<input name="account_warranty" placeholder={t.ticketWarrantyPeriodPlaceholder} /></label>
                    </div>
                    <label>{t.ticketIssueLabel}<textarea name="account_issue" required rows={3} placeholder={t.ticketIssuePlaceholder} /></label>
                  </fieldset>
                ))}
                <button className="button button-text ticket-add-account" type="button" onClick={() => setAccountRows(rows => [...rows, rows.at(-1) + 1])}>+ {vi ? 'Thêm tài khoản' : 'Add account'}</button>
              </div>
            ) : (
              <div className="ticket-form-section">
                <h2>{t.ticketNewDetails}</h2>
                <label>{t.ticketServiceNewLabel}<input name="service_name_new" placeholder={displayedProduct || t.ticketServicePlaceholder} defaultValue={displayedProduct || ''} /></label>
                <label>{t.ticketRequestLabel}<textarea name="request_content" required placeholder={t.ticketDetailsPlaceholder} defaultValue={displayedProduct ? `Product: ${displayedProduct}` : ''} /></label>
                <label>{t.ticketDeadlineLabel}<input name="deadline" placeholder={t.ticketDeadlinePlaceholder} /></label>
              </div>
            )}
            <button className="button button-primary button-full" type="submit" disabled={ticketSubmitting}>{ticketSubmitting ? t.ticketSending : t.ticketSend} <b>↗</b></button>
          </form>
        )}
      </div>
    </section>
  );
}


const normalizeSearch = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

function pageFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') + '/';
  return path === '/courses/' || path === '/ticket/' || path === refundPath || path === luckyWheelPath || resourceSections.some((section) => section.href === path)
    ? path
    : '/';
}

export default function App() {
  const [language, setLanguage] = useState(() => readStorePreference(languagePreferenceKey) === 'en' ? 'en' : 'vi');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [savedProductIds, setSavedProductIds] = useState(readSavedProductIds);
  const [products, setProducts] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState('loading');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState(pageFromLocation);
  const [activeCategory, setActiveCategory] = useState('all');
  const [ticketSubmitting, setTicketSubmitting] = useState(false);
  const [ticketCode, setTicketCode] = useState('');
  const [ticketProductTitle, setTicketProductTitle] = useState(() => new URLSearchParams(window.location.search).get('product') || '');

  const t = copy[language];
  const purchaseForm = modal === 'contact' ? getRequestForms(selectedProduct?.title)?.order : null;
  const isLibraryPage = activePage === '/courses/';
  const activeResourceSection = resourceSections.find((section) => section.href === activePage);
  const localizedProducts = useMemo(() => products.map((product) => ({
    ...product,
    title: language === 'en'
      ? translateCatalogText(product.title, language)
      : product.title,
    category: localizedCategory(product, language),
  })), [products, language]);

  const filteredProducts = useMemo(
    () => {
      const search = normalizeSearch(query);
      return localizedProducts.filter((product) => {
        const matchesCategory = activeCategory === 'all' || (product.catalogCategory || 'software') === activeCategory;
        return matchesCategory && (!search || normalizeSearch(
          [product.title, product.category, product.description].join(' ')
        ).includes(search));
      });
    },
    [localizedProducts, query, activeCategory]
  );

  useEffect(() => {
    const restorePage = () => {
      setActivePage(pageFromLocation());
      setSelectedProduct(null);
      setTicketCode('');
      setTicketProductTitle(new URLSearchParams(window.location.search).get('product') || '');
      setModal(null);
    };
    window.addEventListener('popstate', restorePage);
    return () => window.removeEventListener('popstate', restorePage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const pageTitles = {
      '/courses/': language === 'vi' ? 'Thư viện tài liệu' : 'Resource library',
      [luckyWheelPath]: luckyWheelTitle[language],
      [refundPath]: refundTitle[language],
    };
    const pageTitle = pageTitles[activePage] ?? activeResourceSection?.label[language];
    document.title = pageTitle ? `${pageTitle} | Patrick Tech Store` : 'Patrick Tech Store';
  }, [activePage, activeResourceSection, language]);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const toggleLanguage = () => {
    const nextLanguage = language === 'vi' ? 'en' : 'vi';
    setLanguage(nextLanguage);
    writeStorePreference(languagePreferenceKey, nextLanguage);
  };

  const toggleSavedProduct = (id) => {
    const nextIds = new Set(savedProductIds);
    if (nextIds.has(id)) nextIds.delete(id);
    else nextIds.add(id);
    setSavedProductIds(nextIds);
    writeStorePreference(savedProductsKey, [...nextIds]);
  };

  const openBuyModal = (product) => {
    setSelectedProduct(product);
    setModal('contact');
  };

  const openDescriptionModal = (product) => {
    setSelectedProduct(product);
    setModal('description');
  };

  const selectPage = (page) => {
    setActivePage(page);
    window.history.pushState({}, '', page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const followPageLink = (event, page) => {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    if (activePage === page) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === '/ticket/') {
      openTicketPage();
      return;
    }

    selectPage(page);
  };

  const goToStore = (event) => followPageLink(event, '/');

  const submitTicket = async (event) => {
    event.preventDefault();
    setTicketSubmitting(true);
    const form = new FormData(event.currentTarget);
    const accountFields = Object.fromEntries([
      ['service_name', 'account_service'],
      ['account_info', 'account_identifier'],
      ['purchase_date', 'account_purchase'],
      ['warranty_period', 'account_warranty'],
      ['issue_description', 'account_issue'],
    ].map(([field, input]) => {
      const values = form.getAll(input);
      form.delete(input);
      return [field, values];
    }));
    const accounts = accountFields.service_name.map((_, index) =>
      Object.fromEntries(Object.entries(accountFields).map(([field, values]) => [field, String(values[index] ?? '').trim()]))
    );
    const firstAccount = accounts[0];
    const accountSummary = accounts.length > 1 ? accounts.map((account, index) => [
      `Tài khoản ${index + 1} · ${account.service_name}`,
      account.account_info && `Mã tài khoản/đơn: ${account.account_info}`,
      account.purchase_date && `Ngày mua: ${account.purchase_date}`,
      account.warranty_period && `Hạn bảo hành: ${account.warranty_period}`,
      account.issue_description,
    ].filter(Boolean).join('\n')).join('\n\n') : firstAccount?.issue_description;
    const productTitle = selectedProduct
      ? (language === 'en' ? translateCatalogText(selectedProduct.title, 'en') : selectedProduct.title)
      : ticketProductTitle;
    try {
      const response = await fetch(`${TICKET_LINK.replace(/\/$/, '')}/api/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(form.entries()),
          ...(firstAccount && { ...firstAccount, issue_description: accountSummary, accounts }),
          service_name: firstAccount?.service_name || form.get('service_name_new') || productTitle,
          product: productTitle,
          source: 'patricktechmedia.store',
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'ticket failed');
      setTicketCode(data.ticket_code || '');
    } catch (error) {
      console.error('Ticket submission failed:', error);
      showNotice(t.ticketError);
    } finally {
      setTicketSubmitting(false);
    }
  };

  const openTicketPage = (product = null) => {
    const title = product ? (language === 'en' ? translateCatalogText(product.title, 'en') : product.title) : '';
    setSelectedProduct(product);
    setTicketProductTitle(title);
    setTicketCode('');
    setActivePage('/ticket/');
    window.history.pushState({}, '', title ? `/ticket/?product=${encodeURIComponent(title)}` : '/ticket/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        // Static catalog pre-fetched at build time (GitHub Pages has no server API).
        const response = await fetch('/catalog.json', { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('catalog fetch failed');
        const data = await response.json();
        if (active && Array.isArray(data.products)) {
          setProducts(data.products.map(normalizeProduct));
          try {
            const response = await fetch(TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1', {signal: AbortSignal.timeout(6000)});
            if (response.ok) {
              const {changes} = await response.json();
              const items = new Map(data.products.map(p => [String(p.id), p]));
              for (const {section,id,content,removed} of changes) {
                if (section === 'products') {
                  if (removed) items.delete(id);
                  else items.set(id, {...items.get(id), ...content, id});
                }
              }
              if (active) setProducts([...items.values()].map(normalizeProduct));
            }
          } catch { /* Danh mục Zalo vẫn dùng được khi dịch vụ quản trị tạm ngưng. */ }
          setCatalogStatus('ready');
        } else if (active) {
          setCatalogStatus('error');
        }
      } catch {
        if (active) {
          setCatalogStatus('error');
        }
      }
    }

    loadProducts();
    const refreshTimer = window.setInterval(loadProducts, 5 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, []);

  return (
    <div id="top">
      <header className="site-header">
        <div className="nav-wrap">
          <Logo onClick={goToStore} />
          <div className="nav-actions">
            <a className="course-header-button" href="/courses/" aria-current={isLibraryPage ? 'page' : undefined} onClick={(event) => followPageLink(event, '/courses/')}>
              <BookOpen size={17} aria-hidden="true" />
              {language === 'vi' ? 'Tài liệu' : 'Resources'}
            </a>
            <a className="domain-button" href="https://patricktechmedia.com" target="_blank" rel="noreferrer">{t.visitSite}</a>
            {storefrontForms ? (
              <a className="ticket-header-button" href={storefrontForms.order} target="_blank" rel="noreferrer">{t.headerOrder}</a>
            ) : (
              <button className="ticket-header-button" onClick={() => openTicketPage()}>{t.supportWarranty}</button>
            )}
            <button className="language-button" onClick={toggleLanguage}>{t.language}</button>
          </div>
        </div>
      </header>

      <main>
        {activePage === luckyWheelPath ? (
          <LuckyWheelPage language={language} onNavigate={followPageLink} zaloLink={ZALO_LINK} telegramLink={TELEGRAM_LINK} />
        ) : isLibraryPage ? (
          <ResourceLibrary language={language} onBackToStore={goToStore} onOpenSection={followPageLink} />
        ) : activeResourceSection ? (
          <ResourceDirectory key={activeResourceSection.catalog} section={activeResourceSection} language={language} contentApi={TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1'} onBack={(event) => followPageLink(event, '/courses/')} />
        ) : activePage === '/ticket/' ? (
          <TicketPage language={language} selectedProduct={selectedProduct} productTitle={ticketProductTitle} ticketCode={ticketCode} ticketSubmitting={ticketSubmitting} onSubmit={submitTicket} onBack={() => selectPage('/')} onNavigate={followPageLink} />
        ) : activePage === refundPath ? (
          <RefundCalculator language={language} supportLabel={t.supportWarranty} onBack={(event) => followPageLink(event, '/ticket/')} />
        ) : <>
        <LuckyWheelBanner language={language} onNavigate={followPageLink} />
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="section-kicker">patricktechmedia.store</p>
              <h1>{t.heroTitle}<br /><em>{t.heroAccent}</em></h1>
              <p className="hero-description">{t.heroText}</p>
              <div className="page-note">
                <p className="section-kicker">{t.storeNoteTitle}</p>
                <p>{t.storeNoteText}</p>
              </div>
            </div>
            <div className="hero-media">
              <div className="media-grid"></div>
              <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=960&q=80" alt="Lập trình trên màn hình máy tính" />
              <div className="hero-status"><span></span><div><b>{t.verified}</b><small>{t.digital}</small></div></div>
              <div className="fee-orb"><span>{t.fee}</span><b>0.50 USD</b></div>
            </div>
          </div>
        </section>

        <section className="search-region" id="explore">
          <div className="search-bar">
            <span>⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
            <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>{t.find}</button>
          </div>
          <div className="category-row">
            <span>{t.categories}</span>
            {categories[language].map((category) => <button key={category} onClick={() => setQuery(category)}>{category}</button>)}
            {hashtags.map((tag) => <button key={tag} className="tag-chip" onClick={() => setQuery(tag.replace('#', ''))}>{tag}</button>)}
          </div>
        </section>

          <section className="content-section products-section" id="products">
            <div className="section-heading">
              <div><p className="section-kicker">{t.delivery}</p><h2>{t.featured}</h2></div>
              <a href="#products">{t.viewAll} <b>↗</b></a>
            </div>
            <div className="product-category-picker" role="tablist" aria-label={t.categories}>
              {catalogCategoryOptions[language].map((category) => (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={activeCategory === category.id ? 'is-active' : ''}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
            {catalogStatus === 'loading' && <p className="catalog-note">{t.loadingProducts}</p>}
            {catalogStatus === 'error' && <p className="catalog-note is-warning">{t.catalogError}</p>}
            <div className="product-grid">
              {catalogStatus === 'loading' ? null : filteredProducts.length ? filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  language={language}
                  saved={savedProductIds.has(product.id)}
                  onToggleSave={toggleSavedProduct}
                  onBuy={openBuyModal}
                  onTicket={openTicketPage}
                  onViewDescription={openDescriptionModal}
                  buyLabel={t.contactToBuy}
                  descriptionLabel={t.viewDescription}
                  ticketLabel={t.ticket}
                />
              )) : (
                <div className="empty-state">
                  <p>{t.noResult}</p>
                  <div className="empty-state-actions">
                    <a className="button contact-action contact-action-zalo" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
                    <a className="button contact-action contact-action-telegram" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">{t.telegram}</a>
                    {storefrontForms ? (
                      <a className="button contact-action contact-action-ticket" href="/ticket/" onClick={(event) => followPageLink(event, '/ticket/')}>{t.ticket}</a>
                    ) : (
                      <a className="button contact-action contact-action-ticket" href={TICKET_LINK} target="_blank" rel="noreferrer">{t.ticket}</a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        </>}
      </main>

      <StoreFooter language={language} saved={savedProductIds.size} onHome={goToStore} onNavigate={followPageLink} />

      {notice && <div className="toast">{notice}</div>}

      {modal && (
        <ProductDialog closeLabel={t.close} onClose={() => setModal(null)}>
          {modal === 'description' ? (
            <div className="contact-sheet">
              <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
              <h2 id="product-dialog-title">{t.viewDescription}</h2>
              <div className="product-detail-summary">
                <img src={selectedProduct?.image} alt="" />
                <div>
                  <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
                  <dl className="detail-list">
                    <div><dt>{t.priceLabel}</dt><dd>{formatPrice(selectedProduct?.price, selectedProduct?.priceText, language)}</dd></div>
                    <div><dt>{t.sellerLabel}</dt><dd>{selectedProduct?.sellerName || 'Patrick Tech Media'}</dd></div>
                  </dl>
                </div>
              </div>
              <div className="description-sheet">
                {selectedProduct?.description
                  ? <CatalogDescription text={language === 'en'
                    ? translateCatalogText(selectedProduct.description, 'en')
                    : selectedProduct.description} />
                  : t.noDescription}
              </div>
              {selectedProduct?.path ? <a className="catalog-link" href={selectedProduct.path} target="_blank" rel="noreferrer">{t.catalogLink}</a> : null}
              <button className="button button-primary button-full" onClick={() => setModal('contact')}>{t.contactToBuy}</button>
            </div>
          ) : (
            <div className="contact-sheet">
              <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
              <h2 id="product-dialog-title">{t.contactTitle}</h2>
              <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
              <div className="contact-links">
                {purchaseForm && <a className="button button-primary button-full" href={purchaseForm} target="_blank" rel="noreferrer">{t.openOrderForm}</a>}
                <a className="button button-primary button-full" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
                <a className="button button-secondary button-full" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">{t.telegram}</a>
              </div>
            </div>
          )}
        </ProductDialog>
      )}
    </div>
  );
}





