import { useState } from 'react';

const courseStudy = {
  IELTS: { vi: ['Lập kế hoạch trước khi viết', 'Đọc đề, xác định yêu cầu và chia ý thành mở bài, hai đoạn thân bài, kết luận.', 'Bài tập: lập dàn ý 10 phút cho một chủ đề giáo dục quen thuộc.'], en: ['Plan before writing', 'Read the prompt, identify its requirement, and group ideas into an introduction, two body paragraphs, and a conclusion.', 'Practice: make a ten-minute plan for a familiar education topic.'] },
  TOEIC: { vi: ['Dự đoán loại thông tin cần nghe', 'Trước khi nghe, nhận diện câu hỏi đang hỏi người, nơi chốn, thời gian, lý do hay hành động.', 'Bài tập: viết năm câu hỏi công việc và ghi loại câu trả lời cần tìm.'], en: ['Predict the answer type', 'Before listening, identify whether the question asks about a person, place, time, reason, or action.', 'Practice: write five workplace questions and label the needed answer type.'] },
  English: { vi: ['Học theo cụm từ có ngữ cảnh', 'Ghi nhớ make a decision như một cụm hoàn chỉnh thay vì tách từng từ đơn lẻ.', 'Bài tập: viết ba câu và đổi thì một lần với mỗi cụm từ mới.'], en: ['Learn phrases in context', 'Record make a decision as one complete phrase instead of learning its words separately.', 'Practice: write three sentences and change the tense once for each new phrase.'] },
  VSTEP: { vi: ['Luyện đúng dạng bài', 'Xác định mục tiêu điểm trước, sau đó dành thời gian cố định cho từng kỹ năng.', 'Bài tập: chọn một dạng nghe hoặc đọc, làm trong thời gian quy định và ghi lỗi.'], en: ['Practice the right task type', 'Set a score target first, then assign fixed time to each skill.', 'Practice: choose one listening or reading task, work under time, and record errors.'] },
  Chinese: { vi: ['Xây nền phát âm', 'Tách thanh mẫu, vận mẫu và thanh điệu khi học từ mới; sau đó đặt vào câu ngắn.', 'Bài tập: đánh dấu thanh điệu của mười từ theo chủ đề và đọc thành tiếng.'], en: ['Build a pronunciation base', 'Separate initials, finals, and tones for each new word, then place it in a short sentence.', 'Practice: mark tones for ten topic words and read them aloud.'] },
  'Chinese writing': { vi: ['Viết để nhớ từ', 'Luyện từng ký tự với thứ tự nét ổn định, đọc nghĩa rồi đặt từ vào một câu ngắn trước khi chuyển sang từ tiếp theo.', 'Bài tập: chọn năm từ mới, viết mỗi từ ba lần, sau đó viết một câu cho từng từ.'], en: ['Write to retain vocabulary', 'Practise each character with a consistent stroke order, say its meaning, then use the word in a short sentence before moving on.', 'Practice: choose five new words, write each three times, then write one sentence for each word.'] },
  Korean: { vi: ['Đọc Hangul theo cụm âm', 'Ghép phụ âm và nguyên âm thành âm tiết trước khi cố đọc cả từ.', 'Bài tập: đọc năm mẫu câu ngắn và gạch chân đuôi câu.'], en: ['Read Hangul by syllable blocks', 'Combine consonants and vowels into syllables before attempting a whole word.', 'Practice: read five short sentence patterns and underline their endings.'] },
  'Work skills': { vi: ['Làm sạch dữ liệu trước khi tính', 'Đặt tiêu đề cột rõ ràng, kiểm tra định dạng số và dùng một công thức cho một mục đích.', 'Bài tập: tạo bảng chi tiêu, dùng SUM và kiểm tra kết quả bằng phép tính tay.'], en: ['Clean data before calculating', 'Use clear column headers, check number formats, and give each formula one purpose.', 'Practice: create an expense sheet, use SUM, and verify the result by hand.'] },
  Career: { vi: ['Theo dõi chứng từ theo luồng', 'Gắn mỗi chứng từ với một bước trong chuỗi cung ứng để tránh xử lý thiếu hoặc trùng.', 'Bài tập: vẽ luồng từ báo giá đến giao hàng và ghi chứng từ tại từng bước.'], en: ['Track documents through the flow', 'Connect each document to one supply-chain step to prevent missing or duplicate work.', 'Practice: map the flow from quotation to delivery and name the document at each step.'] },
  'E-commerce': { vi: ['Bắt đầu từ một quy trình rõ ràng', 'Xác định khách hàng mục tiêu, giá trị sản phẩm, phương thức giao hàng và câu trả lời hỗ trợ trước khi mở bán.', 'Bài tập: lập một trang kế hoạch gồm khách hàng, sản phẩm, giá, giao hàng và ba câu hỏi thường gặp.'], en: ['Start with a clear operating flow', 'Define the target customer, product value, delivery method, and support responses before opening sales.', 'Practice: draft a one-page plan with the customer, product, price, delivery, and three common questions.'] },
};

