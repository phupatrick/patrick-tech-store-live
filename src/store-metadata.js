export const STORE_URL = 'https://patricktechmedia.store';
export const MEDIA_URL = 'https://patricktechmedia.com';
export const ZALO_LINK = 'https://zalo.me/0933684560';
export const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
export const BRAND_NOTE = 'Một sản phẩm của Patrick Tech Co.';
export const STORE_LOGO = '/brand/logo-512.png';
// TODO: Chủ shop thêm URL chính thức của Facebook, TikTok, Threads và YouTube.
export const SOCIAL_PROFILES = [];

export const categories = {
  premium: {
    vi: 'Tài khoản Premium', en: 'Premium Accounts', slug: 'tai-khoan-premium',
    intro: 'Danh mục này tập hợp các gói tài khoản Premium cho công việc, học tập và giải trí. Hãy mở trang sản phẩm để xem thời hạn, hình thức bàn giao và điều kiện bảo hành của từng gói. Một số gói nâng cấp trên tài khoản của bạn, một số cấp tài khoản riêng hoặc dùng chung. Nếu bạn đang dùng tài khoản có dữ liệu cần giữ, hãy hỏi Patrick Tech về khả năng giữ lại cài đặt trước khi đặt hàng. Giá niêm yết bằng VNĐ. Bạn có thể dùng Zalo hoặc Telegram để xác nhận tình trạng trước khi thanh toán.',
  },
  ai: {
    vi: 'API Key & AI', en: 'API Keys & AI', slug: 'api-key-ai',
    intro: 'Danh mục dành cho khách đang chọn API key hoặc gói dịch vụ AI cho học tập, thử nghiệm và công việc. Khi so sánh, hãy xem kỹ thời hạn, hạn mức và điều kiện sử dụng ghi ở trang từng sản phẩm. Các gói có thể khác nhau về cách kích hoạt, số lượt hoặc lượng tín dụng được cấp. Nếu cần dùng với một ứng dụng cụ thể, hãy hỏi Patrick Tech về khả năng tương thích trước khi mua. Giá được ghi bằng VNĐ. Hướng dẫn phù hợp với gói đã chọn sẽ được xác nhận qua kênh hỗ trợ khi xử lý đơn.',
  },
  software: {
    vi: 'Code, Tool & Phần mềm', en: 'Code, Tools & Software', slug: 'code-tool-phan-mem',
    intro: 'Danh mục gồm công cụ, phần mềm và tài nguyên số phục vụ các nhu cầu làm việc khác nhau. Trên trang từng sản phẩm, bạn có thể xem giá bằng VNĐ, tình trạng và mô tả cách sử dụng do cửa hàng cung cấp. Trước khi mua, hãy đối chiếu thiết bị, hệ điều hành và thời hạn với nhu cầu thực tế. Với sản phẩm cần cài đặt hoặc kích hoạt, hãy hỏi về cách nhận hướng dẫn và phần hỗ trợ đi kèm. Bạn có thể gửi yêu cầu đặt hàng qua biểu mẫu hoặc hỏi Patrick Tech trên Zalo và Telegram.',
  },
  social: { vi: 'Mạng xã hội', en: 'Social Growth' },
};

export function googleFormUrl(configuredUrl, product, productEntry) {
  try {
    const url = new URL(configuredUrl);
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
    const shortLink = url.hostname === 'forms.gle' && /^\/[A-Za-z0-9]+\/?$/.test(url.pathname);
    const responderLink = url.hostname === 'docs.google.com' && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);
    if (!shortLink && !responderLink) return null;
    if (responderLink && product && /^entry\.\d+$/.test(productEntry)) url.searchParams.set(productEntry, product);
    return url.href;
  } catch {
    return null;
  }
}

export const pages = {
  '/': {
    title: 'Tài khoản Premium và tài nguyên số | Patrick Tech Store',
    description: 'Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram.',
    type: 'website',
  },
  '/courses/': {
    title: 'Thư viện tài liệu | Patrick Tech Store',
    description: 'Tìm hướng dẫn sử dụng và tài liệu khóa học tại Patrick Tech Store. Chọn nội dung theo nhu cầu và xem các tài nguyên do Patrick Tech tuyển chọn hoặc phát triển.',
    type: 'website',
  },
  '/ticket/': {
    title: 'Đặt hàng và bảo hành | Patrick Tech Store',
    description: 'Mở biểu mẫu đặt hàng hoặc yêu cầu bảo hành của Patrick Tech Store. Xem kênh hỗ trợ qua Zalo và Telegram. Biểu mẫu bảo hành yêu cầu đăng nhập Google.',
    type: 'website',
  },
  '/gioi-thieu/': {
    title: 'Giới thiệu | Patrick Tech Store',
    description: 'Tìm hiểu về Patrick Tech Store, cửa hàng của Patrick Tech Co. trong hệ sinh thái Patrick Tech Media, cùng cách đặt hàng và các kênh hỗ trợ sau mua.',
    type: 'website',
  },
  '/cau-hoi-thuong-gap/': {
    title: 'Câu hỏi thường gặp | Patrick Tech Store',
    description: 'Xem giải đáp về đặt hàng, thanh toán VNĐ, bàn giao tài nguyên số và bảo hành, cùng cách phân biệt các hình thức Chính chủ, Cấp riêng và Dùng chung.',
    type: 'website',
  },
  '/courses/guides/': {
    title: 'Tài liệu hướng dẫn | Patrick Tech Store',
    description: 'Tra cứu tài liệu hướng dẫn sử dụng công cụ và tài nguyên số do Patrick Tech tuyển chọn. Xem từng tài liệu và chọn hướng dẫn phù hợp với việc bạn cần làm.',
    type: 'website',
  },
  '/courses/patrick-tech/': {
    title: 'Tài nguyên Patrick Tech | Patrick Tech Store',
    description: 'Xem danh mục tài liệu và khóa học của Patrick Tech. Chọn tài nguyên theo nội dung bạn cần và mở các trang hướng dẫn chi tiết từ thư viện của cửa hàng.',
    type: 'website',
  },
  '/ticket/tinh-tien-hoan/': {
    title: 'Tính tiền hoàn bảo hành | Patrick Tech Store',
    description: 'Ước tính tiền hoàn theo thời gian sử dụng và thời hạn bảo hành của đơn hàng. Hỏi Patrick Tech để xác nhận kết quả và điều kiện áp dụng cho đơn cụ thể.',
    type: 'website',
  },
  '/quay-thuong/': {
    title: 'Vòng quay thưởng | Patrick Tech Store',
    description: 'Xem vòng quay thưởng của Patrick Tech Store, thông tin phần thưởng và cách tham gia khi có chương trình. Liên hệ cửa hàng nếu cần hỗ trợ về lượt quay.',
    type: 'website',
  },
};
