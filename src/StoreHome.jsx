import { useEffect, useState } from 'react';
import { ArrowRight, Heart, MessageCircle, Search, ShieldCheck, ShoppingBag, Zap } from 'lucide-react';
import { checkoutUrl, splitTitle } from './product-price.js';
import './store-home.css';

const pageSize = 24;
const quickSearches = ['ChatGPT', 'Canva', 'CapCut', 'YouTube', 'Gemini', 'Grok', 'Claude', 'Adobe', 'Netflix', 'Office 365'];

const copy = {
  vi: {
    title: 'Tài khoản Premium, API Key và công cụ số',
    intro: 'Chọn gói, thanh toán qua PayOS và nhận hàng qua Zalo.',
    search: 'Tìm gói, ví dụ Canva', find: 'Tìm', quick: 'Tìm nhanh',
    points: ['Giá niêm yết VNĐ', 'Thanh toán PayOS', 'Hỗ trợ qua Zalo, Telegram'],
    categories: 'Danh mục', all: 'Tất cả', saved: 'Đã lưu', sort: 'Sắp xếp',
    sorts: { default: 'Mặc định', low: 'Giá thấp đến cao', high: 'Giá cao đến thấp' },
    count: (total) => `${total} sản phẩm`, more: (total) => `Xem thêm ${total} sản phẩm`,
    buy: 'Mua ngay', quote: 'Hỏi giá', notify: 'Báo khi có hàng', details: 'Chi tiết',
    save: 'Lưu sản phẩm', view: (name) => `Xem chi tiết ${name}`, clear: 'Xoá bộ lọc',
    helpTitle: 'Chưa chọn được gói phù hợp?', helpText: 'Nhắn shop nhu cầu và thiết bị bạn đang dùng để được tư vấn.', support: 'Gửi yêu cầu bảo hành',
  },
  en: {
    title: 'Premium accounts, API keys and digital tools',
    intro: 'Pick a plan, pay with PayOS and receive your order on Zalo.',
    search: 'Search, e.g. Canva', find: 'Search', quick: 'Popular',
    points: ['Prices listed in VND', 'PayOS payment', 'Support on Zalo and Telegram'],
    categories: 'Categories', all: 'All', saved: 'Saved', sort: 'Sort',
    sorts: { default: 'Default', low: 'Price: low to high', high: 'Price: high to low' },
    count: (total) => `${total} products`, more: (total) => `Show ${total} more products`,
    buy: 'Buy now', quote: 'Ask for price', notify: 'Notify me', details: 'Details',
    save: 'Save product', view: (name) => `View details of ${name}`, clear: 'Clear filters',
    helpTitle: 'Not sure which plan fits?', helpText: 'Tell us what you need and which device you use.', support: 'Request warranty support',
  },
};

export function BuyButton({ product, language, zaloLink, className = 'button button-primary', onAsk }) {
  const t = copy[language];
  const checkout = checkoutUrl(product);
  if (checkout) return <a className={className} href={checkout}><ShoppingBag size={17} aria-hidden="true" />{t.buy}</a>;
  if (product.outOfStock) return <a className={`${className} is-quiet`} href={zaloLink} target="_blank" rel="noreferrer">{t.notify}</a>;
  if (onAsk) return <button type="button" className={`${className} is-quiet`} onClick={onAsk}>{t.quote}</button>;
  return <a className={`${className} is-quiet`} href={zaloLink} target="_blank" rel="noreferrer">{t.quote}</a>;
}

function ProductCard({ product, language, saved, onToggleSave, onView, renderPrice, zaloLink, eager }) {
  const t = copy[language];
  const { tag, name } = splitTitle(product.title);
  return (
    <article className={product.outOfStock ? 'card is-out' : 'card'}>
      <div className="card-top">
        <button type="button" className="card-image" aria-label={t.view(name)} onClick={(event) => onView(product, event.currentTarget)}>
          <img src={product.image} alt="" width="300" height="300" loading={eager ? 'eager' : 'lazy'} decoding="async" />
        </button>
        <button type="button" className={saved ? 'card-save is-saved' : 'card-save'} aria-label={`${t.save}: ${name}`} aria-pressed={saved} onClick={() => onToggleSave(product.id)}>
          <Heart size={19} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="card-body">
        {tag && <span className="card-tag">{tag}</span>}
        <h3>{product.seoPath ? <a href={product.seoPath}>{name}</a> : name}</h3>
        <div className="card-price">{renderPrice(product)}</div>
        <div className="card-actions">
          <BuyButton product={product} language={language} zaloLink={zaloLink} className="card-buy" />
          <button type="button" className="card-details" onClick={(event) => onView(product, event.currentTarget)}>{t.details}</button>
        </div>
      </div>
    </article>
  );
}

