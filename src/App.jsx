import { useEffect, useMemo, useState } from 'react';

import { cleanEnglishDescription } from './utils/translationDictionary';

const ZALO_LINK = 'https://zalo.me/0933684560';
const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
const TICKET_LINK = import.meta.env.VITE_TICKET_URL || 'https://telegram-ticket-system.vercel.app/';


const initialRequests = [
  { initials: 'AN', title: 'Tìm tài khoản Adobe Creative Cloud', detail: 'Ưu tiên gói 1 năm, có hướng dẫn kích hoạt.', budget: 'Dưới 900.000đ', time: '12 phút trước' },
  { initials: 'MT', title: 'Cần source code shop React', detail: 'Có quản lý đơn hàng, giao diện mobile tốt.', budget: '1 - 3 triệu', time: '1 giờ trước' },
  { initials: 'DN', title: 'Tìm tool quản lý social media', detail: 'Cần dùng được nhiều tài khoản, hỗ trợ Windows.', budget: 'Trao đổi', time: '2 giờ trước' },
];

const hashtags = ['#chatgpt', '#youtubepremium', '#canva', '#duolingo', '#adobe', '#capcut', '#notion', '#grok', '#office365', '#spotify', '#netflix', '#figma'];
const categories = {
  vi: ['Tài khoản Premium', 'API Key & AI', 'Mạng xã hội', 'Code, Tool & Phần mềm'],
  en: ['Premium Accounts', 'API Keys & AI', 'Social Growth', 'Code, Tools & Software'],
};

import baseCourses from '../public/library.json';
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

