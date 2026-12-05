import { ArrowLeft, ArrowUpRight, BookOpenText, GraduationCap } from 'lucide-react';

export const resourceSections = [
  {
    href: '/courses/guides/',
    catalog: 'guides',
    icon: BookOpenText,
    label: { vi: 'Hướng dẫn và quy tắc', en: 'Guides and rules' },
    description: {
      vi: 'Cài đặt, cấu hình và sử dụng Claude, Codex cùng các API.',
      en: 'Install and configure Claude, Codex, and their APIs.',
    },
  },
  {
    href: '/courses/patrick-tech/',
    catalog: 'courses',
    icon: GraduationCap,
    label: { vi: 'Khóa học của Patrick Tech', en: 'Patrick Tech courses' },
    description: {
      vi: 'Học Canva, CapCut, IELTS và TOEIC qua video và tài liệu.',
      en: 'Learn Canva, CapCut, IELTS, and TOEIC with videos and study materials.',
    },
  },
];

export function ResourceLibrary({ language, onBackToStore, onOpenSection }) {
  const vi = language === 'vi';

  return (
    <section className="content-section courses-section learning-page" id="courses" aria-labelledby="resource-title">
      <header className="learning-masthead">
        <a className="learning-back" href="/" onClick={onBackToStore}>
          <ArrowLeft size={16} aria-hidden="true" /> {vi ? 'Về cửa hàng' : 'Back to store'}
        </a>
        <h1 id="resource-title">{vi ? 'Thư viện tài liệu' : 'Resource library'}</h1>
        <p>{vi ? 'Tìm hướng dẫn cần dùng hoặc chọn một khóa học để bắt đầu.' : 'Find a guide or choose a course to get started.'}</p>
      </header>
      <div className="learning-entries">
        {resourceSections.map(({ href, label, description, icon: Icon, catalog }) => (
          <a className="learning-entry" data-catalog={catalog} key={href} href={href} aria-labelledby={`learning-${catalog}-title`} onClick={(event) => onOpenSection(event, href)}>
            <span className="learning-icon"><Icon size={26} aria-hidden="true" /></span>
            <ArrowUpRight className="learning-entry-arrow" size={21} aria-hidden="true" />
            <h2 id={`learning-${catalog}-title`}>{label[language]}</h2>
            <p>{description[language]}</p>
          </a>
        ))}
      </div>
    </section>
  );
}
