// Snapshot of the Patrick Ticket paid-order writer and transport. The preview injects only in-memory adapters.
export function bindSheetWriter({ SpreadsheetApp, PropertiesService, LockService, ContentService }) {
const orderSources = [
  'Quý khách liên hệ shop qua',
  'Tên của bạn',
  'Sản phẩm cần mua',
  'Ghi chú thêm',
  'Trạng Thái'
];
const paymentStatusHeader = 'Trạng thái thanh toán';
const orderCodeHeader = 'Mã đơn';

function sameSecret(provided, expected) {
  if (typeof provided !== 'string' || !expected || provided.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < provided.length; i++) mismatch |= provided.charCodeAt(i) ^ expected.charCodeAt(i);
  return mismatch === 0;
}

function safeCell(value, limit) {
  const text = String(value == null ? '' : value).trim().slice(0, limit);
  return /^[=+@-]/.test(text) ? "'" + text : text;
}

function normalized(value) {
  return String(value).trim().normalize('NFC').toLowerCase();
}

function sheetResult(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(ContentService.MimeType.JSON);
}

function orderSheet(properties) {
  const book = SpreadsheetApp.openById(properties.getProperty('SHOP_PAID_SHEET_ID'));
  const tab = book.getSheetByName(properties.getProperty('SHOP_PAID_SHEET_TAB') || 'Câu trả lời biểu mẫu 1');
  if (!tab) throw new Error('Không tìm thấy tab Đặt hàng.');
  const headers = tab.getRange(1, 1, 1, tab.getLastColumn()).getDisplayValues()[0];
  const paymentColumn = headers.findIndex(header => normalized(header) === normalized(paymentStatusHeader));
  if (paymentColumn < 1) throw new Error('Không tìm thấy cột trạng thái thanh toán.');
  const orderCodeColumn = headers.findIndex(header => normalized(header) === normalized(orderCodeHeader));
  if (orderCodeColumn < 1) throw new Error('Không tìm thấy cột mã đơn.');
  const columns = orderSources.map(label => {
    const matches = headers.flatMap((header, index) =>
      index !== paymentColumn && normalized(header).startsWith(normalized(label)) ? [index] : []);
    if (matches.length !== 1 || matches[0] === 0) throw new Error('Cột xử lý đơn không hợp lệ.');
    return matches[0];
  });
  return { tab, width: headers.length, columns, paymentColumn, orderCodeColumn };
}

function doPost(event) {
  try {
    const input = JSON.parse(event?.postData?.contents || '{}');
    const properties = PropertiesService.getScriptProperties();
    if (!sameSecret(input.secret, properties.getProperty('SHOP_PAID_SHEET_SECRET'))) return sheetResult({ ok: false });
    if (input.action === 'health') {
      orderSheet(properties);
      return sheetResult({ ok: true, paymentStatusColumn: paymentStatusHeader, orderCodeColumn: orderCodeHeader });
    }
    const paidDate = new Date(input.paidAt);
    if (!/^DH[A-F0-9]{16}$/.test(input.code) || !Number.isSafeInteger(input.amount) ||
        input.amount <= 0 || !Number.isFinite(paidDate.getTime())) return sheetResult({ ok: false });

    const lock = LockService.getScriptLock();
    lock.waitLock(6000);
    try {
      const { tab, width, columns, paymentColumn, orderCodeColumn } = orderSheet(properties);
      const channel = input.channel === 'Zalo' ? 'Zalo' : 'Telegram';
      const marker = '[' + channel + ':' + input.code + ']';
      const rows = tab.getLastRow() - 1;
      if (rows && tab.getRange(2, columns[3] + 1, rows, 1).createTextFinder(marker).matchCase(true).findNext()) {
        return sheetResult({ ok: true, existing: true });
      }
      const row = Array(width).fill('');
      row[0] = paidDate;
      row[columns[0]] = channel;
      row[columns[1]] = safeCell(input.customer, 80);
      row[columns[2]] = safeCell(input.product, 180);
      row[columns[3]] = [
        marker, 'Đã thanh toán PayOS: ' + input.amount + ' VND',
        'Nguồn: ' + safeCell(input.source, 50) + ' · Mã sản phẩm: ' + safeCell(input.sku, 120),
        'Tham chiếu: ' + safeCell(input.reference, 120)
      ].join('\n');
      row[columns[4]] = 'Chưa Xử lý';
      row[paymentColumn] = 'Đã thanh toán';
      row[orderCodeColumn] = input.code;
      tab.appendRow(row);
      SpreadsheetApp.flush();
      return sheetResult({ ok: true });
    } finally {
      lock.releaseLock();
    }
  } catch {
    return sheetResult({ ok: false });
  }
}


return doPost;
}
function setupEndpoint(value) {
  if (!value) return null;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password) throw new Error("Payment endpoints require HTTPS.");
  return url;
}

export function createSheetConnection(env, request = fetch) {
  const endpoint = setupEndpoint(env.SHOP_PAID_SHEET_URL);
  const secret = env.SHOP_PAID_SHEET_SECRET;
  if (!endpoint || !secret) return null;
  async function send(payload) {
    const response = await request(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ secret, ...payload }),
      signal: AbortSignal.timeout(8500)
    });
    if (!response.ok || !(await response.json())?.ok) throw new Error("The processing sheet is unavailable.");
  }
  return {
    check: () => send({ action: "health" }),
    write(row) {
      const note = row.delivery_note ? `\nGhi chú giao hàng: ${row.delivery_note}` : "";
      const reference = note ? String(row.provider_reference ?? "").slice(0, 120 - note.length) + note
        : row.provider_reference;
      return send({
        code: row.code, amount: Number(row.amount), paidAt: row.paid_at, reference,
        product: row.zalo_phone ? `${row.quantity} × ${row.product_name}` : row.product_name,
        customer: row.channel === "Zalo" ? `Zalo: ${row.zalo_phone}`
          : row.zalo_phone ? `Zalo: ${row.zalo_phone} · ${row.customer}` : row.customer,
        ...(row.channel === "Zalo" ? { channel: "Zalo" } : {}),
        source: row.source, sku: row.source_id
      });
    }
  };
}
