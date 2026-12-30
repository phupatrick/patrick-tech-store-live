const endpoint = import.meta.env.DEV && import.meta.env.VITE_PREORDER_TRANSACTIONS_API;
const format = new Intl.NumberFormat('vi-VN');
const money = amount => format.format(amount) + 'đ';
const $ = id => document.getElementById(id);

export function setupPayments(currentUser) {
  if (!endpoint) return null;
  const dialog = $('transaction');
  const form = $('transaction-form');
  const qty = $('transaction-quantity');
  const method = $('transaction-method');
  const status = $('transaction-status');
  const submit = $('submit-transaction');
  const payos = $('open-payos');
  const check = $('check-transaction');
  let selected, topup, requestId, previousInput, busy;

  async function call(action, input = {}) {
    const user = currentUser();
    if (!user?.emailVerified) throw new Error('Vui lòng đăng nhập lại.');
    const token = await user.getIdToken();
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...input, action }),
    });
    if (!response.ok) throw new Error('Không thể xử lý giao dịch. Vui lòng thử lại.');
    const result = await response.json();
    if (currentUser() !== user) throw new Error('Phiên đăng nhập đã thay đổi.');
    $('balance-amount').textContent = money(result.balance);
    return result.transaction;
  }

  async function run(action) {
    if (busy) return;
    busy = true;
    submit.disabled = check.disabled = true;
    status.textContent = '';
    try { await action(); }
    catch (error) { status.textContent = error.message; }
    finally { busy = false; submit.disabled = check.disabled = false; }
  }

  function updateTotal() {
    $('transaction-total').textContent = money(Number(qty.value) * (topup ? 1 : selected.price));
  }

  function open(isTopup) {
    if (busy) return;
    topup = isTopup;
    requestId = previousInput = null;
    $('transaction-title').textContent = topup ? 'Nạp số dư Patrick Tech' : selected.title;
    $('transaction-quantity-label').textContent = topup ? 'Số tiền nạp (đ)' : 'Số lượng';
    qty.min = topup ? '1000' : '1';
    qty.value = topup ? '100000' : '1';
    method.value = 'payos';
    method.disabled = topup;
    status.textContent = '';
    form.hidden = false;
    payos.hidden = check.hidden = true;
    updateTotal();
    if (!dialog.open) dialog.showModal();
  }

  function show(transaction) {
    if (transaction.insufficientBalance) {
      status.textContent = 'Số dư không đủ. Hãy nạp thêm hoặc chọn PayOS.';
      return;
    }
    form.hidden = true;
    payos.hidden = !transaction.checkoutUrl || transaction.paid;
    if (!payos.hidden) payos.href = transaction.checkoutUrl;
    check.hidden = transaction.paid;
    status.textContent = transaction.paid ? 'Giao dịch đã được xác nhận.' : 'Đang chờ PayOS xác nhận đã nhận đủ tiền.';
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    void run(async () => {
      const input = topup ? { kind: 'topup', method: 'payos', amount: Number(qty.value) }
        : { kind: 'purchase', method: method.value, quantity: Number(qty.value), productId: selected.id, unitPrice: selected.price };
      const compared = JSON.stringify(input);
      if (compared !== previousInput) requestId = crypto.randomUUID();
      previousInput = compared;
      show(await call('start', { ...input, requestId }));
    });
  });
  qty.addEventListener('input', updateTotal);
  check.addEventListener('click', () => void run(async () => show(await call('status', { requestId }))));
  $('close-transaction').addEventListener('click', () => { if (!busy) dialog.close(); });
  dialog.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  $('add-balance').addEventListener('click', () => open(true));
  $('buy-product').addEventListener('click', () => { $('product-detail').close(); open(false); });

  return {
    product(product, available) {
      selected = product;
      $('buy-product').hidden = !available || !product.price;
    },
    session(user) {
      $('balance-tools').hidden = true;
      if (dialog.open) dialog.close();
      $('balance-amount').textContent = '';
      if (!user?.emailVerified) return;
      void call('balance').then(() => {
        if (currentUser() !== user) return;
        $('balance-tools').hidden = false;
        const id = new URL(location.href).searchParams.get('giao-dich');
        if (!id) return;
        requestId = id;
        $('transaction-title').textContent = 'Trạng thái giao dịch';
        form.hidden = payos.hidden = check.hidden = true;
        dialog.showModal();
        void run(async () => show(await call('status', { requestId })));
      }).catch(() => {});
    }
  };
}
