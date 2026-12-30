import { createTransactions } from '../preorder-api/lib/transactions.js';
import { bindSheetWriter, createSheetConnection } from './preorder-sheet-fixture.js';

const item = { id: '3358199', title: 'Google AI Ultra 20X', price: 595000, buyable: true };
const user = 'fixture-customer';
const money = n => new Intl.NumberFormat('vi-VN').format(n) + 'đ';

function makeAdapters() {
  const payments = new Map();
  const links = new Map();
  let balance = 0;
  let sequence = 900000000000;
  async function query(sql, args) {
    if (sql.startsWith('select * from preorder_payment')) {
      const row = payments.get(args[0]);
      return row?.customer_id === args[1] ? [row] : [];
    }
    if (sql.startsWith('insert into preorder_payment')) {
      const [request_id, customer_id, kind, method, amount, product_id, product_name, quantity] = args;
      if (!payments.has(request_id)) payments.set(request_id, {
        request_id, customer_id, kind, method, amount, product_id, product_name, quantity, provider_code: ++sequence,
      });
      return [];
    }
    if (sql.startsWith('update preorder_payment set link_id')) {
      const row = payments.get(args[2]);
      if (!row.link_id) [row.link_id, row.checkout_url] = args;
      return [];
    }
    if (sql.startsWith('select amount,link_id')) {
      return [...payments.values()].filter(row => row.provider_code === args[0] && row.method === args[1]);
    }
    if (sql.startsWith('select balance')) return [{ balance: String(balance) }];
    if (sql.startsWith('select preorder_spend_balance')) {
      const row = payments.get(args[0]);
      if (!row || row.customer_id !== args[1]) return [{ paid: false }];
      if (row.paid_at) return [{ paid: true }];
      if (balance < row.amount) return [{ paid: false }];
      balance -= row.amount;
      row.paid_at = new Date().toISOString();
      return [{ paid: true }];
    }
    if (sql.startsWith('select preorder_settle_payos')) {
      const row = [...payments.values()].find(p => p.provider_code === args[0] && p.link_id === args[1] && p.amount === args[2]);
      if (!row) return [{ settled: false }];
      if (!row.paid_at) {
        if (row.kind === 'topup') balance += row.amount;
        row.paid_at = new Date().toISOString();
        row.provider_reference = args[3];
      }
      return [{ settled: true }];
    }
    throw new Error('Unsupported preview query');
  }
  const payos = {
    paymentRequests: {
      async create({ orderCode, amount }) {
        const id = 'TEST_' + orderCode;
        links.set(orderCode, { orderCode, amount, id, status: 'PENDING', amountPaid: 0, amountRemaining: amount });
        return { orderCode, amount, paymentLinkId: id, checkoutUrl: 'https://pay.payos.vn/web/' + id };
      },
      async get(code) { return links.get(code); },
    },
    webhooks: {
      async verify(input) {
        if (input.signature !== 'demo') throw new Error('Invalid fixture');
        return input;
      },
    },
  };
  function confirm(row) {
    const link = links.get(row.provider_code);
    Object.assign(link, { status: 'PAID', amountPaid: link.amount, amountRemaining: 0 });
    return { signature: 'demo', code: '00', currency: 'VND', orderCode: link.orderCode,
      paymentLinkId: link.id, reference: 'MO-PHONG-' + link.orderCode };
  }
  return { query, payos, confirm };
}

