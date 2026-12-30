const website = 'https://patricktechmedia.store';
const uuid = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;

function visible(row) {
  return {
    id: row.request_id, kind: row.kind, method: row.method, amount: Number(row.amount),
    paid: Boolean(row.paid_at), checkoutUrl: row.paid_at ? null : row.checkout_url,
    insufficientBalance: Boolean(row.insufficientBalance)
  };
}

export function createTransactionEndpoint({ verifyIdentity, transactions, origin = website }) {
  return async (req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('Vary', 'Origin');
    if (req.headers.origin !== origin) return res.status(403).end();
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Authorization, Content-Type');
    if (req.method === 'OPTIONS') return res.status(204).end();
    if (req.method !== 'POST') return res.status(405).end();
    const token = /^Bearer (\S{1,8192})$/.exec(req.headers.authorization ?? '')?.[1];
    if (!token) return res.status(401).end();
    let user;
    try { user = await verifyIdentity(token); }
    catch { return res.status(401).end(); }
    if (!user?.uid || user.email_verified !== true || !['google.com', 'password'].includes(user.firebase?.sign_in_provider)) {
      return res.status(403).end();
    }

    try {
      const input = req.body;
      if (input?.action === 'balance') return res.status(200).json({ balance: await transactions.balance(user.uid) });
      if (!uuid.test(input?.requestId)) return res.status(400).end();
      const row = input.action === 'start' ? await transactions.start(user.uid, input)
        : input.action === 'status' ? await transactions.read(input.requestId, user.uid) : null;
      if (!row) return res.status(404).end();
      return res.status(200).json({ transaction: visible(row), balance: await transactions.balance(user.uid) });
    } catch {
      return res.status(503).end();
    }
  };
}