const storeGuides = [
  {
    href: '/',
    vi: ['Cách đặt mua sản phẩm', 'Chọn sản phẩm, xem thông tin gói và liên hệ đặt mua.', 'Xem sản phẩm'],
    en: ['How to place an order', 'Choose a product, review the plan, and contact us to order.', 'Browse products'],
  },
  {
    href: '/ticket/',
    vi: ['Cách gửi yêu cầu bảo hành', 'Mở biểu mẫu hỗ trợ và điền riêng thông tin của từng tài khoản cần bảo hành.', 'Mở biểu mẫu bảo hành'],
    en: ['How to request warranty support', 'Open the support form and enter details separately for each account that needs support.', 'Open the warranty form'],
  },
];

function CourseCard({ course, language }) {
  const vi = language === 'vi';
  const title = course[language];
  const description = course[language + 'Text'];
  const [lessonTitle, lessonText, practice] = courseStudy[course.category]?.[language] ?? [title, description, ''];

  return (
    <article className="course-card">
      <div className="course-card-header"><span>{course.category}</span><b>PT</b></div>
      <div className="course-card-body">
        <h2 className="course-card-title">{title}</h2>
        <p>{description}</p>
        <details>
          <summary>{vi ? 'Mở bài học' : 'Open lesson'}</summary>
          <div className="course-lesson">
            <p className="course-lesson-title">{lessonTitle}</p>
            <p>{lessonText}</p>
            {practice && <p><strong>{vi ? 'Thực hành:' : 'Practice:'}</strong> {practice.replace(/^(Bài tập:|Practice:)\s*/, '')}</p>}
          </div>
          <ol>{(course[language + 'Lessons'] ?? []).map((lesson, index) => <li key={index}>{lesson}</li>)}</ol>
        </details>
      </div>
    </article>
  );
}

export function ResourceLibrary({ language, courses, onBackToStore }) {
  const [section, setSection] = useState('guides');
  const [category, setCategory] = useState('');
  const categories = [...new Set(courses.map((course) => course.category))];
  const selectedCategory = categories.includes(category) ? category : '';
  const visibleCourses = selectedCategory ? courses.filter((course) => course.category === selectedCategory) : courses;
  const vi = language === 'vi';
  const sections = [
    { id: 'guides', label: vi ? 'Hướng dẫn và quy tắc' : 'Guides and rules' },
    { id: 'courses', label: vi ? 'Khóa học của Patrick Tech' : 'Patrick Tech courses' },
  ];

  return (
    <section className="content-section courses-section" id="courses" aria-labelledby="resource-title">
      <header className="resource-intro">
        <a className="button button-text" href="/" onClick={onBackToStore}>
          {vi ? '← Về cửa hàng' : '← Back to store'}
        </a>
        <h1 id="resource-title">{vi ? 'Thư viện tài liệu' : 'Resource library'}</h1>
        <p>{vi ? 'Học liệu song ngữ và hướng dẫn sử dụng dịch vụ Patrick Tech.' : 'Bilingual study materials and guides to Patrick Tech services.'}</p>
      </header>
      <div className="resource-options" role="group" aria-label={vi ? 'Chọn mục tài liệu' : 'Choose a resource section'}>
        {sections.map(({ id, label }) => (
          <button
            key={id}
            id={`resource-option-${id}`}
            type="button"
            aria-pressed={section === id}
            aria-controls={`resource-panel-${id}`}
            onClick={() => setSection(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <section id="resource-panel-guides" aria-labelledby="resource-option-guides" hidden={section !== 'guides'}>
        <div className="course-grid">
          {storeGuides.map((guide) => {
            const [title, description, action] = guide[language];
            return (
              <article className="course-card course-card-body" key={guide.href}>
                <h2 className="course-card-title">{title}</h2>
                <p>{description}</p>
                <a className="button button-secondary-alt" href={guide.href}>{action}</a>
              </article>
            );
          })}
        </div>
      </section>
      <section id="resource-panel-courses" aria-labelledby="resource-option-courses" hidden={section !== 'courses'}>
        <div className="course-filter-row" role="group" aria-label={vi ? 'Lọc học liệu' : 'Filter study materials'}>
          {['', ...categories].map((item) => (
            <button key={item} type="button" aria-pressed={selectedCategory === item} className={selectedCategory === item ? 'is-active' : ''} onClick={() => setCategory(item)}>
              {item || (vi ? 'Tất cả' : 'All')}
            </button>
          ))}
        </div>
        <div className="course-grid">
          {visibleCourses.map((course) => <CourseCard key={course.id ?? course.category} course={course} language={language} />)}
        </div>
      </section>
    </section>
  );
}
