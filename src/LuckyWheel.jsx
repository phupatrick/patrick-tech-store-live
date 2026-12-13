import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Gift } from 'lucide-react';
import './lucky-wheel.css';

export const luckyWheelPath = '/quay-thuong/';
export const luckyWheelTitle = { vi: 'Vòng quay trúng thưởng', en: 'Prize wheel' };

const wheelApi = 'https://bmeilrnajnsovxgizmfp.supabase.co/rest/v1/rpc/store_wheel_';
const publicKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJtZWlscm5ham5zb3Z4Z2l6bWZwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUxMDc4NDcsImV4cCI6MjExMDY4Mzg0N30.1NtIoRQEbzOJfubx9BUdcPsvUMiiSOw0ss6XJOL1Hec';
const tokenKey = 'ptm-wheel-token';
const colors = ['#c9ef64', '#488268', '#f3cf77', '#81b7a3', '#eaa987', '#a9bf79'];
const methodLabels = { zalo: 'Zalo', telegram: 'Telegram', email: 'Email' };
let browserToken = null;

const copy = {
  vi: {
    open: 'Quay ngay', back: 'Về cửa hàng', loading: 'Đang tải vòng quay…', retry: 'Thử lại',
    intro: 'Quay để nhận quà từ Patrick Tech. Sau khi quay, hãy để lại liên hệ để lấy mã nhận quà.',
    prizes: 'Quà còn lại', spin: 'Quay thưởng', spinning: 'Đang quay…',
    disabled: 'Vòng quay hiện đang tắt.', empty: 'Toàn bộ quà đã được nhận.',
    pending: 'Bạn quay trúng', method: 'Phương thức liên lạc', claim: 'Nhận mã khuyến mãi',
    submitting: 'Đang xác nhận…', claimed: 'Phiếu nhận quà', code: 'Mã khuyến mãi',
    screenshot: 'Chụp màn hình phiếu này rồi gửi Shop để nhận quà.',
    unavailable: 'Chưa kết nối được với vòng quay. Vui lòng thử lại.',
    duplicate: 'Thông tin liên lạc này đã nhận quà. Hãy dùng thông tin liên lạc khác.',
    invalid_contact: 'Thông tin liên lạc chưa đúng định dạng. Vui lòng kiểm tra lại.',
    expired: 'Lượt quay đã hết hạn. Bạn có thể quay lại.',
    sold_out: 'Món quà này vừa hết. Bạn có thể quay lại nếu còn quà khác.',
    contact: { zalo: 'Số điện thoại Zalo', telegram: 'Tên người dùng Telegram', email: 'Địa chỉ email' },
  },
  en: {
    open: 'Spin now', back: 'Back to the store', loading: 'Loading prize wheel…', retry: 'Try again',
    intro: 'Spin for a Patrick Tech prize, then enter your contact details to get your claim code.',
    prizes: 'Prizes remaining', spin: 'Spin the wheel', spinning: 'Spinning…',
    disabled: 'The prize wheel is currently off.', empty: 'All prizes have been claimed.',
    pending: 'You spun', method: 'Contact method', claim: 'Get promo code',
    submitting: 'Confirming…', claimed: 'Prize receipt', code: 'Promo code',
    screenshot: 'Take a screenshot of this receipt and send it to the Shop to claim your prize.',
    unavailable: 'The prize wheel could not connect. Please try again.',
    duplicate: 'These contact details have already claimed a prize. Enter different contact details.',
    invalid_contact: 'Check the format of your contact details and try again.',
    expired: 'Your spin expired. You can spin again.',
    sold_out: 'This prize just ran out. You can spin again if other prizes remain.',
    contact: { zalo: 'Zalo phone number', telegram: 'Telegram username', email: 'Email address' },
  },
};

async function requestWheel(action, values, signal = AbortSignal.timeout(8000)) {
  const response = await fetch(wheelApi + action, {
    method: 'POST',
    headers: { apikey: publicKey, Authorization: 'Bearer ' + publicKey, 'Content-Type': 'application/json' },
    cache: 'no-store',
    body: JSON.stringify(values),
    signal,
  });
  if (!response.ok) throw new Error('Wheel request failed');
  return response.json();
}

function getToken() {
  try {
    return localStorage.getItem(tokenKey) || browserToken;
  } catch {
    return browserToken;
  }
}

