import './mail-domain.css';

export const mailDomainPath = '/mail-domain/';
export const mailDomainTitle = 'Mail Domain';

const copy = {
  vi: {
    description: 'Email theo tên miền riêng cho doanh nghiệp và đội nhóm, dùng cho bán hàng, hỗ trợ khách hàng và liên lạc nội bộ.',
    examples: 'Ví dụ về địa chỉ email',
    quote: 'Yêu cầu báo giá',
    quoteDescription: 'Nhắn cho Patrick Tech tên miền bạn muốn sử dụng, số hộp thư cần tạo và nhu cầu chuyển thư cũ (nếu có) để được tư vấn gói phù hợp.',
    zalo: 'Hỏi giá qua Zalo',
    telegram: 'Hỏi giá qua Telegram',
  },
  en: {
    description: 'Email on your own domain for sales, customer support, and internal communication.',
    examples: 'Example email addresses',
    quote: 'Request a quote',
    quoteDescription: 'Tell Patrick Tech which domain you want to use, how many mailboxes you need, and whether you need to move existing email.',
    zalo: 'Ask on Zalo',
    telegram: 'Ask on Telegram',
  },
};

export function MailDomain({ language, zaloLink, telegramLink }) {
  const t = copy[language];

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
        <div className="mail-domain-actions">
          <a className="button contact-action-zalo" href={zaloLink} target="_blank" rel="noreferrer">{t.zalo}</a>
          <a className="button contact-action-telegram" href={telegramLink} target="_blank" rel="noreferrer">{t.telegram}</a>
        </div>
      </section>
    </section>
  );
}