const copy = {
  vi: {
    language: 'English',
    visitSite: 'Sang patricktechmedia.com',
    login: 'Đăng nhập',
    heroTitle: 'Mua công cụ đúng.',
    heroAccent: 'Làm việc nhanh hơn.',
    heroText: 'Kho sản phẩm số đã xác thực, có sẵn link hỗ trợ qua Zalo và Telegram khi bạn cần mua nhanh.',
    sell: 'Trang người bán',
    wanted: 'Trang người mua',
    sampleProducts: 'Sản phẩm mẫu của Patrick Tech',
    games: 'Game',
    search: 'Tìm voucher giảm giá, tài khoản hoặc phần mềm số...',
    find: 'Tìm kiếm',
    categories: 'Danh mục',
    featured: 'Sản phẩm của Patrick Tech',
    patrickProducts: 'Sản phẩm của Patrick Tech',
    viewAll: 'Xem tất cả',
    services: 'Người bán',
    servicesTitle: 'Dành cho người đăng bán sản phẩm số.',
    servicesText: 'Đăng sản phẩm, được kiểm duyệt trước khi hiển thị và áp dụng phí nền tảng rõ ràng.',
    request: 'Người mua',
    requestTitle: 'Đăng nhu cầu như một bài trạng thái.',
    fee: 'Phí nền tảng',
    verified: 'Đã xác thực',
    digital: 'Tài nguyên số',
    delivery: 'Giao online',
    feeText: '1% giá trị đơn hàng, tối thiểu 0.50 USD.',
    close: 'Đóng',
    listing: 'Đăng sản phẩm',
    productName: 'Tên sản phẩm',
    productPlaceholder: 'Ví dụ: Key Windows 11 Pro',
    price: 'Giá bán (VND)',
    submit: 'Gửi bài đăng',
    requested: 'Tìm sản phẩm',
    requestIntro: 'Cho cộng đồng biết chính xác bạn đang cần gì.',
    requestName: 'Sản phẩm bạn muốn tìm',
    detail: 'Mô tả chi tiết',
    budget: 'Ngân sách',
    postRequest: 'Đăng nhu cầu',
    created: 'Đây là biểu mẫu xem thử. Bạn có thể liên hệ qua Zalo để đăng bán.',
    requestCreated: 'Bản xem thử chỉ hiển thị trong phiên này. Liên hệ qua Zalo để gửi yêu cầu.',
    noResult: 'Sản phẩm không có sẵn trong kho, vui lòng liên hệ admin để đặt hàng.',
    loadingProducts: 'Đang tải sản phẩm, quý khách vui lòng đợi!',
    catalogError: 'Chưa tải được danh mục mới nhất. Vui lòng tải lại trang hoặc liên hệ qua Zalo.',
    footer: 'Nơi giao dịch tài nguyên số gọn gàng, minh bạch.',
    saved: 'sản phẩm đã lưu',
    requestNow: 'Vừa xong',
    buyNow: 'Mua ngay',
    viewDescription: '\u004d\u00f4 t\u1ea3',
    priceLabel: 'Gi\u00e1',
    sellerLabel: 'Ng\u01b0\u1eddi b\u00e1n',
    catalogLink: 'Xem tr\u00ean catalog',
    noDescription: 'Catalog ch\u01b0a c\u00f3 m\u00f4 t\u1ea3 chi ti\u1ebft cho s\u1ea3n ph\u1ea9m n\u00e0y.',
    contactTitle: 'Chọn cách liên hệ để mua sản phẩm',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Chi tiết yêu cầu',
    supportWarranty: 'Hỗ trợ / Bảo hành',
    ticket: 'Gửi Ticket Hỗ Trợ / Đặt Hàng',
    ticketEn: 'Submit Ticket / Support',
    ticketTitle: 'Gửi yêu cầu trực tiếp',
    ticketIntro: 'Để lại thông tin, Patrick Tech sẽ tiếp nhận và phản hồi qua kênh bạn chọn.',
    ticketContactTitle: 'Cần hỗ trợ nhanh?',
    ticketContactSection: '1. Thông tin liên hệ nhận kết quả',
    ticketNamePlaceholder: 'Họ tên hoặc biệt danh',
    ticketTypeSection: '2. Phân loại yêu cầu',
    ticketWarrantyDetails: '3. Chi tiết bảo hành',
    ticketNewDetails: '3. Chi tiết yêu cầu mới',
    ticketServiceLabel: 'Tên dịch vụ / Gói tài khoản',
    ticketServiceNewLabel: 'Tên dịch vụ / Nội dung cần làm',
    ticketServicePlaceholder: 'Ví dụ: Canva Pro, tài khoản hoặc dịch vụ cần hỗ trợ',
    ticketPurchaseLabel: 'Ngày mua',
    ticketPurchasePlaceholder: 'Ví dụ: 01/09/2026',
    ticketWarrantyPeriodLabel: 'Hạn bảo hành',
    ticketWarrantyPeriodPlaceholder: 'Ví dụ: 30 ngày',
    ticketIssueLabel: 'Chi tiết lỗi / tình trạng',
    ticketIssuePlaceholder: 'Mô tả lỗi đang gặp, thời điểm xuất hiện và thông báo lỗi nếu có',
    ticketRequestLabel: 'Nội dung chi tiết',
    ticketDeadlineLabel: 'Thời hạn mong muốn',
    ticketDeadlinePlaceholder: 'Ví dụ: cần trong hôm nay',
    ticketName: 'Họ và tên',
    ticketContactType: 'Kênh liên hệ',
    ticketContactInfo: 'Thông tin liên hệ',
    ticketContactPlaceholder: 'Số điện thoại, username hoặc email',
    ticketRequestType: 'Loại yêu cầu',
    ticketWarranty: 'Bảo hành / hỗ trợ đơn hàng',
    ticketNewTask: 'Đặt hàng / yêu cầu mới',
    ticketDetails: 'Nội dung yêu cầu',
    ticketDetailsPlaceholder: 'Mô tả sản phẩm, vấn đề hoặc điều bạn cần hỗ trợ...',
    ticketSend: 'Gửi ticket',
    ticketSending: 'Đang gửi...',
    ticketSuccess: 'Đã tạo ticket',
    ticketSuccessText: 'Mã ticket của bạn là',
    ticketError: 'Chưa gửi được ticket. Vui lòng thử lại hoặc liên hệ qua Telegram.',
    storeNoteTitle: 'Sản phẩm của Patrick Tech',
    storeNoteText: 'Kho sản phẩm, phần mềm và web mẫu do Patrick Tech phát triển hoặc tuyển chọn, có hỗ trợ sau mua.',
    sellerNoteTitle: 'Trang người bán',
    sellerNoteText: 'Đây là khu đăng bán sản phẩm số, có kiểm duyệt và tính phí nền tảng tự động.',
    buyerNoteTitle: 'Trang người mua',
    buyerNoteText: 'Người mua có thể đăng nhu cầu như một status ngắn để người bán phù hợp vào tư vấn nhanh.',
    contactSeller: 'Liên hệ',
  },
  en: {
    language: 'Tiếng Việt',
    visitSite: 'Go to patricktechmedia.com',
    login: 'Login',
    heroTitle: 'Buy better tools.',
    heroAccent: 'Work faster.',
    heroText: 'A verified catalog of digital products with quick Zalo and Telegram contact when you want to buy fast.',
    sell: 'Seller page',
    wanted: 'Buyer page',
    sampleProducts: 'Patrick Tech sample products',
    games: 'Games',
    search: 'Search discounts, accounts, or digital software...',
    find: 'Search',
    categories: 'Categories',
    featured: 'Patrick Tech Products',
    patrickProducts: 'Patrick Tech Products',
    viewAll: 'View all',
    services: 'Sellers',
    servicesTitle: 'For people listing digital products.',
    servicesText: 'List a product, pass review before going live, and keep fees clear.',
    request: 'Buyers',
    requestTitle: 'Post what you want to buy like a status update.',
    fee: 'Platform fee',
    verified: 'Verified',
    digital: 'Digital goods',
    delivery: 'Online delivery',
    feeText: '1% of the order value, with a $0.50 minimum.',
    close: 'Close',
    listing: 'List a product',
    productName: 'Product name',
    productPlaceholder: 'Example: Windows 11 Pro key',
    price: 'Price (USD)',
    submit: 'Submit listing',
    requested: 'Find a product',
    requestIntro: 'Tell the community exactly what you are looking for.',
    requestName: 'Product you need',
    detail: 'Details',
    budget: 'Budget',
    postRequest: 'Post request',
    created: 'This form is a preview. Contact us on Zalo to submit a listing.',
    requestCreated: 'This preview is visible in this session only. Contact us on Zalo to send your request.',
    noResult: 'Products are not currently available in stock. Please contact an admin to place an order.',
    loadingProducts: 'Loading products, please wait!',
    catalogError: 'The latest catalog could not be loaded. Reload the page or contact us on Zalo.',
    footer: 'A clear marketplace for digital resources.',
    saved: 'saved products',
    requestNow: 'Just now',
    buyNow: 'Buy now',
    viewDescription: 'Description',
    priceLabel: 'Price',
    sellerLabel: 'Seller',
    catalogLink: 'View on catalog',
    noDescription: 'This product does not have a detailed catalog description yet.',
    contactTitle: 'Choose a contact method to buy this product',
    zalo: 'Zalo 0933684560',
    telegram: 'Telegram @Patrick_Tech_Fullapp',
    supportDetails: '2. Request details',
    supportWarranty: 'Support / Warranty',
    ticket: 'Submit Ticket / Support',
    ticketEn: 'Submit Ticket / Support',
    ticketTitle: 'Send a request directly',
    ticketIntro: 'Leave your details and Patrick Tech will follow up through your chosen channel.',
    ticketContactTitle: 'Need a quick reply?',
    ticketContactSection: '1. Contact information',
    ticketNamePlaceholder: 'Full name or nickname',
    ticketTypeSection: '2. Request type',
    ticketWarrantyDetails: '3. Warranty details',
    ticketNewDetails: '3. New request details',
    ticketServiceLabel: 'Service / Account package',
    ticketServiceNewLabel: 'Service / Task name',
    ticketServicePlaceholder: 'Example: Canva Pro, account, or service',
    ticketPurchaseLabel: 'Purchase date',
    ticketPurchasePlaceholder: 'Example: Sep 1, 2026',
    ticketWarrantyPeriodLabel: 'Warranty period',
    ticketWarrantyPeriodPlaceholder: 'Example: 30 days',
    ticketIssueLabel: 'Issue details / condition',
    ticketIssuePlaceholder: 'Describe the issue, when it started, and any error message',
    ticketRequestLabel: 'Request details',
    ticketDeadlineLabel: 'Preferred deadline',
    ticketDeadlinePlaceholder: 'Example: today',
    ticketName: 'Full name',
    ticketContactType: 'Contact channel',
    ticketContactInfo: 'Contact details',
    ticketContactPlaceholder: 'Phone number, username, or email',
    ticketRequestType: 'Request type',
    ticketWarranty: 'Warranty / order support',
    ticketNewTask: 'New order / request',
    ticketDetails: 'Request details',
    ticketDetailsPlaceholder: 'Describe the product, issue, or support you need...',
    ticketSend: 'Send ticket',
    ticketSending: 'Sending...',
    ticketSuccess: 'Ticket created',
    ticketSuccessText: 'Your ticket code is',
    ticketError: 'The ticket could not be sent. Please try again or contact us on Telegram.',
    storeNoteTitle: 'Patrick Tech Products',
    storeNoteText: 'Products, software, and web samples developed or curated by Patrick Tech with post-purchase support.',
    sellerNoteTitle: 'Seller page',
    sellerNoteText: 'This area is for listing digital products with review and automatic platform fees.',
    buyerNoteTitle: 'Buyer page',
    buyerNoteText: 'Buyers can post short status-style requests so the right seller can contact them faster.',
    contactSeller: 'Contact',
  }
};