function makeSheet() {
  const headers = ['Dấu thời gian', 'Quý khách liên hệ shop qua', 'Tên của bạn', 'Sản phẩm cần mua',
    'Ghi chú thêm', 'Trạng Thái', 'Trạng thái thanh toán', 'Mã đơn'];
  const rows = [];
  const tab = {
    getLastColumn: () => headers.length,
    getLastRow: () => rows.length + 1,
    appendRow: row => rows.push(row),
    getRange: (start, column) => start === 1 ? { getDisplayValues: () => [headers] } : {
      createTextFinder: marker => ({ matchCase() { return this; }, findNext: () => rows.find(r => r[column - 1].includes(marker)) }),
    },
  };
  const secret = 'preview-only';
  const post = bindSheetWriter({
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => tab }), flush() {} },
    PropertiesService: { getScriptProperties: () => ({ getProperty: key => key === 'SHOP_PAID_SHEET_SECRET' ? secret : 'preview' }) },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    ContentService: { MimeType: { JSON: 'json' }, createTextOutput: data => ({ setMimeType: () => data }) },
  });
  const transport = createSheetConnection({ SHOP_PAID_SHEET_URL: 'https://sheet-preview.invalid/exec', SHOP_PAID_SHEET_SECRET: secret },
    async (url, options) => {
      if (String(url) !== 'https://sheet-preview.invalid/exec') throw new Error('Unexpected fixture endpoint');
      return new Response(post({ postData: { contents: options.body } }));
    });
  return { headers, rows, transport };
}

