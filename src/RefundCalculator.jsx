import { useRef, useState } from 'react';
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
    receipt: 'Hóa đơn hoàn tiền dự kiến',
    copyReceipt: 'Sao chép ảnh hóa đơn',
    downloadReceiptImage: 'Tải ảnh hóa đơn PNG',
    preparingReceiptImage: 'Đang tạo ảnh…',
    receiptImageFilename: 'hoa-don-hoan-tien.png',
    receiptImageReady: 'Đã tạo tệp ảnh hóa đơn PNG.',
    receiptImageError: 'Không thể tải ảnh hóa đơn. Vui lòng thử lại.',
    printReceipt: 'In hóa đơn',
    downloadReceipt: 'Tải hóa đơn PDF',
    downloadingReceipt: 'Đang tạo PDF…',
    receiptPdfFilename: 'hoa-don-hoan-tien.pdf',
    receiptPdfReady: 'Đã tạo tệp hóa đơn PDF.',
    receiptPdfError: 'Không thể tải hóa đơn PDF. Vui lòng thử lại.',
    receiptCopied: 'Đã sao chép ảnh hóa đơn. Bạn có thể dán ảnh vào khung chat.',
    receiptCopyError: 'Không thể sao chép ảnh. Hãy thử lại hoặc tải ảnh PNG.',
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
    receipt: 'Estimated refund receipt',
    copyReceipt: 'Copy receipt image',
    downloadReceiptImage: 'Download receipt PNG',
    preparingReceiptImage: 'Preparing image…',
    receiptImageFilename: 'refund-receipt.png',
    receiptImageReady: 'Receipt PNG created.',
    receiptImageError: 'Could not download the receipt image. Please try again.',
    printReceipt: 'Print receipt',
    downloadReceipt: 'Download receipt PDF',
    downloadingReceipt: 'Preparing PDF…',
    receiptPdfFilename: 'refund-receipt.pdf',
    receiptPdfReady: 'Receipt PDF created.',
    receiptPdfError: 'Could not download the receipt PDF. Please try again.',
    receiptCopied: 'Receipt image copied. You can paste it into a chat.',
    receiptCopyError: 'Could not copy the image. Try again or download the PNG.',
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

async function renderReceiptImage(receipt) {
  const { default: capture } = await import('html2canvas');
  const canvas = await capture(receipt, { scale: 3, logging: false });
  return new Promise((resolve, reject) => {
    canvas.toBlob((image) => {
      if (image) resolve(image);
      else reject(new Error('Could not create the receipt image.'));
    }, 'image/png');
  });
}

function RefundReceipt({ result, language }) {
  const receiptRef = useRef(null);
  const [receiptStatus, setReceiptStatus] = useState(null);
  const [imageAction, setImageAction] = useState(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const t = copy[language];
  const locale = language === 'vi' ? 'vi-VN' : 'en';
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'VND' });
  const date = new Intl.DateTimeFormat(locale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    timeZone: 'UTC',
  });
  const days = (value) => `${value.toLocaleString(locale)} ${t.days}`;
  const brand = 'Patrick Tech Store';
  const refund = money.format(result.refund);
  const details = [
    [t.purchaseDate, date.format(result.purchaseDate)],
    [t.issueDate, date.format(result.issueDate)],
    [t.price, money.format(result.price)],
    [t.warranty, days(result.warrantyDays - result.extensionDays)],
  ];
  if (result.extensionDays > 0n) {
    details.push(
      [t.addedDays, days(result.extensionDays)],
      [t.totalWarranty, days(result.warrantyDays)],
    );
  }
  details.push(
    [t.elapsed, days(result.elapsedDays)],
    [t.remaining, days(result.remainingDays)],
  );

  const copyReceipt = async () => {
    if (!navigator.clipboard?.write || typeof ClipboardItem !== 'function') {
      setReceiptStatus('receiptCopyError');
      return;
    }

    setReceiptStatus(null);
    setImageAction('copy');
    try {
      // Call write during the click so browsers retain the user's activation.
      const image = renderReceiptImage(receiptRef.current);
      await Promise.all([
        image,
        navigator.clipboard.write([new ClipboardItem({ 'image/png': image })]),
      ]);
      setReceiptStatus('receiptCopied');
    } catch {
      setReceiptStatus('receiptCopyError');
    } finally {
      setImageAction(null);
    }
  };

  const downloadReceiptImage = async () => {
    setReceiptStatus(null);
    setImageAction('download');
    try {
      const image = await renderReceiptImage(receiptRef.current);
      const url = URL.createObjectURL(image);
      const link = document.createElement('a');
      link.href = url;
      link.download = t.receiptImageFilename;
      document.body.append(link);
      try {
        link.click();
      } finally {
        link.remove();
        // Allow the browser to start consuming the URL before releasing it.
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      }
      setReceiptStatus('receiptImageReady');
    } catch {
      setReceiptStatus('receiptImageError');
    } finally {
      setImageAction(null);
    }
  };

  const downloadReceipt = async () => {
    setReceiptStatus(null);
    setDownloadingPdf(true);
    try {
      const { saveRefundReceiptPdf } = await import('./refund-receipt-pdf.js');
      await saveRefundReceiptPdf({
        brand,
        title: t.receipt,
        totalLabel: t.total,
        refund,
        details,
        filename: t.receiptPdfFilename,
      });
      setReceiptStatus('receiptPdfReady');
    } catch {
      setReceiptStatus('receiptPdfError');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <>
      <article ref={receiptRef} className="refund-result" aria-labelledby="refund-receipt-title">
        <p className="refund-receipt-brand">{brand}</p>
        <h2 id="refund-receipt-title">{t.receipt}</h2>
        <p className="refund-result-total" role="status">
          {t.total}
          <strong>{refund}</strong>
        </p>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      </article>
      <div className="refund-receipt-actions">
        <div className="refund-receipt-action-pair">
          <button className="button button-outline" type="button" onClick={copyReceipt} disabled={imageAction !== null}>
            {imageAction === 'copy' ? t.preparingReceiptImage : t.copyReceipt}
          </button>
          <button className="button button-outline" type="button" onClick={downloadReceiptImage} disabled={imageAction !== null}>
            {imageAction === 'download' ? t.preparingReceiptImage : t.downloadReceiptImage}
          </button>
        </div>
        <div className="refund-receipt-action-pair">
          <button className="button button-outline" type="button" onClick={() => window.print()}>{t.printReceipt}</button>
          <button className="button button-outline" type="button" onClick={downloadReceipt} disabled={downloadingPdf}>
            {downloadingPdf ? t.downloadingReceipt : t.downloadReceipt}
          </button>
        </div>
      </div>
      <p className="refund-receipt-status" role="status">{receiptStatus && t[receiptStatus]}</p>
    </>
  );
}

export function RefundCalculator({ language, supportLabel, onBack }) {
  const [result, setResult] = useState(null);
  const [dateError, setDateError] = useState(null);
  const [extensionCount, setExtensionCount] = useState(1);
  const warrantyExtensions = Array.from({ length: extensionCount }, (_, index) => index + 1);
  const t = copy[language];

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
    setResult({ purchaseDate, issueDate, price, warrantyDays, extensionDays, elapsedDays, remainingDays, refund });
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
        {result && <RefundReceipt result={result} language={language} />}
      </div>
    </section>
  );
}