const VND_PER_USD = Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 26000;

// Catalog descriptions are authored in Vietnamese. Translate complete support
// sentences before individual terms so English product details remain readable.
const englishCatalogPhrases = [
  [/📦\s*Định dạng:\s*Link Ưu Đãi/gi, '📦 Format: Discount link'],
  [/⚠️\s*Lưu ý:/gi, '⚠️ Notes:'],
  [/Sản phẩm này không bảo hành\s*,?\s*dán link lên là nhận được Plan\.?/gi, 'This product has no warranty. Paste the link to receive the plan.'],
  [/Link nhận Plan Gemini AI Pro hạn\s*(\d+)\s*months?\.?/gi, 'Gemini AI Pro plan link valid for $1 months.'],
  [/Không cần thêm thẻ\s*,?\s*không cần sử dụng vpn\.?/gi, 'No card needs to be added and no VPN is required.'],
  [/Mua về chỉ cần login gmail\s*→\s*dán link\s*→\s*activation Plan\.?/gi, 'After purchase, sign in to Gmail, paste the link, and activate the plan.'],
  [/Bảo hành 24 giờ mua về sử dụng liền không bảo hành những trường hợp ngâm link quá 24h kể từ lúc mua\.?/gi, 'The link is covered for 24 hours after purchase. Links left unused for more than 24 hours are not covered.'],
  [/SẢN PHẨM NÀY KHÔNG BẢO HÀNH NẾU BỊ MẤT PLAN HOẶC BAN ACC, VÌ KHÔNG PHẢI ADD FAM MÀ LÀ NÂNG CẤP TRỰC TIẾP TRÊN ACC NÊN CÓ NGUY CƠ BỊ BAN ACC/gi, 'THIS PRODUCT IS NOT COVERED IF THE PLAN IS LOST OR THE ACCOUNT IS BANNED. IT IS A DIRECT ACCOUNT UPGRADE, NOT A FAMILY-PLAN ADDITION, SO ACCOUNT-BAN RISK MAY APPLY.'],
];

const englishTerms = [
  [/không bảo hành/gi, 'no warranty'],
  [/bảo hành/gi, 'warranty'],
  [/link ưu đãi/gi, 'discount link'],
  [/định dạng/gi, 'Format'],
  [/lưu ý/gi, 'Notes'],
  [/người dùng/gi, 'user'],
  [/người mua/gi, 'buyer'],
  [/sử dụng/gi, 'use'],
  [/không cần/gi, 'not required'],
  [/mua về/gi, 'after purchase'],
  [/mất plan/gi, 'lose the plan'],
  [/ban acc/gi, 'account ban'],
  [/nâng gói/gi, 'Upgrade'],
  [/tài khoản/gi, 'Account'],
  [/bản quyền/gi, 'License'],
  [/gói/gi, 'Plan'],
  [/giảm giá/gi, 'Discount'],
  [/phần mềm/gi, 'Software'],
  [/tháng/gi, 'months'],
  [/năm/gi, 'year'],
  [/liên hệ/gi, 'Contact us'],
  [/kích hoạt/gi, 'activation'],
  [/hỗ trợ/gi, 'support'],
  [/trọn đời/gi, 'lifetime'],
  [/chính hãng/gi, 'official'],
];

function translateCatalogText(text, language) {
  if (!text || language === 'vi') return text;
  const translatedPhrases = englishCatalogPhrases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
  const translatedTerms = englishTerms.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), translatedPhrases);
  return cleanEnglishDescription(translatedTerms);
}

const catalogCategoryLabels = {
  premium: { vi: 'Tài khoản Premium', en: 'Premium Accounts' },
  ai: { vi: 'API Key & AI', en: 'API Keys & AI' },
  social: { vi: 'Mạng xã hội', en: 'Social Growth' },
  software: { vi: 'Code, Tool & Phần mềm', en: 'Code, Tools & Software' },
};

const catalogCategoryOptions = {
  vi: [
    { id: 'all', label: 'Tất cả' },
    { id: 'premium', label: 'Tài khoản Premium' },
    { id: 'ai', label: 'API Key' },
    { id: 'social', label: 'Mạng xã hội' },
    { id: 'software', label: 'Sản phẩm Code & Tool' },
  ],
  en: [
    { id: 'all', label: 'All' },
    { id: 'premium', label: 'Premium Accounts' },
    { id: 'ai', label: 'API Keys' },
    { id: 'social', label: 'Social Growth' },
    { id: 'software', label: 'Code & Tools' },
  ],
};

function localizedCategory(product, language) {
  const category = product?.catalogCategory;
  return catalogCategoryLabels[category]?.[language] || (language === 'en' ? 'Digital products' : 'Sản phẩm số');
}

const formatPrice = (value, fallbackText, language) => {
  if (typeof value === 'number' && value > 0) {
    if (language === 'en') {
      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
    }
    return `${new Intl.NumberFormat('vi-VN').format(value)}đ`;
  }
  if (language === 'en') return 'Contact us';
  return fallbackText || 'Liên hệ';
};

const feeFor = (value) => Math.max((value / 25000) * 0.01, 0.5);

