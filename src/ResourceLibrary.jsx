export const resourceSections = [
  { href: '/courses/guides/', catalog: 'guides', label: { vi: 'Hướng dẫn và quy tắc', en: 'Guides and rules' } },
  { href: '/courses/patrick-tech/', catalog: 'courses', label: { vi: 'Khóa học của Patrick Tech', en: 'Patrick Tech courses' } },
];

export function ResourceLibrary({ language, onBackToStore, onOpenSection }) {
  const vi = language === 'vi';

  return (
    <section className="content-section courses-section" id="courses" aria-labelledby="resource-title">
      <header className="resource-intro">
        <a className="button button-text" href="/" onClick={onBackToStore}>
          {vi ? '← Về cửa hàng' : '← Back to store'}
        </a>
        <h1 id="resource-title">{vi ? 'Thư viện tài liệu' : 'Resource library'}</h1>
        <p>{vi ? 'Học liệu song ngữ và hướng dẫn sử dụng dịch vụ Patrick Tech.' : 'Bilingual study materials and guides to Patrick Tech services.'}</p>
      </header>
      <div className="resource-options">
        {resourceSections.map(({ href, label }) => (
          <a key={href} href={href} onClick={(event) => onOpenSection(event, href)}>
            {label[language]}
          </a>
        ))}
      </div>
    </section>
  );
}
