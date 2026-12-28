import { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { RefundForm } from '../src/RefundCalculator.jsx';

const brand = 'Patrick Tech Store';
const title = 'Hóa đơn hoàn tiền dự kiến';
const logo = '/brand/icon-192.png';
const stampLines = ['Hoàn tiền', 'dự kiến'];
const currency = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' });
const dates = new Intl.DateTimeFormat('vi-VN', {
  day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC',
});

async function renderReceiptImage(receipt) {
  const { default: capture } = await import('html2canvas');
  const { width, height } = receipt.getBoundingClientRect();
  const scale = Math.min(3, Math.sqrt(4_000_000 / (width * height)));
  const canvas = await capture(receipt, { scale, logging: false });
  return new Promise((resolve, reject) => {
    canvas.toBlob((image) => {
      if (image) resolve(image);
      else reject(new Error('Could not create the receipt image.'));
    }, 'image/png');
  });
}

function RefundReceipt({ result, labels }) {
  const receiptRef = useRef(null);
  const [status, setStatus] = useState('');
  const [imageAction, setImageAction] = useState(null);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const days = (value) => `${value.toLocaleString('vi-VN')} ${labels.days}`;
  const refund = currency.format(result.refund);
  const details = [
    [labels.purchaseDate, dates.format(result.purchaseDate)],
    [labels.issueDate, dates.format(result.issueDate)],
    [labels.price, currency.format(result.price)],
    [labels.warranty, days(result.warrantyDays)],
  ];
  if (result.additionalUsageDays > 0n) {
    details.push(
      ['Số ngày từ ngày mua đến ngày phát sinh', days(result.elapsedDays - result.additionalUsageDays)],
      ['Số ngày sử dụng bổ sung', days(result.additionalUsageDays)],
    );
  }
  details.push([labels.elapsed, days(result.elapsedDays)], [labels.remaining, days(result.remainingDays)]);
  const notes = [
    ['Thông tin tài khoản', result.account],
    ['Mô tả', result.description],
  ].filter(([, value]) => value);

  const copyReceipt = async () => {
    const error = 'Không thể sao chép ảnh. Hãy thử lại hoặc tải ảnh PNG.';
    if (!navigator.clipboard?.write || typeof ClipboardItem !== 'function') {
      setStatus(error);
      return;
    }
    setStatus('');
    setImageAction('copy');
    try {
      // Call write during the click so the browser retains user activation.
      const image = renderReceiptImage(receiptRef.current);
      await Promise.all([image, navigator.clipboard.write([new ClipboardItem({ 'image/png': image })])]);
      setStatus('Đã sao chép ảnh hóa đơn. Bạn có thể dán ảnh vào khung chat.');
    } catch {
      setStatus(error);
    } finally {
      setImageAction(null);
    }
  };

  const downloadReceiptImage = async () => {
    setStatus('');
    setImageAction('download');
    try {
      const image = await renderReceiptImage(receiptRef.current);
      const url = URL.createObjectURL(image);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'hoa-don-hoan-tien.png';
      document.body.append(link);
      try {
        link.click();
      } finally {
        link.remove();
        // Allow the browser to start consuming the URL before releasing it.
        setTimeout(() => URL.revokeObjectURL(url), 30_000);
      }
      setStatus('Đã tạo tệp ảnh hóa đơn PNG.');
    } catch {
      setStatus('Không thể tải ảnh hóa đơn. Vui lòng thử lại.');
    } finally {
      setImageAction(null);
    }
  };

  const downloadReceiptPdf = async () => {
    setStatus('');
    setDownloadingPdf(true);
    try {
      const { saveRefundReceiptPdf } = await import('../src/refund-receipt-pdf.js');
      await saveRefundReceiptPdf({ brand, title, logo, stampLines, totalLabel: labels.total, refund, details, notes });
      setStatus('Đã tạo tệp hóa đơn PDF.');
    } catch {
      setStatus('Không thể tải hóa đơn PDF. Vui lòng thử lại.');
    } finally {
      setDownloadingPdf(false);
    }
  };

  return (
    <>
      <article ref={receiptRef} className="refund-result" aria-labelledby="refund-receipt-title">
        <header className="refund-receipt-header">
          <div className="refund-receipt-identity">
            <p className="refund-receipt-brand"><img src={logo} width="34" height="34" alt="" />{brand}</p>
            <h3 id="refund-receipt-title">{title}</h3>
          </div>
          <div className="refund-receipt-stamp">{stampLines[0]}<br />{stampLines[1]}</div>
        </header>
        <p className="refund-result-total" role="status">
          {labels.total}
          <strong>{refund}</strong>
        </p>
        <dl>
          {details.map(([label, value]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        {notes.length > 0 && (
          <dl className="refund-receipt-notes">
            {notes.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
        )}
      </article>
      <div className="refund-receipt-actions">
        <div className="refund-receipt-action-pair">
          <button className="button secondary" type="button" onClick={copyReceipt} disabled={imageAction !== null}>
            {imageAction === 'copy' ? 'Đang tạo ảnh…' : 'Sao chép ảnh hóa đơn'}
          </button>
          <button className="button secondary" type="button" onClick={downloadReceiptImage} disabled={imageAction !== null}>
            {imageAction === 'download' ? 'Đang tạo ảnh…' : 'Tải ảnh hóa đơn PNG'}
          </button>
        </div>
        <div className="refund-receipt-action-pair">
          <button className="button secondary" type="button" onClick={() => window.print()}>In hóa đơn</button>
          <button className="button secondary" type="button" onClick={downloadReceiptPdf} disabled={downloadingPdf}>
            {downloadingPdf ? 'Đang tạo PDF…' : 'Tải hóa đơn PDF'}
          </button>
        </div>
      </div>
      <p className="refund-receipt-status" role="status">{status}</p>
    </>
  );
}

function RefundAdminFields({ dateErrorAttributes }) {
  const [usagePeriodCount, setUsagePeriodCount] = useState(1);
  return (
    <>
      <details className="refund-extensions" onInvalid={(event) => { event.currentTarget.open = true; }}>
        <summary>Thời gian sử dụng bổ sung</summary>
        <p>Mỗi khoảng được cộng vào số ngày khách đã sử dụng. Tính cả ngày bắt đầu và ngày kết thúc.</p>
        {Array.from({ length: usagePeriodCount }, (_, index) => {
          const number = index + 1;
          return (
            <fieldset className="refund-extension" key={number}>
              <legend>Khoảng {number}</legend>
              <div className="ticket-form-grid">
                <label>Từ ngày
                  <input type="date" name={`usageStart${number}`} autoFocus={number > 1 && number === usagePeriodCount} {...dateErrorAttributes(`usageStart${number}`)} />
                </label>
                <label>Đến ngày
                  <input type="date" name={`usageEnd${number}`} {...dateErrorAttributes(`usageEnd${number}`)} />
                </label>
              </div>
            </fieldset>
          );
        })}
        <button className="button secondary refund-add-extension" type="button" onClick={() => setUsagePeriodCount((count) => count + 1)}>
          Thêm khoảng sử dụng
        </button>
      </details>
      <label>Thông tin tài khoản
        <input name="account" maxLength={160} autoComplete="off" placeholder="Email, tên đăng nhập hoặc mã đơn" />
      </label>
      <label>Mô tả
        <textarea name="description" maxLength={600} autoComplete="off" placeholder="Ghi chú cần hiển thị trên hóa đơn" />
      </label>
    </>
  );
}

export function mountRefundAdmin(container) {
  const root = createRoot(container);
  root.render(<RefundForm
    language="vi"
    adminFields={(attrs) => <RefundAdminFields dateErrorAttributes={attrs} />}
    renderReceipt={(result, labels) => <RefundReceipt result={result} labels={labels} />}
  />);
  return () => root.unmount();
}