function saveToken(token) {
  browserToken = token;
  try {
    if (token) localStorage.setItem(tokenKey, token);
    else localStorage.removeItem(tokenKey);
  } catch {
    // Browsers with storage disabled can complete the current visit.
  }
}

export function LuckyWheelBanner({ language, onNavigate }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    function refresh() {
      requestWheel('status', {}, AbortSignal.any([controller.signal, AbortSignal.timeout(5000)]))
        .then((state) => { if (!controller.signal.aborted) setEnabled(state.enabled); })
        .catch(() => {});
    }
    refresh();
    window.addEventListener('focus', refresh);
    return () => {
      controller.abort();
      window.removeEventListener('focus', refresh);
    };
  }, []);

  if (!enabled) return null;

  return (
    <aside className="wheel-promo">
      <a href={luckyWheelPath} onClick={(event) => onNavigate(event, luckyWheelPath)}>
        <Gift size={22} aria-hidden="true" />
        <strong>{luckyWheelTitle[language]}</strong>
        <span>{copy[language].open}<ArrowRight size={17} aria-hidden="true" /></span>
      </a>
    </aside>
  );
}

function wheelGradient(prizes) {
  if (!prizes.length) return undefined;
  return 'conic-gradient(' + prizes.map((_, index) => {
    const portion = 100 / prizes.length;
    const color = colors[index % colors.length];
    return color + ' ' + (index * portion) + '% ' + ((index + 1) * portion) + '%';
  }).join(', ') + ')';
}

