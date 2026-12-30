import { useEffect, useMemo, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { cleanCatalogProduct, isOutOfStock, preorderLabel } from './catalog-text.js';
import { applyStorefrontChanges, CHECKOUT_URL, isPayable, isStartingPrice, splitTitle } from './product-price.js';
import { BuyButton, StoreHome } from './StoreHome.jsx';
import { BRAND_NOTE, categories as catalogCategoryLabels, googleFormUrl, MEDIA_URL, pages, STORE_LOGO, TELEGRAM_LINK, ZALO_LINK } from './store-metadata.js';
import { LuckyWheelBanner, LuckyWheelPage, luckyWheelPath, luckyWheelTitle } from './LuckyWheel.jsx';
import { FlashSaleBanner } from './FlashSaleBanner.jsx';
import { RefundCalculator, refundPath, refundTitle } from './RefundCalculator.jsx';

const TICKET_LINK = import.meta.env.VITE_TICKET_URL || 'https://telegram-ticket-system.vercel.app/';


function getRequestForms(product) {
  const order = googleFormUrl(import.meta.env.VITE_ORDER_FORM_URL, product, import.meta.env.VITE_ORDER_FORM_PRODUCT_ENTRY);
  const warranty = googleFormUrl(import.meta.env.VITE_WARRANTY_FORM_URL, product, import.meta.env.VITE_WARRANTY_FORM_PRODUCT_ENTRY);
  return order && warranty && order !== warranty ? { order, warranty } : null;
}

const staticLandingElement = document.querySelector('[data-store-landing]');
const staticLanding = staticLandingElement && {
  route: staticLandingElement.dataset.storeLanding,
  title: staticLandingElement.dataset.storeTitle,
  content: staticLandingElement.innerHTML,
};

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

import { ResourceLibrary, resourceSections } from './ResourceLibrary.jsx';
import { ResourceDirectory } from './ResourceDirectory.jsx';

const copy = {
  vi: {
    language: 'English',
    visitSite: 'Tin công nghệ',
    viewAll: 'Xem tất cả',
    skipProducts: 'Bỏ qua tới sản phẩm',
    menu: 'Menu',
    outOfStock: 'Tạm hết',
    close: 'Đóng',
    noResult: 'Chưa có sản phẩm trong danh mục này.',
    noSearchResult: (query) => `Không tìm thấy sản phẩm cho '${query}'.`,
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
    headerOrder: 'Bảo hành',
    askZalo: 'Hỏi qua Zalo',
    openPage: 'Mở trang riêng của sản phẩm',
    viewDescription: '\u004d\u00f4 t\u1ea3',
    noDescription: 'Catalog ch\u01b0a c\u00f3 m\u00f4 t\u1ea3 chi ti\u1ebft cho s\u1ea3n ph\u1ea9m n\u00e0y.',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Chi tiết yêu cầu',
    supportWarranty: 'Hỗ trợ / Bảo hành',
    ticketTitle: 'Gửi yêu cầu trực tiếp',
    ticketIntro: 'Chọn nơi bạn đã mua hàng để gửi yêu cầu nhanh nhất.',
    ticketFallbackIntro: 'Điền biểu mẫu bên dưới để gửi yêu cầu đến Patrick Tech.',
    chooseRequestForm: 'Bạn cần hỗ trợ gì?',
    openOrderForm: 'Mở biểu mẫu đặt hàng',
    openWarrantyForm: 'Mở biểu mẫu bảo hành',
    warrantySignIn: 'Điền biểu mẫu, đính kèm được ảnh lỗi. Biểu mẫu yêu cầu đăng nhập Google.',
    boughtOnline: 'Mua trên web hoặc bot',
    boughtOnlineHelp: 'Mở đơn, bấm Báo lỗi / Bảo hành rồi mô tả lỗi. Shop nhận được ngay.',
    openMyOrder: 'Mở đơn trên web',
    openBot: 'Mở bot Telegram',
    boughtZalo: 'Mua qua Zalo',
    orderElse: 'Đặt hàng qua biểu mẫu',
    ticketContactTitle: 'Cần hỗ trợ nhanh?',
    ticketContactSection: '1. Thông tin liên hệ nhận kết quả',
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
    ticketWarranty: 'Bảo hành / hỗ trợ đơn hàng',
    ticketNewTask: 'Đặt hàng / yêu cầu mới',
    ticketDetailsPlaceholder: 'Mô tả sản phẩm, vấn đề hoặc điều bạn cần hỗ trợ...',
    ticketSend: 'Gửi ticket',
    ticketSending: 'Đang gửi...',
    ticketSuccess: 'Đã tạo ticket',
    ticketSuccessText: 'Mã ticket của bạn là',
    ticketError: 'Chưa gửi được ticket. Vui lòng thử lại hoặc liên hệ qua Telegram.',
  },
  en: {
    language: 'Tiếng Việt',
    visitSite: 'Tech news',
    viewAll: 'View all',
    skipProducts: 'Skip to products',
    menu: 'Menu',
    outOfStock: 'Out of stock',
    close: 'Close',
    noResult: 'There are no products in this category yet.',
    noSearchResult: (query) => `No products found for '${query}'.`,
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
    headerOrder: 'Warranty',
    askZalo: 'Ask on Zalo',
    openPage: 'Open the product page',
    viewDescription: 'Description',
    noDescription: 'This product does not have a detailed catalog description yet.',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Request details',
    supportWarranty: 'Support / Warranty',
    ticketTitle: 'Send a request directly',
    ticketIntro: 'Choose where you bought your product to send a request.',
    ticketFallbackIntro: 'Use the form below to send a request to Patrick Tech.',
    chooseRequestForm: 'How can we help?',
    openOrderForm: 'Open order form',
    openWarrantyForm: 'Open warranty form',
    warrantySignIn: 'Fill in the form and attach a screenshot. It requires a Google sign-in.',
    boughtOnline: 'Bought on the web or in the bot',
    boughtOnlineHelp: 'Open your order, press Báo lỗi / Bảo hành and describe the problem. The shop gets it right away.',
    openMyOrder: 'Open my web order',
    openBot: 'Open the Telegram bot',
    boughtZalo: 'Bought on Zalo',
    orderElse: 'Order with a form',
    ticketContactTitle: 'Need a quick reply?',
    ticketContactSection: '1. Contact information',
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
    ticketWarranty: 'Warranty / order support',
    ticketNewTask: 'New order / request',
    ticketDetailsPlaceholder: 'Describe the product, issue, or support you need...',
    ticketSend: 'Send ticket',
    ticketSending: 'Sending...',
    ticketSuccess: 'Ticket created',
    ticketSuccessText: 'Your ticket code is',
    ticketError: 'The ticket could not be sent. Please try again or contact us on Telegram.',
  }
};

const VND_PER_USD = Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 26000;

const catalogCategoryOptions = Object.keys(catalogCategoryLabels);

function localizedCategory(product, language) {
  const category = product?.catalogCategory;
  return catalogCategoryLabels[category]?.[language] || (language === 'en' ? 'Digital products' : 'Sản phẩm số');
}

const formatPrice = (value, fallbackText, language) => {
  if (isOutOfStock(fallbackText)) return language === 'en' ? copy.en.outOfStock : fallbackText;
  if (typeof value === 'number' && value > 0) {
    const from = isStartingPrice({ priceText: fallbackText }) ? (language === 'en' ? 'From ' : 'Từ ') : '';
    if (language === 'en') {
      return from + '≈' + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
    }
    return `${from}${new Intl.NumberFormat('vi-VN').format(value)}đ`;
  }
  if (language === 'en') return 'Contact us';
  return fallbackText || 'Liên hệ';
};


function ProductPrice({ product, language }) {
  const approximate = language === 'en' && product?.price > 0 && !isOutOfStock(product.priceText);
  const preorder = preorderLabel(product, language);
  return <>
    <strong>{formatPrice(product?.price, product?.priceText, language)}</strong>
    {preorder && <small className="product-availability">{preorder}</small>}
    {approximate && <small className="vnd-payment-note">{`${new Intl.NumberFormat('en-US').format(product.price)} VND`}</small>}
  </>;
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

function normalizeProduct(product) {
  const { title, description, priceText } = cleanCatalogProduct(product);
  return {
    ...product,
    id: String(product.id ?? product.path ?? title),
    title,
    catalogCategory: product.catalogCategory || 'software',
    priceText,
    outOfStock: isOutOfStock(priceText),
    seoPath: product.catalogCategory !== 'social' && /^\/san-pham\/[a-z0-9-]+\/$/.test(product.seoPath ?? '') ? product.seoPath : null,
    image: product.image || product.images?.[0] || 'https://stc-zh5.zdn.vn/catalog/thumb-fail.png',
    description: isDescriptionNoise(description, priceText) ? '' : description,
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
      <img src={STORE_LOGO} width="34" height="34" alt="Patrick Tech" />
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
          <p>{BRAND_NOTE} · <a href={MEDIA_URL}>patricktechmedia.com</a></p>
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
            <li><a href="/gioi-thieu/">{t.footerAbout}</a></li>
            <li><a href="/cau-hoi-thuong-gap/">{language === 'vi' ? 'Câu hỏi thường gặp' : 'FAQ'}</a></li>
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

function ProductDialog({ closeLabel, onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!dialog.current.open) dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      className="product-dialog"
      role="dialog"
      aria-modal="true"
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
        <p>{requestForms ? t.ticketIntro : t.ticketFallbackIntro}</p>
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
            <div className="support-route">
              <h3>{t.boughtOnline}</h3>
              <p>{t.boughtOnlineHelp}</p>
              <a className="button button-primary button-full" href={CHECKOUT_URL + '?don=1'}>{t.openMyOrder}</a>
              <a className="button button-outline button-full" href="https://t.me/PatrickTech_Bot" target="_blank" rel="noreferrer">{t.openBot}</a>
            </div>
            <div className="support-route">
              <h3>{t.boughtZalo}</h3>
              <p id="warranty-sign-in">{t.warrantySignIn}</p>
              <a className="button button-secondary button-full" href={requestForms.warranty} target="_blank" rel="noreferrer" aria-describedby="warranty-sign-in">{t.openWarrantyForm}</a>
              <a className="button button-text" href={requestForms.order} target="_blank" rel="noreferrer">{t.orderElse}</a>
            </div>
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


function normalizeSearch(text) {
  return text.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .replace(/\b(?:office|microsoft)\s*365\b/g, 'microsoft365')
    .replace(/\b(?:yt|you\s*tube)\b/g, 'youtube')
    .replace(/\s+/g, '');
}

function readStoreFilters() {
  const params = new URLSearchParams(window.location.search);
  return { query: params.get('q') || '', category: params.get('cat') || 'all' };
}

function pageFromLocation() {
  const path = window.location.pathname.replace(/\/+$/, '') + '/';
  return path === staticLanding?.route || path === '/courses/' || path === '/ticket/' || path === refundPath || path === luckyWheelPath || resourceSections.some((section) => section.href === path)
    ? path
    : '/';
}

export default function App() {
  const [language, setLanguage] = useState(() => readStorePreference(languagePreferenceKey) === 'en' ? 'en' : 'vi');
  const [{ query, category }, setFilters] = useState(readStoreFilters);
  const [menuOpen, setMenuOpen] = useState(false);
  const modalOpener = useRef(null);
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [savedProductIds, setSavedProductIds] = useState(readSavedProductIds);
  const [products, setProducts] = useState([]);
  const [catalogStatus, setCatalogStatus] = useState('loading');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState(pageFromLocation);
  const [ticketSubmitting, setTicketSubmitting] = useState(false);
  const [ticketCode, setTicketCode] = useState('');
  const [ticketProductTitle, setTicketProductTitle] = useState(() => new URLSearchParams(window.location.search).get('product') || '');

  const t = copy[language];
  const purchaseForm = selectedProduct && modal ? getRequestForms(selectedProduct.title)?.order : null;
  const isLibraryPage = activePage === '/courses/';
  const activeResourceSection = resourceSections.find((section) => section.href === activePage);
  const searchIndex = useMemo(() => products.map((product) => ({
    product,
    text: normalizeSearch([product.title, product.description, ...Object.values(catalogCategoryLabels[product.catalogCategory] ?? {})].join(' ')),
  })).sort((a, b) => Number(a.product.outOfStock) - Number(b.product.outOfStock)), [products]);
  const visibleCategories = [
    { id: 'all', label: language === 'vi' ? 'Tất cả' : 'All' },
    ...catalogCategoryOptions.filter((id) => products.some((product) => product.catalogCategory === id))
      .map((id) => ({ id, label: catalogCategoryLabels[id][language] })),
  ];
  const isStaticLanding = activePage === staticLanding?.route;
  const activeCategory = visibleCategories.some(({ id }) => id === category) ? category : 'all';
  const categoryProducts = searchIndex.filter(({ product }) =>
    activeCategory === 'all' || product.catalogCategory === activeCategory
  );
  const search = normalizeSearch(query);
  const filteredProducts = categoryProducts.filter(({ text }) => text.includes(search)).map(({ product }) => product);

  function updateFilters(nextQuery, nextCategory) {
    setFilters({ query: nextQuery, category: nextCategory });
    const url = new URL(window.location.href);
    const trimmed = nextQuery.trim();
    if (trimmed) url.searchParams.set('q', trimmed);
    else url.searchParams.delete('q');
    if (nextCategory === 'all') url.searchParams.delete('cat');
    else url.searchParams.set('cat', nextCategory);
    window.history.replaceState(window.history.state, '', url);
  }

  useEffect(() => {
    const restorePage = () => {
      setActivePage(pageFromLocation());
      setFilters(readStoreFilters());
      setMenuOpen(false);
      modalOpener.current = null;
      setSelectedProduct(null);
      setTicketCode('');
      setTicketProductTitle(new URLSearchParams(window.location.search).get('product') || '');
      setModal(null);
    };
    window.addEventListener('popstate', restorePage);
    return () => window.removeEventListener('popstate', restorePage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = isStaticLanding ? 'vi' : language;
    if (isStaticLanding) {
      document.title = staticLanding.title;
      return;
    }
    const pageTitles = {
      '/': 'Premium accounts and digital products',
      '/courses/': 'Resource library',
      '/ticket/': 'Orders and warranty support',
      [luckyWheelPath]: luckyWheelTitle[language],
      [refundPath]: refundTitle[language],
    };
    const pageTitle = pageTitles[activePage] ?? activeResourceSection?.label[language];
    document.title = (language === 'vi' && pages[activePage]?.title)
      || (pageTitle ? `${pageTitle} | Patrick Tech Store` : 'Patrick Tech Store');
  }, [activePage, activeResourceSection, isStaticLanding, language]);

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

  const openDescriptionModal = (product, opener) => {
    modalOpener.current = opener;
    setSelectedProduct(product);
    setModal('description');
  };

  const closeModal = () => {
    setModal(null);
    modalOpener.current?.focus({ preventScroll: true });
    modalOpener.current = null;
  };

  const selectPage = (page, destination = page) => {
    modalOpener.current = null;
    setModal(null);
    setMenuOpen(false);
    setActivePage(page);
    window.history.pushState({}, '', destination);
    if (page === '/') setFilters(readStoreFilters());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const followPageLink = (event, page) => {
    if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

    event.preventDefault();
    if (activePage === page) {
      setMenuOpen(false);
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
    const productTitle = selectedProduct?.title || ticketProductTitle;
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
    const title = product?.title || '';
    setSelectedProduct(product);
    setTicketProductTitle(title);
    setTicketCode('');
    selectPage('/ticket/', title ? `/ticket/?product=${encodeURIComponent(title)}` : '/ticket/');
  };

  useEffect(() => {
    let active = true;
    let loaded = false;

    async function loadProducts() {
      try {
        // Static catalog pre-fetched at build time (GitHub Pages has no server API).
        const response = await fetch('/catalog.json', { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('catalog fetch failed');
        const data = await response.json();
        if (active && Array.isArray(data.products)) {
          // The published catalog already holds the shop's own changes, so show it first and then refresh them.
          if (!loaded) setProducts(data.products.map(normalizeProduct));
          loaded = true;
          setCatalogStatus('ready');
          try {
            const response = await fetch(TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1', {signal: AbortSignal.timeout(6000)});
            if (response.ok) {
              const {changes} = await response.json();
              if (active) setProducts(applyStorefrontChanges(data.products, changes).map(normalizeProduct));
            }
          } catch { /* Danh mục đã xuất bản vẫn dùng được khi dịch vụ quản trị tạm ngưng. */ }
        } else if (active) {
          setCatalogStatus('error');
        }
      } catch {
        if (active && !loaded) {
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
      {activePage === '/' && <a className="skip-products" href="#products">{t.skipProducts}</a>}
      <header className="site-header" onKeyDown={(event) => {
        if (menuOpen && event.key === 'Escape') {
          setMenuOpen(false);
          document.getElementById('store-menu-toggle')?.focus();
        }
      }}>
        <div className="nav-wrap">
          <Logo onClick={goToStore} />
          <div className="header-controls">
            <a className="header-support" href="/ticket/" aria-current={activePage === '/ticket/' ? 'page' : undefined} onClick={(event) => followPageLink(event, '/ticket/')}>{t.headerOrder}</a>
            <button id="store-menu-toggle" className="store-menu-toggle" type="button" aria-label={t.menu} aria-expanded={menuOpen} aria-controls="store-nav" onClick={() => setMenuOpen((open) => !open)}>
              <Menu size={24} aria-hidden="true" />
            </button>
            <nav id="store-nav" className={menuOpen ? 'store-nav is-open' : 'store-nav'} aria-label={t.menu}>
              <a className="nav-link" href="/courses/" aria-current={isLibraryPage ? 'page' : undefined} onClick={(event) => followPageLink(event, '/courses/')}>
                {language === 'vi' ? 'Tài liệu' : 'Resources'}
              </a>
              <a className="nav-link" href="/gioi-thieu/" aria-current={activePage === '/gioi-thieu/' ? 'page' : undefined}>{t.footerAbout}</a>
              <a className="nav-link" href="/cau-hoi-thuong-gap/" aria-current={activePage === '/cau-hoi-thuong-gap/' ? 'page' : undefined}>{language === 'vi' ? 'Câu hỏi thường gặp' : 'FAQ'}</a>
              <a className="nav-link" href={MEDIA_URL} target="_blank" rel="noreferrer">{t.visitSite}</a>
              {!isStaticLanding && <button className="nav-link nav-language" onClick={toggleLanguage}>{t.language}</button>}
            </nav>
          </div>
        </div>
      </header>

      <main>
        {isStaticLanding ? (
          // The build escapes catalog text before writing the static article.
          <article className="seo-landing" dangerouslySetInnerHTML={{ __html: staticLanding.content }} />
        ) : activePage === luckyWheelPath ? (
          <LuckyWheelPage language={language} onNavigate={followPageLink} zaloLink={ZALO_LINK} telegramLink={TELEGRAM_LINK} />
        ) : isLibraryPage ? (
          <ResourceLibrary language={language} onBackToStore={goToStore} onOpenSection={followPageLink} />
        ) : activeResourceSection ? (
          <ResourceDirectory key={activeResourceSection.catalog} section={activeResourceSection} language={language} contentApi={TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1'} onBack={(event) => followPageLink(event, '/courses/')} />
        ) : activePage === '/ticket/' ? (
          <TicketPage language={language} selectedProduct={selectedProduct} productTitle={ticketProductTitle} ticketCode={ticketCode} ticketSubmitting={ticketSubmitting} onSubmit={submitTicket} onBack={() => selectPage('/')} onNavigate={followPageLink} />
        ) : activePage === refundPath ? (
          <RefundCalculator language={language} supportLabel={t.supportWarranty} onBack={(event) => followPageLink(event, '/ticket/')} />
        ) : (
          <StoreHome
            language={language} products={filteredProducts} categories={visibleCategories} activeCategory={activeCategory}
            query={query} onFilter={updateFilters} status={catalogStatus}
            notes={{ loading: t.loadingProducts, error: t.catalogError, none: t.noResult, noSearch: t.noSearchResult }}
            savedIds={savedProductIds} onToggleSave={toggleSavedProduct} onView={openDescriptionModal}
            renderPrice={(product) => <ProductPrice product={product} language={language} />}
            zaloLink={ZALO_LINK} telegramLink={TELEGRAM_LINK} onNavigate={followPageLink}
          >
            <FlashSaleBanner language={language} />
            <LuckyWheelBanner language={language} onNavigate={followPageLink} />
          </StoreHome>
        )}
      </main>

      <StoreFooter language={language} saved={savedProductIds.size} onHome={goToStore} onNavigate={followPageLink} />

      {notice && <div className="toast">{notice}</div>}

      {modal && selectedProduct && (
        <ProductDialog closeLabel={t.close} onClose={closeModal}>
          <div className="product-sheet">
            <div className="product-sheet-top">
              <img src={selectedProduct.image} alt="" width="132" height="132" />
              <div>
                <p className="card-tag">{splitTitle(selectedProduct.title).tag || localizedCategory(selectedProduct, language)}</p>
                <h2 id="product-dialog-title">{splitTitle(selectedProduct.title).name}</h2>
                <div className="card-price"><ProductPrice product={selectedProduct} language={language} /></div>
              </div>
            </div>
            <div className="product-sheet-actions">
              <BuyButton product={selectedProduct} language={language} zaloLink={ZALO_LINK} />
              {purchaseForm && !selectedProduct.outOfStock && !isPayable(selectedProduct) && <a className="button button-outline" href={purchaseForm} target="_blank" rel="noreferrer">{t.openOrderForm}</a>}
              <a className="button button-outline" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.askZalo}</a>
              <a className="button button-outline" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">Telegram</a>
            </div>
            <div className="description-sheet" tabIndex={0} role="region" aria-label={t.viewDescription}>
              {selectedProduct.description ? <CatalogDescription text={selectedProduct.description} /> : t.noDescription}
            </div>
            {selectedProduct.seoPath && <a className="product-sheet-link" href={selectedProduct.seoPath}>{t.openPage}</a>}
          </div>
        </ProductDialog>
      )}
    </div>
  );
}