function sortProducts(products, order) {
  if (order === 'default') return products;
  const rank = (product) => product.outOfStock ? 2 : product.price > 0 ? 0 : 1;
  return [...products].sort((a, b) => rank(a) - rank(b) || (order === 'low' ? 1 : -1) * ((a.price || 0) - (b.price || 0)));
}

export function StoreHome({
  language, products, categories, activeCategory, query, onFilter, status, notes, savedIds, onToggleSave, onView,
  renderPrice, zaloLink, telegramLink, onNavigate, children,
}) {
  const t = copy[language];
  const [order, setOrder] = useState('default');
  const [onlySaved, setOnlySaved] = useState(false);
  const [limit, setLimit] = useState(pageSize);
  useEffect(() => { setLimit(pageSize); }, [query, activeCategory, order, onlySaved]);

  const savedView = onlySaved && savedIds.size > 0;
  const shown = sortProducts(savedView ? products.filter(({ id }) => savedIds.has(id)) : products, order);
  const rest = Math.max(0, shown.length - limit);
  const toProducts = () => document.getElementById('products')?.scrollIntoView({ block: 'start' });

  return (
    <>
      <section className="store-hero">
        <div className="store-hero-inner">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
          <form className="store-search" role="search" onSubmit={(event) => { event.preventDefault(); toProducts(); }}>
            <Search size={20} aria-hidden="true" />
            <input type="search" value={query} enterKeyHint="search" onChange={(event) => onFilter(event.target.value, activeCategory)} placeholder={t.search} aria-label={t.search} />
            <button type="submit">{t.find}</button>
          </form>
          <div className="quick-search" role="group" aria-label={t.quick}>
            {quickSearches.map((term) => (
              <button type="button" key={term} aria-pressed={query === term} onClick={() => onFilter(query === term ? '' : term, 'all')}>{term}</button>
            ))}
          </div>
          <ul className="store-points">
            {[Zap, ShieldCheck, MessageCircle].map((Icon, index) => <li key={index}><Icon size={17} aria-hidden="true" />{t.points[index]}</li>)}
          </ul>
        </div>
      </section>
      {children}
      <section className="store-products" id="products" tabIndex={-1} aria-label={t.categories}>
        <div className="store-filter">
          <div className="category-chips" role="group" aria-label={t.categories}>
            {categories.map(({ id, label }) => (
              <button type="button" key={id} aria-pressed={!savedView && activeCategory === id} onClick={() => { setOnlySaved(false); onFilter(query, id); }}>{label}</button>
            ))}
            {savedIds.size > 0 && <button type="button" aria-pressed={savedView} onClick={() => setOnlySaved(!savedView)}>{t.saved} ({savedIds.size})</button>}
          </div>
        </div>
        <div className="store-toolbar">
          <p role="status">{status === 'ready' ? t.count(shown.length) : status === 'loading' ? notes.loading : ''}</p>
          <label>{t.sort}
            <select value={order} onChange={(event) => setOrder(event.target.value)}>
              {Object.entries(t.sorts).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
            </select>
          </label>
        </div>
        {status === 'error' && <p className="catalog-note is-warning">{notes.error}</p>}
        <div className="card-grid" aria-busy={status === 'loading'}>
          {status === 'loading' && Array.from({ length: 8 }, (_, index) => <div className="card-skeleton" key={index} aria-hidden="true" />)}
          {shown.slice(0, limit).map((product, index) => (
            <ProductCard key={product.id} product={product} language={language} saved={savedIds.has(product.id)} eager={index < 4}
              onToggleSave={onToggleSave} onView={onView} renderPrice={renderPrice} zaloLink={zaloLink} />
          ))}
        </div>
        {status === 'ready' && !shown.length && (
          <div className="store-empty">
            <p>{query.trim() ? notes.noSearch(query.trim()) : notes.none}</p>
            <button type="button" className="button button-outline" onClick={() => { setOnlySaved(false); onFilter('', 'all'); }}>{t.clear}</button>
          </div>
        )}
        {rest > 0 && <button type="button" className="store-more" onClick={() => setLimit(limit + pageSize)}>{t.more(Math.min(rest, pageSize))}</button>}
        <aside className="store-help">
          <div><h2>{t.helpTitle}</h2><p>{t.helpText}</p></div>
          <div className="store-help-links">
            <a className="button button-primary" href={zaloLink} target="_blank" rel="noreferrer">Zalo</a>
            <a className="button button-outline" href={telegramLink} target="_blank" rel="noreferrer">Telegram</a>
            <a className="button button-text" href="/ticket/" onClick={(event) => onNavigate(event, '/ticket/')}>{t.support}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
        </aside>
      </section>
    </>
  );
}
