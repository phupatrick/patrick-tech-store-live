import { useState } from 'react';
import './refund-calculator.css';

export const refundPath = '/ticket/tinh-tien-hoan/';
export const refundTitle = { vi: 'Tính tiền hoàn', en: 'Refund calculator' };

const copy = {
  vi: {
    intro: 'Ước tính tiền hoàn theo số ngày bảo hành còn lại. Số ngày đã qua tính cả ngày mua và ngày phát sinh vấn đề.',
    warranty: 'Thời gian bảo hành ban đầu (ngày)',
    pastWarranty: 'Bảo hành bổ sung',
    pastWarrantyHint: 'Chọn khoảng ngày cho từng lần bảo hành. Số ngày cộng thêm tính cả ngày bắt đầu và ngày kết thúc.',
    extension: (number) => `Lần ${number}`,
    extensionStart: 'Từ ngày',
    extensionEnd: 'Đến ngày',
    addExtension: 'Thêm lần bảo hành',
    purchaseDate: 'Ngày mua',
    issueDate: 'Ngày phát sinh vấn đề',
    price: 'Giá mua (VND)',
    calculate: 'Tính tiền hoàn',
    invalidDate: 'Ngày phát sinh vấn đề phải từ ngày mua trở đi.',
    incompleteRange: 'Vui lòng chọn đủ ngày bắt đầu và ngày kết thúc.',
    reversedRange: 'Ngày kết thúc phải từ ngày bắt đầu trở đi.',
    total: 'Tổng tiền hoàn dự kiến',
    addedDays: 'Số ngày bảo hành được cộng',
    totalWarranty: 'Tổng thời gian bảo hành',
    elapsed: 'Số ngày đã qua',
    remaining: 'Số ngày bảo hành còn lại',
    days: 'ngày',
  },
  en: {
    intro: 'Estimate your refund based on the remaining warranty days. The elapsed period includes both the purchase date and the date the issue began.',
    warranty: 'Original warranty period (days)',
    pastWarranty: 'Warranty extensions',
    pastWarrantyHint: 'Choose the date range for each warranty extension. Both the start and end dates count toward the extra days.',
    extension: (number) => `Extension ${number}`,
    extensionStart: 'From',
    extensionEnd: 'To',
    addExtension: 'Add warranty extension',
    purchaseDate: 'Purchase date',
    issueDate: 'Date the issue began',
    price: 'Purchase price (VND)',
    calculate: 'Calculate refund',
    invalidDate: 'The issue date must be on or after the purchase date.',
    incompleteRange: 'Select both the start and end dates.',
    reversedRange: 'The end date must be on or after the start date.',
    total: 'Estimated total refund',
    addedDays: 'Warranty days added',
    totalWarranty: 'Total warranty period',
    elapsed: 'Elapsed days',
    remaining: 'Remaining warranty days',
    days: 'days',
  },
};

const millisecondsPerDay = 86_400_000;
const inclusiveDays = (start, end) => BigInt((end - start) / millisecondsPerDay + 1);

export function RefundCalculator({ language, supportLabel, onBack }) {
  const [result, setResult] = useState(null);
  const [dateError, setDateError] = useState(null);
  const [extensionCount, setExtensionCount] = useState(1);
  const warrantyExtensions = Array.from({ length: extensionCount }, (_, index) => index + 1);
  const t = copy[language];
  const locale = language === 'vi' ? 'vi-VN' : 'en';

  const reportDateError = (input, message) => {
    setResult(null);
    setDateError({ field: input.name, message });
    const details = input.closest('details');
    if (details) details.open = true;
    input.focus();
  };

  const dateErrorAttributes = (field) => dateError?.field === field
    ? { 'aria-invalid': true, 'aria-describedby': 'refund-date-error' }
    : {};

  const calculate = (event) => {
    event.preventDefault();
    const fields = event.currentTarget.elements;
    const purchaseDate = fields.purchaseDate.valueAsNumber;
    const issueDate = fields.issueDate.valueAsNumber;

    if (issueDate < purchaseDate) {
      reportDateError(fields.issueDate, 'invalidDate');
      return;
    }

    let extensionDays = 0n;
    for (const number of warrantyExtensions) {
      const start = fields.namedItem(`extensionStart${number}`);
      const end = fields.namedItem(`extensionEnd${number}`);

      if (!start.value && !end.value) continue;
      if (!start.value || !end.value) {
        reportDateError(start.value ? end : start, 'incompleteRange');
        return;
      }
      if (end.valueAsNumber < start.valueAsNumber) {
        reportDateError(end, 'reversedRange');
        return;
      }

      extensionDays += inclusiveDays(start.valueAsNumber, end.valueAsNumber);
    }

    const warrantyDays = BigInt(fields.warranty.valueAsNumber) + extensionDays;
    const elapsedDays = inclusiveDays(purchaseDate, issueDate);
    const remainingDays = warrantyDays > elapsedDays ? warrantyDays - elapsedDays : 0n;
    const price = BigInt(fields.price.valueAsNumber);
    // Round the proportional refund to the nearest whole đồng.
    const refund = (price * remainingDays + warrantyDays / 2n) / warrantyDays;
    setDateError(null);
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
        <form onSubmit={calculate} onChange={() => { setResult(null); setDateError(null); }}>
          <label>
            {t.warranty}
            <input type="number" name="warranty" inputMode="numeric" min="1" max={Number.MAX_SAFE_INTEGER} step="1" placeholder="30" required />
          </label>
          <details className="refund-extensions" onInvalid={(event) => { event.currentTarget.open = true; }}>
            <summary>{t.pastWarranty}</summary>
            <p>{t.pastWarrantyHint}</p>
            {warrantyExtensions.map((number) => (
              <fieldset className="refund-extension" key={number}>
                <legend>{t.extension(number)}</legend>
                <div className="ticket-form-grid">
                  <label>
                    {t.extensionStart}
                    <input type="date" name={`extensionStart${number}`} autoFocus={number > 1 && number === extensionCount} {...dateErrorAttributes(`extensionStart${number}`)} />
                  </label>
                  <label>
                    {t.extensionEnd}
                    <input type="date" name={`extensionEnd${number}`} {...dateErrorAttributes(`extensionEnd${number}`)} />
                  </label>
                </div>
              </fieldset>
            ))}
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
              <input type="date" name="issueDate" required {...dateErrorAttributes('issueDate')} />
            </label>
          </div>
          <label>
            {t.price}
            <input type="number" name="price" inputMode="numeric" min="0" max={Number.MAX_SAFE_INTEGER} step="1" placeholder="300000" required />
          </label>
          {dateError && <p id="refund-date-error" className="refund-error" role="alert">{t[dateError.message]}</p>}
          <button className="button button-primary button-full" type="submit">{t.calculate}</button>
        </form>
        <div role="status">
          {result && (
            <div className="refund-result">
              <h2>{t.total}</h2>
              <strong>{new Intl.NumberFormat(locale, { style: 'currency', currency: 'VND' }).format(result.refund)}</strong>
              <dl>
                {result.extensionDays > 0n && (
                  <>
                    <div><dt>{t.addedDays}</dt><dd>{result.extensionDays.toLocaleString(locale)} {t.days}</dd></div>
                    <div><dt>{t.totalWarranty}</dt><dd>{result.warrantyDays.toLocaleString(locale)} {t.days}</dd></div>
                  </>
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