export function LuckyWheelPage({ language, onNavigate, zaloLink, telegramLink }) {
  const t = copy[language];
  const [state, setState] = useState(null);
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState('');
  const [error, setError] = useState('');
  const [method, setMethod] = useState('zalo');
  const [contact, setContact] = useState('');
  const [segments, setSegments] = useState(null);
  const [rotation, setRotation] = useState(0);
  const pageRequest = useRef(null);
  const resultHeading = useRef(null);
  const animation = useRef(null);

  async function refresh() {
    pageRequest.current?.abort();
    const controller = new AbortController();
    pageRequest.current = controller;
    try {
      const next = await requestWheel('status', { p_token: getToken() },
        AbortSignal.any([controller.signal, AbortSignal.timeout(8000)]));
      if (controller.signal.aborted) return;
      setState(next);
      setResult(next.result);
    } catch {
      if (!controller.signal.aborted) setError('unavailable');
    }
  }

  useEffect(() => {
    void refresh();
    return () => {
      pageRequest.current?.abort();
      window.clearTimeout(animation.current);
    };
  }, []);

  useEffect(() => {
    if (result) resultHeading.current?.focus();
  }, [result]);

  async function spin() {
    const token = getToken() || crypto.randomUUID();
    saveToken(token);
    setError('');
    setOperation('spin');
    let animating = false;
    try {
      const next = await requestWheel('spin', { p_token: token });
      if (next.status === 'pending') {
        const prizes = state.prizes.some((prize) => prize.id === next.prize_id)
          ? state.prizes
          : [...state.prizes, { id: next.prize_id, title: next.title }];
        const index = prizes.findIndex((prize) => prize.id === next.prize_id);
        const center = (index + 0.5) * 360 / prizes.length;
        const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1450;
        setSegments(prizes);
        setRotation(Math.ceil(rotation / 360) * 360 + 5 * 360 - center);
        animating = true;
        animation.current = window.setTimeout(() => {
          setResult(next);
          setOperation('');
        }, duration);
      } else if (next.status === 'claimed') {
        setResult(next);
      } else {
        setError(next.status);
        if (next.status === 'expired') saveToken(null);
        await refresh();
      }
    } catch {
      setError('unavailable');
    } finally {
      if (!animating) setOperation('');
    }
  }

  async function claim(event) {
    event.preventDefault();
    setError('');
    setOperation('claim');
    try {
      const next = await requestWheel('claim', {
        p_token: getToken(),
        p_method: method,
        p_contact: contact,
      });
      if (next.status === 'claimed') {
        setResult(next);
        setContact('');
        setSegments(null);
        setRotation(0);
        await refresh();
      } else {
        setError(next.status);
        if (next.status === 'sold_out' || next.status === 'expired') {
          saveToken(null);
          setResult(null);
          setSegments(null);
          await refresh();
        }
      }
    } catch {
      setError('unavailable');
    } finally {
      setOperation('');
    }
  }

  const prizes = state?.prizes || [];
  const wheelPrizes = segments || prizes;
  const message = (error && (t[error] || t.unavailable))
    || (!state ? t.loading : !result && !state.enabled ? t.disabled : !result && !prizes.length ? t.empty : '');
  const canSpin = state?.enabled && prizes.length > 0 && !result;

  return (
    <section className="wheel-page" aria-labelledby="wheel-title">
      <a className="wheel-back" href="/" onClick={(event) => onNavigate(event, '/')}>← {t.back}</a>
      <h1 id="wheel-title">{luckyWheelTitle[language]}</h1>
      <p className="wheel-intro">{t.intro}</p>
      <div className="wheel-layout">
        <div className="wheel-stage" aria-hidden="true">
          <span className="wheel-pointer" />
          <div className="wheel-disc" style={{ backgroundImage: wheelGradient(wheelPrizes), transform: 'rotate(' + rotation + 'deg)' }}>
            {wheelPrizes.map((prize, index) => (
              <span key={prize.id} className="wheel-divider" style={{ rotate: (index * 360 / wheelPrizes.length) + 'deg' }} />
            ))}
          </div>
          <span className="wheel-hub"><Gift size={30} /></span>
        </div>
        <div className="wheel-panel">
          {result?.status === 'claimed' ? (
            <>
              <div className="wheel-receipt">
                <span className="wheel-store">Patrick Tech Store</span>
                <h2 ref={resultHeading} tabIndex={-1}>{t.claimed}</h2>
                <p className="wheel-prize">{result.title}</p>
                <dl>
                  <div><dt>{t.code}</dt><dd><code>{result.code}</code></dd></div>
                  <div><dt>{methodLabels[result.method]}</dt><dd>{result.contact}</dd></div>
                </dl>
                <p>{t.screenshot}</p>
              </div>
              <div className="wheel-shop-links">
                <a className="button button-primary" href={zaloLink} target="_blank" rel="noreferrer">Zalo Shop</a>
                <a className="button button-secondary" href={telegramLink} target="_blank" rel="noreferrer">Telegram Shop</a>
              </div>
            </>
          ) : result?.status === 'pending' ? (
            <form className="wheel-form" onSubmit={claim}>
              <h2 ref={resultHeading} tabIndex={-1}>{t.pending} <strong>{result.title}</strong></h2>
              <label>{t.method}
                <select value={method} onChange={(event) => { setMethod(event.target.value); setContact(''); setError(''); }} disabled={Boolean(operation)}>
                  {Object.entries(methodLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                </select>
              </label>
              <label>{t.contact[method]}
                <input type={method === 'email' ? 'email' : method === 'zalo' ? 'tel' : 'text'}
                  autoComplete={method === 'telegram' ? 'off' : method === 'zalo' ? 'tel' : 'email'}
                  value={contact} onChange={(event) => setContact(event.target.value)} maxLength={254} required disabled={Boolean(operation)} />
              </label>
              <button className="button button-primary" disabled={Boolean(operation)}>
                {operation === 'claim' ? t.submitting : t.claim}
              </button>
            </form>
          ) : canSpin ? (
            <button className="button button-primary wheel-spin" type="button" onClick={spin} disabled={Boolean(operation)}>
              {operation === 'spin' ? t.spinning : t.spin}
            </button>
          ) : error === 'unavailable' && !state ? (
            <button className="button button-secondary" type="button" onClick={() => { setError(''); void refresh(); }}>{t.retry}</button>
          ) : null}
          <p role="status" className="wheel-message" data-error={Boolean(error)}>{message}</p>
          {prizes.length > 0 && (
            <div className="wheel-prizes">
              <h2>{t.prizes}</h2>
              <ul>
                {prizes.map((prize, index) => {
                  const segmentIndex = wheelPrizes.findIndex((segment) => segment.id === prize.id);
                  const color = colors[(segmentIndex < 0 ? index : segmentIndex) % colors.length];
                  return (
                    <li key={prize.id}>
                      <span style={{ backgroundColor: color }} aria-hidden="true" />
                      <b>{prize.title}</b><span>{prize.remaining}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
