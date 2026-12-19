import { useState } from 'react';
import './mail-domain.css';

export const mailDomainPath = '/mail-domain/';
export const mailDomainTitle = 'Mail Domain';

const copy = {
  vi: {
    description: 'Email theo tên miền riêng cho doanh nghiệp và đội nhóm, dùng cho bán hàng, hỗ trợ khách hàng và liên lạc nội bộ.',
    examples: 'Ví dụ về địa chỉ email',
    quote: 'Yêu cầu báo giá',
    quoteDescription: 'Nhập tên miền và số hộp thư để soạn lời nhắn hỏi giá.',
    domain: 'Tên miền',
    mailboxes: 'Số hộp thư',
    invalidDomain: 'Nhập tên miền hợp lệ, ví dụ example.com.',
    invalidMailboxes: 'Nhập số hộp thư là số nguyên từ 1 trở lên.',
    draft: 'Tin nhắn soạn sẵn',
    message: (domain, mailboxes) => 'Chào Patrick Tech, mình muốn hỏi giá dịch vụ Mail Domain.\nTên miền: ' + domain + '\nSố hộp thư: ' + mailboxes,
    zalo: 'Hỏi giá qua Zalo',
    telegram: 'Hỏi giá qua Telegram',
    zaloHint: 'Khi Zalo mở, dán tin nhắn vào cuộc trò chuyện.',
    copied: 'Đã sao chép tin nhắn. Bạn có thể dán vào Zalo.',
    copyFailed: 'Bạn có thể tự sao chép nội dung ở ô trên rồi dán vào Zalo.',
  },
  en: {
    description: 'Email on your own domain for sales, customer support, and internal communication.',
    examples: 'Example email addresses',
    quote: 'Request a quote',
    quoteDescription: 'Enter your domain and mailbox count to draft a quote request.',
    domain: 'Domain name',
    mailboxes: 'Number of mailboxes',
    invalidDomain: 'Enter a valid domain name, such as example.com.',
    invalidMailboxes: 'Enter a whole number of mailboxes, starting at 1.',
    draft: 'Message draft',
    message: (domain, mailboxes) => 'Hi Patrick Tech, I would like a quote for Mail Domain.\nDomain: ' + domain + '\nNumber of mailboxes: ' + mailboxes,
    zalo: 'Ask on Zalo',
    telegram: 'Ask on Telegram',
    zaloHint: 'When Zalo opens, paste the message into the chat.',
    copied: 'Message copied. You can paste it into Zalo.',
    copyFailed: 'You can copy the draft above and paste it into Zalo.',
  },
};

function normalizeDomain(value) {
  const domain = value.trim().replace(/\.$/, '').toLowerCase();
  if (!/^[\p{L}\p{M}\p{N}.-]+$/u.test(domain)) return '';

  try {
    const host = new URL('https://' + domain).hostname;
    const labels = host.split('.');
    const validLabel = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/;
    if (host.length <= 253 && labels.length >= 2 && labels.every(label => validLabel.test(label)) && /[a-z]/.test(labels.at(-1))) {
      return domain;
    }
  } catch {
    return '';
  }

  return '';
}

export function MailDomain({ language, zaloLink, telegramLink }) {
  const [domainInput, setDomainInput] = useState('');
  const [mailboxInput, setMailboxInput] = useState('');
  const [attempted, setAttempted] = useState(false);
  const [clipboard, setClipboard] = useState(null);
  const t = copy[language];
  const domain = normalizeDomain(domainInput);
  const count = Number(mailboxInput);
  const validCount = /^\d+$/.test(mailboxInput) && Number.isSafeInteger(count) && count > 0;
  const draft = domain && validCount ? t.message(domain, count) : '';
  const domainError = attempted && !domain;
  const countError = attempted && !validCount;
  const copyStatus = clipboard?.draft === draft ? clipboard.status : null;

  async function copyForZalo(message) {
    try {
      await navigator.clipboard.writeText(message);
      setClipboard({ draft: message, status: 'copied' });
    } catch {
      setClipboard({ draft: message, status: 'copyFailed' });
    }
  }

  function requestQuote(event) {
    event.preventDefault();
    setAttempted(true);
    if (!draft) {
      event.currentTarget.elements.namedItem(!domain ? 'domain' : 'mailboxes').focus();
      return;
    }

    if (event.nativeEvent.submitter?.value === 'telegram') {
      const url = new URL(telegramLink);
      url.search = 'text=' + encodeURIComponent(draft);
      window.open(url.href, '_blank', 'noopener,noreferrer');
    } else {
      setClipboard(null);
      void copyForZalo(draft);
      window.open(zaloLink, '_blank', 'noopener,noreferrer');
    }
  }

  return (
    <section className="mail-domain-page" aria-labelledby="mail-domain-title">
      <div className="mail-domain-intro">
        <h1 id="mail-domain-title">{mailDomainTitle}</h1>
        <p>{t.description}</p>
        <h2>{t.examples}</h2>
        <ul>
          <li><code>sales@example.com</code></li>
          <li><code>support@example.com</code></li>
        </ul>
      </div>

      <section className="mail-domain-quote" aria-labelledby="mail-domain-quote">
        <h2 id="mail-domain-quote">{t.quote}</h2>
        <p>{t.quoteDescription}</p>
        <form className="mail-domain-form" onSubmit={requestQuote} noValidate>
          <div className="mail-domain-fields">
            <div className="mail-domain-field">
              <label htmlFor="mail-domain-name">{t.domain}</label>
              <input
                id="mail-domain-name"
                name="domain"
                value={domainInput}
                onChange={(event) => setDomainInput(event.target.value)}
                placeholder="example.com"
                inputMode="url"
                autoCapitalize="none"
                autoComplete="off"
                spellCheck={false}
                maxLength={254}
                required
                aria-invalid={domainError || undefined}
                aria-describedby={domainError ? 'mail-domain-domain-error' : undefined}
              />
              {domainError && <span className="mail-domain-error" id="mail-domain-domain-error">{t.invalidDomain}</span>}
            </div>
            <div className="mail-domain-field">
              <label htmlFor="mail-domain-mailboxes">{t.mailboxes}</label>
              <input
                id="mail-domain-mailboxes"
                name="mailboxes"
                type="text"
                inputMode="numeric"
                value={mailboxInput}
                onChange={(event) => setMailboxInput(event.target.value)}
                placeholder="5"
                maxLength={16}
                required
                aria-invalid={countError || undefined}
                aria-describedby={countError ? 'mail-domain-count-error' : undefined}
              />
              {countError && <span className="mail-domain-error" id="mail-domain-count-error">{t.invalidMailboxes}</span>}
            </div>
          </div>
          <div className="mail-domain-actions">
            <button type="submit" className="button contact-action-zalo" name="channel" value="zalo">{t.zalo}</button>
            <button type="submit" className="button contact-action-telegram" name="channel" value="telegram">{t.telegram}</button>
          </div>
          {draft && (
            <label className="mail-domain-field">
              {t.draft}
              <textarea value={draft} rows={4} readOnly />
            </label>
          )}
          <div className="mail-domain-status" role="status">
            {draft && (copyStatus ? t[copyStatus] : t.zaloHint)}
          </div>
        </form>
      </section>
    </section>
  );
}
