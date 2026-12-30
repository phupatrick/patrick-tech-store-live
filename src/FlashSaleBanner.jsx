import { useEffect, useState } from 'react';
import { ArrowRight, Zap } from 'lucide-react';
import { CHECKOUT_URL, splitTitle } from './product-price.js';

const vnd = (value) => `${new Intl.NumberFormat('vi-VN').format(value)}đ`;

// Shows nothing unless the shop has a sale running. The price and places left are checked again at checkout.
export function FlashSaleBanner({ language }) {
  const [sales, setSales] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${CHECKOUT_URL}api/catalog?view=sales`, { signal: AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]) })
      .then((response) => (response.ok ? response.json() : {}))
      .then((data) => { if (Array.isArray(data.sales)) setSales(data.sales); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const vi = language === 'vi';
  return sales.slice(0, 3).map((sale) => (
    <aside className="wheel-promo sale-promo" key={sale.ref}>
      <a href={`${CHECKOUT_URL}?sp=${encodeURIComponent(sale.ref)}`}>
        <Zap size={22} aria-hidden="true" />
        <strong>
          Flash Sale: {splitTitle(sale.name).name}
          <small>{vnd(sale.price)} <s>{vnd(sale.was)}</s> · {vi ? `còn ${sale.saleLeft} suất` : `${sale.saleLeft} left`}</small>
        </strong>
        <span>{vi ? 'Mua ngay' : 'Buy now'}<ArrowRight size={17} aria-hidden="true" /></span>
      </a>
    </aside>
  ));
}
