import { useState } from 'react';
import './refund-calculator.css';

export const refundPath = '/ticket/tinh-tien-hoan/';
export const refundTitle = { vi: 'Tính tiền hoàn', en: 'Refund calculator' };

const copy = {
  vi: {
    intro: 'Ước tính tiền hoàn theo số ngày bảo hành còn lại. Số ngày đã qua tính cả ngày mua và ngày phát sinh vấn đề.',
    warranty: 'Thời gian bảo hành ban đầu (ngày)',
    pastWarranty: 'Bảo hành trước đó (nếu có)',
    pastWarrantyHint: 'Nhập số ngày được cộng thêm sau mỗi lần bảo hành.',
    extension: (number) => `Lần ${number} (ngày)`,
    addExtension: 'Thêm lần bảo hành',
    purchaseDate: 'Ngày mua',
    issueDate: 'Ngày phát sinh vấn đề',
    price: 'Giá mua (VND)',
    calculate: 'Tính tiền hoàn',
    invalidDate: 'Ngày phát sinh vấn đề phải từ ngày mua trở đi.',
    total: 'Tổng tiền hoàn dự kiến',
    totalWarranty: 'Tổng thời gian bảo hành',
    elapsed: 'Số ngày đã qua',
    remaining: 'Số ngày bảo hành còn lại',
    days: 'ngày',
  },
  en: {
    intro: 'Estimate your refund based on the remaining warranty days. The elapsed period includes both the purchase date and the date the issue began.',
    warranty: 'Original warranty period (days)',
    pastWarranty: 'Previous warranty extensions (optional)',
    pastWarrantyHint: 'Enter the number of days added each time.',
    extension: (number) => `Extension ${number} (days)`,
    addExtension: 'Add warranty extension',
    purchaseDate: 'Purchase date',
    issueDate: 'Date the issue began',
    price: 'Purchase price (VND)',
    calculate: 'Calculate refund',
    invalidDate: 'The issue date must be on or after the purchase date.',
    total: 'Estimated total refund',
    totalWarranty: 'Total warranty period',
    elapsed: 'Elapsed days',
    remaining: 'Remaining warranty days',
    days: 'days',
  },
};

const millisecondsPerDay = 86_400_000;
export function RefundCalculator({ language, supportLabel, onBack }) {
  const [result, setResult] = useState(null);
  const [invalidDate, setInvalidDate] = useState(false);
  const [extensionCount, setExtensionCount] = useState(1);
  const warrantyExtensions = Array.from({ length: extensionCount }, (_, index) => index + 1);
  const t = copy[language];
  const locale = language === 'vi' ? 'vi-VN' : 'en';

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

    const extensionDays = warrantyExtensions.reduce(
      (days, number) => days + BigInt(fields.namedItem(`extension${number}`).valueAsNumber || 0),
      0n,
    );
    const warrantyDays = BigInt(fields.warranty.valueAsNumber) + extensionDays;
    const elapsedDays = BigInt((issueDate - purchaseDate) / millisecondsPerDay + 1);
    const remainingDays = warrantyDays > elapsedDays ? warrantyDays - elapsedDays : 0n;
    const price = BigInt(fields.price.valueAsNumber);
    // Round the proportional refund to the nearest whole đồng.
    const refund = (price * remainingDays + warrantyDays / 2n) / warrantyDays;
    setInvalidDate(false);
    setResult({ warrantyDays, extensionDays, elapsedDays, remainingDays, refund });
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
          <details className="refund-extensions" onInvalid={(event) => { event.currentTarget.open = true; }}>
            <summary>{t.pastWarranty}</summary>
            <p>{t.pastWarrantyHint}</p>
            <div className="ticket-form-grid">
              {warrantyExtensions.map((number) => (
                <label key={number}>
                  {t.extension(number)}
                  <input type="number" name={`extension${number}`} inputMode="numeric" min="0" max={Number.MAX_SAFE_INTEGER} step="1" autoFocus={number > 1 && number === extensionCount} />
                </label>
              ))}
            </div>
            <button className="button button-text refund-add-extension" type="button" onClick={() => setExtensionCount((count) => count + 1)}>
              <b aria-hidden="true">+</b> {t.addExtension}
            </button>
          </details>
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
              <strong>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'VND' }).format(result.refund)}</strong>
              <dl>
                {result.extensionDays > 0n && (
                  <div><dt>{t.totalWarranty}</dt><dd>{result.warrantyDays.toLocaleString(locale)} {t.days}</dd></div>
                )}
                <div><dt>{t.elapsed}</dt><dd>{result.elapsedDays.toLocaleString(locale)} {t.days}</dd></div>
                <div><dt>{t.remaining}</dt><dd>{result.remainingDays.toLocaleString(locale)} {t.days}</dd></div>
              </dl>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
