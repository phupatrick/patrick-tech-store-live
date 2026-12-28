import { useState } from 'react';
import './refund-calculator.css';

export const refundPath = '/ticket/tinh-tien-hoan/';
export const refundTitle = { vi: 'Tính tiền hoàn', en: 'Refund calculator' };

const copy = {
  vi: {
    intro: 'Ước tính tiền hoàn theo số ngày bảo hành còn lại. Số ngày đã qua tính cả ngày mua và ngày phát sinh vấn đề.',
    warranty: 'Thời gian bảo hành ban đầu (ngày)',
    purchaseDate: 'Ngày mua',
    issueDate: 'Ngày phát sinh vấn đề',
    price: 'Giá mua (VND)',
    calculate: 'Tính tiền hoàn',
    invalidDate: 'Ngày phát sinh vấn đề phải từ ngày mua trở đi.',
    total: 'Tổng tiền hoàn dự kiến',
    remaining: 'Số ngày bảo hành còn lại',
    elapsed: 'Tổng số ngày đã sử dụng',
    days: 'ngày',
  },
  en: {
    intro: 'Estimate your refund based on the remaining warranty days. The elapsed period includes both the purchase date and the date the issue began.',
    warranty: 'Original warranty period (days)',
    purchaseDate: 'Purchase date',
    issueDate: 'Date the issue began',
    price: 'Purchase price (VND)',
    calculate: 'Calculate refund',
    invalidDate: 'The issue date must be on or after the purchase date.',
    total: 'Estimated total refund',
    remaining: 'Remaining warranty days',
    elapsed: 'Total days used',
    days: 'days',
  },
};

const millisecondsPerDay = 86_400_000;
const inclusiveDays = (start, end) => BigInt((end - start) / millisecondsPerDay + 1);

export function RefundForm({ language, adminFields, renderReceipt }) {
  const [result, setResult] = useState(null);
  const [dateError, setDateError] = useState(null);
  const t = copy[language];
  const locale = language === 'vi' ? 'vi-VN' : 'en';

  const calculate = (event) => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const purchaseDate = fields.purchaseDate.valueAsNumber;
    const issueDate = fields.issueDate.valueAsNumber;
    const reportDateError = (input, message) => {
      setResult(null);
      setDateError({ field: input.name, message });
      const details = input.closest('details');
      if (details) details.open = true;
      input.focus();
    };

    if (issueDate < purchaseDate) {
      reportDateError(fields.issueDate, t.invalidDate);
      return;
    }

    let additionalUsageDays = 0n;
    for (const start of event.currentTarget.querySelectorAll('input[name^="usageStart"]')) {
      const end = fields.namedItem(start.name.replace('usageStart', 'usageEnd'));
      if (!start.value && !end.value) continue;
      if (!start.value || !end.value) {
        reportDateError(start.value ? end : start, 'Vui lòng chọn đủ ngày bắt đầu và ngày kết thúc.');
        return;
      }
      if (end.valueAsNumber < start.valueAsNumber) {
        reportDateError(end, 'Ngày kết thúc phải từ ngày bắt đầu trở đi.');
        return;
      }
      additionalUsageDays += inclusiveDays(start.valueAsNumber, end.valueAsNumber);
    }

    const warrantyDays = BigInt(fields.warranty.valueAsNumber);
    const elapsedDays = inclusiveDays(purchaseDate, issueDate) + additionalUsageDays;
    const remainingDays = warrantyDays > elapsedDays ? warrantyDays - elapsedDays : 0n;
    const price = BigInt(fields.price.valueAsNumber);
    // Round the proportional refund to the nearest whole đồng.
    const refund = (price * remainingDays + warrantyDays / 2n) / warrantyDays;
    setDateError(null);
    setResult({
      purchaseDate, issueDate, price, warrantyDays, additionalUsageDays, elapsedDays, remainingDays, refund,
      account: fields.account?.value.trim(),
      description: fields.description?.value.trim(),
    });
  };

  const dateErrorAttributes = (field) => dateError?.field === field
    ? { 'aria-invalid': true, 'aria-describedby': 'refund-date-error' }
    : {};

  return (
    <div className="refund-card">
      <form onSubmit={calculate} onChange={() => { setResult(null); setDateError(null); }}>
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
            <input type="date" name="issueDate" required {...dateErrorAttributes('issueDate')} />
          </label>
        </div>
        <label>
          {t.price}
          <input type="number" name="price" inputMode="numeric" min="0" max={Number.MAX_SAFE_INTEGER} step="1" placeholder="300000" required />
        </label>
        {adminFields?.(dateErrorAttributes)}
        {dateError && <p id="refund-date-error" className="refund-error" role="alert">{dateError.message}</p>}
        <button className="button button-primary button-full primary" type="submit">{t.calculate}</button>
      </form>
      {renderReceipt ? result && renderReceipt(result, t) : (
        <div role="status">
          {result && (
            <div className="refund-result">
              <h2>{t.total}</h2>
              <strong>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'VND' }).format(result.refund)}</strong>
              <p className="refund-result-total">{t.remaining}: {result.remainingDays.toLocaleString(locale)} {t.days}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function RefundCalculator({ language, supportLabel, onBack }) {
  return (
    <section className="ticket-page refund-page" aria-labelledby="refund-title">
      <div className="ticket-page-intro">
        <a className="button button-text refund-back" href="/ticket/" onClick={onBack}>
          <b aria-hidden="true">←</b> {supportLabel}
        </a>
        <h1 id="refund-title">{refundTitle[language]}</h1>
        <p>{copy[language].intro}</p>
      </div>
      <div className="ticket-page-form">
        <RefundForm language={language} />
      </div>
    </section>
  );
}
