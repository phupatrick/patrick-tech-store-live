# Báo cáo SEO và nhận diện Patrick Tech Store — 22/12/2026

## 0. Link

- [Repo công khai phupatrick/patrick-tech-store-live](https://github.com/phupatrick/patrick-tech-store-live) · [Nhánh main](https://github.com/phupatrick/patrick-tech-store-live/tree/main).
- [Commit phát hành theo tag cố định](https://github.com/phupatrick/patrick-tech-store-live/commit/store-seo-brand-2026-12-22) · [So sánh với 0ed4f3b76e7a815cb960ce4a97c3b99a3e0aa921](https://github.com/phupatrick/patrick-tech-store-live/compare/0ed4f3b76e7a815cb960ce4a97c3b99a3e0aa921...store-seo-brand-2026-12-22) · [Bản vá Git đầy đủ](https://github.com/phupatrick/patrick-tech-store-live/commit/store-seo-brand-2026-12-22.patch).
- [Báo cáo trong commit](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/reports/codex-2026-12-22-seo-brand.md).
- Tệp đã sửa hoặc thêm: [.github/workflows/pages.yml](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/.github/workflows/pages.yml), [index.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/index.html), [package.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/package.json), [public/apple-touch-icon.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/apple-touch-icon.png), [public/brand/icon-192.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/brand/icon-192.png), [public/brand/logo-512.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/brand/logo-512.png), [public/favicon.ico](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/favicon.ico), [public/site.webmanifest](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/site.webmanifest), [public/4a693a8bb5647d2924c95972f5b324cd.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/4a693a8bb5647d2924c95972f5b324cd.txt), [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-catalog.mjs), [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx), [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css), [tests/catalog-seo.test.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/tests/catalog-seo.test.mjs), [vite.config.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/vite.config.js).
- [Workflow Deploy to GitHub Pages](https://github.com/phupatrick/patrick-tech-store-live/actions/workflows/pages.yml?query=branch%3Amain). SHA và ID lượt chạy chính xác được điền vào bản bàn giao sau khi push.
- [Production](https://patricktechmedia.store/). Bundle kiểm tra trước push là `index-Drh8RpTM.js`.
- Trang sản phẩm mẫu: [Sản phẩm 1](https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/) · [Sản phẩm 2](https://patricktechmedia.store/san-pham/api-kimi-deepseek-500m-token-7-ngay-70377e1460/) · [Sản phẩm 3](https://patricktechmedia.store/san-pham/website-full-deploy-tron-goi-dua-len-internet-6dc977df89/).
- Danh mục: [Tài khoản Premium](https://patricktechmedia.store/danh-muc/tai-khoan-premium/) · [API Key & AI](https://patricktechmedia.store/danh-muc/api-key-ai/) · [Code, Tool & Phần mềm](https://patricktechmedia.store/danh-muc/code-tool-phan-mem/).
- [Giới thiệu](https://patricktechmedia.store/gioi-thieu/) · [Câu hỏi thường gặp](https://patricktechmedia.store/cau-hoi-thuong-gap/) · [llms.txt](https://patricktechmedia.store/llms.txt) · [llms-full.txt](https://patricktechmedia.store/llms-full.txt) · [sitemap.xml](https://patricktechmedia.store/sitemap.xml).
- Key xác minh IndexNow công khai: `4a693a8bb5647d2924c95972f5b324cd`. [Tệp key trên production](https://patricktechmedia.store/4a693a8bb5647d2924c95972f5b324cd.txt).

## 1. Tóm tắt

- Một bản phát hành gồm các trang sản phẩm và danh mục, trang Giới thiệu và FAQ, metadata và JSON-LD, nhận diện, favicon, menu responsive, cảnh báo danh mục và test tự động.
- Danh mục kiểm tra trực tiếp Zalo có 70 sản phẩm, xây dựng 82 URL indexable. Hai HTML noindex là trang quản trị và mẫu 404. Trang chủ có danh sách tĩnh và không chứa toàn bộ mô tả sản phẩm trong JSON-LD.
- Trang tĩnh và dữ liệu SEO dùng mô tả đã lọc tên miền bên thứ ba. Phần mô tả trong modal tiếp tục lấy từ catalog hiện có. Trang sản phẩm có cả liên kết từ tên trên thẻ và từ modal.
- Slug đã phát hành được truy lại theo mã hàng để giữ URL khi tên đổi. Mỗi slug mới được sinh từ tên không dấu và mã ID rút gọn. Workflow dừng nếu manifest đã xuất bản gặp lỗi HTTP khác 404, tránh thay URL hàng loạt khi truy xuất thất bại.
- Môi trường QA dùng snapshot đồng bộ Zalo ngoài repo. Thay đổi đang có trong public/catalog.json không nằm trong commit.
- Node 22 trên GitHub Actions, cùng cron sáu giờ. Phiên bản action được đối chiếu với release chính thức. [Checkout v7.0.1](https://github.com/actions/checkout/releases/tag/v7.0.1) · [Setup Node v7.2.0](https://github.com/actions/setup-node/releases/tag/v7.2.0).

## 2. Bảng S1–O3

| Mục | Trạng thái | Tệp | Ghi chú |
|---|---|---|---|
| S1 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx) | 70 trang sản phẩm, trạng thái, giá, mô tả, biểu mẫu/Zalo/Telegram, breadcrumb; slug theo tiêu đề + mã rút gọn và được giữ theo ID bằng manifest đã phát hành. |
| S2 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | HTML trang chủ 26.257 byte, có ul với giá và link. JSON-LD chỉ chứa Organization, WebSite/SearchAction và ItemList theo URL. App React hiển thị danh sách tương tác khi bật JavaScript. |
| S3 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js) | Ba danh mục có sản phẩm. Mỗi trang có giới thiệu 80–120 từ, liên kết, canonical và breadcrumb. |
| S4 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js) | Giới thiệu theo thông tin chủ shop cung cấp. FAQ có chín câu, nội dung hiển thị khớp FAQPage. |
| S5 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs) | Chỉ lọc liên kết và tên miền trong phần văn bản SEO. Modal giữ nội dung catalog gốc đã được làm sạch ở lớp có sẵn. |
| S6 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [tests/catalog-seo.test.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/tests/catalog-seo.test.mjs) | Lọc social trước khi dựng HTML, sitemap, JSON-LD và llms. Lượt catalog kiểm tra có 0 mục social. |
| S7 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [public/robots.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/robots.txt) | 82 URL có lastmod theo syncedAt. llms.txt và llms-full.txt có liên kết tuyệt đối. robots.txt khớp tệp gốc. |
| S8 | Xong phần mã | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [.github/workflows/pages.yml](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/.github/workflows/pages.yml), [public/4a693a8bb5647d2924c95972f5b324cd.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/4a693a8bb5647d2924c95972f5b324cd.txt) | Meta Google và Bing đọc biến đã chỉ định, bỏ khi trống. Key IndexNow có tệp xác minh; thực hiện gửi sau deploy. |
| S9 | Xong | [index.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/index.html), [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs) | HTML lang=vi. Giao diện EN dùng cùng URL, nên không gắn hreflang EN. |
| B1 | Xong | [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx), [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs) | Footer, Giới thiệu và llms đều có dòng thương hiệu Patrick Tech Co. |
| B2 | Xong | [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js), [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs), [public/brand/logo-512.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/brand/logo-512.png) | Organization có các tên, logo 512 PNG, nhà sáng lập, năm 2020 và hai đầu mối liên hệ; SOCIAL_PROFILES để rỗng chờ chủ shop. |
| B3 | Xong | [index.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/index.html), [public/favicon.ico](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/favicon.ico), [public/apple-touch-icon.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/apple-touch-icon.png), [public/site.webmanifest](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/site.webmanifest), [public/brand/icon-192.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/public/brand/icon-192.png) | ICO 48, Apple PNG 180, PNG 192/512 và manifest. |
| B4 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-seo.mjs) | Trang chung dùng store-social.png. Trang sản phẩm dùng ảnh catalog HTTPS và có ảnh thương hiệu dự phòng. |
| B5 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | Header giữ logo và chữ ở 320 px, một nút Đặt hàng / Bảo hành, menu có Giới thiệu và Câu hỏi thường gặp. |
| U1 | Xong | [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | Menu thu gọn đến 900 px. Đã đo 320, 375, 768, 820, 900, 1024, 1366 px. |
| U2 | Xong | [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx) | Dùng chung ba nhãn danh mục cho chip, tab, thẻ sản phẩm và trang tĩnh. |
| U3 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx) | Hàng nội bộ hiển thị Patrick Tech cung cấp. Tạm dừng ẩn badge. Hai nhãn còn lại giữ nguyên. |
| U4 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | Dialog mở khóa cuộn tài liệu nền; q trên URL bỏ khoảng trắng đầu/cuối. |
| U5 | Xong | [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | Link footer mobile có vùng bấm tối thiểu 44 px. |
| U6 | Xong | [index.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/index.html), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/styles.css) | Meta color-scheme và CSS dùng light. |
| U7 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/App.jsx) | Giá USD quy đổi có ≈ và chú thích Thanh toán bằng VNĐ ở thẻ sản phẩm và modal. |
| O1 | Xong | [.github/workflows/pages.yml](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/.github/workflows/pages.yml) | Checkout v7.0.1, setup-node v7.2.0, Node 22. Cron sáu giờ. |
| O2 | Xong | [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/scripts/build-catalog.mjs) | Cảnh báo thời hạn, số USD và tiêu đề đầu mô tả. Không ghi đè dữ liệu vì phát hiện mâu thuẫn. |
| O3 | Xong | [package.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/package.json), [tests/catalog-seo.test.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/tests/catalog-seo.test.mjs) | Năm test Node đạt và được chạy trong Pages workflow. |

## 3. Mã nguồn

### Thống kê và diff toàn bộ phần triển khai

```text
 .github/workflows/pages.yml                 |  10 +-
 index.html                                  |   6 +-
 package.json                                |   1 +
 public/4a693a8bb5647d2924c95972f5b324cd.txt |   1 +
 public/apple-touch-icon.png                 | Bin 0 -> 7296 bytes
 public/brand/icon-192.png                   | Bin 0 -> 8898 bytes
 public/brand/logo-512.png                   | Bin 0 -> 27060 bytes
 public/favicon.ico                          | Bin 0 -> 1726 bytes
 public/site.webmanifest                     |  12 +
 scripts/build-catalog.mjs                   |  53 +++-
 scripts/build-seo.mjs                       | 411 +++++++++++++++++++++++-----
 src/App.jsx                                 | 127 ++++-----
 src/store-metadata.js                       |  65 +++++
 src/styles.css                              |  54 +++-
 tests/catalog-seo.test.mjs                  |  36 +++
 vite.config.js                              |  15 +-
 16 files changed, 629 insertions(+), 162 deletions(-)
```

```diff
diff --git a/.github/workflows/pages.yml b/.github/workflows/pages.yml
index af88a6e..3584fea 100644
--- a/.github/workflows/pages.yml
+++ b/.github/workflows/pages.yml
@@ -22,14 +22,18 @@ jobs:
   build:
     runs-on: ubuntu-latest
     steps:
-      - uses: actions/checkout@v4
-      - uses: actions/setup-node@v4
+      - uses: actions/checkout@v7.0.1
+      - uses: actions/setup-node@v7.2.0
         with:
-          node-version: 20
+          node-version: 22
       - run: npm ci
+      - run: npm test
       - run: node scripts/build-catalog.mjs
       - run: npm run build
         env:
+          PAGES_REUSE_PRODUCT_SLUGS: '1'
+          VITE_GOOGLE_SITE_VERIFICATION: ${{ vars.VITE_GOOGLE_SITE_VERIFICATION }}
+          VITE_BING_SITE_VERIFICATION: ${{ vars.VITE_BING_SITE_VERIFICATION }}
           VITE_ORDER_FORM_URL: ${{ vars.VITE_ORDER_FORM_URL }}
           VITE_WARRANTY_FORM_URL: ${{ vars.VITE_WARRANTY_FORM_URL }}
           VITE_ORDER_FORM_PRODUCT_ENTRY: ${{ vars.VITE_ORDER_FORM_PRODUCT_ENTRY }}
diff --git a/index.html b/index.html
index 1bb0256..61b77ae 100644
--- a/index.html
+++ b/index.html
@@ -4,8 +4,10 @@
     <meta charset="UTF-8" />
     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
     <meta name="theme-color" content="#f7faf8" />
-    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
-    <link rel="apple-touch-icon" href="/favicon.svg?v=1" />
+    <meta name="color-scheme" content="light" />
+    <link rel="icon" href="/favicon.ico" sizes="48x48" />
+    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
+    <link rel="manifest" href="/site.webmanifest" />
     <title>Patrick Tech Store</title>
   </head>
   <body>
diff --git a/package.json b/package.json
index fc4b18b..146c1c5 100644
--- a/package.json
+++ b/package.json
@@ -6,6 +6,7 @@
   "scripts": {
     "dev": "vite",
     "build": "vite build",
+    "test": "node --test",
     "preview": "vite preview"
   },
   "dependencies": {
diff --git a/public/4a693a8bb5647d2924c95972f5b324cd.txt b/public/4a693a8bb5647d2924c95972f5b324cd.txt
new file mode 100644
index 0000000..bac5cf1
--- /dev/null
+++ b/public/4a693a8bb5647d2924c95972f5b324cd.txt
@@ -0,0 +1 @@
+4a693a8bb5647d2924c95972f5b324cd
\ No newline at end of file
diff --git a/public/apple-touch-icon.png b/public/apple-touch-icon.png
new file mode 100644
index 0000000000000000000000000000000000000000..613a8026508fff5b10aa45716ec0bbcdfdb4a67a
GIT binary patch
literal 7296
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

literal 0
HcmV?d00001

diff --git a/public/brand/icon-192.png b/public/brand/icon-192.png
new file mode 100644
index 0000000000000000000000000000000000000000..03dfc173cfb91f5e575bb9735207a9796e74ba8b
GIT binary patch
literal 8898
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
KSgou@`2PVNSnweL

literal 0
HcmV?d00001

diff --git a/public/brand/logo-512.png b/public/brand/logo-512.png
new file mode 100644
index 0000000000000000000000000000000000000000..d618a09c5ab41ac2a872c20c032be61984621ebc
GIT binary patch
literal 27060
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
DKON^^

literal 0
HcmV?d00001

diff --git a/public/favicon.ico b/public/favicon.ico
new file mode 100644
index 0000000000000000000000000000000000000000..b1c13a4271edb2141453aedd0e2abb7a39f378d6
GIT binary patch
literal 1726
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
Us$xm*0000007*qoM6N<$f*WN!V*mgE

literal 0
HcmV?d00001

diff --git a/public/site.webmanifest b/public/site.webmanifest
new file mode 100644
index 0000000..9a90e25
--- /dev/null
+++ b/public/site.webmanifest
@@ -0,0 +1,12 @@
+{
+  "name": "Patrick Tech Store",
+  "short_name": "Patrick Tech",
+  "start_url": "/",
+  "display": "standalone",
+  "theme_color": "#f7faf8",
+  "background_color": "#f7faf8",
+  "icons": [
+    { "src": "/brand/icon-192.png", "sizes": "192x192", "type": "image/png" },
+    { "src": "/brand/logo-512.png", "sizes": "512x512", "type": "image/png" }
+  ]
+}
diff --git a/scripts/build-catalog.mjs b/scripts/build-catalog.mjs
index 9b9c430..f400730 100644
--- a/scripts/build-catalog.mjs
+++ b/scripts/build-catalog.mjs
@@ -4,7 +4,51 @@ import { readFile, writeFile } from 'node:fs/promises';
 import { getCatalogProducts } from '../api/_lib/zalo.js';
 import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';
 
-const OUT = new URL('../public/catalog.json', import.meta.url);
+const OUT = process.argv[2] || new URL('../public/catalog.json', import.meta.url);
+
+function duration(text) {
+  const match = text.replace(/\*/g, '').split(/bảo hành/i)[0].match(/(\d+)\s*(ngày|tuần|tháng|năm)(?![\p{L}\p{N}])/iu);
+  if (!match) return null;
+  const amount = Number(match[1]);
+  const unit = match[2].toLowerCase();
+  const normalized = { ngày: `${amount}d`, tuần: `${amount * 7}d`, tháng: `${amount}m`, năm: `${amount * 12}m` };
+  return { amount: normalized[unit], label: `${amount} ${unit}` };
+}
+
+function dollars(text) {
+  return [...text.matchAll(/(?:US\$|\$)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:\$|USD\b)/gi)]
+    .map((match) => Number((match[1] || match[2]).replace(',', '.')));
+}
+
+function warnCatalogDifferences(product) {
+  const title = cleanCatalogText(product.title);
+  const lines = cleanCatalogText(product.description).split('\n').map((line) => line.trim()).filter(Boolean);
+  const prefix = `[${product.id}] ${title}`;
+  const expected = duration(title);
+  const seen = new Set();
+  if (expected) {
+    const candidates = lines.filter((line) => /^\W{0,8}Thời hạn(?: sử dụng)?\s*(?:\*+)?\s*:?/iu.test(line));
+    const lead = lines[0];
+    if (lead && lead === lead.toUpperCase() && /\p{Lu}/u.test(lead)) candidates.unshift(lead);
+    for (const line of candidates) {
+      const actual = duration(line);
+      if (actual && actual.amount !== expected.amount && !seen.has(actual.amount)) {
+        seen.add(actual.amount);
+        console.warn(`Cảnh báo thời hạn ${prefix} | ${expected.label} ≠ ${actual.label} | ${line}`);
+      }
+    }
+  }
+  const titleDollars = dollars(title);
+  const descriptionDollars = lines.flatMap(dollars);
+  if (titleDollars.length === 1 && descriptionDollars.length && !descriptionDollars.includes(titleDollars[0])) {
+    const evidence = lines.find((line) => dollars(line).length);
+    console.warn(`Cảnh báo USD ${prefix} | ${titleDollars[0]} USD ≠ ${[...new Set(descriptionDollars)].join('/')} USD | ${evidence}`);
+  }
+  if (/bảo hành\s+\d+\s+ngày/iu.test(title)) {
+    const mismatch = lines.find((line) => /bảo hành\s+full/iu.test(line));
+    if (mismatch) console.warn(`Cảnh báo bảo hành ${prefix} | ${mismatch}`);
+  }
+}
 
 try {
   const data = await getCatalogProducts();
@@ -13,12 +57,7 @@ try {
   }
   const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
   const products = data.products.map((product) => {
-    const sourceTitle = cleanCatalogText(product.title);
-    const sourceDescription = cleanCatalogText(product.description);
-    if (/bảo hành\s+\d+\s+ngày/iu.test(sourceTitle)) {
-      const mismatch = sourceDescription.split('\n').find((line) => /bảo hành\s+full/iu.test(line));
-      if (mismatch) console.warn(`Cảnh báo bảo hành [${product.id}] ${sourceTitle} | ${mismatch.trim()}`);
-    }
+    warnCatalogDifferences(product);
     const override = overrides[product.id];
     return cleanCatalogProduct({
       ...product,
diff --git a/scripts/build-seo.mjs b/scripts/build-seo.mjs
index f855045..ca1d90e 100644
--- a/scripts/build-seo.mjs
+++ b/scripts/build-seo.mjs
@@ -1,84 +1,361 @@
-import { readFile, writeFile } from 'node:fs/promises';
-import { resolve } from 'node:path';
-import { cleanCatalogProduct } from '../src/catalog-text.js';
-import { pages, STORE_URL, TELEGRAM_LINK, ZALO_LINK } from '../src/store-metadata.js';
+import { createHash } from 'node:crypto';
+import { mkdir, readFile, writeFile } from 'node:fs/promises';
+import { dirname, resolve } from 'node:path';
+import { cleanCatalogProduct, cleanCatalogText, isOutOfStock } from '../src/catalog-text.js';
+import {
+  BRAND_NOTE, categories, googleFormUrl, MEDIA_URL, pages, SOCIAL_PROFILES,
+  STORE_LOGO, STORE_URL, TELEGRAM_LINK, ZALO_LINK,
+} from '../src/store-metadata.js';
 
-const escapeHtml = (value) => value.replace(/[&<">]/g, (char) => ({
+const name = 'Patrick Tech Store';
+const socialImage = STORE_URL + '/store-social.png';
+const organizationId = STORE_URL + '/#organization';
+const schemaUrl = 'https://schema.org';
+const activationNote = '(hướng dẫn kích hoạt gửi kèm đơn hàng)';
+const categoryPath = (category) => '/danh-muc/' + category.slug + '/';
+const productPath = (slug) => '/san-pham/' + slug + '/';
+const escapeHtml = (value) => String(value).replace(/[&<">]/g, (char) => ({
   '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
 })[char]);
 
-function catalogSchema(products) {
+export function stripThirdPartyLinks(text) {
+  return cleanCatalogText(text).replace(
+    /(?:https?:\/\/|ftp:\/\/|\/\/)[^\s<>"')\]}]+|(?<![\p{L}\p{N}_.-])(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}(?![a-z\d-])(?::\d+)?(?:[/?#][^\s<>"')\]}]*)?/giu,
+    activationNote,
+  ).replace(/\)(?:\s+\(hướng dẫn kích hoạt gửi kèm đơn hàng\))+/g, ')');
+}
+
+export function productSlug(product, previous) {
+  if (typeof previous === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(previous)) return previous;
+  const title = cleanCatalogText(product.title).toLowerCase().normalize('NFD')
+    .replace(/\p{M}/gu, '').replace(/đ/g, 'd')
+    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
+    .slice(0, 75).replace(/-+$/g, '');
+  const idSuffix = createHash('sha256').update(String(product.id)).digest('hex').slice(0, 10);
+  return (title || 'san-pham') + '-' + idSuffix;
+}
+
+export function selectSeoProducts(products) {
+  return products.filter((product) => product.catalogCategory !== 'social');
+}
+
+function excerpt(text, limit) {
+  if (text.length <= limit) return text;
+  const prefix = text.slice(0, limit - 1);
+  const boundary = prefix.lastIndexOf(' ');
+  return (boundary >= limit - 15 ? prefix.slice(0, boundary) : prefix).trimEnd() + '…';
+}
+
+function metaSummary(primary, secondary) {
+  const plain = primary.replace(/[*#_]+/g, '').replace(/\s+/g, ' ').trim();
+  const summary = plain.length >= 140 ? plain : [plain, secondary].filter(Boolean).join(' ');
+  const padded = summary.length >= 140 ? summary
+    : summary + ' Liên hệ Patrick Tech để xác nhận giá, tình trạng, cách bàn giao và chính sách hỗ trợ áp dụng cho sản phẩm.';
+  const result = excerpt(padded, 160);
+  return result.length >= 140 ? result : excerpt(padded + ' Xem thêm thông tin tại Patrick Tech Store.', 160);
+}
+
+const organization = {
+  '@type': 'Organization',
+  '@id': organizationId,
+  name,
+  alternateName: ['Patrick Tech', 'Patrick Tech Co.'],
+  url: STORE_URL + '/',
+  logo: STORE_URL + STORE_LOGO,
+  founder: { '@type': 'Person', name: 'Nguyễn Hoàng Phú' },
+  foundingDate: '2020',
+  contactPoint: [ZALO_LINK, TELEGRAM_LINK].map((url) => ({
+    '@type': 'ContactPoint', contactType: 'customer support', telephone: '+84933684560', availableLanguage: 'vi', url,
+  })),
+  sameAs: [MEDIA_URL, ZALO_LINK, TELEGRAM_LINK, ...SOCIAL_PROFILES],
+};
+
+const website = {
+  '@type': 'WebSite', '@id': STORE_URL + '/#website', name, url: STORE_URL + '/',
+  publisher: { '@id': organizationId }, inLanguage: 'vi',
+  potentialAction: {
+    '@type': 'SearchAction',
+    target: { '@type': 'EntryPoint', urlTemplate: STORE_URL + '/?q={search_term_string}' },
+    'query-input': 'required name=search_term_string',
+  },
+};
+
+const brand = `<p>${escapeHtml(BRAND_NOTE)} · <a href="${MEDIA_URL}">patricktechmedia.com</a></p>`;
+const faq = [
+  ['Đặt hàng như thế nào?', 'Mở trang sản phẩm để xem gói, giá và tình trạng. Dùng biểu mẫu đặt hàng hoặc nhắn Zalo, Telegram để xác nhận sản phẩm trước khi thanh toán.'],
+  ['Cửa hàng nhận thanh toán bằng tiền gì?', 'Thanh toán bằng VNĐ. Giá USD ở giao diện tiếng Anh là quy đổi tham khảo. Xác nhận số tiền và thông tin thanh toán với cửa hàng khi đặt đơn.'],
+  ['Tôi nhận sản phẩm sau bao lâu?', 'Thời gian bàn giao tùy sản phẩm, tình trạng hàng và bước kích hoạt cần thực hiện. Hỏi cửa hàng về thời gian dự kiến trước khi thanh toán nếu bạn cần dùng gấp.'],
+  ['Bảo hành là gì và gửi yêu cầu ở đâu?', 'Bảo hành là hỗ trợ theo điều kiện ghi cho gói đã mua. Mở trang Đặt hàng / Bảo hành để gửi biểu mẫu bảo hành. Biểu mẫu yêu cầu đăng nhập Google. Chuẩn bị thông tin đơn mua và mô tả sự cố.'],
+  ['Gói Chính chủ là gì?', 'Thông thường gói này được kích hoạt trên tài khoản của bạn. Đọc mô tả để biết cửa hàng sẽ nâng cấp trực tiếp hay gửi hướng dẫn kích hoạt cho gói cụ thể.'],
+  ['Cấp riêng và Dùng chung khác nhau thế nào?', 'Cấp riêng thường là tài khoản hoặc quyền truy cập được bàn giao riêng. Dùng chung có thể chia sẻ tài khoản, quyền truy cập hoặc hạn mức. Xem mô tả gói để biết các giới hạn.'],
+  ['Nếu sản phẩm tạm hết thì sao?', 'Dùng nút Báo tôi khi có hàng hoặc nhắn Zalo với tên sản phẩm. Cửa hàng sẽ xác nhận tình trạng khi có thông tin cập nhật.'],
+  ['Liên hệ cửa hàng qua đâu?', 'Bạn có thể nhắn Zalo số 0933 684 560 hoặc Telegram @Patrick_Tech_Fullapp. Nếu đang hỏi về đơn đã mua, hãy nói rõ tên sản phẩm và thông tin đơn để cửa hàng tra cứu.'],
+  ['Tôi có cần gửi mật khẩu hoặc mã OTP để được hỗ trợ không?', 'Không gửi mật khẩu, mã OTP hay thông tin thanh toán qua biểu mẫu hỗ trợ. Nếu cần kích hoạt, hãy hỏi cửa hàng về các bước an toàn áp dụng cho gói đã chọn.'],
+];
+
+function breadcrumbs(items) {
   return {
-    '@context': 'https://schema.org',
-    '@graph': [
-      {
-        '@type': 'Organization',
-        '@id': `${STORE_URL}/#organization`,
-        name: 'Patrick Tech Store',
-        url: `${STORE_URL}/`,
-        logo: `${STORE_URL}/patrick-tech-media-icon.svg`,
-        sameAs: [ZALO_LINK, TELEGRAM_LINK],
-      },
+    '@type': 'BreadcrumbList',
+    itemListElement: items.map(([label, href], index) => ({
+      '@type': 'ListItem', position: index + 1, name: label, item: STORE_URL + href,
+    })),
+  };
+}
+
+function breadcrumbHtml(items) {
+  const list = items.map(([label, href], index) => index === items.length - 1
+    ? `<li aria-current="page">${escapeHtml(label)}</li>`
+    : `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`);
+  return `<nav class="seo-breadcrumb" aria-label="Đường dẫn"><ol>${list.join('')}</ol></nav>`;
+}
+
+function listProducts(products) {
+  return `<ul class="seo-products">${products.map((p) =>
+    `<li><a href="${p.route}">${escapeHtml(p.title)}</a><span>${escapeHtml(p.priceLabel)}</span></li>`
+  ).join('\n')}</ul>`;
+}
+
+function staticShell(content, kind) {
+  return `<div class="static-store-shell${kind === 'home' ? ' static-home' : ''}">
+    <header class="site-header"><div class="nav-wrap">
+      <a class="logo" href="/"><img src="${STORE_LOGO}" width="34" height="34" alt="" /><span>${name}</span></a>
+      <a class="ticket-header-button" href="/ticket/">Đặt hàng / Bảo hành</a>
+    </div></header>
+    <main>${content}</main>
+    <footer class="seo-static-footer">${brand}<a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
+  </div>`;
+}
+
+function landing(route, title, content) {
+  return `<article class="seo-landing" data-store-landing="${route}" data-store-title="${escapeHtml(title)}">${content}</article>`;
+}
+
+function safeImage(value) {
+  try {
+    const url = new URL(value);
+    return url.protocol === 'https:' && !url.username && !url.password ? url.href : socialImage;
+  } catch {
+    return socialImage;
+  }
+}
+
+function formatProduct(source, slugs) {
+  const product = cleanCatalogProduct(source);
+  const slug = productSlug(product, slugs[product.id]);
+  slugs[product.id] = slug;
+  const category = categories[product.catalogCategory] ?? categories.software;
+  const price = Number(product.price) > 0 ? Number(product.price) : null;
+  const out = isOutOfStock(product.priceText);
+  const title = stripThirdPartyLinks(product.title) || 'Sản phẩm Patrick Tech';
+  const clean = stripThirdPartyLinks(product.description);
+  const description = clean === stripThirdPartyLinks(product.priceText) ? '' : clean;
+  return {
+    id: String(product.id), route: productPath(slug), category, title, description, price,
+    image: safeImage(product.image || product.images?.[0]),
+    priceLabel: price ? new Intl.NumberFormat('vi-VN').format(price) + ' ₫' : 'Liên hệ báo giá',
+    status: out ? 'Tạm hết' : price ? 'Còn hàng' : 'Liên hệ xác nhận tình trạng',
+    availability: out ? 'OutOfStock' : price ? 'InStock' : undefined,
+  };
+}
+
+function productPage(product, env) {
+  const { route, category, title, description, image, price, priceLabel, status, availability } = product;
+  const headTitle = excerpt(title, 60 - (name.length + 3)) + ' | ' + name;
+  const trail = [['Trang chủ', '/'], [category.vi, categoryPath(category)], [title, route]];
+  const order = googleFormUrl(env.VITE_ORDER_FORM_URL, title, env.VITE_ORDER_FORM_PRODUCT_ENTRY);
+  const support = '/ticket/?product=' + encodeURIComponent(title);
+  const note = description || 'Liên hệ Patrick Tech để xác nhận cách bàn giao và hỗ trợ cho gói này.';
+  const body = `${breadcrumbHtml(trail)}
+    <div class="seo-product-detail">
+      <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" width="420" height="420" />
+      <div>
+        <p class="section-kicker">${escapeHtml(category.vi)}</p>
+        <h1>${escapeHtml(title)}</h1>
+        <dl class="seo-product-facts">
+          <div><dt>Giá VNĐ</dt><dd>${escapeHtml(priceLabel)}</dd></div>
+          <div><dt>Tình trạng</dt><dd>${status}</dd></div>
+        </dl>
+        <div class="seo-contact">
+          <a class="button button-primary" href="${escapeHtml(ZALO_LINK)}">${status === 'Tạm hết' ? 'Báo tôi khi có hàng qua Zalo' : 'Liên hệ Zalo'}</a>
+          <a class="button button-outline" href="${escapeHtml(TELEGRAM_LINK)}">Telegram</a>
+          <a class="button button-outline" href="${escapeHtml(order && status !== 'Tạm hết' ? order : support)}">${status === 'Tạm hết' ? 'Hỗ trợ / Bảo hành' : 'Biểu mẫu đặt hàng'}</a>
+        </div>
+      </div>
+    </div>
+    <section class="seo-description"><h2>Mô tả sản phẩm</h2>${note.split(/\n+/).map((line) => `<p>${escapeHtml(line.replace(/^\s*(?:#+|\*+)\s+/, '').replace(/\*\*/g, ''))}</p>`).join('\n')}</section>`;
+  return {
+    title: headTitle,
+    description: metaSummary(description || title + '.', `Xem giá, tình trạng và cách đặt ${excerpt(title, 55)} tại Patrick Tech Store. Liên hệ qua Zalo hoặc Telegram để hỏi về bàn giao và hỗ trợ sau mua.`),
+    type: 'product', image,
+    body: landing(route, headTitle, body),
+    schema: [
       {
-        '@type': 'ItemList',
-        itemListElement: products.map((source, index) => {
-          const product = cleanCatalogProduct(source);
-          const price = Number(product.price) || 0;
-          return {
-            '@type': 'ListItem',
-            position: index + 1,
-            item: {
-              '@type': 'Product',
-              name: product.title,
-              sku: String(product.id),
-              description: product.description || undefined,
-              image: product.image || product.images?.[0],
-              url: product.path,
-              offers: {
-                '@type': 'Offer',
-                price,
-                priceCurrency: 'VND',
-                availability: `https://schema.org/${price > 0 ? 'InStock' : 'OutOfStock'}`,
-              },
-            },
-          };
-        }),
+        '@type': 'Product', '@id': STORE_URL + route + '#product', url: STORE_URL + route, name: title,
+        sku: product.id, image, description: note, category: category.vi,
+        offers: {
+          '@type': 'Offer', url: STORE_URL + route, price: price ?? undefined, priceCurrency: 'VND',
+          availability: availability && `${schemaUrl}/${availability}`,
+          seller: { '@id': organizationId },
+        },
       },
+      breadcrumbs(trail),
     ],
   };
 }
 
-export async function writeStoreSeo(root, template) {
-  const { products } = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
-  const schema = JSON.stringify(catalogSchema(products)).replace(/</g, '\\u003c');
-  const image = `${STORE_URL}/store-social.png`;
-  for (const [route, { title, description, type }] of Object.entries(pages)) {
-    const url = STORE_URL + route;
-    const head = [
-      `<title>${escapeHtml(title)}</title>`,
-      `<meta name="description" content="${escapeHtml(description)}" />`,
-      `<link rel="canonical" href="${url}" />`,
-      `<meta property="og:title" content="${escapeHtml(title)}" />`,
-      `<meta property="og:description" content="${escapeHtml(description)}" />`,
-      `<meta property="og:url" content="${url}" />`,
-      `<meta property="og:type" content="${type}" />`,
-      '<meta property="og:locale" content="vi_VN" />',
-      `<meta property="og:image" content="${image}" />`,
-      '<meta property="og:image:width" content="1200" />',
-      '<meta property="og:image:height" content="630" />',
-      '<meta name="twitter:card" content="summary_large_image" />',
-    ];
-    if (route === '/') head.push(`<script type="application/ld+json">${schema}</script>`);
-    const html = template.replace(/<title>[^<]*<\/title>/, () => head.join('\n    '));
-    await writeFile(resolve(root, `.${route}index.html`), html);
+function categoryPage(category, products) {
+  const route = categoryPath(category);
+  const title = category.vi + ' | ' + name;
+  const trail = [['Trang chủ', '/'], [category.vi, route]];
+  return {
+    title, description: metaSummary(category.intro, ''), type: 'website',
+    body: landing(route, title, `${breadcrumbHtml(trail)}<h1>${escapeHtml(category.vi)}</h1>
+      <p class="seo-intro">${escapeHtml(category.intro)}</p>${listProducts(products)}`),
+    schema: [breadcrumbs(trail)],
+  };
+}
+
+function fixedLanding(route, content) {
+  const meta = pages[route];
+  return landing(route, meta.title, content);
+}
+
+function headHtml(route, meta, env) {
+  const url = STORE_URL + route;
+  const image = meta.image || socialImage;
+  const schema = JSON.stringify({ '@context': schemaUrl, '@graph': [organization, ...(meta.schema ?? [])] }).replace(/</g, '\\u003c');
+  const tags = [
+    `<title>${escapeHtml(meta.title)}</title>`,
+    `<meta name="description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
+    `<link rel="canonical" href="${url}" />`,
+    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
+    `<meta property="og:description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
+    `<meta property="og:url" content="${url}" />`,
+    `<meta property="og:type" content="${meta.type}" />`,
+    '<meta property="og:locale" content="vi_VN" />',
+    `<meta property="og:image" content="${escapeHtml(image)}" />`,
+    '<meta name="twitter:card" content="summary_large_image" />',
+  ];
+  if (image === socialImage) tags.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
+  for (const [name, value] of [
+    ['google-site-verification', env.VITE_GOOGLE_SITE_VERIFICATION], ['msvalidate.01', env.VITE_BING_SITE_VERIFICATION],
+  ]) {
+    if (value?.trim()) tags.push(`<meta name="${name}" content="${escapeHtml(value.trim())}" />`);
   }
+  tags.push(`<script type="application/ld+json">${schema}</script>`);
+  return tags.join('\n    ');
+}
 
-  const urls = Object.keys(pages).map((route) => `  <url><loc>${STORE_URL}${route}</loc></url>`);
+async function previousSlugs() {
+  if (process.env.PAGES_REUSE_PRODUCT_SLUGS !== '1') return {};
+  const url = STORE_URL + '/product-slugs.json?t=' + Date.now();
+  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
+  if (response.status === 404) return {};
+  if (!response.ok) throw new Error('Cannot preserve published product slugs: HTTP ' + response.status);
+  const slugs = await response.json();
+  if (!slugs || typeof slugs !== 'object' || Array.isArray(slugs)) throw new Error('Invalid published product slug map');
+  return slugs;
+}
+
+export async function writeStoreSeo(root, template, env = {}) {
+  const catalogFile = resolve(root, 'catalog.json');
+  const catalog = JSON.parse(await readFile(process.env.CATALOG_INPUT || catalogFile, 'utf8'));
+  const slugs = Object.assign(Object.create(null), await previousSlugs());
+  const indexed = selectSeoProducts(catalog.products);
+  for (const product of catalog.products) {
+    if (product.catalogCategory === 'social') delete slugs[product.id];
+  }
+  const products = indexed.map((product) => formatProduct(product, slugs));
+  const byId = new Map(products.map(({ id, route }) => [id, route]));
+  await writeFile(catalogFile, JSON.stringify({
+    ...catalog,
+    products: catalog.products.map((p) => ({ ...p, seoPath: byId.get(String(p.id)) ?? null })),
+  }));
+
+  const routes = new Map(Object.entries(pages));
+  const categoryLinks = [];
+  for (const category of Object.values(categories).filter((item) => item.slug)) {
+    const items = products.filter((product) => product.category === category);
+    if (!items.length) continue;
+    routes.set(categoryPath(category), categoryPage(category, items));
+    categoryLinks.push([category.vi, categoryPath(category)]);
+  }
+  for (const product of products) {
+    if (routes.has(product.route)) throw new Error('Duplicate product URL: ' + product.route);
+    routes.set(product.route, productPage(product, env));
+  }
+
+  routes.set('/', {
+    ...pages['/'],
+    body: `<section class="seo-landing"><h1>${name}</h1><p>${escapeHtml(pages['/'].description)}</p>
+      <p>${categoryLinks.map(([label, url]) => `<a href="${url}">${escapeHtml(label)}</a>`).join(' · ')}</p>
+      <h2 id="products">Danh sách sản phẩm</h2>${listProducts(products)}</section>`,
+    schema: [website, {
+      '@type': 'ItemList',
+      itemListElement: products.map(({ route }, index) => ({ '@type': 'ListItem', position: index + 1, url: STORE_URL + route })),
+    }],
+  });
+  const about = '/gioi-thieu/';
+  routes.set(about, {
+    ...pages[about],
+    body: fixedLanding(about, `<h1>Giới thiệu Patrick Tech Store</h1>${brand}
+      <p>Patrick Tech Store là cửa hàng của Patrick Tech Co. trong hệ sinh thái Patrick Tech Media. Patrick Tech Co. được Nguyễn Hoàng Phú (Patrick) sáng lập năm 2020.</p>
+      <h2>Cách mua</h2><p>Chọn gói trong danh mục để xem giá VNĐ, thời hạn và hình thức bàn giao. Sau đó mở <a href="/ticket/">trang Đặt hàng / Bảo hành</a> hoặc liên hệ cửa hàng để xác nhận đơn và hướng dẫn thanh toán.</p>
+      <h2>Hỗ trợ và bảo hành</h2><p>Điều kiện bảo hành phụ thuộc vào từng sản phẩm và thông tin đã xác nhận khi đặt hàng. Khi cần hỗ trợ, gửi tên sản phẩm, thông tin đơn và mô tả sự cố qua biểu mẫu bảo hành hoặc kênh liên hệ của cửa hàng.</p>
+      <p><a href="${ZALO_LINK}">Zalo 0933 684 560</a> · <a href="${TELEGRAM_LINK}">Telegram @Patrick_Tech_Fullapp</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></p>`),
+  });
+  const faqRoute = '/cau-hoi-thuong-gap/';
+  routes.set(faqRoute, {
+    ...pages[faqRoute],
+    body: fixedLanding(faqRoute, `<h1>Câu hỏi thường gặp</h1><div class="seo-faq">${faq.map(([question, answer]) =>
+      `<section><h2>${escapeHtml(question)}</h2><p>${escapeHtml(answer)}</p></section>`
+    ).join('\n')}</div><p><a href="/ticket/">Đặt hàng / Bảo hành</a> · <a href="${ZALO_LINK}">Zalo</a> · <a href="${TELEGRAM_LINK}">Telegram</a></p>`),
+    schema: [{
+      '@type': 'FAQPage',
+      mainEntity: faq.map(([question, text]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text } })),
+    }],
+  });
+
+  for (const [route, meta] of routes) {
+    const dest = resolve(root, '.' + route + 'index.html');
+    const html = template
+      .replace(/<title>[^<]*<\/title>/, () => headHtml(route, meta, env))
+      .replace('<div id="root"></div>', () => `<div id="root">${meta.body ? staticShell(meta.body, route === '/' ? 'home' : 'landing') : ''}</div>`);
+    await mkdir(dirname(dest), { recursive: true });
+    await writeFile(dest, html);
+  }
+
+  for (const [file, route, title, description] of [
+    ['404.html', '/404.html', 'Không tìm thấy trang | Patrick Tech Store', 'Trang bạn tìm không còn ở địa chỉ này. Mở Patrick Tech Store để xem sản phẩm, truy cập thư viện và liên hệ Zalo hoặc Telegram khi cần được hỗ trợ.'],
+    ['quanly/index.html', '/quanly/', 'Quản lý cửa hàng | Patrick Tech Store', 'Trang đăng nhập quản lý của Patrick Tech Store dành cho người phụ trách nội dung cửa hàng, danh mục và các cấu hình hỗ trợ hoạt động bán tài nguyên số.'],
+  ]) {
+    const dest = resolve(root, file);
+    const html = (await readFile(dest, 'utf8')).replace(/<title>[^<]*<\/title>/,
+      () => '<meta name="color-scheme" content="light" />\n    ' + headHtml(route, { title, description, type: 'website' }, {}));
+    await writeFile(dest, html);
+  }
+
+  const date = new Date(catalog.syncedAt).toISOString();
+  const urls = Array.from(routes.keys(), (route) => `  <url><loc>${STORE_URL}${route}</loc><lastmod>${date}</lastmod></url>`);
   await writeFile(resolve(root, 'sitemap.xml'), [
     '<?xml version="1.0" encoding="UTF-8"?>',
-    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
-    ...urls,
-    '</urlset>',
-    '',
+    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', '',
+  ].join('\n'));
+
+  const llms = [
+    '# ' + name, '', '> ' + pages['/'].description, '', BRAND_NOTE + ' · ' + MEDIA_URL, '',
+    '## Trang chính',
+    ...[['Trang chủ', '/'], ['Giới thiệu', about], ['Câu hỏi thường gặp', faqRoute],
+      ['Thư viện tài liệu', '/courses/'], ['Đặt hàng / Bảo hành', '/ticket/']].map(([label, path]) => `- [${label}](${STORE_URL}${path})`),
+    '', '## Danh mục', ...categoryLinks.map(([label, path]) => `- [${label}](${STORE_URL}${path})`), '',
+    '## Liên hệ', `- [Zalo](${ZALO_LINK})`, `- [Telegram](${TELEGRAM_LINK})`,
+    `- [Danh sách sản phẩm đầy đủ](${STORE_URL}/llms-full.txt)`, '',
+  ].join('\n');
+  await writeFile(resolve(root, 'llms.txt'), llms);
+  await writeFile(resolve(root, 'llms-full.txt'), [
+    llms, '## Sản phẩm', 'Tên | Giá VNĐ | Tình trạng | Link',
+    ...products.map(({ title, priceLabel, status, route }) => `${title.replace(/[\n|]/g, ' ')} | ${priceLabel} | ${status} | ${STORE_URL}${route}`), '',
   ].join('\n'));
+  await writeFile(resolve(root, 'product-slugs.json'), JSON.stringify(slugs));
+  console.log(`Sitemap: ${routes.size} URLs; products: ${products.length}; social excluded: ${catalog.products.length - products.length}`);
 }
diff --git a/src/App.jsx b/src/App.jsx
index 104a1f8..9086e44 100644
--- a/src/App.jsx
+++ b/src/App.jsx
@@ -1,29 +1,13 @@
 import { useEffect, useMemo, useRef, useState } from 'react';
 import { BookOpen, Menu } from 'lucide-react';
 import { cleanCatalogProduct, isOutOfStock } from './catalog-text.js';
-import { pages, TELEGRAM_LINK, ZALO_LINK } from './store-metadata.js';
+import { BRAND_NOTE, categories as catalogCategoryLabels, googleFormUrl, MEDIA_URL, pages, STORE_LOGO, TELEGRAM_LINK, ZALO_LINK } from './store-metadata.js';
 import { LuckyWheelBanner, LuckyWheelPage, luckyWheelPath, luckyWheelTitle } from './LuckyWheel.jsx';
 import { RefundCalculator, refundPath, refundTitle } from './RefundCalculator.jsx';
 
 const TICKET_LINK = import.meta.env.VITE_TICKET_URL || 'https://telegram-ticket-system.vercel.app/';
 
 
-function googleFormUrl(configuredUrl, product, productEntry) {
-  try {
-    const url = new URL(configuredUrl);
-    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
-    const shortLink = url.hostname === 'forms.gle' && /^\/[A-Za-z0-9]+\/?$/.test(url.pathname);
-    const responderLink = url.hostname === 'docs.google.com' && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);
-    if (!shortLink && !responderLink) return null;
-    if (responderLink && product && /^entry\.\d+$/.test(productEntry)) {
-      url.searchParams.set(productEntry, product);
-    }
-    return url.href;
-  } catch {
-    return null;
-  }
-}
-
 function getRequestForms(product) {
   const order = googleFormUrl(import.meta.env.VITE_ORDER_FORM_URL, product, import.meta.env.VITE_ORDER_FORM_PRODUCT_ENTRY);
   const warranty = googleFormUrl(import.meta.env.VITE_WARRANTY_FORM_URL, product, import.meta.env.VITE_WARRANTY_FORM_PRODUCT_ENTRY);
@@ -31,6 +15,12 @@ function getRequestForms(product) {
 }
 
 const storefrontForms = getRequestForms();
+const staticLandingElement = document.querySelector('[data-store-landing]');
+const staticLanding = staticLandingElement && {
+  route: staticLandingElement.dataset.storeLanding,
+  title: staticLandingElement.dataset.storeTitle,
+  content: staticLandingElement.innerHTML,
+};
 
 const languagePreferenceKey = 'patrick-tech-store:language:v1';
 const savedProductsKey = 'patrick-tech-store:saved-products:v1';
@@ -247,29 +237,7 @@ const copy = {
 
 const VND_PER_USD = Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 26000;
 
-const catalogCategoryLabels = {
-  premium: { vi: 'Tài khoản Premium', en: 'Premium Accounts' },
-  ai: { vi: 'API Key & AI', en: 'API Keys & AI' },
-  social: { vi: 'Mạng xã hội', en: 'Social Growth' },
-  software: { vi: 'Code, Tool & Phần mềm', en: 'Code, Tools & Software' },
-};
-
-const catalogCategoryOptions = {
-  vi: [
-    { id: 'all', label: 'Tất cả' },
-    { id: 'premium', label: 'Tài khoản Premium' },
-    { id: 'ai', label: 'API Key' },
-    { id: 'social', label: 'Mạng xã hội' },
-    { id: 'software', label: 'Sản phẩm Code & Tool' },
-  ],
-  en: [
-    { id: 'all', label: 'All' },
-    { id: 'premium', label: 'Premium Accounts' },
-    { id: 'ai', label: 'API Keys' },
-    { id: 'social', label: 'Social Growth' },
-    { id: 'software', label: 'Code & Tools' },
-  ],
-};
+const catalogCategoryOptions = Object.keys(catalogCategoryLabels);
 
 function localizedCategory(product, language) {
   const category = product?.catalogCategory;
@@ -280,7 +248,7 @@ const formatPrice = (value, fallbackText, language) => {
   if (isOutOfStock(fallbackText)) return language === 'en' ? copy.en.outOfStock : fallbackText;
   if (typeof value === 'number' && value > 0) {
     if (language === 'en') {
-      return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
+      return '≈' + new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
     }
     return `${new Intl.NumberFormat('vi-VN').format(value)}đ`;
   }
@@ -289,6 +257,14 @@ const formatPrice = (value, fallbackText, language) => {
 };
 
 
+function ProductPrice({ product, language }) {
+  const approximate = language === 'en' && product?.price > 0 && !isOutOfStock(product.priceText);
+  return <>
+    <strong>{formatPrice(product?.price, product?.priceText, language)}</strong>
+    {approximate && <small className="vnd-payment-note">Thanh toán bằng VNĐ</small>}
+  </>;
+}
+
 function isDescriptionNoise(text, priceText = '') {
   if (!text) return true;
   const normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();
@@ -308,6 +284,7 @@ function normalizeProduct(product) {
     catalogCategory: product.catalogCategory || 'software',
     priceText,
     outOfStock: isOutOfStock(priceText),
+    seoPath: product.catalogCategory !== 'social' && /^\/san-pham\/[a-z0-9-]+\/$/.test(product.seoPath ?? '') ? product.seoPath : null,
     image: product.image || product.images?.[0] || 'https://stc-zh5.zdn.vn/catalog/thumb-fail.png',
     description: isDescriptionNoise(description, priceText) ? '' : description,
   };
@@ -346,7 +323,7 @@ function CatalogDescription({ text }) {
 function Logo({ onClick }) {
   return (
     <a className="logo" href="/" onClick={onClick}>
-      <img src="/patrick-tech-media-icon.svg" width="34" height="34" alt="Patrick Tech" />
+      <img src={STORE_LOGO} width="34" height="34" alt="Patrick Tech" />
       <span>Patrick Tech Store</span>
     </a>
   );
@@ -362,6 +339,7 @@ function StoreFooter({ language, saved, onHome, onNavigate }) {
         <div className="store-footer-brand">
           <Logo onClick={onHome} />
           <p>{t.footer}</p>
+          <p>{BRAND_NOTE} · <a href={MEDIA_URL}>patricktechmedia.com</a></p>
         </div>
         <section>
           <h2>{t.footerShop}</h2>
@@ -381,7 +359,8 @@ function StoreFooter({ language, saved, onHome, onNavigate }) {
         <section>
           <h2>{t.footerCompany}</h2>
           <ul>
-            <li><a href={`${media}/about/`}>{t.footerAbout}</a></li>
+            <li><a href="/gioi-thieu/">{t.footerAbout}</a></li>
+            <li><a href="/cau-hoi-thuong-gap/">{language === 'vi' ? 'Câu hỏi thường gặp' : 'FAQ'}</a></li>
             <li><a href={`${media}/contact/`}>{t.footerContact}</a></li>
             <li><a href={`${media}/privacy/`}>{t.footerPrivacy}</a></li>
             <li><a href={`${media}/terms/`}>{t.footerTerms}</a></li>
@@ -399,12 +378,12 @@ function StoreFooter({ language, saved, onHome, onNavigate }) {
 const englishBadges = {
   'Đã xác thực': 'Verified',
   'Đáng tin cậy': 'Trusted',
-  'Hàng nội bộ': 'In-house',
-  'Tạm dừng': 'Paused',
+  'Patrick Tech cung cấp': 'Provided by Patrick Tech',
 };
 
 function ProductCard({ product, language, saved, onToggleSave, onBuy, onViewDescription, onTicket, buyLabel, descriptionLabel, ticketLabel }) {
-  const badge = (language === 'en' && englishBadges[product.badge]) || product.badge;
+  const sourceBadge = product.badge === 'Hàng nội bộ' ? 'Patrick Tech cung cấp' : product.badge;
+  const badge = sourceBadge === 'Tạm dừng' ? '' : (language === 'en' && englishBadges[sourceBadge]) || sourceBadge;
   return (
     <article className={product.outOfStock ? 'product-card is-out-of-stock' : 'product-card'}>
       <div className="product-visual">
@@ -421,8 +400,8 @@ function ProductCard({ product, language, saved, onToggleSave, onBuy, onViewDesc
       </div>
       <div className="product-info">
         <p>{localizedCategory(product, language)}</p>
-        <h3>{product.title}</h3>
-        <strong>{formatPrice(product.price, product.priceText, language)}</strong>
+        <h3>{product.seoPath ? <a href={product.seoPath}>{product.title}</a> : product.title}</h3>
+        <ProductPrice product={product} language={language} />
         <div className="product-actions-row">
           <button className="description-button" onClick={(event) => onViewDescription(product, event.currentTarget)}>{descriptionLabel}</button>
           {product.outOfStock ? (
@@ -591,7 +570,7 @@ function readStoreFilters() {
 
 function pageFromLocation() {
   const path = window.location.pathname.replace(/\/+$/, '') + '/';
-  return path === '/courses/' || path === '/ticket/' || path === refundPath || path === luckyWheelPath || resourceSections.some((section) => section.href === path)
+  return path === staticLanding?.route || path === '/courses/' || path === '/ticket/' || path === refundPath || path === luckyWheelPath || resourceSections.some((section) => section.href === path)
     ? path
     : '/';
 }
@@ -620,9 +599,12 @@ export default function App() {
     product,
     text: normalizeSearch([product.title, product.description, ...Object.values(catalogCategoryLabels[product.catalogCategory] ?? {})].join(' ')),
   })).sort((a, b) => Number(a.product.outOfStock) - Number(b.product.outOfStock)), [products]);
-  const visibleCategories = catalogCategoryOptions[language].filter(({ id }) =>
-    id === 'all' || products.some((product) => product.catalogCategory === id)
-  );
+  const visibleCategories = [
+    { id: 'all', label: language === 'vi' ? 'Tất cả' : 'All' },
+    ...catalogCategoryOptions.filter((id) => products.some((product) => product.catalogCategory === id))
+      .map((id) => ({ id, label: catalogCategoryLabels[id][language] })),
+  ];
+  const isStaticLanding = activePage === staticLanding?.route;
   const activeCategory = visibleCategories.some(({ id }) => id === category) ? category : 'all';
   const categoryProducts = searchIndex.filter(({ product }) =>
     activeCategory === 'all' || product.catalogCategory === activeCategory
@@ -634,7 +616,8 @@ export default function App() {
   function updateFilters(nextQuery, nextCategory) {
     setFilters({ query: nextQuery, category: nextCategory });
     const url = new URL(window.location.href);
-    if (nextQuery.trim()) url.searchParams.set('q', nextQuery);
+    const trimmed = nextQuery.trim();
+    if (trimmed) url.searchParams.set('q', trimmed);
     else url.searchParams.delete('q');
     if (nextCategory === 'all') url.searchParams.delete('cat');
     else url.searchParams.set('cat', nextCategory);
@@ -657,7 +640,11 @@ export default function App() {
   }, []);
 
   useEffect(() => {
-    document.documentElement.lang = language;
+    document.documentElement.lang = isStaticLanding ? 'vi' : language;
+    if (isStaticLanding) {
+      document.title = staticLanding.title;
+      return;
+    }
     const pageTitles = {
       '/': 'Premium accounts and digital products',
       '/courses/': 'Resource library',
@@ -668,7 +655,7 @@ export default function App() {
     const pageTitle = pageTitles[activePage] ?? activeResourceSection?.label[language];
     document.title = (language === 'vi' && pages[activePage]?.title)
       || (pageTitle ? `${pageTitle} | Patrick Tech Store` : 'Patrick Tech Store');
-  }, [activePage, activeResourceSection, language]);
+  }, [activePage, activeResourceSection, isStaticLanding, language]);
 
   const showNotice = (message) => {
     setNotice(message);
@@ -852,11 +839,7 @@ export default function App() {
         <div className="nav-wrap">
           <Logo onClick={goToStore} />
           <div className="header-controls">
-            {storefrontForms ? (
-              <a className="ticket-header-button" href="/ticket/" aria-current={activePage === '/ticket/' ? 'page' : undefined} onClick={(event) => followPageLink(event, '/ticket/')}>{t.headerOrder}</a>
-            ) : (
-              <button className="ticket-header-button" onClick={() => openTicketPage()}>{t.supportWarranty}</button>
-            )}
+            <a className="ticket-header-button" href="/ticket/" aria-current={activePage === '/ticket/' ? 'page' : undefined} onClick={(event) => followPageLink(event, '/ticket/')}>{t.headerOrder}</a>
             <button id="store-menu-toggle" className="store-menu-toggle" type="button" aria-label={t.menu} aria-expanded={menuOpen} aria-controls="store-nav" onClick={() => setMenuOpen((open) => !open)}>
               <Menu size={24} aria-hidden="true" />
             </button>
@@ -865,16 +848,20 @@ export default function App() {
                 <BookOpen size={17} aria-hidden="true" />
                 {language === 'vi' ? 'Tài liệu' : 'Resources'}
               </a>
-              <a className="language-button" href="/ticket/" aria-current={activePage === '/ticket/' ? 'page' : undefined} onClick={(event) => followPageLink(event, '/ticket/')}>{t.supportWarranty}</a>
-              <a className="domain-button" href="https://patricktechmedia.com" target="_blank" rel="noreferrer">{t.visitSite}</a>
-              <button className="language-button" onClick={toggleLanguage}>{t.language}</button>
+              <a className="language-button" href="/gioi-thieu/" aria-current={activePage === '/gioi-thieu/' ? 'page' : undefined}>{t.footerAbout}</a>
+              <a className="language-button" href="/cau-hoi-thuong-gap/" aria-current={activePage === '/cau-hoi-thuong-gap/' ? 'page' : undefined}>{language === 'vi' ? 'Câu hỏi thường gặp' : 'FAQ'}</a>
+              <a className="domain-button" href={MEDIA_URL} target="_blank" rel="noreferrer">{t.visitSite}</a>
+              {!isStaticLanding && <button className="language-button" onClick={toggleLanguage}>{t.language}</button>}
             </nav>
           </div>
         </div>
       </header>
 
       <main>
-        {activePage === luckyWheelPath ? (
+        {isStaticLanding ? (
+          // The build escapes catalog text before writing the static article.
+          <article className="seo-landing" dangerouslySetInnerHTML={{ __html: staticLanding.content }} />
+        ) : activePage === luckyWheelPath ? (
           <LuckyWheelPage language={language} onNavigate={followPageLink} zaloLink={ZALO_LINK} telegramLink={TELEGRAM_LINK} />
         ) : isLibraryPage ? (
           <ResourceLibrary language={language} onBackToStore={goToStore} onOpenSection={followPageLink} />
@@ -918,7 +905,7 @@ export default function App() {
           <div className="category-row">
             <span>{t.categories}</span>
             {visibleCategories.filter(({ id }) => id !== 'all').map(({ id, label }) => (
-              <button key={id} onClick={() => updateFilters('', id)}>{catalogCategoryLabels[id]?.[language] || label}</button>
+              <button key={id} onClick={() => updateFilters('', id)}>{label}</button>
             ))}
             {visibleTags.map((tag) => <button key={tag} className="tag-chip" onClick={() => updateFilters(tag.slice(1), activeCategory)}>{tag}</button>)}
           </div>
@@ -943,7 +930,7 @@ export default function App() {
             </div>
             {catalogStatus === 'loading' && <p className="catalog-note">{t.loadingProducts}</p>}
             {catalogStatus === 'error' && <p className="catalog-note is-warning">{t.catalogError}</p>}
-            <div className="product-grid">
+            <div className="product-grid" aria-busy={catalogStatus === 'loading'}>
               {catalogStatus === 'loading' ? null : filteredProducts.length ? filteredProducts.map((product) => (
                 <ProductCard
                   key={product.id}
@@ -992,7 +979,7 @@ export default function App() {
                 <div>
                   <p className="contact-product">{selectedProduct?.title}</p>
                   <dl className="detail-list">
-                    <div><dt>{t.priceLabel}</dt><dd>{formatPrice(selectedProduct?.price, selectedProduct?.priceText, language)}</dd></div>
+                    <div><dt>{t.priceLabel}</dt><dd><ProductPrice product={selectedProduct} language={language} /></dd></div>
                     <div><dt>{t.sellerLabel}</dt><dd>{selectedProduct?.sellerName || 'Patrick Tech Media'}</dd></div>
                   </dl>
                 </div>
@@ -1002,6 +989,7 @@ export default function App() {
                   ? <CatalogDescription text={selectedProduct.description} />
                   : t.noDescription}
               </div>
+              {selectedProduct?.seoPath && <a className="catalog-link" href={selectedProduct.seoPath}>{language === 'vi' ? 'Xem trang sản phẩm' : 'View product page'}</a>}
               {selectedProduct?.path ? <a className="catalog-link" href={selectedProduct.path} target="_blank" rel="noreferrer">{t.catalogLink}</a> : null}
               {selectedProduct?.outOfStock ? (
                 <a className="button button-primary button-full" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.notifyStock}</a>
@@ -1026,8 +1014,3 @@ export default function App() {
     </div>
   );
 }
-
-
-
-
-
diff --git a/src/store-metadata.js b/src/store-metadata.js
index c83ba2c..3391542 100644
--- a/src/store-metadata.js
+++ b/src/store-metadata.js
@@ -1,6 +1,41 @@
 export const STORE_URL = 'https://patricktechmedia.store';
+export const MEDIA_URL = 'https://patricktechmedia.com';
 export const ZALO_LINK = 'https://zalo.me/0933684560';
 export const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
+export const BRAND_NOTE = 'Một sản phẩm của Patrick Tech Co.';
+export const STORE_LOGO = '/brand/logo-512.png';
+// TODO: Chủ shop thêm URL chính thức của Facebook, TikTok, Threads và YouTube.
+export const SOCIAL_PROFILES = [];
+
+export const categories = {
+  premium: {
+    vi: 'Tài khoản Premium', en: 'Premium Accounts', slug: 'tai-khoan-premium',
+    intro: 'Danh mục này tập hợp các gói tài khoản Premium cho công việc, học tập và giải trí. Hãy mở trang sản phẩm để xem thời hạn, hình thức bàn giao và điều kiện bảo hành của từng gói. Một số gói nâng cấp trên tài khoản của bạn, một số cấp tài khoản riêng hoặc dùng chung. Nếu bạn đang dùng tài khoản có dữ liệu cần giữ, hãy hỏi Patrick Tech về khả năng giữ lại cài đặt trước khi đặt hàng. Giá niêm yết bằng VNĐ. Bạn có thể dùng Zalo hoặc Telegram để xác nhận tình trạng trước khi thanh toán.',
+  },
+  ai: {
+    vi: 'API Key & AI', en: 'API Keys & AI', slug: 'api-key-ai',
+    intro: 'Danh mục dành cho khách đang chọn API key hoặc gói dịch vụ AI cho học tập, thử nghiệm và công việc. Khi so sánh, hãy xem kỹ thời hạn, hạn mức và điều kiện sử dụng ghi ở trang từng sản phẩm. Các gói có thể khác nhau về cách kích hoạt, số lượt hoặc lượng tín dụng được cấp. Nếu cần dùng với một ứng dụng cụ thể, hãy hỏi Patrick Tech về khả năng tương thích trước khi mua. Giá được ghi bằng VNĐ. Hướng dẫn phù hợp với gói đã chọn sẽ được xác nhận qua kênh hỗ trợ khi xử lý đơn.',
+  },
+  software: {
+    vi: 'Code, Tool & Phần mềm', en: 'Code, Tools & Software', slug: 'code-tool-phan-mem',
+    intro: 'Danh mục gồm công cụ, phần mềm và tài nguyên số phục vụ các nhu cầu làm việc khác nhau. Trên trang từng sản phẩm, bạn có thể xem giá bằng VNĐ, tình trạng và mô tả cách sử dụng do cửa hàng cung cấp. Trước khi mua, hãy đối chiếu thiết bị, hệ điều hành và thời hạn với nhu cầu thực tế. Với sản phẩm cần cài đặt hoặc kích hoạt, hãy hỏi về cách nhận hướng dẫn và phần hỗ trợ đi kèm. Bạn có thể gửi yêu cầu đặt hàng qua biểu mẫu hoặc hỏi Patrick Tech trên Zalo và Telegram.',
+  },
+  social: { vi: 'Mạng xã hội', en: 'Social Growth' },
+};
+
+export function googleFormUrl(configuredUrl, product, productEntry) {
+  try {
+    const url = new URL(configuredUrl);
+    if (url.protocol !== 'https:' || url.username || url.password || url.port) return null;
+    const shortLink = url.hostname === 'forms.gle' && /^\/[A-Za-z0-9]+\/?$/.test(url.pathname);
+    const responderLink = url.hostname === 'docs.google.com' && /^\/forms\/(?:u\/\d+\/)?d\/(?:e\/)?[A-Za-z0-9_-]+\/viewform\/?$/.test(url.pathname);
+    if (!shortLink && !responderLink) return null;
+    if (responderLink && product && /^entry\.\d+$/.test(productEntry)) url.searchParams.set(productEntry, product);
+    return url.href;
+  } catch {
+    return null;
+  }
+}
 
 export const pages = {
   '/': {
@@ -18,4 +53,34 @@ export const pages = {
     description: 'Mở biểu mẫu đặt hàng hoặc yêu cầu bảo hành của Patrick Tech Store. Xem kênh hỗ trợ qua Zalo và Telegram. Biểu mẫu bảo hành yêu cầu đăng nhập Google.',
     type: 'website',
   },
+  '/gioi-thieu/': {
+    title: 'Giới thiệu | Patrick Tech Store',
+    description: 'Tìm hiểu về Patrick Tech Store, cửa hàng của Patrick Tech Co. trong hệ sinh thái Patrick Tech Media, cùng cách đặt hàng và các kênh hỗ trợ sau mua.',
+    type: 'website',
+  },
+  '/cau-hoi-thuong-gap/': {
+    title: 'Câu hỏi thường gặp | Patrick Tech Store',
+    description: 'Xem giải đáp về đặt hàng, thanh toán VNĐ, bàn giao tài nguyên số và bảo hành, cùng cách phân biệt các hình thức Chính chủ, Cấp riêng và Dùng chung.',
+    type: 'website',
+  },
+  '/courses/guides/': {
+    title: 'Tài liệu hướng dẫn | Patrick Tech Store',
+    description: 'Tra cứu tài liệu hướng dẫn sử dụng công cụ và tài nguyên số do Patrick Tech tuyển chọn. Xem từng tài liệu và chọn hướng dẫn phù hợp với việc bạn cần làm.',
+    type: 'website',
+  },
+  '/courses/patrick-tech/': {
+    title: 'Tài nguyên Patrick Tech | Patrick Tech Store',
+    description: 'Xem danh mục tài liệu và khóa học của Patrick Tech. Chọn tài nguyên theo nội dung bạn cần và mở các trang hướng dẫn chi tiết từ thư viện của cửa hàng.',
+    type: 'website',
+  },
+  '/ticket/tinh-tien-hoan/': {
+    title: 'Tính tiền hoàn bảo hành | Patrick Tech Store',
+    description: 'Ước tính tiền hoàn theo thời gian sử dụng và thời hạn bảo hành của đơn hàng. Hỏi Patrick Tech để xác nhận kết quả và điều kiện áp dụng cho đơn cụ thể.',
+    type: 'website',
+  },
+  '/quay-thuong/': {
+    title: 'Vòng quay thưởng | Patrick Tech Store',
+    description: 'Xem vòng quay thưởng của Patrick Tech Store, thông tin phần thưởng và cách tham gia khi có chương trình. Liên hệ cửa hàng nếu cần hỗ trợ về lượt quay.',
+    type: 'website',
+  },
 };
diff --git a/src/styles.css b/src/styles.css
index 9dc3b79..e2b3295 100644
--- a/src/styles.css
+++ b/src/styles.css
@@ -730,7 +730,7 @@ nav{display:flex;gap:28px;margin-right:auto;margin-left:28px}.nav-tab{font-size:
   }
 }
 
-@media (max-width: 767px) {
+@media (max-width: 900px) {
   .site-header { height: 48px; }
   .nav-wrap { height: 100%; flex-wrap: nowrap; gap: 6px; padding: 0 10px; }
   .site-header .logo { gap: 5px; min-height: 44px; }
@@ -758,3 +758,55 @@ nav{display:flex;gap:28px;margin-right:auto;margin-left:28px}.nav-tab{font-size:
   .store-nav.is-open { display: flex; align-items: stretch; flex-direction: column; }
   #products { scroll-margin-top: 48px; }
 }
+
+:root { color-scheme: light; }
+html { scrollbar-gutter: stable; }
+html:has(.product-dialog[open]) { overflow: hidden; }
+.product-grid[aria-busy="true"] { min-height: 440px; }
+.product-info h3 a { text-decoration: none; }
+.product-info h3 a:hover { text-decoration: underline; }
+.vnd-payment-note { display: block; color: #52635c; font-size: .75rem; }
+
+@media (max-width: 900px) {
+  .store-footer a:not(.logo) { display: inline-flex; align-items: center; min-height: 44px; }
+}
+
+@media (min-width: 901px) and (max-width: 1060px) {
+  .store-nav .domain-button { display: none; }
+}
+
+@media (scripting: enabled) {
+  .static-home { display: none; }
+}
+
+.seo-landing {
+  max-width: 1120px;
+  min-height: 55vh;
+  margin: auto;
+  padding: clamp(22px, 5vw, 64px) clamp(14px, 4vw, 32px);
+  overflow-wrap: anywhere;
+}
+.seo-landing h1 { margin: 0 0 .7em; font-size: clamp(1.65rem, 4vw, 2.6rem); line-height: 1.15; }
+.seo-landing h2 { margin-bottom: .4em; font-size: 1.25rem; }
+.seo-landing p { max-width: 72ch; line-height: 1.65; }
+.seo-breadcrumb { display: block; position: static; margin: 0 0 22px; padding: 0; background: none; border: 0; box-shadow: none; }
+.seo-breadcrumb ol { display: flex; flex-wrap: wrap; gap: 6px; list-style: none; margin: 0; padding: 0; font-size: .88rem; }
+.seo-breadcrumb li + li::before { content: "›"; margin-right: 6px; color: #52635c; }
+.seo-breadcrumb li { min-width: 0; }
+.seo-product-detail { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(16px, 4vw, 48px); }
+.seo-product-detail > img { width: 100%; height: auto; max-height: 420px; object-fit: contain; border: 1px solid var(--line); border-radius: 10px; background: white; }
+.seo-product-facts { display: flex; flex-wrap: wrap; gap: 12px 28px; }
+.seo-product-facts dt { color: #52635c; font-size: .85rem; }
+.seo-product-facts dd { margin: 0; font-size: 1.15rem; font-weight: 800; }
+.seo-contact { display: flex; flex-wrap: wrap; gap: 8px; }
+.seo-description, .seo-faq { display: grid; gap: 8px; margin-top: 24px; }
+.seo-description p, .seo-faq p { margin: 0; }
+.seo-products { padding: 0; list-style: none; }
+.seo-products li { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 12px; padding: 9px 0; border-bottom: 1px solid var(--line); }
+.seo-products span { color: #52635c; }
+.seo-static-footer { max-width: 1120px; margin: auto; padding: 16px 24px 32px; }
+@media (max-width: 640px) {
+  .seo-product-detail { grid-template-columns: 1fr; }
+  .seo-product-detail > img { width: min(100%, 370px); }
+  .seo-products li { grid-template-columns: 1fr; gap: 2px; }
+}
diff --git a/tests/catalog-seo.test.mjs b/tests/catalog-seo.test.mjs
new file mode 100644
index 0000000..9b4de83
--- /dev/null
+++ b/tests/catalog-seo.test.mjs
@@ -0,0 +1,36 @@
+import test from 'node:test';
+import assert from 'node:assert/strict';
+import { cleanCatalogText, isOutOfStock } from '../src/catalog-text.js';
+import { productSlug, selectSeoProducts, stripThirdPartyLinks } from '../scripts/build-seo.mjs';
+
+test('cleanCatalogText decodes entities, preserves paragraphs and fixes catalog typos', () => {
+  assert.equal(cleanCatalogText('[VIP]Antigrafity &amp;  Websibe,,  1 months\r\nGói'), '[VIP] Antigravity & Website, 1 month\nGói');
+});
+
+test('isOutOfStock only matches unavailable price labels', () => {
+  for (const label of [' Hết hàng ', 'TẠM HẾT.', 'Tạm ngưng']) assert.equal(isOutOfStock(label), true);
+  for (const label of ['', 'Liên hệ', '19.000 ₫', 'Sắp hết']) assert.equal(isOutOfStock(label), false);
+});
+
+test('productSlug is accent-free, disambiguates identical titles and preserves published slugs', () => {
+  const product = { id: 'zalo:12345', title: '[Cấp riêng] Đồ họa & Thiết kế' };
+  const slug = productSlug(product);
+  assert.match(slug, /^cap-rieng-do-hoa-thiet-ke-[a-f\d]{10}$/u);
+  assert.equal(productSlug({ ...product, price: 12000 }), slug);
+  assert.equal(productSlug({ ...product, title: 'Đổi tên' }, slug), slug);
+  assert.notEqual(productSlug({ ...product, id: 'zalo:54321' }), slug);
+});
+
+test('stripThirdPartyLinks masks URLs and bare domains without modifying original catalog text', () => {
+  const input = 'Mở https://miraiapi.com/usage/#redeem hoặc tinyhost.shop để kích hoạt.\nBảo hành 1 tháng.';
+  assert.equal(stripThirdPartyLinks(input),
+    'Mở (hướng dẫn kích hoạt gửi kèm đơn hàng) hoặc (hướng dẫn kích hoạt gửi kèm đơn hàng) để kích hoạt.\nBảo hành 1 tháng.');
+  assert.equal(stripThirdPartyLinks('Xem https://docs.example.net/a?b=1&amp;c=2'), 'Xem (hướng dẫn kích hoạt gửi kèm đơn hàng)');
+  assert.match(input, /tinyhost\.shop/);
+});
+
+test('selectSeoProducts excludes social from the SEO catalog only', () => {
+  const catalog = [{ id: '1', catalogCategory: 'premium' }, { id: '2', catalogCategory: 'social' }, { id: '3', catalogCategory: 'ai' }];
+  assert.deepEqual(selectSeoProducts(catalog).map(({ id }) => id), ['1', '3']);
+  assert.equal(catalog.length, 3);
+});
diff --git a/vite.config.js b/vite.config.js
index 918d244..1c7e610 100644
--- a/vite.config.js
+++ b/vite.config.js
@@ -1,11 +1,11 @@
-import { defineConfig } from 'vite';
+import { defineConfig, loadEnv } from 'vite';
 import react from '@vitejs/plugin-react';
 import { createHash } from 'node:crypto';
-import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
+import { readFile, writeFile } from 'node:fs/promises';
 import { resolve } from 'node:path';
 import { writeStoreSeo } from './scripts/build-seo.mjs';
 
-export default defineConfig({
+export default defineConfig(({ mode }) => ({
   plugins: [
     react(),
     {
@@ -13,12 +13,7 @@ export default defineConfig({
       apply: 'build',
       async closeBundle() {
         const root = resolve('dist');
-        for (const route of ['courses', 'courses/guides', 'courses/patrick-tech', 'ticket', 'ticket/tinh-tien-hoan', 'quay-thuong']) {
-          const directory = resolve(root, route);
-          await mkdir(directory, { recursive: true });
-          await copyFile(resolve(root, 'index.html'), resolve(directory, 'index.html'));
-        }
-        await writeStoreSeo(root, await readFile(resolve(root, 'index.html'), 'utf8'));
+        await writeStoreSeo(root, await readFile(resolve(root, 'index.html'), 'utf8'), loadEnv(mode, process.cwd(), 'VITE_'));
 
         const adminDirectory = resolve(root, 'quanly');
         const adminIndex = resolve(adminDirectory, 'index.html');
@@ -35,4 +30,4 @@ export default defineConfig({
       },
     },
   ],
-});
+}));
```

### scripts/build-seo.mjs

```javascript
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { cleanCatalogProduct, cleanCatalogText, isOutOfStock } from '../src/catalog-text.js';
import {
  BRAND_NOTE, categories, googleFormUrl, MEDIA_URL, pages, SOCIAL_PROFILES,
  STORE_LOGO, STORE_URL, TELEGRAM_LINK, ZALO_LINK,
} from '../src/store-metadata.js';

const name = 'Patrick Tech Store';
const socialImage = STORE_URL + '/store-social.png';
const organizationId = STORE_URL + '/#organization';
const schemaUrl = 'https://schema.org';
const activationNote = '(hướng dẫn kích hoạt gửi kèm đơn hàng)';
const categoryPath = (category) => '/danh-muc/' + category.slug + '/';
const productPath = (slug) => '/san-pham/' + slug + '/';
const escapeHtml = (value) => String(value).replace(/[&<">]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
})[char]);

export function stripThirdPartyLinks(text) {
  return cleanCatalogText(text).replace(
    /(?:https?:\/\/|ftp:\/\/|\/\/)[^\s<>"')\]}]+|(?<![\p{L}\p{N}_.-])(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}(?![a-z\d-])(?::\d+)?(?:[/?#][^\s<>"')\]}]*)?/giu,
    activationNote,
  ).replace(/\)(?:\s+\(hướng dẫn kích hoạt gửi kèm đơn hàng\))+/g, ')');
}

export function productSlug(product, previous) {
  if (typeof previous === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(previous)) return previous;
  const title = cleanCatalogText(product.title).toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
    .slice(0, 75).replace(/-+$/g, '');
  const idSuffix = createHash('sha256').update(String(product.id)).digest('hex').slice(0, 10);
  return (title || 'san-pham') + '-' + idSuffix;
}

export function selectSeoProducts(products) {
  return products.filter((product) => product.catalogCategory !== 'social');
}

function excerpt(text, limit) {
  if (text.length <= limit) return text;
  const prefix = text.slice(0, limit - 1);
  const boundary = prefix.lastIndexOf(' ');
  return (boundary >= limit - 15 ? prefix.slice(0, boundary) : prefix).trimEnd() + '…';
}

function metaSummary(primary, secondary) {
  const plain = primary.replace(/[*#_]+/g, '').replace(/\s+/g, ' ').trim();
  const summary = plain.length >= 140 ? plain : [plain, secondary].filter(Boolean).join(' ');
  const padded = summary.length >= 140 ? summary
    : summary + ' Liên hệ Patrick Tech để xác nhận giá, tình trạng, cách bàn giao và chính sách hỗ trợ áp dụng cho sản phẩm.';
  const result = excerpt(padded, 160);
  return result.length >= 140 ? result : excerpt(padded + ' Xem thêm thông tin tại Patrick Tech Store.', 160);
}

const organization = {
  '@type': 'Organization',
  '@id': organizationId,
  name,
  alternateName: ['Patrick Tech', 'Patrick Tech Co.'],
  url: STORE_URL + '/',
  logo: STORE_URL + STORE_LOGO,
  founder: { '@type': 'Person', name: 'Nguyễn Hoàng Phú' },
  foundingDate: '2020',
  contactPoint: [ZALO_LINK, TELEGRAM_LINK].map((url) => ({
    '@type': 'ContactPoint', contactType: 'customer support', telephone: '+84933684560', availableLanguage: 'vi', url,
  })),
  sameAs: [MEDIA_URL, ZALO_LINK, TELEGRAM_LINK, ...SOCIAL_PROFILES],
};

const website = {
  '@type': 'WebSite', '@id': STORE_URL + '/#website', name, url: STORE_URL + '/',
  publisher: { '@id': organizationId }, inLanguage: 'vi',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: STORE_URL + '/?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
};

const brand = `<p>${escapeHtml(BRAND_NOTE)} · <a href="${MEDIA_URL}">patricktechmedia.com</a></p>`;
const faq = [
  ['Đặt hàng như thế nào?', 'Mở trang sản phẩm để xem gói, giá và tình trạng. Dùng biểu mẫu đặt hàng hoặc nhắn Zalo, Telegram để xác nhận sản phẩm trước khi thanh toán.'],
  ['Cửa hàng nhận thanh toán bằng tiền gì?', 'Thanh toán bằng VNĐ. Giá USD ở giao diện tiếng Anh là quy đổi tham khảo. Xác nhận số tiền và thông tin thanh toán với cửa hàng khi đặt đơn.'],
  ['Tôi nhận sản phẩm sau bao lâu?', 'Thời gian bàn giao tùy sản phẩm, tình trạng hàng và bước kích hoạt cần thực hiện. Hỏi cửa hàng về thời gian dự kiến trước khi thanh toán nếu bạn cần dùng gấp.'],
  ['Bảo hành là gì và gửi yêu cầu ở đâu?', 'Bảo hành là hỗ trợ theo điều kiện ghi cho gói đã mua. Mở trang Đặt hàng / Bảo hành để gửi biểu mẫu bảo hành. Biểu mẫu yêu cầu đăng nhập Google. Chuẩn bị thông tin đơn mua và mô tả sự cố.'],
  ['Gói Chính chủ là gì?', 'Thông thường gói này được kích hoạt trên tài khoản của bạn. Đọc mô tả để biết cửa hàng sẽ nâng cấp trực tiếp hay gửi hướng dẫn kích hoạt cho gói cụ thể.'],
  ['Cấp riêng và Dùng chung khác nhau thế nào?', 'Cấp riêng thường là tài khoản hoặc quyền truy cập được bàn giao riêng. Dùng chung có thể chia sẻ tài khoản, quyền truy cập hoặc hạn mức. Xem mô tả gói để biết các giới hạn.'],
  ['Nếu sản phẩm tạm hết thì sao?', 'Dùng nút Báo tôi khi có hàng hoặc nhắn Zalo với tên sản phẩm. Cửa hàng sẽ xác nhận tình trạng khi có thông tin cập nhật.'],
  ['Liên hệ cửa hàng qua đâu?', 'Bạn có thể nhắn Zalo số 0933 684 560 hoặc Telegram @Patrick_Tech_Fullapp. Nếu đang hỏi về đơn đã mua, hãy nói rõ tên sản phẩm và thông tin đơn để cửa hàng tra cứu.'],
  ['Tôi có cần gửi mật khẩu hoặc mã OTP để được hỗ trợ không?', 'Không gửi mật khẩu, mã OTP hay thông tin thanh toán qua biểu mẫu hỗ trợ. Nếu cần kích hoạt, hãy hỏi cửa hàng về các bước an toàn áp dụng cho gói đã chọn.'],
];

function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([label, href], index) => ({
      '@type': 'ListItem', position: index + 1, name: label, item: STORE_URL + href,
    })),
  };
}

function breadcrumbHtml(items) {
  const list = items.map(([label, href], index) => index === items.length - 1
    ? `<li aria-current="page">${escapeHtml(label)}</li>`
    : `<li><a href="${escapeHtml(href)}">${escapeHtml(label)}</a></li>`);
  return `<nav class="seo-breadcrumb" aria-label="Đường dẫn"><ol>${list.join('')}</ol></nav>`;
}

function listProducts(products) {
  return `<ul class="seo-products">${products.map((p) =>
    `<li><a href="${p.route}">${escapeHtml(p.title)}</a><span>${escapeHtml(p.priceLabel)}</span></li>`
  ).join('\n')}</ul>`;
}

function staticShell(content, kind) {
  return `<div class="static-store-shell${kind === 'home' ? ' static-home' : ''}">
    <header class="site-header"><div class="nav-wrap">
      <a class="logo" href="/"><img src="${STORE_LOGO}" width="34" height="34" alt="" /><span>${name}</span></a>
      <a class="ticket-header-button" href="/ticket/">Đặt hàng / Bảo hành</a>
    </div></header>
    <main>${content}</main>
    <footer class="seo-static-footer">${brand}<a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
  </div>`;
}

function landing(route, title, content) {
  return `<article class="seo-landing" data-store-landing="${route}" data-store-title="${escapeHtml(title)}">${content}</article>`;
}

function safeImage(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : socialImage;
  } catch {
    return socialImage;
  }
}

function formatProduct(source, slugs) {
  const product = cleanCatalogProduct(source);
  const slug = productSlug(product, slugs[product.id]);
  slugs[product.id] = slug;
  const category = categories[product.catalogCategory] ?? categories.software;
  const price = Number(product.price) > 0 ? Number(product.price) : null;
  const out = isOutOfStock(product.priceText);
  const title = stripThirdPartyLinks(product.title) || 'Sản phẩm Patrick Tech';
  const clean = stripThirdPartyLinks(product.description);
  const description = clean === stripThirdPartyLinks(product.priceText) ? '' : clean;
  return {
    id: String(product.id), route: productPath(slug), category, title, description, price,
    image: safeImage(product.image || product.images?.[0]),
    priceLabel: price ? new Intl.NumberFormat('vi-VN').format(price) + ' ₫' : 'Liên hệ báo giá',
    status: out ? 'Tạm hết' : price ? 'Còn hàng' : 'Liên hệ xác nhận tình trạng',
    availability: out ? 'OutOfStock' : price ? 'InStock' : undefined,
  };
}

function productPage(product, env) {
  const { route, category, title, description, image, price, priceLabel, status, availability } = product;
  const headTitle = excerpt(title, 60 - (name.length + 3)) + ' | ' + name;
  const trail = [['Trang chủ', '/'], [category.vi, categoryPath(category)], [title, route]];
  const order = googleFormUrl(env.VITE_ORDER_FORM_URL, title, env.VITE_ORDER_FORM_PRODUCT_ENTRY);
  const support = '/ticket/?product=' + encodeURIComponent(title);
  const note = description || 'Liên hệ Patrick Tech để xác nhận cách bàn giao và hỗ trợ cho gói này.';
  const body = `${breadcrumbHtml(trail)}
    <div class="seo-product-detail">
      <img src="${escapeHtml(image)}" alt="${escapeHtml(title)}" width="420" height="420" />
      <div>
        <p class="section-kicker">${escapeHtml(category.vi)}</p>
        <h1>${escapeHtml(title)}</h1>
        <dl class="seo-product-facts">
          <div><dt>Giá VNĐ</dt><dd>${escapeHtml(priceLabel)}</dd></div>
          <div><dt>Tình trạng</dt><dd>${status}</dd></div>
        </dl>
        <div class="seo-contact">
          <a class="button button-primary" href="${escapeHtml(ZALO_LINK)}">${status === 'Tạm hết' ? 'Báo tôi khi có hàng qua Zalo' : 'Liên hệ Zalo'}</a>
          <a class="button button-outline" href="${escapeHtml(TELEGRAM_LINK)}">Telegram</a>
          <a class="button button-outline" href="${escapeHtml(order && status !== 'Tạm hết' ? order : support)}">${status === 'Tạm hết' ? 'Hỗ trợ / Bảo hành' : 'Biểu mẫu đặt hàng'}</a>
        </div>
      </div>
    </div>
    <section class="seo-description"><h2>Mô tả sản phẩm</h2>${note.split(/\n+/).map((line) => `<p>${escapeHtml(line.replace(/^\s*(?:#+|\*+)\s+/, '').replace(/\*\*/g, ''))}</p>`).join('\n')}</section>`;
  return {
    title: headTitle,
    description: metaSummary(description || title + '.', `Xem giá, tình trạng và cách đặt ${excerpt(title, 55)} tại Patrick Tech Store. Liên hệ qua Zalo hoặc Telegram để hỏi về bàn giao và hỗ trợ sau mua.`),
    type: 'product', image,
    body: landing(route, headTitle, body),
    schema: [
      {
        '@type': 'Product', '@id': STORE_URL + route + '#product', url: STORE_URL + route, name: title,
        sku: product.id, image, description: note, category: category.vi,
        offers: {
          '@type': 'Offer', url: STORE_URL + route, price: price ?? undefined, priceCurrency: 'VND',
          availability: availability && `${schemaUrl}/${availability}`,
          seller: { '@id': organizationId },
        },
      },
      breadcrumbs(trail),
    ],
  };
}

function categoryPage(category, products) {
  const route = categoryPath(category);
  const title = category.vi + ' | ' + name;
  const trail = [['Trang chủ', '/'], [category.vi, route]];
  return {
    title, description: metaSummary(category.intro, ''), type: 'website',
    body: landing(route, title, `${breadcrumbHtml(trail)}<h1>${escapeHtml(category.vi)}</h1>
      <p class="seo-intro">${escapeHtml(category.intro)}</p>${listProducts(products)}`),
    schema: [breadcrumbs(trail)],
  };
}

function fixedLanding(route, content) {
  const meta = pages[route];
  return landing(route, meta.title, content);
}

function headHtml(route, meta, env) {
  const url = STORE_URL + route;
  const image = meta.image || socialImage;
  const schema = JSON.stringify({ '@context': schemaUrl, '@graph': [organization, ...(meta.schema ?? [])] }).replace(/</g, '\\u003c');
  const tags = [
    `<title>${escapeHtml(meta.title)}</title>`,
    `<meta name="description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metaSummary(meta.description, ''))}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:type" content="${meta.type}" />`,
    '<meta property="og:locale" content="vi_VN" />',
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
  ];
  if (image === socialImage) tags.push('<meta property="og:image:width" content="1200" />', '<meta property="og:image:height" content="630" />');
  for (const [name, value] of [
    ['google-site-verification', env.VITE_GOOGLE_SITE_VERIFICATION], ['msvalidate.01', env.VITE_BING_SITE_VERIFICATION],
  ]) {
    if (value?.trim()) tags.push(`<meta name="${name}" content="${escapeHtml(value.trim())}" />`);
  }
  tags.push(`<script type="application/ld+json">${schema}</script>`);
  return tags.join('\n    ');
}

async function previousSlugs() {
  if (process.env.PAGES_REUSE_PRODUCT_SLUGS !== '1') return {};
  const url = STORE_URL + '/product-slugs.json?t=' + Date.now();
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (response.status === 404) return {};
  if (!response.ok) throw new Error('Cannot preserve published product slugs: HTTP ' + response.status);
  const slugs = await response.json();
  if (!slugs || typeof slugs !== 'object' || Array.isArray(slugs)) throw new Error('Invalid published product slug map');
  return slugs;
}

export async function writeStoreSeo(root, template, env = {}) {
  const catalogFile = resolve(root, 'catalog.json');
  const catalog = JSON.parse(await readFile(process.env.CATALOG_INPUT || catalogFile, 'utf8'));
  const slugs = Object.assign(Object.create(null), await previousSlugs());
  const indexed = selectSeoProducts(catalog.products);
  for (const product of catalog.products) {
    if (product.catalogCategory === 'social') delete slugs[product.id];
  }
  const products = indexed.map((product) => formatProduct(product, slugs));
  const byId = new Map(products.map(({ id, route }) => [id, route]));
  await writeFile(catalogFile, JSON.stringify({
    ...catalog,
    products: catalog.products.map((p) => ({ ...p, seoPath: byId.get(String(p.id)) ?? null })),
  }));

  const routes = new Map(Object.entries(pages));
  const categoryLinks = [];
  for (const category of Object.values(categories).filter((item) => item.slug)) {
    const items = products.filter((product) => product.category === category);
    if (!items.length) continue;
    routes.set(categoryPath(category), categoryPage(category, items));
    categoryLinks.push([category.vi, categoryPath(category)]);
  }
  for (const product of products) {
    if (routes.has(product.route)) throw new Error('Duplicate product URL: ' + product.route);
    routes.set(product.route, productPage(product, env));
  }

  routes.set('/', {
    ...pages['/'],
    body: `<section class="seo-landing"><h1>${name}</h1><p>${escapeHtml(pages['/'].description)}</p>
      <p>${categoryLinks.map(([label, url]) => `<a href="${url}">${escapeHtml(label)}</a>`).join(' · ')}</p>
      <h2 id="products">Danh sách sản phẩm</h2>${listProducts(products)}</section>`,
    schema: [website, {
      '@type': 'ItemList',
      itemListElement: products.map(({ route }, index) => ({ '@type': 'ListItem', position: index + 1, url: STORE_URL + route })),
    }],
  });
  const about = '/gioi-thieu/';
  routes.set(about, {
    ...pages[about],
    body: fixedLanding(about, `<h1>Giới thiệu Patrick Tech Store</h1>${brand}
      <p>Patrick Tech Store là cửa hàng của Patrick Tech Co. trong hệ sinh thái Patrick Tech Media. Patrick Tech Co. được Nguyễn Hoàng Phú (Patrick) sáng lập năm 2020.</p>
      <h2>Cách mua</h2><p>Chọn gói trong danh mục để xem giá VNĐ, thời hạn và hình thức bàn giao. Sau đó mở <a href="/ticket/">trang Đặt hàng / Bảo hành</a> hoặc liên hệ cửa hàng để xác nhận đơn và hướng dẫn thanh toán.</p>
      <h2>Hỗ trợ và bảo hành</h2><p>Điều kiện bảo hành phụ thuộc vào từng sản phẩm và thông tin đã xác nhận khi đặt hàng. Khi cần hỗ trợ, gửi tên sản phẩm, thông tin đơn và mô tả sự cố qua biểu mẫu bảo hành hoặc kênh liên hệ của cửa hàng.</p>
      <p><a href="${ZALO_LINK}">Zalo 0933 684 560</a> · <a href="${TELEGRAM_LINK}">Telegram @Patrick_Tech_Fullapp</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></p>`),
  });
  const faqRoute = '/cau-hoi-thuong-gap/';
  routes.set(faqRoute, {
    ...pages[faqRoute],
    body: fixedLanding(faqRoute, `<h1>Câu hỏi thường gặp</h1><div class="seo-faq">${faq.map(([question, answer]) =>
      `<section><h2>${escapeHtml(question)}</h2><p>${escapeHtml(answer)}</p></section>`
    ).join('\n')}</div><p><a href="/ticket/">Đặt hàng / Bảo hành</a> · <a href="${ZALO_LINK}">Zalo</a> · <a href="${TELEGRAM_LINK}">Telegram</a></p>`),
    schema: [{
      '@type': 'FAQPage',
      mainEntity: faq.map(([question, text]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text } })),
    }],
  });

  for (const [route, meta] of routes) {
    const dest = resolve(root, '.' + route + 'index.html');
    const html = template
      .replace(/<title>[^<]*<\/title>/, () => headHtml(route, meta, env))
      .replace('<div id="root"></div>', () => `<div id="root">${meta.body ? staticShell(meta.body, route === '/' ? 'home' : 'landing') : ''}</div>`);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, html);
  }

  for (const [file, route, title, description] of [
    ['404.html', '/404.html', 'Không tìm thấy trang | Patrick Tech Store', 'Trang bạn tìm không còn ở địa chỉ này. Mở Patrick Tech Store để xem sản phẩm, truy cập thư viện và liên hệ Zalo hoặc Telegram khi cần được hỗ trợ.'],
    ['quanly/index.html', '/quanly/', 'Quản lý cửa hàng | Patrick Tech Store', 'Trang đăng nhập quản lý của Patrick Tech Store dành cho người phụ trách nội dung cửa hàng, danh mục và các cấu hình hỗ trợ hoạt động bán tài nguyên số.'],
  ]) {
    const dest = resolve(root, file);
    const html = (await readFile(dest, 'utf8')).replace(/<title>[^<]*<\/title>/,
      () => '<meta name="color-scheme" content="light" />\n    ' + headHtml(route, { title, description, type: 'website' }, {}));
    await writeFile(dest, html);
  }

  const date = new Date(catalog.syncedAt).toISOString();
  const urls = Array.from(routes.keys(), (route) => `  <url><loc>${STORE_URL}${route}</loc><lastmod>${date}</lastmod></url>`);
  await writeFile(resolve(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', '',
  ].join('\n'));

  const llms = [
    '# ' + name, '', '> ' + pages['/'].description, '', BRAND_NOTE + ' · ' + MEDIA_URL, '',
    '## Trang chính',
    ...[['Trang chủ', '/'], ['Giới thiệu', about], ['Câu hỏi thường gặp', faqRoute],
      ['Thư viện tài liệu', '/courses/'], ['Đặt hàng / Bảo hành', '/ticket/']].map(([label, path]) => `- [${label}](${STORE_URL}${path})`),
    '', '## Danh mục', ...categoryLinks.map(([label, path]) => `- [${label}](${STORE_URL}${path})`), '',
    '## Liên hệ', `- [Zalo](${ZALO_LINK})`, `- [Telegram](${TELEGRAM_LINK})`,
    `- [Danh sách sản phẩm đầy đủ](${STORE_URL}/llms-full.txt)`, '',
  ].join('\n');
  await writeFile(resolve(root, 'llms.txt'), llms);
  await writeFile(resolve(root, 'llms-full.txt'), [
    llms, '## Sản phẩm', 'Tên | Giá VNĐ | Tình trạng | Link',
    ...products.map(({ title, priceLabel, status, route }) => `${title.replace(/[\n|]/g, ' ')} | ${priceLabel} | ${status} | ${STORE_URL}${route}`), '',
  ].join('\n'));
  await writeFile(resolve(root, 'product-slugs.json'), JSON.stringify(slugs));
  console.log(`Sitemap: ${routes.size} URLs; products: ${products.length}; social excluded: ${catalog.products.length - products.length}`);
}
```

### scripts/build-catalog.mjs

```javascript
// Fetch Zalo catalog products at build time and write a static catalog.json.
// GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
import { readFile, writeFile } from 'node:fs/promises';
import { getCatalogProducts } from '../api/_lib/zalo.js';
import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';

const OUT = process.argv[2] || new URL('../public/catalog.json', import.meta.url);

function duration(text) {
  const match = text.replace(/\*/g, '').split(/bảo hành/i)[0].match(/(\d+)\s*(ngày|tuần|tháng|năm)(?![\p{L}\p{N}])/iu);
  if (!match) return null;
  const amount = Number(match[1]);
  const unit = match[2].toLowerCase();
  const normalized = { ngày: `${amount}d`, tuần: `${amount * 7}d`, tháng: `${amount}m`, năm: `${amount * 12}m` };
  return { amount: normalized[unit], label: `${amount} ${unit}` };
}

function dollars(text) {
  return [...text.matchAll(/(?:US\$|\$)\s*(\d+(?:[.,]\d+)?)|(\d+(?:[.,]\d+)?)\s*(?:\$|USD\b)/gi)]
    .map((match) => Number((match[1] || match[2]).replace(',', '.')));
}

function warnCatalogDifferences(product) {
  const title = cleanCatalogText(product.title);
  const lines = cleanCatalogText(product.description).split('\n').map((line) => line.trim()).filter(Boolean);
  const prefix = `[${product.id}] ${title}`;
  const expected = duration(title);
  const seen = new Set();
  if (expected) {
    const candidates = lines.filter((line) => /^\W{0,8}Thời hạn(?: sử dụng)?\s*(?:\*+)?\s*:?/iu.test(line));
    const lead = lines[0];
    if (lead && lead === lead.toUpperCase() && /\p{Lu}/u.test(lead)) candidates.unshift(lead);
    for (const line of candidates) {
      const actual = duration(line);
      if (actual && actual.amount !== expected.amount && !seen.has(actual.amount)) {
        seen.add(actual.amount);
        console.warn(`Cảnh báo thời hạn ${prefix} | ${expected.label} ≠ ${actual.label} | ${line}`);
      }
    }
  }
  const titleDollars = dollars(title);
  const descriptionDollars = lines.flatMap(dollars);
  if (titleDollars.length === 1 && descriptionDollars.length && !descriptionDollars.includes(titleDollars[0])) {
    const evidence = lines.find((line) => dollars(line).length);
    console.warn(`Cảnh báo USD ${prefix} | ${titleDollars[0]} USD ≠ ${[...new Set(descriptionDollars)].join('/')} USD | ${evidence}`);
  }
  if (/bảo hành\s+\d+\s+ngày/iu.test(title)) {
    const mismatch = lines.find((line) => /bảo hành\s+full/iu.test(line));
    if (mismatch) console.warn(`Cảnh báo bảo hành ${prefix} | ${mismatch}`);
  }
}

try {
  const data = await getCatalogProducts();
  if (data.errors.length) {
    throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
  }
  const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
  const products = data.products.map((product) => {
    warnCatalogDifferences(product);
    const override = overrides[product.id];
    return cleanCatalogProduct({
      ...product,
      title: override?.title ?? product.title,
      description: override?.description ?? product.description,
    });
  });
  const payload = {
    source: data.source,
    catalogName: data.catalogName,
    catalogs: data.catalogs,
    errors: data.errors,
    total: data.total,
    syncedAt: data.syncedAt,
    products,
  };
  await writeFile(OUT, JSON.stringify(payload), 'utf8');
  console.log(`catalog.json written: ${payload.total} products, ${payload.errors.length} catalog errors`);
} catch (error) {
  // Keep the last successful GitHub Pages deployment when Zalo is unavailable.
  console.error('catalog build failed:', error?.message || error);
  process.exitCode = 1;
}
```

### src/catalog-text.js

```javascript
import { decodeHTMLStrict } from 'entities';

export function cleanCatalogText(value) {
  return typeof value === 'string' ? decodeHTMLStrict(value)
    .replace(/\r\n?/g, '\n')
    .replace(/[^\S\n]+/g, ' ')
    .replace(/,(?: *,)+/g, ',')
    .replace(/\](?=[\p{L}\p{N}])/gu, '] ')
    .replace(/\bWebsibe\b/gi, 'Website')
    .replace(/\bAntigrafity\b/gi, 'Antigravity')
    .replace(/\b1 months\b/gi, '1 month')
    .trim() : '';
}

export function isOutOfStock(priceText) {
  return /^(?:hết(?: hàng)?|tạm hết(?: hàng)?|tạm ngưng)[.!]?$/iu.test(cleanCatalogText(priceText));
}

export function cleanCatalogProduct(product) {
  const priceText = cleanCatalogText(product.priceText);
  const description = cleanCatalogText(product.description)
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/p>/gi, '\n\n')
    .replace(/<\/?[a-z][\w-]*(?:\s[^<>]*)?\/?>/gi, ' ')
    .split('\n')
    .map((line) => line.trim())
    .filter((line) => !isOutOfStock(priceText) || !/^(?:[✅✔✓*•\-]\s*)*Tình trạng\s*:\s*Sẵn hàng[.!]?$/iu.test(line))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return { ...product, title: cleanCatalogText(product.title), description, priceText };
}
```

### src/store-metadata.js

```javascript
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
```

### dist/llms.txt

```text
# Patrick Tech Store

> Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram.

Một sản phẩm của Patrick Tech Co. · https://patricktechmedia.com

## Trang chính
- [Trang chủ](https://patricktechmedia.store/)
- [Giới thiệu](https://patricktechmedia.store/gioi-thieu/)
- [Câu hỏi thường gặp](https://patricktechmedia.store/cau-hoi-thuong-gap/)
- [Thư viện tài liệu](https://patricktechmedia.store/courses/)
- [Đặt hàng / Bảo hành](https://patricktechmedia.store/ticket/)

## Danh mục
- [Tài khoản Premium](https://patricktechmedia.store/danh-muc/tai-khoan-premium/)
- [API Key & AI](https://patricktechmedia.store/danh-muc/api-key-ai/)
- [Code, Tool & Phần mềm](https://patricktechmedia.store/danh-muc/code-tool-phan-mem/)

## Liên hệ
- [Zalo](https://zalo.me/0933684560)
- [Telegram](https://t.me/Patrick_Tech_Fullapp)
- [Danh sách sản phẩm đầy đủ](https://patricktechmedia.store/llms-full.txt)
```

### public/robots.txt

```text
# As a condition of accessing this website, you agree to abide by the following
# content signals:

# (a)  If a content-signal = yes, you may collect content for the corresponding
#      use.
# (b)  If a content-signal = no, you may not collect content for the
#      corresponding use.
# (c)  If the website operator does not include a content signal for a
#      corresponding use, the website operator neither grants nor restricts
#      permission via content signal with respect to the corresponding use.

# The content signals and their meanings are:

# search:   building a search index and providing search results (e.g., returning
#           hyperlinks and short excerpts from your website's contents). Search does not
#           include providing AI-generated search summaries.
# ai-input: inputting content into one or more AI models (e.g., retrieval
#           augmented generation, grounding, or other real-time taking of content for
#           generative AI search answers).
# ai-train: training or fine-tuning AI models.

# ANY RESTRICTIONS EXPRESSED VIA CONTENT SIGNALS ARE EXPRESS RESERVATIONS OF
# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT
# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.

Sitemap: https://patricktechmedia.store/sitemap.xml
```

### dist/sitemap.xml

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://patricktechmedia.store/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/courses/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/ticket/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/gioi-thieu/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/cau-hoi-thuong-gap/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/courses/guides/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/courses/patrick-tech/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/ticket/tinh-tien-hoan/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/quay-thuong/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/danh-muc/tai-khoan-premium/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/danh-muc/api-key-ai/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/danh-muc/code-tool-phan-mem/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-random-25k-credit-1-thang-bao-hanh-20-ngay-2d931c581d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-25k-credit-1-thang-bao-hanh-full-6f5b78b73b/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-0-credit-3-thang-bao-hanh-full-c9bf11f3e4/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-full-limit-rieng-0-credit-1-thang-bao-hanh-fu-3d157211c2/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-business-1-thang-khong-gia-han-bao-hanh-24h-431335410f/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-business-1-thang-khong-doi-team-bao-hanh-full-d4030e8699/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/dung-chung-chatgpt-plus-1-thang-bao-hanh-full-4e9ac23adb/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-plus-1-thang-chinh-chu-bao-hanh-full-3ae287ac8e/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-chatgpt-plus-1-thang-bao-hanh-full-56c7aaf009/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/fix-loi-khong-the-tham-gia-family-12-thang-google-aa9f0a7785/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-google-ai-pro-6-thang-chinh-chu-bao-hanh-full-5f3f3a097c/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-link-nang-goi-gemini-pro-3-thang-khong-bao-hanh-6ff7fc06d8/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-khong-bao-hanh-bfb5ad5c33/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-7-ngay-1e83816f84/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-full-8df8595fa9/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-slot-premium-4k-1-thang-bao-hanh-full-a3c7228717/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-netflix-extra-premium-1-thang-bao-hanh-full-8779468a7f/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-muse-ai-1-ty-token-kbh-50195f28d1/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-muse-ai-30-ty-token-kbh-ffeb6a63a7/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-capcut-pro-team-7-ngay-bao-hanh-full-7110834813/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-capcut-pro-team-30-ngay-bao-hanh-full-0d9ecd24a4/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-google-ai-pro-1-nam-bao-hanh-full-715cddb015/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-super-duolingo-1-nam-bao-hanh-full-449e28948d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-adobe-all-apps-7-ngay-bao-hanh-full-1b34d13b70/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-icloud-2tb-apple-music-3-thang-bao-hanh-full-1016c7976e/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-icloud-2tb-apple-music-12-thang-bao-hanh-full-98e8bec0eb/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-figma-pro-edu-1-nam-bao-hanh-full-675214a7ec/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-figma-pro-edu-1-nam-bao-hanh-full-162286eaf2/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-gamma-ultra-1-thang-bao-hanh-full-6a6358f092/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-hypic-vip-1-nam-bhf-0e875befeb/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-elsa-premium-1-nam-bao-hanh-full-5468eeca4e/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-elsa-premium-3-thang-bao-hanh-full-75b06b5fd1/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-elevenlabs-creator-1-thang-bao-hanh-full-9e1e4b389e/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-canva-pro-1-nam-bao-hanh-full-af3ad79a55/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-canva-edu-chinh-chu-1-nam-bao-hanh-full-0576785272/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-family-12-thang-bao-hanh-full-98254074a0/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-6-thang-bao-hanh-full-0eb59d2d8f/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-xinhtu-vip-1-thang-bao-hanh-full-9a116987a4/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-wink-vip-7-ngay-bao-hanh-full-f453559223/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-wink-vip-1-thang-bao-hanh-full-f4286d44bb/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-meitu-vip-7-ngay-bao-hanh-full-e5702140a8/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-meitu-vip-1-thang-bao-hanh-full-91bccd2f2d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-spotify-premium-1-nam-bao-hanh-full-ed8ca3084c/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-locket-gold-1-nam-bao-hanh-full-4ddcff95ba/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-perplexity-pro-1-thang-bao-hanh-full-co-the-gia-han-9ce78604a6/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/cap-rieng-notion-plus-edu-2-nam-bao-hanh-1-nam-750f3dcac8/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-notion-business-5-thang-bao-hanh-full-fb61358e51/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/chinh-chu-microsoft-365-premium-1-nam-bao-hanh-full-b827bf7064/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-kimi-deepseek-500m-token-7-ngay-70377e1460/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-kimi-deepseek-100m-token-4-ngay-9c28eabc02/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-kimi-deepseek-50m-token-2-ngay-cb7286f919/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-500-1-thang-bao-hanh-full-1dab7abc9b/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-200-1-thang-bao-hanh-full-12524d80e9/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-100-1-thang-bao-hanh-full-f3432da09d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-50-1-thang-bao-hanh-full-026eae5af9/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-20-1-thang-bao-hanh-full-4303740e20/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-claude-kiro-10-1-thang-bao-hanh-full-b865b3351c/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/key-elevenlabs-1m-credit-1-thang-bao-hanh-full-ee90ceb66d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/key-elevenlabs-300k-credit-1-thang-bao-hanh-full-9697ad70a1/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-500-1-thang-bao-hanh-full-15f8bf4d62/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-200-1-thang-bao-hanh-full-f41a0b6ec1/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-100-1-thang-bao-hanh-full-6201e5afc9/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-50-1-thang-bao-hanh-full-a51766b8c9/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-20-1-thang-bao-hanh-full-f424e5486f/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/api-codex-10-1-thang-bao-hanh-full-2b464ba126/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/website-full-deploy-tron-goi-dua-len-internet-6dc977df89/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/website-tron-goi-thiet-ke-backend-1a30c0cd1d/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/thiet-ke-website-mau-57532c5538/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
  <url><loc>https://patricktechmedia.store/san-pham/thiet-ke-website-theo-yeu-cau-5c2bede4b0/</loc><lastmod>2026-12-21T19:39:00.695Z</lastmod></url>
</urlset>
```

### HTML tĩnh của https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <meta name="color-scheme" content="light" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>[Đặt Trước][Chính chủ] Google AI… | Patrick Tech Store</title>
    <meta name="description" content="[Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full Cần đặt trước vì bảo hành full tránh chuyện người dùng trước ảnh hưởng người dùng sau. Thanh…" />
    <link rel="canonical" href="https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/" />
    <meta property="og:title" content="[Đặt Trước][Chính chủ] Google AI… | Patrick Tech Store" />
    <meta property="og:description" content="[Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full Cần đặt trước vì bảo hành full tránh chuyện người dùng trước ảnh hưởng người dùng sau. Thanh…" />
    <meta property="og:url" content="https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/" />
    <meta property="og:type" content="product" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://f1-zpprd.zdn.vn/6632915913684657455/dca78b2eca924acc1383.jpg" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://patricktechmedia.store/#organization","name":"Patrick Tech Store","alternateName":["Patrick Tech","Patrick Tech Co."],"url":"https://patricktechmedia.store/","logo":"https://patricktechmedia.store/brand/logo-512.png","founder":{"@type":"Person","name":"Nguyễn Hoàng Phú"},"foundingDate":"2020","contactPoint":[{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://zalo.me/0933684560"},{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://t.me/Patrick_Tech_Fullapp"}],"sameAs":["https://patricktechmedia.com","https://zalo.me/0933684560","https://t.me/Patrick_Tech_Fullapp"]},{"@type":"Product","@id":"https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/#product","url":"https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/","name":"[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3358199","image":"https://f1-zpprd.zdn.vn/6632915913684657455/dca78b2eca924acc1383.jpg","description":"[Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full\n\nCần đặt trước vì bảo hành full tránh chuyện người dùng trước ảnh hưởng người dùng sau. Thanh toán trước tránh đơn bị huỷ khi chưa có hàng\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 1 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.\nDùng chung 25k credit tạo video Flow Veo cả fam","category":"Tài khoản Premium","offers":{"@type":"Offer","url":"https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/","price":595000,"priceCurrency":"VND","availability":"https://schema.org/InStock","seller":{"@id":"https://patricktechmedia.store/#organization"}}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Trang chủ","item":"https://patricktechmedia.store/"},{"@type":"ListItem","position":2,"name":"Tài khoản Premium","item":"https://patricktechmedia.store/danh-muc/tai-khoan-premium/"},{"@type":"ListItem","position":3,"name":"[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full","item":"https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/"}]}]}</script>
    <script type="module" crossorigin src="/assets/index-Drh8RpTM.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-CsqTtPK2.css">
  </head>
```

```html
<body>
    <div id="root"><div class="static-store-shell">
    <header class="site-header"><div class="nav-wrap">
      <a class="logo" href="/"><img src="/brand/logo-512.png" width="34" height="34" alt="" /><span>Patrick Tech Store</span></a>
      <a class="ticket-header-button" href="/ticket/">Đặt hàng / Bảo hành</a>
    </div></header>
    <main><article class="seo-landing" data-store-landing="/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/" data-store-title="[Đặt Trước][Chính chủ] Google AI… | Patrick Tech Store"><nav class="seo-breadcrumb" aria-label="Đường dẫn"><ol><li><a href="/">Trang chủ</a></li><li><a href="/danh-muc/tai-khoan-premium/">Tài khoản Premium</a></li><li aria-current="page">[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full</li></ol></nav>
    <div class="seo-product-detail">
      <img src="https://f1-zpprd.zdn.vn/6632915913684657455/dca78b2eca924acc1383.jpg" alt="[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full" width="420" height="420" />
      <div>
        <p class="section-kicker">Tài khoản Premium</p>
        <h1>[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full</h1>
        <dl class="seo-product-facts">
          <div><dt>Giá VNĐ</dt><dd>595.000 ₫</dd></div>
          <div><dt>Tình trạng</dt><dd>Còn hàng</dd></div>
        </dl>
        <div class="seo-contact">
          <a class="button button-primary" href="https://zalo.me/0933684560">Liên hệ Zalo</a>
          <a class="button button-outline" href="https://t.me/Patrick_Tech_Fullapp">Telegram</a>
          <a class="button button-outline" href="https://docs.google.com/forms/d/e/1FAIpQLSexkV8-HkE0Fk-04PFk2WcTcF2d3uoomDggF51XUL3WmWDUVg/viewform?entry.2089183452=%5B%C4%90%E1%BA%B7t+Tr%C6%B0%E1%BB%9Bc%5D%5BCh%C3%ADnh+ch%E1%BB%A7%5D+Google+AI+Ultra+20X%2C+0+Credit%2C+1+th%C3%A1ng%2C+B%E1%BA%A3o+H%C3%A0nh+Full">Biểu mẫu đặt hàng</a>
        </div>
      </div>
    </div>
    <section class="seo-description"><h2>Mô tả sản phẩm</h2><p>[Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full</p>
<p>Cần đặt trước vì bảo hành full tránh chuyện người dùng trước ảnh hưởng người dùng sau. Thanh toán trước tránh đơn bị huỷ khi chưa có hàng</p>
<p>✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.</p>
<p>Tình trạng: Sẵn hàng</p>
<p>Thông tin gói</p>
<p>Thêm vào Gemini Ultra X20 Family.</p>
<p>Thời hạn 1 tháng.</p>
<p>Sử dụng trên Gmail chính chủ của khách.</p>
<p>Không đổi email, không mất dữ liệu.</p>
<p>Không có quyền Family Manager.</p>
<p>Quyền lợi nổi bật</p>
<p>☁️ Quota Antigravity dùng chung cả fam.</p>
<p>🤖 Gemini Ultra X20.</p>
<p>Dùng chung 25k credit tạo video Flow Veo cả fam</p></section></article></main>
    <footer class="seo-static-footer"><p>Một sản phẩm của Patrick Tech Co. · <a href="https://patricktechmedia.com">patricktechmedia.com</a></p><a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
  </div></div>

  </body>
```

### HTML tĩnh của https://patricktechmedia.store/danh-muc/tai-khoan-premium/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <meta name="color-scheme" content="light" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>Tài khoản Premium | Patrick Tech Store</title>
    <meta name="description" content="Danh mục này tập hợp các gói tài khoản Premium cho công việc, học tập và giải trí. Hãy mở trang sản phẩm để xem thời hạn, hình thức bàn giao và điều kiện bảo…" />
    <link rel="canonical" href="https://patricktechmedia.store/danh-muc/tai-khoan-premium/" />
    <meta property="og:title" content="Tài khoản Premium | Patrick Tech Store" />
    <meta property="og:description" content="Danh mục này tập hợp các gói tài khoản Premium cho công việc, học tập và giải trí. Hãy mở trang sản phẩm để xem thời hạn, hình thức bàn giao và điều kiện bảo…" />
    <meta property="og:url" content="https://patricktechmedia.store/danh-muc/tai-khoan-premium/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://patricktechmedia.store/store-social.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://patricktechmedia.store/#organization","name":"Patrick Tech Store","alternateName":["Patrick Tech","Patrick Tech Co."],"url":"https://patricktechmedia.store/","logo":"https://patricktechmedia.store/brand/logo-512.png","founder":{"@type":"Person","name":"Nguyễn Hoàng Phú"},"foundingDate":"2020","contactPoint":[{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://zalo.me/0933684560"},{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://t.me/Patrick_Tech_Fullapp"}],"sameAs":["https://patricktechmedia.com","https://zalo.me/0933684560","https://t.me/Patrick_Tech_Fullapp"]},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Trang chủ","item":"https://patricktechmedia.store/"},{"@type":"ListItem","position":2,"name":"Tài khoản Premium","item":"https://patricktechmedia.store/danh-muc/tai-khoan-premium/"}]}]}</script>
    <script type="module" crossorigin src="/assets/index-Drh8RpTM.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-CsqTtPK2.css">
  </head>
```

```html
<body>
    <div id="root"><div class="static-store-shell">
    <header class="site-header"><div class="nav-wrap">
      <a class="logo" href="/"><img src="/brand/logo-512.png" width="34" height="34" alt="" /><span>Patrick Tech Store</span></a>
      <a class="ticket-header-button" href="/ticket/">Đặt hàng / Bảo hành</a>
    </div></header>
    <main><article class="seo-landing" data-store-landing="/danh-muc/tai-khoan-premium/" data-store-title="Tài khoản Premium | Patrick Tech Store"><nav class="seo-breadcrumb" aria-label="Đường dẫn"><ol><li><a href="/">Trang chủ</a></li><li aria-current="page">Tài khoản Premium</li></ol></nav><h1>Tài khoản Premium</h1>
      <p class="seo-intro">Danh mục này tập hợp các gói tài khoản Premium cho công việc, học tập và giải trí. Hãy mở trang sản phẩm để xem thời hạn, hình thức bàn giao và điều kiện bảo hành của từng gói. Một số gói nâng cấp trên tài khoản của bạn, một số cấp tài khoản riêng hoặc dùng chung. Nếu bạn đang dùng tài khoản có dữ liệu cần giữ, hãy hỏi Patrick Tech về khả năng giữ lại cài đặt trước khi đặt hàng. Giá niêm yết bằng VNĐ. Bạn có thể dùng Zalo hoặc Telegram để xác nhận tình trạng trước khi thanh toán.</p><ul class="seo-products"><li><a href="/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/">[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full</a><span>595.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-random-25k-credit-1-thang-bao-hanh-20-ngay-2d931c581d/">[Chính chủ] Google AI Ultra 20X, random 25k Credit, 1 tháng, Bảo Hành 20 ngày</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-25k-credit-1-thang-bao-hanh-full-6f5b78b73b/">[Chính chủ] Google AI Ultra 20X, 25k Credit, 1 tháng, Bảo hành full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-0-credit-3-thang-bao-hanh-full-c9bf11f3e4/">[Chính chủ] Google AI Ultra 20X, 0 Credit, 3 tháng, Bảo Hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-full-limit-rieng-0-credit-1-thang-bao-hanh-fu-3d157211c2/">[Chính chủ] Google AI Ultra 20X full limit riêng, 0 Credit, 1 tháng, Bảo Hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-business-1-thang-khong-gia-han-bao-hanh-24h-431335410f/">[Chính Chủ] ChatGPT Business 1 Tháng (không gia hạn) -bảo hành 24h</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-business-1-thang-khong-doi-team-bao-hanh-full-d4030e8699/">[Chính Chủ] ChatGPT Business 1 Tháng (không đổi team) - Bảo Hành Full</a><span>459.000 ₫</span></li>
<li><a href="/san-pham/dung-chung-chatgpt-plus-1-thang-bao-hanh-full-4e9ac23adb/">[Dùng Chung] ChatGPT Plus 1 Tháng - Bảo Hành Full</a><span>90.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-plus-1-thang-chinh-chu-bao-hanh-full-3ae287ac8e/">[Chính Chủ] ChatGPT Plus 1 Tháng Chính Chủ - Bảo Hành Full</a><span>470.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-chatgpt-plus-1-thang-bao-hanh-full-56c7aaf009/">[Cấp Riêng] ChatGPT Plus 1 Tháng - Bảo Hành Full</a><span>297.000 ₫</span></li>
<li><a href="/san-pham/fix-loi-khong-the-tham-gia-family-12-thang-google-aa9f0a7785/">Fix lỗi không thể tham gia family 12 tháng Google</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-pro-6-thang-chinh-chu-bao-hanh-full-5f3f3a097c/">[Chính Chủ] Google AI Pro 6 Tháng Chính Chủ - Bảo Hành Full</a><span>476.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-link-nang-goi-gemini-pro-3-thang-khong-bao-hanh-6ff7fc06d8/">[Chính Chủ] Link nâng gói Gemini Pro 3 tháng, không bảo hành</a><span>94.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-khong-bao-hanh-bfb5ad5c33/">[Chính Chủ] Claude Pro, 1 tháng, không bảo hành</a><span>330.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-7-ngay-1e83816f84/">[Chính Chủ] Claude Pro, 1 tháng, Bảo hành 7 ngày</a><span>380.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-full-8df8595fa9/">[Chính Chủ] Claude Pro, 1 tháng, Bảo hành full</a><span>480.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-slot-premium-4k-1-thang-bao-hanh-full-a3c7228717/">[Cấp riêng] Slot Premium 4K, 1 tháng, bảo hành full</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-netflix-extra-premium-1-thang-bao-hanh-full-8779468a7f/">[Cấp riêng] Netflix Extra Premium, 1 tháng, bảo hành full</a><span>95.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-muse-ai-1-ty-token-kbh-50195f28d1/">[Cấp Riêng] Muse AI 1 tỷ Token, KBH</a><span>17.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-muse-ai-30-ty-token-kbh-ffeb6a63a7/">[Cấp Riêng] Muse AI 30 tỷ Token, KBH</a><span>75.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-capcut-pro-team-7-ngay-bao-hanh-full-7110834813/">[Cấp Riêng] CapCut Pro Team 7 Ngày - Bảo Hành Full</a><span>10.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-capcut-pro-team-30-ngay-bao-hanh-full-0d9ecd24a4/">[Cấp Riêng] CapCut Pro Team 30 Ngày - Bảo Hành Full</a><span>65.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-google-ai-pro-1-nam-bao-hanh-full-715cddb015/">[Chính chủ] YouTube Premium + Google AI Pro 1 năm, bảo hành full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-super-duolingo-1-nam-bao-hanh-full-449e28948d/">[Chính Chủ] Super Duolingo 1 Năm - Bảo Hành Full</a><span>288.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-adobe-all-apps-7-ngay-bao-hanh-full-1b34d13b70/">[Cấp Riêng] Adobe All Apps 7 ngày, Bảo hành Full</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-icloud-2tb-apple-music-3-thang-bao-hanh-full-1016c7976e/">[Chính Chủ] iCloud+ 2TB + Apple Music 3 Tháng – Bảo Hành Full</a><span>287.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-icloud-2tb-apple-music-12-thang-bao-hanh-full-98e8bec0eb/">[Chính Chủ] iCloud+ 2TB + Apple Music 12 Tháng – Bảo Hành Full</a><span>1.122.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-figma-pro-edu-1-nam-bao-hanh-full-675214a7ec/">[Chính chủ] Figma Pro Edu 1 năm, Bảo hành Full</a><span>150.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-figma-pro-edu-1-nam-bao-hanh-full-162286eaf2/">[Cấp Riêng] Figma Pro Edu 1 năm, Bảo hành Full</a><span>120.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-gamma-ultra-1-thang-bao-hanh-full-6a6358f092/">[Chính Chủ] Gamma Ultra 1 tháng, Bảo hành full</a><span>1.190.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-hypic-vip-1-nam-bhf-0e875befeb/">[Cấp Riêng] Hypic Vip 1 năm, BHF</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-elsa-premium-1-nam-bao-hanh-full-5468eeca4e/">[Chính Chủ] Elsa Premium 1 năm, Bảo hành full</a><span>1.020.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-elsa-premium-3-thang-bao-hanh-full-75b06b5fd1/">[Chính Chủ] Elsa Premium 3 tháng, Bảo Hành Full</a><span>476.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-elevenlabs-creator-1-thang-bao-hanh-full-9e1e4b389e/">[Cấp Riêng] ElevenLabs Creator 1 tháng, bảo hành full</a><span>378.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-canva-pro-1-nam-bao-hanh-full-af3ad79a55/">[Chính Chủ] Canva Pro 1 Năm - Bảo Hành Full</a><span>85.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-canva-edu-chinh-chu-1-nam-bao-hanh-full-0576785272/">[Chính Chủ] Canva Edu chính chủ 1 năm, bảo hành full</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-family-12-thang-bao-hanh-full-98254074a0/">[Chính Chủ] YouTube Premium Family 12 Tháng - Bảo Hành Full</a><span>510.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-6-thang-bao-hanh-full-0eb59d2d8f/">[Chính Chủ] Youtube Premium 6 tháng, bảo hành full</a><span>350.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-xinhtu-vip-1-thang-bao-hanh-full-9a116987a4/">[Cấp Riêng] Xinhtu Vip 1 tháng, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-wink-vip-7-ngay-bao-hanh-full-f453559223/">[Cấp Riêng] Wink Vip+ 7 ngày, bảo hành full</a><span>27.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-wink-vip-1-thang-bao-hanh-full-f4286d44bb/">[Cấp Riêng] Wink Vip 1 tháng, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-meitu-vip-7-ngay-bao-hanh-full-e5702140a8/">[Cấp Riêng] Meitu Vip 7 ngày, bảo hành full</a><span>43.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-meitu-vip-1-thang-bao-hanh-full-91bccd2f2d/">[Cấp Riêng] Meitu Vip+ 1 tháng, Bảo hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-spotify-premium-1-nam-bao-hanh-full-ed8ca3084c/">[Chính Chủ] Spotify Premium 1 năm, bảo hành full</a><span>340.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-locket-gold-1-nam-bao-hanh-full-4ddcff95ba/">[Chính Chủ] Locket Gold 1 năm, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-perplexity-pro-1-thang-bao-hanh-full-co-the-gia-han-9ce78604a6/">[Cấp Riêng] Perplexity Pro 1 tháng, bảo hành full, có thể gia hạn</a><span>205.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-notion-plus-edu-2-nam-bao-hanh-1-nam-750f3dcac8/">[Cấp Riêng] Notion Plus Edu 2 Năm - Bảo Hành 1 năm</a><span>180.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-notion-business-5-thang-bao-hanh-full-fb61358e51/">[Chính Chủ] Notion Business 5 Tháng - Bảo Hành Full</a><span>250.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-microsoft-365-premium-1-nam-bao-hanh-full-b827bf7064/">[Chính Chủ] Microsoft 365 Premium 1 Năm - Bảo Hành Full</a><span>Liên hệ báo giá</span></li></ul></article></main>
    <footer class="seo-static-footer"><p>Một sản phẩm của Patrick Tech Co. · <a href="https://patricktechmedia.com">patricktechmedia.com</a></p><a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
  </div></div>

  </body>
```

### HTML tĩnh của https://patricktechmedia.store/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <meta name="color-scheme" content="light" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
    <title>Tài khoản Premium và tài nguyên số | Patrick Tech Store</title>
    <meta name="description" content="Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram." />
    <link rel="canonical" href="https://patricktechmedia.store/" />
    <meta property="og:title" content="Tài khoản Premium và tài nguyên số | Patrick Tech Store" />
    <meta property="og:description" content="Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram." />
    <meta property="og:url" content="https://patricktechmedia.store/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://patricktechmedia.store/store-social.png" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://patricktechmedia.store/#organization","name":"Patrick Tech Store","alternateName":["Patrick Tech","Patrick Tech Co."],"url":"https://patricktechmedia.store/","logo":"https://patricktechmedia.store/brand/logo-512.png","founder":{"@type":"Person","name":"Nguyễn Hoàng Phú"},"foundingDate":"2020","contactPoint":[{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://zalo.me/0933684560"},{"@type":"ContactPoint","contactType":"customer support","telephone":"+84933684560","availableLanguage":"vi","url":"https://t.me/Patrick_Tech_Fullapp"}],"sameAs":["https://patricktechmedia.com","https://zalo.me/0933684560","https://t.me/Patrick_Tech_Fullapp"]},{"@type":"WebSite","@id":"https://patricktechmedia.store/#website","name":"Patrick Tech Store","url":"https://patricktechmedia.store/","publisher":{"@id":"https://patricktechmedia.store/#organization"},"inLanguage":"vi","potentialAction":{"@type":"SearchAction","target":{"@type":"EntryPoint","urlTemplate":"https://patricktechmedia.store/?q={search_term_string}"},"query-input":"required name=search_term_string"}},{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"url":"https://patricktechmedia.store/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/"},{"@type":"ListItem","position":2,"url":"https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-random-25k-credit-1-thang-bao-hanh-20-ngay-2d931c581d/"},{"@type":"ListItem","position":3,"url":"https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-25k-credit-1-thang-bao-hanh-full-6f5b78b73b/"},{"@type":"ListItem","position":4,"url":"https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-0-credit-3-thang-bao-hanh-full-c9bf11f3e4/"},{"@type":"ListItem","position":5,"url":"https://patricktechmedia.store/san-pham/chinh-chu-google-ai-ultra-20x-full-limit-rieng-0-credit-1-thang-bao-hanh-fu-3d157211c2/"},{"@type":"ListItem","position":6,"url":"https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-business-1-thang-khong-gia-han-bao-hanh-24h-431335410f/"},{"@type":"ListItem","position":7,"url":"https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-business-1-thang-khong-doi-team-bao-hanh-full-d4030e8699/"},{"@type":"ListItem","position":8,"url":"https://patricktechmedia.store/san-pham/dung-chung-chatgpt-plus-1-thang-bao-hanh-full-4e9ac23adb/"},{"@type":"ListItem","position":9,"url":"https://patricktechmedia.store/san-pham/chinh-chu-chatgpt-plus-1-thang-chinh-chu-bao-hanh-full-3ae287ac8e/"},{"@type":"ListItem","position":10,"url":"https://patricktechmedia.store/san-pham/cap-rieng-chatgpt-plus-1-thang-bao-hanh-full-56c7aaf009/"},{"@type":"ListItem","position":11,"url":"https://patricktechmedia.store/san-pham/fix-loi-khong-the-tham-gia-family-12-thang-google-aa9f0a7785/"},{"@type":"ListItem","position":12,"url":"https://patricktechmedia.store/san-pham/chinh-chu-google-ai-pro-6-thang-chinh-chu-bao-hanh-full-5f3f3a097c/"},{"@type":"ListItem","position":13,"url":"https://patricktechmedia.store/san-pham/chinh-chu-link-nang-goi-gemini-pro-3-thang-khong-bao-hanh-6ff7fc06d8/"},{"@type":"ListItem","position":14,"url":"https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-khong-bao-hanh-bfb5ad5c33/"},{"@type":"ListItem","position":15,"url":"https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-7-ngay-1e83816f84/"},{"@type":"ListItem","position":16,"url":"https://patricktechmedia.store/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-full-8df8595fa9/"},{"@type":"ListItem","position":17,"url":"https://patricktechmedia.store/san-pham/cap-rieng-slot-premium-4k-1-thang-bao-hanh-full-a3c7228717/"},{"@type":"ListItem","position":18,"url":"https://patricktechmedia.store/san-pham/cap-rieng-netflix-extra-premium-1-thang-bao-hanh-full-8779468a7f/"},{"@type":"ListItem","position":19,"url":"https://patricktechmedia.store/san-pham/cap-rieng-muse-ai-1-ty-token-kbh-50195f28d1/"},{"@type":"ListItem","position":20,"url":"https://patricktechmedia.store/san-pham/cap-rieng-muse-ai-30-ty-token-kbh-ffeb6a63a7/"},{"@type":"ListItem","position":21,"url":"https://patricktechmedia.store/san-pham/cap-rieng-capcut-pro-team-7-ngay-bao-hanh-full-7110834813/"},{"@type":"ListItem","position":22,"url":"https://patricktechmedia.store/san-pham/cap-rieng-capcut-pro-team-30-ngay-bao-hanh-full-0d9ecd24a4/"},{"@type":"ListItem","position":23,"url":"https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-google-ai-pro-1-nam-bao-hanh-full-715cddb015/"},{"@type":"ListItem","position":24,"url":"https://patricktechmedia.store/san-pham/chinh-chu-super-duolingo-1-nam-bao-hanh-full-449e28948d/"},{"@type":"ListItem","position":25,"url":"https://patricktechmedia.store/san-pham/cap-rieng-adobe-all-apps-7-ngay-bao-hanh-full-1b34d13b70/"},{"@type":"ListItem","position":26,"url":"https://patricktechmedia.store/san-pham/chinh-chu-icloud-2tb-apple-music-3-thang-bao-hanh-full-1016c7976e/"},{"@type":"ListItem","position":27,"url":"https://patricktechmedia.store/san-pham/chinh-chu-icloud-2tb-apple-music-12-thang-bao-hanh-full-98e8bec0eb/"},{"@type":"ListItem","position":28,"url":"https://patricktechmedia.store/san-pham/chinh-chu-figma-pro-edu-1-nam-bao-hanh-full-675214a7ec/"},{"@type":"ListItem","position":29,"url":"https://patricktechmedia.store/san-pham/cap-rieng-figma-pro-edu-1-nam-bao-hanh-full-162286eaf2/"},{"@type":"ListItem","position":30,"url":"https://patricktechmedia.store/san-pham/chinh-chu-gamma-ultra-1-thang-bao-hanh-full-6a6358f092/"},{"@type":"ListItem","position":31,"url":"https://patricktechmedia.store/san-pham/cap-rieng-hypic-vip-1-nam-bhf-0e875befeb/"},{"@type":"ListItem","position":32,"url":"https://patricktechmedia.store/san-pham/chinh-chu-elsa-premium-1-nam-bao-hanh-full-5468eeca4e/"},{"@type":"ListItem","position":33,"url":"https://patricktechmedia.store/san-pham/chinh-chu-elsa-premium-3-thang-bao-hanh-full-75b06b5fd1/"},{"@type":"ListItem","position":34,"url":"https://patricktechmedia.store/san-pham/cap-rieng-elevenlabs-creator-1-thang-bao-hanh-full-9e1e4b389e/"},{"@type":"ListItem","position":35,"url":"https://patricktechmedia.store/san-pham/chinh-chu-canva-pro-1-nam-bao-hanh-full-af3ad79a55/"},{"@type":"ListItem","position":36,"url":"https://patricktechmedia.store/san-pham/chinh-chu-canva-edu-chinh-chu-1-nam-bao-hanh-full-0576785272/"},{"@type":"ListItem","position":37,"url":"https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-family-12-thang-bao-hanh-full-98254074a0/"},{"@type":"ListItem","position":38,"url":"https://patricktechmedia.store/san-pham/chinh-chu-youtube-premium-6-thang-bao-hanh-full-0eb59d2d8f/"},{"@type":"ListItem","position":39,"url":"https://patricktechmedia.store/san-pham/cap-rieng-xinhtu-vip-1-thang-bao-hanh-full-9a116987a4/"},{"@type":"ListItem","position":40,"url":"https://patricktechmedia.store/san-pham/cap-rieng-wink-vip-7-ngay-bao-hanh-full-f453559223/"},{"@type":"ListItem","position":41,"url":"https://patricktechmedia.store/san-pham/cap-rieng-wink-vip-1-thang-bao-hanh-full-f4286d44bb/"},{"@type":"ListItem","position":42,"url":"https://patricktechmedia.store/san-pham/cap-rieng-meitu-vip-7-ngay-bao-hanh-full-e5702140a8/"},{"@type":"ListItem","position":43,"url":"https://patricktechmedia.store/san-pham/cap-rieng-meitu-vip-1-thang-bao-hanh-full-91bccd2f2d/"},{"@type":"ListItem","position":44,"url":"https://patricktechmedia.store/san-pham/chinh-chu-spotify-premium-1-nam-bao-hanh-full-ed8ca3084c/"},{"@type":"ListItem","position":45,"url":"https://patricktechmedia.store/san-pham/chinh-chu-locket-gold-1-nam-bao-hanh-full-4ddcff95ba/"},{"@type":"ListItem","position":46,"url":"https://patricktechmedia.store/san-pham/cap-rieng-perplexity-pro-1-thang-bao-hanh-full-co-the-gia-han-9ce78604a6/"},{"@type":"ListItem","position":47,"url":"https://patricktechmedia.store/san-pham/cap-rieng-notion-plus-edu-2-nam-bao-hanh-1-nam-750f3dcac8/"},{"@type":"ListItem","position":48,"url":"https://patricktechmedia.store/san-pham/chinh-chu-notion-business-5-thang-bao-hanh-full-fb61358e51/"},{"@type":"ListItem","position":49,"url":"https://patricktechmedia.store/san-pham/chinh-chu-microsoft-365-premium-1-nam-bao-hanh-full-b827bf7064/"},{"@type":"ListItem","position":50,"url":"https://patricktechmedia.store/san-pham/api-kimi-deepseek-500m-token-7-ngay-70377e1460/"},{"@type":"ListItem","position":51,"url":"https://patricktechmedia.store/san-pham/api-kimi-deepseek-100m-token-4-ngay-9c28eabc02/"},{"@type":"ListItem","position":52,"url":"https://patricktechmedia.store/san-pham/api-kimi-deepseek-50m-token-2-ngay-cb7286f919/"},{"@type":"ListItem","position":53,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-500-1-thang-bao-hanh-full-1dab7abc9b/"},{"@type":"ListItem","position":54,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-200-1-thang-bao-hanh-full-12524d80e9/"},{"@type":"ListItem","position":55,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-100-1-thang-bao-hanh-full-f3432da09d/"},{"@type":"ListItem","position":56,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-50-1-thang-bao-hanh-full-026eae5af9/"},{"@type":"ListItem","position":57,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-20-1-thang-bao-hanh-full-4303740e20/"},{"@type":"ListItem","position":58,"url":"https://patricktechmedia.store/san-pham/api-claude-kiro-10-1-thang-bao-hanh-full-b865b3351c/"},{"@type":"ListItem","position":59,"url":"https://patricktechmedia.store/san-pham/key-elevenlabs-1m-credit-1-thang-bao-hanh-full-ee90ceb66d/"},{"@type":"ListItem","position":60,"url":"https://patricktechmedia.store/san-pham/key-elevenlabs-300k-credit-1-thang-bao-hanh-full-9697ad70a1/"},{"@type":"ListItem","position":61,"url":"https://patricktechmedia.store/san-pham/api-codex-500-1-thang-bao-hanh-full-15f8bf4d62/"},{"@type":"ListItem","position":62,"url":"https://patricktechmedia.store/san-pham/api-codex-200-1-thang-bao-hanh-full-f41a0b6ec1/"},{"@type":"ListItem","position":63,"url":"https://patricktechmedia.store/san-pham/api-codex-100-1-thang-bao-hanh-full-6201e5afc9/"},{"@type":"ListItem","position":64,"url":"https://patricktechmedia.store/san-pham/api-codex-50-1-thang-bao-hanh-full-a51766b8c9/"},{"@type":"ListItem","position":65,"url":"https://patricktechmedia.store/san-pham/api-codex-20-1-thang-bao-hanh-full-f424e5486f/"},{"@type":"ListItem","position":66,"url":"https://patricktechmedia.store/san-pham/api-codex-10-1-thang-bao-hanh-full-2b464ba126/"},{"@type":"ListItem","position":67,"url":"https://patricktechmedia.store/san-pham/website-full-deploy-tron-goi-dua-len-internet-6dc977df89/"},{"@type":"ListItem","position":68,"url":"https://patricktechmedia.store/san-pham/website-tron-goi-thiet-ke-backend-1a30c0cd1d/"},{"@type":"ListItem","position":69,"url":"https://patricktechmedia.store/san-pham/thiet-ke-website-mau-57532c5538/"},{"@type":"ListItem","position":70,"url":"https://patricktechmedia.store/san-pham/thiet-ke-website-theo-yeu-cau-5c2bede4b0/"}]}]}</script>
    <script type="module" crossorigin src="/assets/index-Drh8RpTM.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-CsqTtPK2.css">
  </head>
```

```html
<body>
    <div id="root"><div class="static-store-shell static-home">
    <header class="site-header"><div class="nav-wrap">
      <a class="logo" href="/"><img src="/brand/logo-512.png" width="34" height="34" alt="" /><span>Patrick Tech Store</span></a>
      <a class="ticket-header-button" href="/ticket/">Đặt hàng / Bảo hành</a>
    </div></header>
    <main><section class="seo-landing"><h1>Patrick Tech Store</h1><p>Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram.</p>
      <p><a href="/danh-muc/tai-khoan-premium/">Tài khoản Premium</a> · <a href="/danh-muc/api-key-ai/">API Key &amp; AI</a> · <a href="/danh-muc/code-tool-phan-mem/">Code, Tool &amp; Phần mềm</a></p>
      <h2 id="products">Danh sách sản phẩm</h2><ul class="seo-products"><li><a href="/san-pham/dat-truoc-chinh-chu-google-ai-ultra-20x-0-credit-1-thang-bao-hanh-full-85d15fed7b/">[Đặt Trước][Chính chủ] Google AI Ultra 20X, 0 Credit, 1 tháng, Bảo Hành Full</a><span>595.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-random-25k-credit-1-thang-bao-hanh-20-ngay-2d931c581d/">[Chính chủ] Google AI Ultra 20X, random 25k Credit, 1 tháng, Bảo Hành 20 ngày</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-25k-credit-1-thang-bao-hanh-full-6f5b78b73b/">[Chính chủ] Google AI Ultra 20X, 25k Credit, 1 tháng, Bảo hành full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-0-credit-3-thang-bao-hanh-full-c9bf11f3e4/">[Chính chủ] Google AI Ultra 20X, 0 Credit, 3 tháng, Bảo Hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-ultra-20x-full-limit-rieng-0-credit-1-thang-bao-hanh-fu-3d157211c2/">[Chính chủ] Google AI Ultra 20X full limit riêng, 0 Credit, 1 tháng, Bảo Hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-business-1-thang-khong-gia-han-bao-hanh-24h-431335410f/">[Chính Chủ] ChatGPT Business 1 Tháng (không gia hạn) -bảo hành 24h</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-business-1-thang-khong-doi-team-bao-hanh-full-d4030e8699/">[Chính Chủ] ChatGPT Business 1 Tháng (không đổi team) - Bảo Hành Full</a><span>459.000 ₫</span></li>
<li><a href="/san-pham/dung-chung-chatgpt-plus-1-thang-bao-hanh-full-4e9ac23adb/">[Dùng Chung] ChatGPT Plus 1 Tháng - Bảo Hành Full</a><span>90.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-chatgpt-plus-1-thang-chinh-chu-bao-hanh-full-3ae287ac8e/">[Chính Chủ] ChatGPT Plus 1 Tháng Chính Chủ - Bảo Hành Full</a><span>470.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-chatgpt-plus-1-thang-bao-hanh-full-56c7aaf009/">[Cấp Riêng] ChatGPT Plus 1 Tháng - Bảo Hành Full</a><span>297.000 ₫</span></li>
<li><a href="/san-pham/fix-loi-khong-the-tham-gia-family-12-thang-google-aa9f0a7785/">Fix lỗi không thể tham gia family 12 tháng Google</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-google-ai-pro-6-thang-chinh-chu-bao-hanh-full-5f3f3a097c/">[Chính Chủ] Google AI Pro 6 Tháng Chính Chủ - Bảo Hành Full</a><span>476.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-link-nang-goi-gemini-pro-3-thang-khong-bao-hanh-6ff7fc06d8/">[Chính Chủ] Link nâng gói Gemini Pro 3 tháng, không bảo hành</a><span>94.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-khong-bao-hanh-bfb5ad5c33/">[Chính Chủ] Claude Pro, 1 tháng, không bảo hành</a><span>330.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-7-ngay-1e83816f84/">[Chính Chủ] Claude Pro, 1 tháng, Bảo hành 7 ngày</a><span>380.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-claude-pro-1-thang-bao-hanh-full-8df8595fa9/">[Chính Chủ] Claude Pro, 1 tháng, Bảo hành full</a><span>480.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-slot-premium-4k-1-thang-bao-hanh-full-a3c7228717/">[Cấp riêng] Slot Premium 4K, 1 tháng, bảo hành full</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-netflix-extra-premium-1-thang-bao-hanh-full-8779468a7f/">[Cấp riêng] Netflix Extra Premium, 1 tháng, bảo hành full</a><span>95.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-muse-ai-1-ty-token-kbh-50195f28d1/">[Cấp Riêng] Muse AI 1 tỷ Token, KBH</a><span>17.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-muse-ai-30-ty-token-kbh-ffeb6a63a7/">[Cấp Riêng] Muse AI 30 tỷ Token, KBH</a><span>75.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-capcut-pro-team-7-ngay-bao-hanh-full-7110834813/">[Cấp Riêng] CapCut Pro Team 7 Ngày - Bảo Hành Full</a><span>10.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-capcut-pro-team-30-ngay-bao-hanh-full-0d9ecd24a4/">[Cấp Riêng] CapCut Pro Team 30 Ngày - Bảo Hành Full</a><span>65.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-google-ai-pro-1-nam-bao-hanh-full-715cddb015/">[Chính chủ] YouTube Premium + Google AI Pro 1 năm, bảo hành full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-super-duolingo-1-nam-bao-hanh-full-449e28948d/">[Chính Chủ] Super Duolingo 1 Năm - Bảo Hành Full</a><span>288.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-adobe-all-apps-7-ngay-bao-hanh-full-1b34d13b70/">[Cấp Riêng] Adobe All Apps 7 ngày, Bảo hành Full</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-icloud-2tb-apple-music-3-thang-bao-hanh-full-1016c7976e/">[Chính Chủ] iCloud+ 2TB + Apple Music 3 Tháng – Bảo Hành Full</a><span>287.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-icloud-2tb-apple-music-12-thang-bao-hanh-full-98e8bec0eb/">[Chính Chủ] iCloud+ 2TB + Apple Music 12 Tháng – Bảo Hành Full</a><span>1.122.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-figma-pro-edu-1-nam-bao-hanh-full-675214a7ec/">[Chính chủ] Figma Pro Edu 1 năm, Bảo hành Full</a><span>150.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-figma-pro-edu-1-nam-bao-hanh-full-162286eaf2/">[Cấp Riêng] Figma Pro Edu 1 năm, Bảo hành Full</a><span>120.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-gamma-ultra-1-thang-bao-hanh-full-6a6358f092/">[Chính Chủ] Gamma Ultra 1 tháng, Bảo hành full</a><span>1.190.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-hypic-vip-1-nam-bhf-0e875befeb/">[Cấp Riêng] Hypic Vip 1 năm, BHF</a><span>170.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-elsa-premium-1-nam-bao-hanh-full-5468eeca4e/">[Chính Chủ] Elsa Premium 1 năm, Bảo hành full</a><span>1.020.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-elsa-premium-3-thang-bao-hanh-full-75b06b5fd1/">[Chính Chủ] Elsa Premium 3 tháng, Bảo Hành Full</a><span>476.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-elevenlabs-creator-1-thang-bao-hanh-full-9e1e4b389e/">[Cấp Riêng] ElevenLabs Creator 1 tháng, bảo hành full</a><span>378.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-canva-pro-1-nam-bao-hanh-full-af3ad79a55/">[Chính Chủ] Canva Pro 1 Năm - Bảo Hành Full</a><span>85.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-canva-edu-chinh-chu-1-nam-bao-hanh-full-0576785272/">[Chính Chủ] Canva Edu chính chủ 1 năm, bảo hành full</a><span>45.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-family-12-thang-bao-hanh-full-98254074a0/">[Chính Chủ] YouTube Premium Family 12 Tháng - Bảo Hành Full</a><span>510.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-youtube-premium-6-thang-bao-hanh-full-0eb59d2d8f/">[Chính Chủ] Youtube Premium 6 tháng, bảo hành full</a><span>350.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-xinhtu-vip-1-thang-bao-hanh-full-9a116987a4/">[Cấp Riêng] Xinhtu Vip 1 tháng, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-wink-vip-7-ngay-bao-hanh-full-f453559223/">[Cấp Riêng] Wink Vip+ 7 ngày, bảo hành full</a><span>27.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-wink-vip-1-thang-bao-hanh-full-f4286d44bb/">[Cấp Riêng] Wink Vip 1 tháng, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-meitu-vip-7-ngay-bao-hanh-full-e5702140a8/">[Cấp Riêng] Meitu Vip 7 ngày, bảo hành full</a><span>43.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-meitu-vip-1-thang-bao-hanh-full-91bccd2f2d/">[Cấp Riêng] Meitu Vip+ 1 tháng, Bảo hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/chinh-chu-spotify-premium-1-nam-bao-hanh-full-ed8ca3084c/">[Chính Chủ] Spotify Premium 1 năm, bảo hành full</a><span>340.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-locket-gold-1-nam-bao-hanh-full-4ddcff95ba/">[Chính Chủ] Locket Gold 1 năm, bảo hành full</a><span>135.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-perplexity-pro-1-thang-bao-hanh-full-co-the-gia-han-9ce78604a6/">[Cấp Riêng] Perplexity Pro 1 tháng, bảo hành full, có thể gia hạn</a><span>205.000 ₫</span></li>
<li><a href="/san-pham/cap-rieng-notion-plus-edu-2-nam-bao-hanh-1-nam-750f3dcac8/">[Cấp Riêng] Notion Plus Edu 2 Năm - Bảo Hành 1 năm</a><span>180.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-notion-business-5-thang-bao-hanh-full-fb61358e51/">[Chính Chủ] Notion Business 5 Tháng - Bảo Hành Full</a><span>250.000 ₫</span></li>
<li><a href="/san-pham/chinh-chu-microsoft-365-premium-1-nam-bao-hanh-full-b827bf7064/">[Chính Chủ] Microsoft 365 Premium 1 Năm - Bảo Hành Full</a><span>Liên hệ báo giá</span></li>
<li><a href="/san-pham/api-kimi-deepseek-500m-token-7-ngay-70377e1460/">API KIMI &amp; DEEPSEEK, 500M Token, 7 ngày</a><span>315.000 ₫</span></li>
<li><a href="/san-pham/api-kimi-deepseek-100m-token-4-ngay-9c28eabc02/">API KIMI &amp; DEEPSEEK, 100M Token, 4 ngày</a><span>84.000 ₫</span></li>
<li><a href="/san-pham/api-kimi-deepseek-50m-token-2-ngay-cb7286f919/">API KIMI &amp; DEEPSEEK, 50M Token, 2 ngày</a><span>43.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-500-1-thang-bao-hanh-full-1dab7abc9b/">API CLAUDE KIRO 500$/ 1 tháng, Bảo hành Full</a><span>1.270.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-200-1-thang-bao-hanh-full-12524d80e9/">API CLAUDE KIRO 200$/ 1 tháng, Bảo hành Full</a><span>510.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-100-1-thang-bao-hanh-full-f3432da09d/">API CLAUDE KIRO 100$/ 1 tháng, Bảo hành Full</a><span>305.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-50-1-thang-bao-hanh-full-026eae5af9/">API CLAUDE KIRO 50$/ 1 tháng, Bảo hành Full</a><span>155.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-20-1-thang-bao-hanh-full-4303740e20/">API CLAUDE KIRO 20$/ 1 tháng, Bảo hành full</a><span>68.000 ₫</span></li>
<li><a href="/san-pham/api-claude-kiro-10-1-thang-bao-hanh-full-b865b3351c/">API CLAUDE KIRO 10$/ 1 Tháng, Bảo hành Full</a><span>34.000 ₫</span></li>
<li><a href="/san-pham/key-elevenlabs-1m-credit-1-thang-bao-hanh-full-ee90ceb66d/">Key ElevenLabs 1M Credit/1 tháng, Bảo hành full</a><span>525.000 ₫</span></li>
<li><a href="/san-pham/key-elevenlabs-300k-credit-1-thang-bao-hanh-full-9697ad70a1/">Key ElevenLabs 300K Credit/ 1 tháng, Bảo hành full</a><span>237.000 ₫</span></li>
<li><a href="/san-pham/api-codex-500-1-thang-bao-hanh-full-15f8bf4d62/">API CODEX 500$/ 1 tháng, Bảo hành Full</a><span>1.270.000 ₫</span></li>
<li><a href="/san-pham/api-codex-200-1-thang-bao-hanh-full-f41a0b6ec1/">API CODEX 200$/ 1 tháng, Bảo hành Full</a><span>510.000 ₫</span></li>
<li><a href="/san-pham/api-codex-100-1-thang-bao-hanh-full-6201e5afc9/">API CODEX 100$/ 1 tháng, Bảo hành Full</a><span>305.000 ₫</span></li>
<li><a href="/san-pham/api-codex-50-1-thang-bao-hanh-full-a51766b8c9/">API CODEX 50$/ 1 tháng, Bảo hành Full</a><span>155.000 ₫</span></li>
<li><a href="/san-pham/api-codex-20-1-thang-bao-hanh-full-f424e5486f/">API CODEX 20$ 1 tháng, Bảo hành full</a><span>72.000 ₫</span></li>
<li><a href="/san-pham/api-codex-10-1-thang-bao-hanh-full-2b464ba126/">API CODEX 10$/ 1 tháng, Bảo hành full</a><span>34.000 ₫</span></li>
<li><a href="/san-pham/website-full-deploy-tron-goi-dua-len-internet-6dc977df89/">Website Full Deploy (Trọn Gói + Đưa Lên Internet)</a><span>9.000.000 ₫</span></li>
<li><a href="/san-pham/website-tron-goi-thiet-ke-backend-1a30c0cd1d/">Website Trọn Gói (Thiết kế + Backend)</a><span>4.500.000 ₫</span></li>
<li><a href="/san-pham/thiet-ke-website-mau-57532c5538/">Thiết Kế Website mẫu</a><span>100.000 ₫</span></li>
<li><a href="/san-pham/thiet-ke-website-theo-yeu-cau-5c2bede4b0/">Thiết Kế Website theo yêu cầu</a><span>1.500.000 ₫</span></li></ul></section></main>
    <footer class="seo-static-footer"><p>Một sản phẩm của Patrick Tech Co. · <a href="https://patricktechmedia.com">patricktechmedia.com</a></p><a href="/gioi-thieu/">Giới thiệu</a> · <a href="/cau-hoi-thuong-gap/">Câu hỏi thường gặp</a></footer>
  </div></div>

  </body>
```

## 4. Kiểm tra

### npm test

```text
> patrick-tech-store@0.0.0 test
> node --test

✔ cleanCatalogText decodes entities, preserves paragraphs and fixes catalog typos (8.047ms)
✔ isOutOfStock only matches unavailable price labels (5.1668ms)
✔ productSlug is accent-free, disambiguates identical titles and preserves published slugs (7.8658ms)
✔ stripThirdPartyLinks masks URLs and bare domains without modifying original catalog text (9.4412ms)
✔ selectSeoProducts excludes social from the SEO catalog only (4.9853ms)
ℹ tests 5
ℹ suites 0
ℹ pass 5
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 843.717
```

### npm run build

```text
> patrick-tech-store@0.0.0 build
> vite build

vite v8.1.5 building client environment for production...

transforming...✓ 1792 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.69 kB │ gzip:   0.37 kB
dist/assets/index-CsqTtPK2.css   36.73 kB │ gzip:   8.61 kB
dist/assets/index-Drh8RpTM.js   293.72 kB │ gzip: 104.23 kB

✓ built in 1.54s
Sitemap: 82 URLs; products: 70; social excluded: 0
```

### Kiểm tra dist

```text
PASS 84 HTML: title duy nhất, description 140–160, canonical và OG tuyệt đối, Organization và JSON-LD parse được, lang=vi.
PASS 70 Product + Offer + BreadcrumbList, 3 trang danh mục; 9 FAQ.
PASS trang chủ 26257 byte, ul có link + giá; JSON-LD Organization/WebSite/ItemList.
PASS sitemap XML 82 URL đúng tập trang indexable, lastmod khớp syncedAt 2026-12-21T19:39:00.695Z.
PASS không có miền cần lọc trong HTML/llms, robots nguyên bản, bộ favicon đúng kích thước; social bị loại 0.
```

### Trình duyệt

Microsoft Edge qua Playwright, phục vụ dist ở loopback. Browser plugin và skill browser không có trong phiên. Đã kiểm tra với JavaScript bật và tắt. Luồng QA gồm mở menu, tìm kiếm, mở modal, điều hướng tới trang sản phẩm, đọc trạng thái và chuyển giao diện sang EN.

```text
PASS 320 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 375 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 768 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 820 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 900 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 1024 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS 1366 px: logo và nút ticket hiện, menu truy cập được, không tràn ngang hay overlay.
PASS q được trim, dialog khóa cuộn, link trang sản phẩm hoạt động và SPA mount, giá EN có ≈ và chú thích VNĐ. Console ứng dụng không lỗi.
PASS không JavaScript: trang chủ có danh sách, trang sản phẩm có H1/giá, danh mục/giới thiệu/FAQ đọc được.
```

### Curl production và IndexNow

Cập nhật kết quả HTTP, SHA, số lượt chạy và bundle production trong bản bàn giao sau deploy. IndexNow POST gửi danh sách loc trong sitemap tới [endpoint IndexNow](https://api.indexnow.org/indexnow) sau khi đã kiểm tra tệp key public. [Đặc tả IndexNow](https://www.indexnow.org/documentation?hl=en).

## 5. Cảnh báo O2 và số social bị loại

```text
Cảnh báo bảo hành [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3347949] [Chính chủ] Google AI Ultra 20X, random 25k Credit, 1 tháng, Bảo Hành 20 ngày | [Chính chủ] Google AI Ultra 20X, random 25k Credit, Bảo hành 20 ngày, Bảo Hành Full
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3332674] [Chính Chủ] Claude Pro, 1 tháng, không bảo hành | 1 tháng ≠ 30 ngày | - Thời hạn gói: 30 ngày.
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3332673] [Chính Chủ] Claude Pro, 1 tháng, Bảo hành 7 ngày | 1 tháng ≠ 30 ngày | - Thời hạn gói: 30 ngày.
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3332672] [Chính Chủ] Claude Pro, 1 tháng, Bảo hành full | 1 tháng ≠ 30 ngày | - Thời hạn gói: 30 ngày.
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245093] [Chính Chủ] Elsa Premium 3 tháng, Bảo Hành Full | 3 tháng ≠ 1 năm | ELSA PREMIUM 1 NĂM (CHÍNH CHỦ - BẢO HÀNH FULL)
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3177827] [Cấp Riêng] Notion Plus Edu 2 Năm - Bảo Hành 1 năm | 2 năm ≠ 1 năm | * Thời hạn **1 năm**.
Cảnh báo thời hạn [CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3177824] [Chính Chủ] Notion Business 5 Tháng - Bảo Hành Full | 5 tháng ≠ 1 tháng | * Thời hạn **1 tháng**.
Cảnh báo USD [CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243600] API CLAUDE KIRO 50$/ 1 tháng, Bảo hành Full | 50 USD ≠ 20 USD | Claude API 20$ đúng lượng theo Claude
catalog.json written: 70 products, 0 catalog errors
```

Các mục 1 tháng so với 30 ngày được in như khác cách ghi. Cửa hàng quyết định có cần thống nhất số ngày theo điều kiện thực tế hay không. Bản đồng bộ này không có mục social. Test riêng xác nhận social không lọt vào tập sản phẩm SEO.

## 6. Việc chủ shop cần làm

- Điền SOCIAL_PROFILES với các URL Facebook, TikTok, Threads và YouTube chính thức. [Metadata cửa hàng](https://github.com/phupatrick/patrick-tech-store-live/blob/store-seo-brand-2026-12-22/src/store-metadata.js).
- Thêm biến VITE_GOOGLE_SITE_VERIFICATION và VITE_BING_SITE_VERIFICATION vào [Actions variables](https://github.com/phupatrick/patrick-tech-store-live/settings/variables/actions). Bản kiểm tra trước push không có giá trị hai biến này.
- Gửi [sitemap của cửa hàng](https://patricktechmedia.store/sitemap.xml) trong [Google Search Console](https://search.google.com/search-console/) và [Bing Webmaster Tools](https://www.bing.com/webmasters/).
- Duyệt [Giới thiệu](https://patricktechmedia.store/gioi-thieu/) và [FAQ](https://patricktechmedia.store/cau-hoi-thuong-gap/), rồi chỉnh nguồn Zalo theo danh sách cảnh báo ở mục 5.

## 7. Sai lệch và tồn đọng

- Báo cáo được commit cùng mã. Ref tag cố định được dùng cho liên kết trong tệp Git. SHA của chính tệp báo cáo và ID lượt triển khai chưa thể biết trước khi commit và push. Bản bàn giao xác minh sau deploy bổ sung kết quả thật và liên kết theo SHA, theo ràng buộc một commit.
- Diff của toàn bộ mã và tài sản trong mục 3 là diff đã stage trước khi thêm báo cáo. Link .patch theo tag có toàn bộ commit, gồm cả báo cáo.
- Sản phẩm chưa có giá dương hiển thị Liên hệ báo giá; Offer bỏ trường price cho các mục này để tránh khai là hàng miễn phí. Trạng thái chưa có tín hiệu tồn được ghi Liên hệ xác nhận tình trạng. Phiên bản EN dùng quy đổi tham khảo và thanh toán VNĐ.
- Trang danh mục, giới thiệu và sản phẩm tĩnh có nội dung tiếng Việt. Menu/shell SPA vẫn mount, không tạo URL tiếng Anh riêng.
- Chưa có giá trị xác minh Google/Bing. llms.txt và thông báo IndexNow cung cấp dữ liệu và URL cho các dịch vụ hỗ trợ, kết quả lập chỉ mục và hiển thị còn tùy từng dịch vụ.
