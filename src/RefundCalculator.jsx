import { useState } from 'react';
import './refund-calculator.css';

export const refundPath = '/ticket/tinh-tien-hoan/';
export const refundTitle = { vi: 'Tính tiền hoàn', en: 'Refund calculator' };

const copy = {
  vi: {
    intro: 'Ước tính tiền hoàn theo số ngày bảo hành còn lại. Số ngày đã qua tính cả ngày mua và ngày phát sinh vấn đề.',
    warranty: 'Thời gian bảo hành (ngày)',
    purchaseDate: 'Ngày mua',
    issueDate: 'Ngày phát sinh vấn đề',
    price: 'Giá mua (VND)',
    calculate: 'Tính tiền hoàn',
    invalidDate: 'Ngày phát sinh vấn đề phải từ ngày mua trở đi.',
    total: 'Tổng tiền hoàn dự kiến',
    elapsed: 'Số ngày đã qua',
    remaining: 'Số ngày bảo hành còn lại',
    days: 'ngày',
  },
  en: {
    intro: 'Estimate your refund based on the remaining warranty days. The elapsed period includes both the purchase date and the date the issue began.',
    warranty: 'Warranty period (days)',
    purchaseDate: 'Purchase date',
    issueDate: 'Date the issue began',
    price: 'Purchase price (VND)',
    calculate: 'Calculate refund',
    invalidDate: 'The issue date must be on or after the purchase date.',
    total: 'Estimated total refund',
    elapsed: 'Elapsed days',
    remaining: 'Remaining warranty days',
    days: 'days',
  },
};

const millisecondsPerDay = 86_400_000;

export function RefundCalculator({ language, supportLabel, onBack }) {
  const [result, setResult] = useState(null);
  const [invalidDate, setInvalidDate] = useState(false);
  const t = copy[language];

  const calculate = (event) => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const purchaseDate = fields.purchaseDate.valueAsNumber;
    const issueDate = fields.issueDate.valueAsNumber;

    if (issueDate < purchaseDate) {
      setResult(null);
      setInvalidDate(true);
      fields.issueDate.focus();
      return;
    }

    const warrantyDays = fields.warranty.valueAsNumber;
    const elapsedDays = (issueDate - purchaseDate) / millisecondsPerDay + 1;
    const remainingDays = Math.max(0, warrantyDays - elapsedDays);
    const price = BigInt(fields.price.valueAsNumber);
    const divisor = BigInt(warrantyDays);
    // Round the proportional refund to the nearest whole đồng.
    const refund = (price * BigInt(remainingDays) + divisor / 2n) / divisor;
    setInvalidDate(false);
    setResult({ elapsedDays, remainingDays, refund });
  };

  return (
    <section className="ticket-page refund-page" aria-labelledby="refund-title">
      <div className="ticket-page-intro">
        <a className="button button-text refund-back" href="/ticket/" onClick={onBack}>
          <b aria-hidden="true">←</b> {supportLabel}
        </a>
        <h1 id="refund-title">{refundTitle[language]}</h1>
        <p>{t.intro}</p>
      </div>
      <div className="ticket-page-form refund-card">
        <form onSubmit={calculate} onChange={() => { setResult(null); setInvalidDate(false); }}>
          <label>
            {t.warranty}
            <input type="number" name="warranty" inputMode="numeric" min="1" max={Number.MAX_SAFE_INTEGER} step="1" placeholder="30" required />
          </label>
          <div className="ticket-form-grid">
            <label>
              {t.purchaseDate}
              <input type="date" name="purchaseDate" required />
            </label>
            <label>
              {t.issueDate}
              <input type="date" name="issueDate" required aria-invalid={invalidDate || undefined} aria-describedby={invalidDate ? 'refund-date-error' : undefined} />
            </label>
          </div>
          <label>
            {t.price}
            <input type="number" name="price" inputMode="numeric" min="0" max={Number.MAX_SAFE_INTEGER} step="1" placeholder="300000" required />
          </label>
          {invalidDate && <p id="refund-date-error" className="refund-error" role="alert">{t.invalidDate}</p>}
          <button className="button button-primary button-full" type="submit">{t.calculate}</button>
        </form>
        <div role="status">
          {result && (
            <div className="refund-result">
              <h2>{t.total}</h2>
              <strong>{new Intl.NumberFormat(language === 'vi' ? 'vi-VN' : 'en', { style: 'currency', currency: 'VND' }).format(result.refund)}</strong>
              <dl>
                <div><dt>{t.elapsed}</dt><dd>{result.elapsedDays} {t.days}</dd></div>
                <div><dt>{t.remaining}</dt><dd>{result.remainingDays} {t.days}</dd></div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
