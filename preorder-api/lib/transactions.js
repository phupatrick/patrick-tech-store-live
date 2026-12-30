const checkoutHost = 'pay.payos.vn';
const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

export function createTransactions({ query, payos, findProduct, returnPage }) {
  const read = async (id, customer) => (await query(
    'select * from preorder_payment where request_id = $1 and customer_id = $2', [id, customer]
  ))[0];

  async function start(customer, input) {
    if (!customer || !uuid.test(input?.requestId) || !['purchase', 'topup'].includes(input.kind)) return null;
    const topup = input.kind === 'topup';
    if (topup ? input.method !== 'payos' : !['payos', 'balance'].includes(input.method)) return null;

    let payment = await read(input.requestId, customer);
    if (!payment) {
      const product = topup ? null : await findProduct(input.productId);
      if (!topup && (!product?.buyable || !Number.isSafeInteger(input.quantity) || input.quantity < 1)) return null;
      const amount = topup ? input.amount : product.price * input.quantity;
      if (!Number.isSafeInteger(amount) || amount < 1000 || amount > 2147483647 ||
          (!topup && input.unitPrice !== product.price)) return null;

      await query(
        `insert into preorder_payment(request_id, customer_id, kind, method, amount, product_id, product_name, quantity)
         values ($1,$2,$3,$4,$5,$6,$7,$8) on conflict (request_id) do nothing`,
        [input.requestId, customer, input.kind, input.method, amount, product?.id ?? null, product?.title ?? null,
          topup ? null : input.quantity]
      );
      payment = await read(input.requestId, customer);
    }
    if (!payment || payment.kind !== input.kind || payment.method !== input.method ||
        (topup ? Number(payment.amount) !== input.amount :
          payment.product_id !== input.productId || Number(payment.quantity) !== input.quantity ||
          Number(payment.amount) !== input.unitPrice * input.quantity)) return null;

    if (payment.paid_at || payment.checkout_url) return payment;
    if (payment.method === 'balance') {
      const [{ paid }] = await query('select preorder_spend_balance($1,$2) as paid', [payment.request_id, customer]);
      return paid ? read(payment.request_id, customer) : { ...payment, insufficientBalance: true };
    }

    const code = Number(payment.provider_code);
    const amount = Number(payment.amount);
    const back = new URL(returnPage);
    back.searchParams.set('giao-dich', payment.request_id);
    let link;
    try {
      link = await payos.paymentRequests.create({
        orderCode: code, amount, description: String(code).slice(-9), returnUrl: back.href, cancelUrl: back.href
      });
    } catch (error) {
      const previous = await payos.paymentRequests.get(code).catch(() => null);
      if (!previous?.id) throw error;
      link = { ...previous, paymentLinkId: previous.id, checkoutUrl: 'https://' + checkoutHost + '/web/' + previous.id };
    }
    const url = new URL(link.checkoutUrl);
    if (link.orderCode !== code || link.amount !== amount || !/^[a-zA-Z0-9_-]+$/.test(link.paymentLinkId) ||
        url.origin !== 'https://' + checkoutHost || url.pathname !== '/web/' + link.paymentLinkId ||
        url.username || url.password) throw new Error('Invalid PayOS checkout');
    await query(
      `update preorder_payment set link_id=$1, checkout_url=$2 where request_id=$3 and link_id is null`,
      [link.paymentLinkId, url.href, payment.request_id]
    );
    return read(payment.request_id, customer);
  }

  async function receive(payload) {
    const event = await payos.webhooks.verify(payload);
    if (event.code !== '00' || event.currency !== 'VND' || !Number.isSafeInteger(event.orderCode)) return false;
    const [payment] = await query(
      'select amount,link_id from preorder_payment where provider_code=$1 and method=$2',
      [event.orderCode, 'payos']
    );
    if (!payment || payment.link_id !== event.paymentLinkId) return false;
    const expected = Number(payment.amount);
    const result = await payos.paymentRequests.get(event.orderCode);
    if (result.orderCode !== event.orderCode || result.id !== payment.link_id ||
        result.status !== 'PAID' || result.amount !== expected || result.amountPaid !== expected ||
        result.amountRemaining !== 0) return false;
    const [{ settled }] = await query('select preorder_settle_payos($1,$2,$3,$4) as settled',
      [event.orderCode, payment.link_id, expected, event.reference ?? null]);
    return settled;
  }

  async function balance(customer) {
    const [wallet] = await query('select balance::text from preorder_wallet where customer_id=$1', [customer]);
    return wallet?.balance ?? '0';
  }

  return { start, receive, read, balance };
}