export function mountTrial() {
  const adapters = makeAdapters();
  const shop = createTransactions({ ...adapters, findProduct: async id => id === item.id ? item : null, returnPage: location.href });
  const sheet = makeSheet();
  document.title = 'Thử thanh toán | Patrick Tech Store';
  const main = document.querySelector('main');
  main.innerHTML = `
    <h1>Thử thanh toán và nạp số dư</h1>
    <p>Chế độ giả lập. Số dư chỉ dùng để thử mua tại Patrick Tech. Không chuyển khoản hoặc nhập thông tin cá nhân.</p>
    <p>Số dư thử <strong id="trial-balance">0đ</strong></p>
    <form id="trial-topup" class="access-panel">
      <label for="trial-amount">Số tiền nạp thử</label>
      <input id="trial-amount" type="number" min="1000" max="2147483647" value="1200000" required>
      <button class="primary" type="submit">Nạp số dư qua PayOS mô phỏng</button>
    </form>
    <form id="trial-buy" class="access-panel">
      <h2>Google AI Ultra 20X</h2>
      <p>595.000đ mỗi gói</p>
      <label for="trial-qty">Số lượng</label>
      <input id="trial-qty" type="number" min="1" max="3609" value="2" required>
      <label for="trial-method">Phương thức</label>
      <select id="trial-method"><option value="balance">Số dư Patrick Tech</option><option value="payos">PayOS mô phỏng</option></select>
      <p>Tổng tiền <strong id="trial-total">1.190.000đ</strong></p>
      <button class="primary" type="submit">Thanh toán thử</button>
    </form>
    <p id="trial-status" aria-live="polite"></p>
    <section id="trial-receipt" class="access-panel trial-panel" aria-labelledby="trial-receipt-title" hidden>
      <h2 id="trial-receipt-title">Thanh toán thử thành công</h2>
      <dl class="trial-receipt-details">
        <dt>Mã đơn</dt><dd id="trial-order-code"></dd>
        <dt>Sản phẩm</dt><dd id="trial-order-product"></dd>
        <dt>Phương thức</dt><dd id="trial-order-method"></dd>
        <dt>Đã thanh toán</dt><dd id="trial-order-total"></dd>
        <dt>Số dư thử còn lại</dt><dd id="trial-order-balance"></dd>
      </dl>
    </section>
    <button id="trial-reset" type="button" class="quiet">Làm lại</button>
    <section id="trial-sheet-panel" class="trial-panel" aria-labelledby="trial-sheet-title">
      <h2 id="trial-sheet-title">Sheet Đặt hàng mô phỏng</h2>
      <p id="trial-sheet"></p>
      <div class="trial-table-scroll"><table>
        <thead><tr><th scope="col">Mã đơn</th><th scope="col">Sản phẩm cần mua</th>
          <th scope="col">Trạng thái thanh toán</th><th scope="col">Trạng thái</th></tr></thead>
        <tbody id="trial-rows"></tbody>
      </table></div>
    </section>
    <dialog id="trial-payos">
      <h2 id="trial-pay-title">PayOS mô phỏng</h2>
      <p>Số tiền <strong id="trial-pay-amount"></strong></p>
      <button id="trial-confirm" class="primary" type="button">Giả lập đã chuyển khoản</button>
      <button id="trial-close" class="quiet" type="button">Đóng</button>
    </dialog>`;
  const get = id => document.getElementById(id);
  const modal = get('trial-payos');
  const status = get('trial-status');
  let pending, busy = false;
  function render() {
    get('trial-sheet').textContent = sheet.rows.length + ' dòng đơn đã thanh toán.';
    get('trial-rows').replaceChildren(...sheet.rows.map(row => {
      const tr = document.createElement('tr');
      for (const value of [row[7], row[3], row[6], row[5]]) tr.insertCell().textContent = value;
      return tr;
    }));
  }
  async function writeOrder(row) {
    if (row.kind !== 'purchase' || !row.paid_at) return;
    const code = 'DH' + row.request_id.replaceAll('-', '').slice(0, 16).toUpperCase();
    await sheet.transport.write({
      code,
      amount: row.amount, paid_at: row.paid_at, provider_reference: row.provider_reference || 'SỐ DƯ MÔ PHỎNG',
      quantity: row.quantity, product_name: row.product_name, customer: 'Khách thử', channel: 'Zalo',
      zalo_phone: '+12025550138', source: 'website', source_id: item.id,
    });
    return code;
  }
  async function showReceipt(row, code) {
    get('trial-order-code').textContent = code;
    get('trial-order-product').textContent = row.quantity + ' × ' + row.product_name;
    get('trial-order-method').textContent = row.method === 'balance' ? 'Số dư Patrick Tech' : 'PayOS mô phỏng';
    get('trial-order-total').textContent = money(row.amount);
    get('trial-order-balance').textContent = money(await shop.balance(user));
    const receipt = get('trial-receipt');
    receipt.hidden = false;
    receipt.scrollIntoView({ block: 'nearest' });
  }
  async function sync() {
    get('trial-balance').textContent = money(await shop.balance(user));
    render();
  }
  async function run(action) {
    if (busy) return;
    busy = true;
    try { await action(); await sync(); }
    catch { status.textContent = 'Chưa hoàn tất thao tác thử. Vui lòng thử lại.'; }
    finally { busy = false; }
  }
  function start(input) {
    void run(async () => {
      const row = await shop.start(user, { ...input, requestId: crypto.randomUUID() });
      if (!row) throw new Error('Invalid request');
      if (row.insufficientBalance) { status.textContent = 'Số dư chưa đủ. Hãy nạp thử hoặc chọn PayOS mô phỏng.'; return; }
      if (row.paid_at) {
        await showReceipt(row, await writeOrder(row));
        status.textContent = 'Đã thanh toán thử bằng số dư.';
        return;
      }
      pending = row;
      get('trial-pay-title').textContent = row.kind === 'topup' ? 'Nạp số dư · PayOS mô phỏng' : 'Thanh toán · PayOS mô phỏng';
      get('trial-pay-amount').textContent = money(row.amount);
      modal.showModal();
    });
  }
  get('trial-topup').onsubmit = event => {
    event.preventDefault();
    start({ kind: 'topup', method: 'payos', amount: Number(get('trial-amount').value) });
  };
  get('trial-buy').onsubmit = event => {
    event.preventDefault();
    start({ kind: 'purchase', method: get('trial-method').value, productId: item.id, unitPrice: item.price,
      quantity: Number(get('trial-qty').value) });
  };
  get('trial-qty').oninput = () => { get('trial-total').textContent = money(Number(get('trial-qty').value) * item.price); };
  get('trial-confirm').onclick = () => void run(async () => {
    const event = adapters.confirm(pending);
    let code;
    let paid;
    for (let attempt = 0; attempt < 2; attempt++) {
      if (!(await shop.receive(event))) throw new Error('Payment not confirmed');
      paid = await shop.read(pending.request_id, user);
      code = await writeOrder(paid);
    }
    status.textContent = pending.kind === 'topup' ? 'Nạp thử thành công.' : 'Đã xác nhận thanh toán thử qua PayOS.';
    modal.close();
    if (code) await showReceipt(paid, code);
  });
  get('trial-close').onclick = () => modal.close();
  get('trial-reset').onclick = () => mountTrial();
  render();
}