function normalizeDescription(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[\t ]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function isDescriptionNoise(text, priceText = '') {
  if (!text) return true;
  const normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();
  const normalizedPrice = (priceText || '').toLowerCase().replace(/\s+/g, ' ').trim();
  if (!normalized) return true;
  if (normalized === 'liên hệ' || normalized === 'lien he') return true;
  if (normalizedPrice && normalized === normalizedPrice) return true;
  return false;
}

function normalizeProduct(product) {
  const cleanedDescription = normalizeDescription(product.description);
  return {
    ...product,
    category: product.catalogCategory || 'software',
    image: product.image || product.images?.[0] || 'https://stc-zh5.zdn.vn/catalog/thumb-fail.png',
    badge: 'Sản phẩm của Patrick Tech',
    description: isDescriptionNoise(cleanedDescription, product.priceText) ? '' : cleanedDescription,
    sourceType: product.source === 'zalo-catalog' ? 'catalog' : 'web'
  };
}

function renderCatalogInline(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

function CatalogDescription({ text }) {
  return (
    <div className="catalog-description">
      {text.split(/\r?\n/).map((line, index) => {
        const value = line.trim();

        if (!value) return <div className="catalog-description-spacer" key={index} />;
        if (/^-{3,}$/.test(value)) return <hr key={index} />;
        if (/^#{1,3}\s+/.test(value)) {
          return <h3 key={index}>{renderCatalogInline(value.replace(/^#{1,3}\s+/, ''))}</h3>;
        }
        if (/^\*\s+/.test(value)) {
          return <p className="catalog-description-bullet" key={index}>{renderCatalogInline(value.replace(/^\*\s+/, ''))}</p>;
        }

        return <p key={index}>{renderCatalogInline(value)}</p>;
      })}
    </div>
  );
}
function Logo() {
  return (
    <a className="logo" href="https://patricktechmedia.com" target="_blank" rel="noreferrer" aria-label="patricktechmedia.com">
      <img src="/patrick-tech-media-icon.svg" alt="Patrick Tech Media" />
      <span>Patrick Tech Store</span>
    </a>
  );
}

function ProductCard({ product, language, onSave, onBuy, onViewDescription, onTicket, buyLabel, descriptionLabel, ticketLabel }) {
  const [saved, setSaved] = useState(false);

  const toggleSave = () => {
    setSaved((current) => !current);
    onSave(!saved);
  };

  return (
    <article className="product-card">
      <div className="product-visual">
        <img src={product.image} alt={translateCatalogText(product.title, language)} loading="lazy" />
        <span className="badge verified-badge"><span className="badge-check">✓</span>{language === 'en' ? 'Patrick Tech product' : 'Sản phẩm của Patrick Tech'}</span>
        <button className={saved ? 'save-button is-saved' : 'save-button'} aria-label={language === 'en' ? 'Save product' : 'Lưu sản phẩm'} onClick={toggleSave}>♡</button>
      </div>
      <div className="product-info">
        <p>{localizedCategory(product, language)}</p>
        <h3>{translateCatalogText(product.title, language)}</h3>
        <strong>{formatPrice(product.price, product.priceText, language)}</strong>
        <div className="product-actions-row">
          <button className="description-button" aria-label={descriptionLabel} title={descriptionLabel} onClick={() => onViewDescription(product)}>{descriptionLabel}</button>
          <button className="buy-button" onClick={() => onBuy(product)}>{buyLabel}</button>
          <button className="ticket-button" onClick={() => onTicket(product)}>{ticketLabel}</button>
        </div>
      </div>
    </article>
  );
}

function TicketPage({ t, selectedProduct, productTitle, ticketCode, ticketSubmitting, onSubmit, onBack }) {
  const [requestType, setRequestType] = useState('warranty');
  const [channel, setChannel] = useState('Zalo');
  const [accountRows, setAccountRows] = useState([0]);
  const vi = t === copy.vi;
  const profileChannel = channel === 'Zalo' || channel === 'Telegram';
  const displayedProduct = selectedProduct?.title || productTitle;
  const supportOnly = !displayedProduct;
  return (
    <section className="ticket-page">
      <div className="ticket-page-intro">
        <p className="section-kicker">Patrick Tech Support</p>
        <h1>{supportOnly ? t.supportWarranty : t.ticketTitle}</h1>
        <p>{t.ticketIntro}</p>
        <div className="ticket-contact-strip">
          <strong>{t.ticketContactTitle}</strong>
          <a href={TELEGRAM_LINK} target="_blank" rel="noreferrer">Telegram</a>
          <a href="https://wa.me/84933684560" target="_blank" rel="noreferrer">WhatsApp</a>
          <a href={ZALO_LINK} target="_blank" rel="noreferrer">Zalo</a>
          <a href="tel:0933684560">0933 684 560</a>
        </div>
        <button className="button button-text" onClick={onBack}>← {t.viewAll}</button>
      </div>
      <div className="ticket-page-form">
        {ticketCode ? (
          <div className="ticket-success">
            <p className="section-kicker">{t.ticketSuccess}</p>
            <h2>{t.ticketSuccess}</h2>
            <p>{t.ticketSuccessText} <strong>{ticketCode}</strong></p>
            <button className="button button-primary" onClick={onBack}>{t.viewAll}</button>
          </div>
        ) : (
          <form onSubmit={onSubmit}>
            {displayedProduct ? <p className="contact-product ticket-selected-product">{displayedProduct}</p> : null}
            <div className="ticket-form-section">
              <h2>{t.ticketContactSection}</h2>
              <p>{vi ? 'Chọn kênh nhận phản hồi và điền tên hiển thị trên hồ sơ của bạn.' : 'Choose where to receive a reply and enter the name shown on your profile.'}</p>
              <div className="ticket-form-grid">
                <label>{t.ticketContactType}<select name="contact_type" value={channel} onChange={(event) => setChannel(event.target.value)} required>
                  {['Zalo', 'Telegram', 'WhatsApp', 'Facebook', 'Gmail', 'Điện thoại', 'Khác'].map((value) => (
                    <option key={value} value={value}>{!vi && value === 'Điện thoại' ? 'Phone' : !vi && value === 'Khác' ? 'Other' : value}</option>
                  ))}
                </select></label>
                <label>{profileChannel ? `${vi ? 'Tên hiển thị trên' : 'Display name on'} ${channel}` : t.ticketName}<input name="client_name" required autoComplete="nickname" placeholder="Minh Anh" /></label>
              </div>
              <label>{channel === 'Zalo' ? (vi ? 'Số điện thoại dùng Zalo' : 'Zalo phone number') : channel === 'Telegram' ? 'Username Telegram' : t.ticketContactInfo}
                <input key={channel} name="contact_info" required type={channel === 'Zalo' ? 'tel' : 'text'} placeholder={channel === 'Zalo' ? '09xx xxx xxx' : channel === 'Telegram' ? '@minhanh' : t.ticketContactPlaceholder} />
              </label>
            </div>
            {supportOnly ? <input type="hidden" name="request_type" value="warranty" /> : (
            <div className="ticket-form-section">
              <h2>{t.ticketTypeSection}</h2>
              <div className="ticket-choice-grid">
                <label className={requestType === 'warranty' ? 'ticket-choice is-selected' : 'ticket-choice'}><input type="radio" name="request_type" value="warranty" checked={requestType === 'warranty'} onChange={() => setRequestType('warranty')} />{t.ticketWarranty}</label>
                <label className={requestType === 'new_task' ? 'ticket-choice is-selected' : 'ticket-choice'}><input type="radio" name="request_type" value="new_task" checked={requestType === 'new_task'} onChange={() => setRequestType('new_task')} />{t.ticketNewTask}</label>
              </div>
            </div>
            )}
            {supportOnly || requestType === 'warranty' ? (
              <div className="ticket-form-section">
                <h2>{supportOnly ? t.supportDetails : t.ticketWarrantyDetails}</h2>
                <p>{vi ? 'Điền riêng từng tài khoản. Nếu chưa rõ ngày mua hoặc hạn bảo hành, bạn có thể để trống. Vui lòng giữ kín mật khẩu và mã OTP.' : 'Fill in a separate section for each account. Leave the purchase date or warranty blank if unknown. Keep passwords and one-time codes private.'}</p>
                {accountRows.map((id, index) => (
                  <fieldset className="ticket-account" key={id}>
                    <legend>{vi ? 'Tài khoản' : 'Account'} {index + 1}</legend>
                    {accountRows.length > 1 && <button className="button button-text" type="button" onClick={() => setAccountRows(rows => rows.filter(row => row !== id))}>{vi ? 'Xóa tài khoản' : 'Remove account'} {index + 1}</button>}
                    <label>{t.ticketServiceLabel}<input name="account_service" required placeholder={t.ticketServicePlaceholder} defaultValue={id === 0 ? displayedProduct : ''} /></label>
                    <label>{vi ? 'Email, tên đăng nhập hoặc mã đơn' : 'Email, username or order ID'}<input name="account_identifier" placeholder="minhanh@example.com" /></label>
                    <div className="ticket-form-grid">
                      <label>{t.ticketPurchaseLabel}<input name="account_purchase" placeholder={t.ticketPurchasePlaceholder} /></label>
                      <label>{t.ticketWarrantyPeriodLabel}<input name="account_warranty" placeholder={t.ticketWarrantyPeriodPlaceholder} /></label>
                    </div>
                    <label>{t.ticketIssueLabel}<textarea name="account_issue" required rows={3} placeholder={t.ticketIssuePlaceholder} /></label>
                  </fieldset>
                ))}
                <button className="button button-text" type="button" onClick={() => setAccountRows(rows => [...rows, rows.at(-1) + 1])}>+ {vi ? 'Thêm tài khoản' : 'Add account'}</button>
              </div>
            ) : (
              <div className="ticket-form-section">
                <h2>{t.ticketNewDetails}</h2>
                <label>{t.ticketServiceNewLabel}<input name="service_name_new" placeholder={displayedProduct || t.ticketServicePlaceholder} defaultValue={displayedProduct || ''} /></label>
                <label>{t.ticketRequestLabel}<textarea name="request_content" required placeholder={t.ticketDetailsPlaceholder} defaultValue={displayedProduct ? `Product: ${displayedProduct}` : ''} /></label>
                <label>{t.ticketDeadlineLabel}<input name="deadline" placeholder={t.ticketDeadlinePlaceholder} /></label>
              </div>
            )}
            <button className="button button-primary button-full" type="submit" disabled={ticketSubmitting}>{ticketSubmitting ? t.ticketSending : t.ticketSend} <b>↗</b></button>
          </form>
        )}
      </div>
    </section>
  );
}

function CourseLibrary({ language, courses }) {
  const [category, setCategory] = useState('All');
  const categories = ['All', ...new Set(courses.map((course) => course.category))];
  const filtered = category === 'All' ? courses : courses.filter((course) => course.category === category);
  const vi = language === 'vi';
  return <section className="content-section courses-section" id="courses">
    <div className="section-heading"><div><p className="section-kicker">Patrick Tech Co.</p><h2>{vi ? 'Thư viện khóa học' : 'Course library'}</h2></div></div>
    <p className="courses-lead">{vi ? 'Bài học được chuẩn hóa để học trực tiếp bằng văn bản và học liệu Patrick Tech. Không có nguồn ngoài trong khu vực khóa học.' : 'Lessons are standardized for direct study with Patrick Tech text and learning media. No external sources appear in the course area.'}</p>
    <div className="course-filter-row">{categories.map((item) => <button key={item} className={category === item ? 'is-active' : ''} onClick={() => setCategory(item)}>{item === 'All' ? (vi ? 'Tất cả' : 'All') : item}</button>)}</div>
    <div className="course-grid">{filtered.map((course) => <article className="course-card" key={course.category}>
      <div className="course-card-header"><span>{course.category}</span><b>PT</b></div><div className="course-card-body"><h3>{course[language]}</h3><p>{course[`${language}Text`]}</p><details><summary>{vi ? 'Mở bài học' : 'Open lesson'}</summary><div className="course-lesson"><p className="course-lesson-title">{(courseStudy[course.category]?.[language] || [course[language],course[language+'Text'],''])[0]}</p><p>{(courseStudy[course.category]?.[language] || [course[language],course[language+'Text'],''])[1]}</p><p><strong>{vi ? 'Thực hành:' : 'Practice:'}</strong> {(courseStudy[course.category]?.[language] || [course[language],course[language+'Text'],''])[2].replace(/^(Bài tập:|Practice:)\s*/, '')}</p></div><ol>{course[`${language}Lessons`].map((lesson) => <li key={lesson}>{lesson}</li>)}</ol><div className="course-status"><strong>{vi ? 'Học liệu Patrick Tech' : 'Patrick Tech learning media'}</strong><span>{vi ? 'Bài học văn bản do Patrick Tech biên soạn. Hình ảnh và âm thanh gốc sẽ được nhập sau khi có quyền sao chép hợp lệ.' : 'Text lesson authored by Patrick Tech. Original images and audio will be imported after lawful copy access is available.'}</span></div></details></div>
    </article>)}</div>
  </section>;
}

const normalizeSearch = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

function pageFromLocation() {
  const path = window.location.pathname.replace(/\/$/, '');
  return path === '/courses' ? 'courses' : path === '/ticket' ? 'ticket' : 'store';
}

export default function App() {
  const [language, setLanguage] = useState('vi');
  const [query, setQuery] = useState('');
  const [modal, setModal] = useState(null);
  const [notice, setNotice] = useState('');
  const [sellPrice, setSellPrice] = useState('5000000');
  const [requests, setRequests] = useState(initialRequests);
  const [saved, setSaved] = useState(0);
    const [products, setProducts] = useState([]);
  const [library, setLibrary] = useState(baseCourses);
  const [catalogStatus, setCatalogStatus] = useState('loading');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePage, setActivePage] = useState(pageFromLocation);
  const [activeCategory, setActiveCategory] = useState('all');
  const [ticketSubmitting, setTicketSubmitting] = useState(false);
  const [ticketCode, setTicketCode] = useState('');
  const [ticketProductTitle, setTicketProductTitle] = useState(() => new URLSearchParams(window.location.search).get('product') || '');

  const t = copy[language];
  const localizedProducts = useMemo(() => products.map((product) => ({
    ...product,
    title: language === 'en'
      ? translateCatalogText(product.title, language)
      : product.title,
    category: localizedCategory(product, language),
  })), [products, language]);
  const priceInput = Number(sellPrice.replace(/\D/g, '')) || 0;
  const pageNote = activePage === 'seller'
    ? { title: t.sellerNoteTitle, text: t.sellerNoteText }
    : activePage === 'buyer'
      ? { title: t.buyerNoteTitle, text: t.buyerNoteText }
      : activePage === 'courses'
        ? { title: language === 'vi' ? 'Khóa học Patrick Tech' : 'Patrick Tech courses', text: language === 'vi' ? 'Học trực tiếp trong trang với nội dung đã được Patrick Tech chuẩn hóa.' : 'Study directly on the page with Patrick Tech-standardized content.' }
      : { title: t.storeNoteTitle, text: t.storeNoteText };

  const filteredProducts = useMemo(
    () => localizedProducts.filter((product) => {
      const matchesCategory = activeCategory === 'all' || (product.catalogCategory || 'software') === activeCategory;
      const searchable = normalizeSearch([product.title, product.category, product.description].join(' '));
      return matchesCategory && searchable.includes(normalizeSearch(query));
    }),
    [localizedProducts, query, activeCategory]
  );

  useEffect(() => {
    const restorePage = event => {
      setActivePage(event.state?.page || pageFromLocation());
      setSelectedProduct(null);
      setTicketCode('');
      setTicketProductTitle(new URLSearchParams(window.location.search).get('product') || '');
      setModal(null);
    };
    window.addEventListener('popstate', restorePage);
    return () => window.removeEventListener('popstate', restorePage);
  }, []);

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(''), 2600);
  };

  const submitListing = (event) => {
    event.preventDefault();
    setModal(null);
    showNotice(t.created);
  };

  const submitRequest = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setRequests((current) => [
      { initials: 'PT', title: form.get('title'), detail: form.get('detail'), budget: form.get('budget'), time: t.requestNow },
      ...current,
    ]);
    setModal(null);
    showNotice(t.requestCreated);
  };

  const openBuyModal = (product) => {
    setSelectedProduct(product);
    setModal('contact');
  };

  const openDescriptionModal = (product) => {
    setSelectedProduct(product);
    setModal('description');
  };

  const selectPage = (page) => {
    setActivePage(page);
    window.history.pushState({ page }, '', page === 'courses' ? '/courses/' : '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitTicket = async (event) => {
    event.preventDefault();
    setTicketSubmitting(true);
    const form = new FormData(event.currentTarget);
    const accountFields = Object.fromEntries([
      ['service_name', 'account_service'],
      ['account_info', 'account_identifier'],
      ['purchase_date', 'account_purchase'],
      ['warranty_period', 'account_warranty'],
      ['issue_description', 'account_issue'],
    ].map(([field, input]) => {
      const values = form.getAll(input);
      form.delete(input);
      return [field, values];
    }));
    const accounts = accountFields.service_name.map((_, index) =>
      Object.fromEntries(Object.entries(accountFields).map(([field, values]) => [field, String(values[index] ?? '').trim()]))
    );
    const firstAccount = accounts[0];
    const accountSummary = accounts.length > 1 ? accounts.map((account, index) => [
      `Tài khoản ${index + 1} · ${account.service_name}`,
      account.account_info && `Mã tài khoản/đơn: ${account.account_info}`,
      account.purchase_date && `Ngày mua: ${account.purchase_date}`,
      account.warranty_period && `Hạn bảo hành: ${account.warranty_period}`,
      account.issue_description,
    ].filter(Boolean).join('\n')).join('\n\n') : firstAccount?.issue_description;
    const productTitle = selectedProduct
      ? (language === 'en' ? translateCatalogText(selectedProduct.title, 'en') : selectedProduct.title)
      : ticketProductTitle;
    try {
      const response = await fetch(`${TICKET_LINK.replace(/\/$/, '')}/api/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...Object.fromEntries(form.entries()),
          ...(firstAccount && { ...firstAccount, issue_description: accountSummary, accounts }),
          service_name: firstAccount?.service_name || form.get('service_name_new') || productTitle,
          product: productTitle,
          source: 'patricktechmedia.store',
        }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error(data.message || 'ticket failed');
      setTicketCode(data.ticket_code || '');
    } catch (error) {
      console.error('Ticket submission failed:', error);
      showNotice(t.ticketError);
    } finally {
      setTicketSubmitting(false);
    }
  };

  const selectHeroCollection = (search = '') => {
    setActivePage('store');
    setActiveCategory('all');
    setQuery(search);
    window.setTimeout(() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }), 0);
  };

  const openTicketPage = (product = null) => {
    const title = product ? (language === 'en' ? translateCatalogText(product.title, 'en') : product.title) : '';
    setSelectedProduct(product);
    setTicketProductTitle(title);
    setTicketCode('');
    setActivePage('ticket');
    window.history.pushState({}, '', title ? `/ticket/?product=${encodeURIComponent(title)}` : '/ticket/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    let active = true;

    async function loadProducts() {
      try {
        // Static catalog pre-fetched at build time (GitHub Pages has no server API).
        const response = await fetch('/catalog.json', { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error('catalog fetch failed');
        const data = await response.json();
        if (active && Array.isArray(data.products)) {
          setProducts(data.products.map(normalizeProduct));
          try {
            const response = await fetch(TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1', {signal: AbortSignal.timeout(6000)});
            if (response.ok) {
              const {changes} = await response.json();
              const items = new Map(data.products.map(p => [String(p.id), p]));
              const docs = new Map(baseCourses.map(c => [c.category,c]));
              for (const {section,id,content,removed} of changes) {
                if (section === 'products') {
                  if (removed) items.delete(id);
                  else items.set(id, {...items.get(id), ...content, id});
                } else if (section === 'documents') {
                  if (removed) docs.delete(id);
                  else docs.set(id, {...docs.get(id),category:id,vi:content.title,en:docs.get(id)?.en || content.title,viText:content.description,enText:docs.get(id)?.enText || content.description,viLessons:docs.get(id)?.viLessons || [],enLessons:docs.get(id)?.enLessons || []});
                }
              }
              if (active) {setProducts([...items.values()].map(normalizeProduct));setLibrary([...docs.values()]);}
            }
          } catch { /* Danh mục Zalo vẫn dùng được khi dịch vụ quản trị tạm ngưng. */ }
          setCatalogStatus('ready');
        } else if (active) {
          setCatalogStatus('error');
        }
      } catch {
        if (active) {
          setCatalogStatus('error');
        }
      }
    }

    loadProducts();
    const refreshTimer = window.setInterval(loadProducts, 5 * 60 * 1000);

    return () => {
      active = false;
      window.clearInterval(refreshTimer);
    };
  }, []);

  return (
    <div id="top">
      <header className="site-header">
        <div className="nav-wrap">
          <Logo />
          <div className="nav-actions">
            <a className="domain-button" href="https://patricktechmedia.com" target="_blank" rel="noreferrer">{t.visitSite}</a>
            <button className="course-header-button" onClick={() => selectPage('courses')}>{language === 'vi' ? 'Tài liệu' : 'Resources'}</button>
            <a className="login-button" href={language === 'vi' ? 'https://patricktechmedia.com/vi/login' : 'https://patricktechmedia.com/en/login'} target="_blank" rel="noreferrer">{t.login}</a>
            <button className="ticket-header-button" onClick={() => openTicketPage()}>{t.supportWarranty}</button>
            <button className="language-button" onClick={() => setLanguage(language === 'vi' ? 'en' : 'vi')}>{t.language}</button>
            
          </div>
        </div>
      </header>

      <main>
        {activePage === 'ticket' ? <TicketPage t={t} selectedProduct={selectedProduct} productTitle={ticketProductTitle} ticketCode={ticketCode} ticketSubmitting={ticketSubmitting} onSubmit={submitTicket} onBack={() => selectPage('store')} /> : <>
        <section className="hero">
          <div className="hero-inner">
            <div className="hero-copy">
              <p className="section-kicker">patricktechmedia.com</p>
              <h1>{t.heroTitle}<br /><em>{t.heroAccent}</em></h1>
              <p className="hero-description">{t.heroText}</p>
              <div className="hero-actions">
                <button className="button button-secondary-alt" onClick={() => selectPage('seller')}>{t.sell}</button>
                <button className="button button-text" onClick={() => selectPage('buyer')}>{t.wanted}<b>↗</b></button>
                <button className="button button-text" onClick={() => selectHeroCollection()}>{t.patrickProducts}</button>
                <button className="button button-text" onClick={() => selectHeroCollection()}>{t.sampleProducts}</button>
                <button className="button button-text" onClick={() => selectHeroCollection('game')}>{t.games}</button>
              </div>
              <div className="page-note">
                <p className="section-kicker">{pageNote.title}</p>
                <p>{pageNote.text}</p>
              </div>
            </div>
            <div className="hero-media">
              <div className="media-grid"></div>
              <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=960&q=80" alt="Lập trình trên màn hình máy tính" />
              <div className="hero-status"><span></span><div><b>{t.verified}</b><small>{t.digital}</small></div></div>
              <div className="fee-orb"><span>{t.fee}</span><b>0.50 USD</b></div>
            </div>
          </div>
        </section>

        <section className="search-region" id="explore">
          <div className="search-bar">
            <span>⌕</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
            <button onClick={() => document.getElementById(activePage === 'store' ? 'products' : activePage === 'seller' ? 'services' : activePage === 'buyer' ? 'wanted' : 'courses')?.scrollIntoView({ behavior: 'smooth' })}>{t.find}</button>
          </div>
          <div className="category-row">
            <span>{t.categories}</span>
            {categories[language].map((category) => <button key={category} onClick={() => setQuery(category)}>{category}</button>)}
            {hashtags.map((tag) => <button key={tag} className="tag-chip" onClick={() => setQuery(tag.replace('#', ''))}>{tag}</button>)}
          </div>
        </section>

        {activePage === 'store' ? (
          <section className="content-section products-section" id="products">
            <div className="section-heading">
              <div><p className="section-kicker">{t.delivery}</p><h2>{t.featured}</h2></div>
              <a href="#products">{t.viewAll} <b>↗</b></a>
            </div>
            <div className="product-category-picker" role="tablist" aria-label={t.categories}>
              {catalogCategoryOptions[language].map((category) => (
                <button
                  key={category.id}
                  role="tab"
                  aria-selected={activeCategory === category.id}
                  className={activeCategory === category.id ? 'is-active' : ''}
                  onClick={() => setActiveCategory(category.id)}
                >
                  {category.label}
                </button>
              ))}
            </div>
            {catalogStatus === 'loading' && <p className="catalog-note">{t.loadingProducts}</p>}
            {catalogStatus === 'error' && <p className="catalog-note is-warning">{t.catalogError}</p>}
            <div className="product-grid">
              {catalogStatus === 'loading' ? null : filteredProducts.length ? filteredProducts.map((product) => (
                <ProductCard
                  key={product.id || product.title}
                  product={product}
                  language={language}
                  onSave={(wasSaved) => setSaved((count) => count + (wasSaved ? 1 : -1))}
                  onBuy={openBuyModal}
                  onTicket={openTicketPage}
                  onViewDescription={openDescriptionModal}
                  buyLabel={t.buyNow}
                  descriptionLabel={t.viewDescription}
                  ticketLabel={t.ticket}
                />
              )) : (
                <div className="empty-state">
                  <p>{t.noResult}</p>
                  <div className="empty-state-actions">
                    <a className="button contact-action contact-action-zalo" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
                    <a className="button contact-action contact-action-telegram" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">{t.telegram}</a>
                    <a className="button contact-action contact-action-ticket" href={TICKET_LINK} target="_blank" rel="noreferrer">{t.ticket}</a>
                  </div>
                </div>
              )}
            </div>
          </section>
        ) : null}

        {activePage === 'courses' ? <CourseLibrary language={language} courses={library} /> : null}

        {activePage === 'seller' ? (
          <section className="seller-section" id="services">
            <div className="seller-intro">
              <p className="section-kicker">{t.services}</p>
              <h2>{t.servicesTitle}</h2>
              <p>{t.servicesText}</p>
              <button className="button button-secondary" onClick={() => setModal('listing')}>{t.sell}<b>↗</b></button>
            </div>
            <div className="seller-points">
              <article><span>01</span><h3>{t.fee}</h3><p>{t.feeText}</p></article>
              <article><span>02</span><h3>{t.verified}</h3><p>{language === 'en' ? 'New listings are checked before they appear on the site.' : 'Những bài đăng mới được kiểm tra trước khi xuất hiện trên trang.'}</p></article>
              <article><span>03</span><h3>{t.delivery}</h3><p>{language === 'en' ? 'Buyers and sellers connect directly and quickly.' : 'Người mua và người bán kết nối trực tiếp, nhanh chóng.'}</p></article>
            </div>
          </section>
        ) : null}

        {activePage === 'buyer' ? (
          <section className="content-section wanted-section" id="wanted">
            <div className="section-heading">
              <div><p className="section-kicker">{t.request}</p><h2>{t.requestTitle}</h2></div>
              <button className="button button-outline" onClick={() => setModal('request')}>+ {t.postRequest}</button>
            </div>
            <div className="request-feed">
              {requests.map((request, index) => (
                <article className="request-card" key={`${request.title}-${index}`}>
                  <div className="request-card-top">
                    <span className="request-avatar">{request.initials}</span>
                    <div className="request-author">
                      <strong>{request.title}</strong>
                      <time>{request.time}</time>
                    </div>
                  </div>
                  <p className="request-detail">{request.detail}</p>
                  <div className="request-meta">
                    <span className="request-budget">{request.budget}</span>
                    <button className="request-contact" aria-label={t.contactSeller}>{t.contactSeller} ↗</button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ) : null}
        </>}
      </main>

      <footer>
        <Logo />
        <p>{t.footer}</p>
        <span>{saved ? `${saved} ${t.saved}` : '© 2020 patricktechmedia.com'}</span>
      </footer>

      {notice && <div className="toast">{notice}</div>}

      {modal && (
        <div className="modal-backdrop" onMouseDown={() => setModal(null)}>
          <section className="modal" onMouseDown={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label={t.close} onClick={() => setModal(null)}>×</button>
            {modal === 'listing' ? (
              <form onSubmit={submitListing}>
                <p className="section-kicker">{t.listing}</p>
                <h2>{t.servicesTitle}</h2>
                <label>{t.productName}<input required placeholder={t.productPlaceholder} /></label>
                <label>{t.price}<input required inputMode="numeric" value={sellPrice} onChange={(event) => setSellPrice(event.target.value)} /></label>
                <div className="fee-box"><span>{t.fee}</span><strong>{feeFor(priceInput).toFixed(2)} USD</strong><small>{t.feeText}</small></div>
                <button className="button button-primary button-full" type="submit">{t.submit} <b>↗</b></button>
              </form>
            ) : modal === 'request' ? (
              <form onSubmit={submitRequest}>
                <p className="section-kicker">{t.requested}</p>
                <h2>{t.requestIntro}</h2>
                <label>{t.requestName}<input name="title" required placeholder="Ví dụ: Source code bán hàng React" /></label>
                <label>{t.detail}<input name="detail" required placeholder="Tình trạng, yêu cầu, khu vực..." /></label>
                <label>{t.budget}<input name="budget" required placeholder="Ví dụ: 1 - 2 triệu" /></label>
                <button className="button button-primary button-full" type="submit">{t.postRequest} <b>↗</b></button>
              </form>
            ) : modal === 'description' ? (
              <div className="contact-sheet">
                <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
                <h2>{t.viewDescription}</h2>
                <div className="product-detail-summary">
                  <img src={selectedProduct?.image} alt="" />
                  <div>
                    <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
                    <dl className="detail-list">
                      <div><dt>{t.priceLabel}</dt><dd>{formatPrice(selectedProduct?.price, selectedProduct?.priceText, language)}</dd></div>
                      <div><dt>{t.sellerLabel}</dt><dd>{selectedProduct?.sellerName || 'Patrick Tech Media'}</dd></div>
                    </dl>
                  </div>
                </div>
                <div className="description-sheet">
                  {selectedProduct?.description
                    ? <CatalogDescription text={language === 'en'
                      ? translateCatalogText(selectedProduct.description, 'en')
                      : selectedProduct.description} />
                    : t.noDescription}
                </div>
                {selectedProduct?.path ? <a className="catalog-link" href={selectedProduct.path} target="_blank" rel="noreferrer">{t.catalogLink}</a> : null}
                <button className="button button-primary button-full" onClick={() => setModal('contact')}>{t.buyNow}</button>
              </div>
            ) : (
              <div className="contact-sheet">
                <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
                <h2>{t.contactTitle}</h2>
                <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
                <div className="contact-links">
                  <a className="button button-primary button-full" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
                  <a className="button button-secondary button-full" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">{t.telegram}</a>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}





