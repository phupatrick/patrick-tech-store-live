# Báo cáo sửa Patrick Tech Store theo kết quả kiểm thử của Claude — 22/12/2026

## 0. Link

- Lượt triển khai đầu [50873241707](https://github.com/phupatrick/patrick-tech-store-live/actions/runs/50873241707) thành công với [commit 45308a8](https://github.com/phupatrick/patrick-tech-store-live/commit/45308a803668a73e996f2ca9d163dd13a95044bb), tạo `index-PKIYLZhZ.js`. Các link theo tag bên dưới trỏ đến lượt này.
- [Nhánh main và bản sửa bổ sung](https://github.com/phupatrick/patrick-tech-store-live/compare/45308a803668a73e996f2ca9d163dd13a95044bb...main) gồm commit khôi phục Content Signals đã được chủ shop xác nhận. [Robots.txt hiện tại](https://github.com/phupatrick/patrick-tech-store-live/blob/main/public/robots.txt) và [báo cáo cập nhật](https://github.com/phupatrick/patrick-tech-store-live/blob/main/reports/codex-2026-12-22-store.md). SHA và lượt chạy bổ sung được đưa vào phản hồi bàn giao.

- Repo công khai [phupatrick/patrick-tech-store-live](https://github.com/phupatrick/patrick-tech-store-live).
- Nhánh triển khai [main](https://github.com/phupatrick/patrick-tech-store-live/tree/main).
- Commit phát hành [store-2026-12-22](https://github.com/phupatrick/patrick-tech-store-live/commit/store-2026-12-22).
- So sánh với commit trước [fcff89d → store-2026-12-22](https://github.com/phupatrick/patrick-tech-store-live/compare/fcff89d77d35312c43259d7d9b15be4cf91cfbf2...store-2026-12-22).
- [Báo cáo này](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/reports/codex-2026-12-22-store.md).
- Các tệp trong bản phát hành: [data/catalog-overrides.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/data/catalog-overrides.json), [package-lock.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/package-lock.json), [package.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/package.json), [public/404.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/404.html), [public/robots.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/robots.txt), [public/store-social.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/store-social.png), [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-catalog.mjs), [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-seo.mjs), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js), [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/store-metadata.js), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css), [vite.config.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/vite.config.js).
- [Lịch sử workflow Deploy to GitHub Pages trên main](https://github.com/phupatrick/patrick-tech-store-live/actions/workflows/pages.yml?query=branch%3Amain). ID và kết quả lượt mới được xác nhận sau push trong phản hồi bàn giao.
- Production [Patrick Tech Store](https://patricktechmedia.store/). Bundle bản dựng kiểm tra là `index-PKIYLZhZ.js`. Bundle phía GitHub Pages và kết quả kiểm tra URL chuẩn được xác nhận sau deploy.
- [Bản vá Git đầy đủ của commit phát hành](https://github.com/phupatrick/patrick-tech-store-live/commit/store-2026-12-22.patch), gồm tệp báo cáo.

## 1. Tóm tắt

- Thư mục làm việc là `C:\Users\phupu\.codex\worktrees\store-lucky-wheel\patrick-tech-store-live`. Nhánh làm việc cục bộ `codex/store-lucky-wheel` xuất phát đúng từ SHA `fcff89d77d35312c43259d7d9b15be4cf91cfbf2` của `origin/main`. Nhánh phát hành của repo Vite là `main`.
- [CNAME](https://github.com/phupatrick/patrick-tech-store-live/blob/fcff89d77d35312c43259d7d9b15be4cf91cfbf2/public/CNAME) là `patricktechmedia.store`. [Workflow Pages](https://github.com/phupatrick/patrick-tech-store-live/blob/fcff89d77d35312c43259d7d9b15be4cf91cfbf2/.github/workflows/pages.yml) chạy đồng bộ catalog trước khi dựng Vite, rồi tải `dist` lên GitHub Pages.
- [Lượt Pages 50864979637, success](https://github.com/phupatrick/patrick-tech-store-live/actions/runs/50864979637) của [commit trước](https://github.com/phupatrick/patrick-tech-store-live/commit/fcff89d77d35312c43259d7d9b15be4cf91cfbf2) đã dựng và tải lên `index-B9lYXEiZ.js`. HTML production trước khi sửa tham chiếu đúng bundle đó.
- Chưa thấy commit SEO tương ứng trong lịch sử Vite được kiểm tra. [HTML gốc](https://github.com/phupatrick/patrick-tech-store-live/blob/fcff89d77d35312c43259d7d9b15be4cf91cfbf2/index.html) chỉ có title chung và [Vite config cũ](https://github.com/phupatrick/patrick-tech-store-live/blob/fcff89d77d35312c43259d7d9b15be4cf91cfbf2/vite.config.js) sao chép cùng HTML vào các route. Production nhận đúng mã của lượt phát hành, vốn chưa sinh description, canonical, Open Graph hay JSON-LD.
- Tại thời điểm dựng báo cáo, catalog Git cục bộ có 84 sản phẩm và chứa thay đổi từ trước. Zalo trực tiếp trả 70 sản phẩm. Bản kiểm tra trình duyệt dùng catalog công khai 70 sản phẩm. GitHub Actions đồng bộ dữ liệu Zalo mới khi phát hành.

## 2. Bảng việc A1–D7

| Mục | Trạng thái | Tệp | Ghi chú |
|---|---|---|---|
| A1 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-seo.mjs), [src/store-metadata.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/store-metadata.js), [public/store-social.png](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/store-social.png), [vite.config.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/vite.config.js) | HTML tĩnh riêng cho ba route, mô tả 154/159/148 ký tự, canonical và Open Graph riêng theo route. Ba trang dùng chung ảnh thương hiệu PNG 1200 × 630 theo yêu cầu một ảnh. |
| A2 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-seo.mjs), [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js) | Trang chủ có Organization, ItemList, Product và Offer theo danh mục bản dựng. Giá VND và availability tính theo price. |
| A3 | Xong | [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-seo.mjs), [public/robots.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/robots.txt) | Sitemap có ba URL canonical. Robots nguồn khai báo Sitemap. Commit bổ sung khôi phục nguyên văn phần chú thích Content Signals vào tệp nguồn. |
| A4 | Xong | [public/404.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/404.html) | 404 tĩnh có logo, link trang chủ, Zalo và Telegram. |
| B1 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Tab và chip Danh mục chỉ hiện nhóm có sản phẩm trong dữ liệu đã nạp. |
| B2 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Hashtag chỉ hiện khi có kết quả trong danh mục đang chọn. Tìm kiếm nhận office365/microsoft 365, chat gpt/chatgpt và yt/youtube. |
| B3 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Tìm không dấu và không phân biệt khoảng trắng, cập nhật q/cat, đọc khi tải lại và Back, hiện từ khóa và link Zalo khi rỗng. |
| B4 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js) | Nhãn giao diện dịch sang tiếng Anh. Tên và mô tả giữ nội dung nguồn đã làm sạch. |
| B5 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Đóng dialog khi điều hướng hoặc Back. Dialog có role, ARIA và trả focus khi nút mở còn trên trang. |
| B6 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Giới thiệu mở Google Form và ghi yêu cầu đăng nhập cạnh nút bảo hành. Môi trường thiếu biến cấu hình giữ lời dẫn phù hợp với biểu mẫu tích hợp. |
| C1 | Xong | [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js), [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-catalog.mjs) | Giải mã entity, gộp khoảng trắng và dấu phẩy kép, thêm khoảng trắng sau dấu ngoặc và sửa lỗi chính tả đã nêu. |
| C2 | Xong | [data/catalog-overrides.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/data/catalog-overrides.json), [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-catalog.mjs) | Ghi đè theo ID, có mô tả tạm và TODO cho hai mục. |
| C3 | Xong | [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js), [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Bỏ dòng trạng thái mâu thuẫn, xếp cuối, giảm độ đậm ảnh và đổi hành động mua sang Zalo. |
| C4 | Xong | [reports/codex-2026-12-22-store.md](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/reports/codex-2026-12-22-store.md) | Danh sách ID và đoạn chứa tên miền ở mục 5. Giữ các tham chiếu bên thứ ba trong dữ liệu. |
| C5 | Xong | [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-catalog.mjs) | Sync cảnh báo theo ID khi tiêu đề ghi thời hạn theo ngày và mô tả ghi Bảo hành Full. |
| C6 | Chưa | [reports/codex-2026-12-22-store.md](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/reports/codex-2026-12-22-store.md) | Hoãn tùy chọn tải ảnh Zalo lúc build. Cần một lượt riêng để xác định quyền lưu, chính sách làm mới và cách xử lý ảnh lỗi. |
| D1 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Header di động một hàng, logo, Đặt hàng và menu. Chiều cao kiểm tra 48 px. |
| D2 | Xong | [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Chip, nút mua, lưu, mô tả, hỗ trợ và menu có vùng bấm tối thiểu 44 px ở kích thước thử. |
| D3 | Xong | [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Chữ dấu ✓ và nhãn danh mục được nâng lên ít nhất 12 px. Nền dấu ✓ và màu nhãn đạt mốc 4,5:1. |
| D4 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Thêm focus-visible, liên kết bỏ qua tới sản phẩm và vùng nav có nhãn. |
| D5 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx) | Thêm alt cho logo ở header và footer, width/height cho logo và ảnh sản phẩm. |
| D6 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | Dùng badge từ catalog. Badge và nút lưu nằm dưới ảnh, phần ảnh bị che là 0%. |
| D7 | Xong | [src/App.jsx](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/App.jsx), [src/styles.css](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/styles.css) | 0.50 USD chỉ xuất hiện dưới dạng chuỗi gắn cứng trong hero. Thay bằng Thanh toán VNĐ · Hỗ trợ sau mua. |

## 3. Mã nguồn đầy đủ

### Thống kê và diff đã stage

Thống kê và diff dưới đây tương ứng phần mã nguồn của git show. Tệp báo cáo được công bố cùng commit và có trong bản vá GitHub tại mục 0.

```text
 data/catalog-overrides.json |  10 ++
 package-lock.json           |  20 ++-
 package.json                |   2 +-
 public/404.html             |  37 +++++
 public/robots.txt           |   1 +
 public/store-social.png     | Bin 0 -> 20114 bytes
 scripts/build-catalog.mjs   |  20 ++-
 scripts/build-seo.mjs       |  84 +++++++++++
 src/App.jsx                 | 348 ++++++++++++++++++++++----------------------
 src/catalog-text.js         |  33 +++++
 src/store-metadata.js       |  21 +++
 src/styles.css              | 160 +++++++++++++++++---
 vite.config.js              |   2 +
 13 files changed, 537 insertions(+), 201 deletions(-)
```

```diff
diff --git a/data/catalog-overrides.json b/data/catalog-overrides.json
new file mode 100644
index 0000000..b1abb5e
--- /dev/null
+++ b/data/catalog-overrides.json
@@ -0,0 +1,10 @@
+{
+  "CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3339100": {
+    "description": "Dịch vụ hỗ trợ khi tài khoản Google báo lỗi không thể tham gia nhóm gia đình. Hãy liên hệ qua Zalo để mô tả lỗi và hỏi về phương án xử lý.",
+    "todo": "TODO: Chủ shop duyệt phạm vi hỗ trợ và điều kiện áp dụng."
+  },
+  "CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245345": {
+    "description": "Gói Hypic VIP cấp riêng, thời hạn 1 năm. Hãy liên hệ qua Zalo để xác nhận cách bàn giao và điều kiện bảo hành.",
+    "todo": "TODO: Chủ shop xác nhận cách bàn giao và điều kiện bảo hành."
+  }
+}
diff --git a/package-lock.json b/package-lock.json
index f94eeb0..b826975 100644
--- a/package-lock.json
+++ b/package-lock.json
@@ -1,20 +1,20 @@
 {
-  "name": "goc-store",
+  "name": "patrick-tech-store",
   "version": "0.0.0",
   "lockfileVersion": 3,
   "requires": true,
   "packages": {
     "": {
-      "name": "goc-store",
+      "name": "patrick-tech-store",
       "version": "0.0.0",
       "dependencies": {
         "@vitejs/plugin-react": "^6.0.4",
+        "entities": "6.0.1",
         "lucide-react": "latest",
         "react": "^19.2.8",
         "react-dom": "^19.2.8",
         "vite": "^8.1.5"
-      },
-      "devDependencies": {}
+      }
     },
     "node_modules/@emnapi/core": {
       "version": "1.11.1",
@@ -384,6 +384,18 @@
         "node": ">=8"
       }
     },
+    "node_modules/entities": {
+      "version": "6.0.1",
+      "resolved": "https://registry.npmjs.org/entities/-/entities-6.0.1.tgz",
+      "integrity": "sha512-aN97NXWF6AWBTahfVOIrB/NShkzi5H7F9r1s9mD3cDj4Ko5f2qhhVoYMibXF7GlLveb/D2ioWay8lxI97Ven3g==",
+      "license": "BSD-2-Clause",
+      "engines": {
+        "node": ">=0.12"
+      },
+      "funding": {
+        "url": "https://github.com/fb55/entities?sponsor=1"
+      }
+    },
     "node_modules/fdir": {
       "version": "6.5.0",
       "resolved": "https://registry.npmjs.org/fdir/-/fdir-6.5.0.tgz",
diff --git a/package.json b/package.json
index ead60a9..fc4b18b 100644
--- a/package.json
+++ b/package.json
@@ -10,10 +10,10 @@
   },
   "dependencies": {
     "@vitejs/plugin-react": "^6.0.4",
+    "entities": "6.0.1",
     "lucide-react": "latest",
     "react": "^19.2.8",
     "react-dom": "^19.2.8",
     "vite": "^8.1.5"
   }
 }
-
diff --git a/public/404.html b/public/404.html
new file mode 100644
index 0000000..13a3b7e
--- /dev/null
+++ b/public/404.html
@@ -0,0 +1,37 @@
+<!doctype html>
+<html lang="vi">
+  <head>
+    <meta charset="UTF-8" />
+    <meta name="viewport" content="width=device-width, initial-scale=1" />
+    <meta name="robots" content="noindex" />
+    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
+    <title>Không tìm thấy trang | Patrick Tech Store</title>
+    <style>
+      * { box-sizing: border-box; }
+      body { margin: 0; min-height: 100dvh; display: grid; place-items: center; padding: 20px; background: #ecf3ef; color: #10231f; font: 16px/1.5 system-ui, sans-serif; }
+      main { max-width: 540px; padding: clamp(24px, 6vw, 48px); background: #fff; border: 1px solid #d9e2df; border-radius: 12px; }
+      header { display: flex; align-items: center; gap: 12px; font-weight: 800; }
+      h1 { margin: 24px 0 8px; line-height: 1.15; }
+      p { margin: 0 0 24px; color: #52635c; }
+      nav { display: flex; flex-wrap: wrap; gap: 10px; }
+      a { display: inline-flex; min-height: 44px; align-items: center; padding: 8px 14px; border: 1px solid #bfcfc8; border-radius: 6px; color: inherit; font-weight: 700; }
+      a:first-child { background: #10231f; color: #fff; }
+      a:focus-visible { outline: 3px solid #0b2f4a; outline-offset: 3px; }
+    </style>
+  </head>
+  <body>
+    <main>
+      <header>
+        <img src="/patrick-tech-media-icon.svg" width="48" height="48" alt="Biểu trưng Patrick Tech" />
+        Patrick Tech Store
+      </header>
+      <h1>Không tìm thấy trang</h1>
+      <p>Về trang chủ để xem danh mục sản phẩm hoặc liên hệ Patrick Tech nếu bạn cần hỗ trợ.</p>
+      <nav aria-label="Điều hướng">
+        <a href="/">Về trang chủ</a>
+        <a href="https://zalo.me/0933684560">Zalo</a>
+        <a href="https://t.me/Patrick_Tech_Fullapp">Telegram</a>
+      </nav>
+    </main>
+  </body>
+</html>
diff --git a/public/robots.txt b/public/robots.txt
new file mode 100644
index 0000000..80ed1da
--- /dev/null
+++ b/public/robots.txt
@@ -0,0 +1 @@
+Sitemap: https://patricktechmedia.store/sitemap.xml
diff --git a/public/store-social.png b/public/store-social.png
new file mode 100644
index 0000000000000000000000000000000000000000..22157a4bb980a80563c04b10447badf7637fa380
GIT binary patch
literal 20114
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

literal 0
HcmV?d00001

diff --git a/scripts/build-catalog.mjs b/scripts/build-catalog.mjs
index 225374c..9b9c430 100644
--- a/scripts/build-catalog.mjs
+++ b/scripts/build-catalog.mjs
@@ -1,7 +1,8 @@
 // Fetch Zalo catalog products at build time and write a static catalog.json.
 // GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
-import { writeFile } from 'node:fs/promises';
+import { readFile, writeFile } from 'node:fs/promises';
 import { getCatalogProducts } from '../api/_lib/zalo.js';
+import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';
 
 const OUT = new URL('../public/catalog.json', import.meta.url);
 
@@ -10,6 +11,21 @@ try {
   if (data.errors.length) {
     throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
   }
+  const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
+  const products = data.products.map((product) => {
+    const sourceTitle = cleanCatalogText(product.title);
+    const sourceDescription = cleanCatalogText(product.description);
+    if (/bảo hành\s+\d+\s+ngày/iu.test(sourceTitle)) {
+      const mismatch = sourceDescription.split('\n').find((line) => /bảo hành\s+full/iu.test(line));
+      if (mismatch) console.warn(`Cảnh báo bảo hành [${product.id}] ${sourceTitle} | ${mismatch.trim()}`);
+    }
+    const override = overrides[product.id];
+    return cleanCatalogProduct({
+      ...product,
+      title: override?.title ?? product.title,
+      description: override?.description ?? product.description,
+    });
+  });
   const payload = {
     source: data.source,
     catalogName: data.catalogName,
@@ -17,7 +33,7 @@ try {
     errors: data.errors,
     total: data.total,
     syncedAt: data.syncedAt,
-    products: data.products,
+    products,
   };
   await writeFile(OUT, JSON.stringify(payload), 'utf8');
   console.log(`catalog.json written: ${payload.total} products, ${payload.errors.length} catalog errors`);
diff --git a/scripts/build-seo.mjs b/scripts/build-seo.mjs
new file mode 100644
index 0000000..f855045
--- /dev/null
+++ b/scripts/build-seo.mjs
@@ -0,0 +1,84 @@
+import { readFile, writeFile } from 'node:fs/promises';
+import { resolve } from 'node:path';
+import { cleanCatalogProduct } from '../src/catalog-text.js';
+import { pages, STORE_URL, TELEGRAM_LINK, ZALO_LINK } from '../src/store-metadata.js';
+
+const escapeHtml = (value) => value.replace(/[&<">]/g, (char) => ({
+  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
+})[char]);
+
+function catalogSchema(products) {
+  return {
+    '@context': 'https://schema.org',
+    '@graph': [
+      {
+        '@type': 'Organization',
+        '@id': `${STORE_URL}/#organization`,
+        name: 'Patrick Tech Store',
+        url: `${STORE_URL}/`,
+        logo: `${STORE_URL}/patrick-tech-media-icon.svg`,
+        sameAs: [ZALO_LINK, TELEGRAM_LINK],
+      },
+      {
+        '@type': 'ItemList',
+        itemListElement: products.map((source, index) => {
+          const product = cleanCatalogProduct(source);
+          const price = Number(product.price) || 0;
+          return {
+            '@type': 'ListItem',
+            position: index + 1,
+            item: {
+              '@type': 'Product',
+              name: product.title,
+              sku: String(product.id),
+              description: product.description || undefined,
+              image: product.image || product.images?.[0],
+              url: product.path,
+              offers: {
+                '@type': 'Offer',
+                price,
+                priceCurrency: 'VND',
+                availability: `https://schema.org/${price > 0 ? 'InStock' : 'OutOfStock'}`,
+              },
+            },
+          };
+        }),
+      },
+    ],
+  };
+}
+
+export async function writeStoreSeo(root, template) {
+  const { products } = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
+  const schema = JSON.stringify(catalogSchema(products)).replace(/</g, '\\u003c');
+  const image = `${STORE_URL}/store-social.png`;
+  for (const [route, { title, description, type }] of Object.entries(pages)) {
+    const url = STORE_URL + route;
+    const head = [
+      `<title>${escapeHtml(title)}</title>`,
+      `<meta name="description" content="${escapeHtml(description)}" />`,
+      `<link rel="canonical" href="${url}" />`,
+      `<meta property="og:title" content="${escapeHtml(title)}" />`,
+      `<meta property="og:description" content="${escapeHtml(description)}" />`,
+      `<meta property="og:url" content="${url}" />`,
+      `<meta property="og:type" content="${type}" />`,
+      '<meta property="og:locale" content="vi_VN" />',
+      `<meta property="og:image" content="${image}" />`,
+      '<meta property="og:image:width" content="1200" />',
+      '<meta property="og:image:height" content="630" />',
+      '<meta name="twitter:card" content="summary_large_image" />',
+    ];
+    if (route === '/') head.push(`<script type="application/ld+json">${schema}</script>`);
+    const html = template.replace(/<title>[^<]*<\/title>/, () => head.join('\n    '));
+    await writeFile(resolve(root, `.${route}index.html`), html);
+  }
+
+  const urls = Object.keys(pages).map((route) => `  <url><loc>${STORE_URL}${route}</loc></url>`);
+  await writeFile(resolve(root, 'sitemap.xml'), [
+    '<?xml version="1.0" encoding="UTF-8"?>',
+    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
+    ...urls,
+    '</urlset>',
+    '',
+  ].join('\n'));
+}
diff --git a/src/App.jsx b/src/App.jsx
index e892046..5c7feb6 100644
--- a/src/App.jsx
+++ b/src/App.jsx
@@ -1,12 +1,10 @@
 import { useEffect, useMemo, useRef, useState } from 'react';
-import { BookOpen } from 'lucide-react';
-
-import { cleanEnglishDescription } from './utils/translationDictionary';
+import { BookOpen, Menu } from 'lucide-react';
+import { cleanCatalogProduct, isOutOfStock } from './catalog-text.js';
+import { pages, TELEGRAM_LINK, ZALO_LINK } from './store-metadata.js';
 import { LuckyWheelBanner, LuckyWheelPage, luckyWheelPath, luckyWheelTitle } from './LuckyWheel.jsx';
 import { RefundCalculator, refundPath, refundTitle } from './RefundCalculator.jsx';
 
-const ZALO_LINK = 'https://zalo.me/0933684560';
-const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
 const TICKET_LINK = import.meta.env.VITE_TICKET_URL || 'https://telegram-ticket-system.vercel.app/';
 
 
@@ -59,11 +57,6 @@ function readSavedProductIds() {
 }
 
 const hashtags = ['#chatgpt', '#youtubepremium', '#canva', '#duolingo', '#adobe', '#capcut', '#notion', '#grok', '#office365', '#spotify', '#netflix', '#figma'];
-const categories = {
-  vi: ['Tài khoản Premium', 'API Key & AI', 'Mạng xã hội', 'Code, Tool & Phần mềm'],
-  en: ['Premium Accounts', 'API Keys & AI', 'Social Growth', 'Code, Tools & Software'],
-};
-
 import { ResourceLibrary, resourceSections } from './ResourceLibrary.jsx';
 import { ResourceDirectory } from './ResourceDirectory.jsx';
 
@@ -79,12 +72,17 @@ const copy = {
     categories: 'Danh mục',
     featured: 'Sản phẩm của Patrick Tech',
     viewAll: 'Xem tất cả',
-    fee: 'Phí nền tảng',
+    paymentNote: 'Thanh toán VNĐ · Hỗ trợ sau mua',
+    skipProducts: 'Bỏ qua tới sản phẩm',
+    menu: 'Menu',
+    notifyStock: 'Báo tôi khi có hàng',
+    outOfStock: 'Tạm hết',
     verified: 'Đã xác thực',
     digital: 'Tài nguyên số',
     delivery: 'Giao online',
     close: 'Đóng',
-    noResult: 'Sản phẩm không có sẵn trong kho, vui lòng liên hệ admin để đặt hàng.',
+    noResult: 'Chưa có sản phẩm trong danh mục này.',
+    noSearchResult: (query) => `Không tìm thấy sản phẩm cho '${query}'.`,
     loadingProducts: 'Đang tải sản phẩm, quý khách vui lòng đợi!',
     catalogError: 'Chưa tải được danh mục mới nhất. Vui lòng tải lại trang hoặc liên hệ qua Zalo.',
     footer: 'Nơi giao dịch tài nguyên số gọn gàng, minh bạch.',
@@ -113,7 +111,8 @@ const copy = {
     ticket: 'Gửi Ticket Hỗ Trợ / Đặt Hàng',
     ticketEn: 'Submit Ticket / Support',
     ticketTitle: 'Gửi yêu cầu trực tiếp',
-    ticketIntro: 'Để lại thông tin, Patrick Tech sẽ tiếp nhận và phản hồi qua kênh bạn chọn.',
+    ticketIntro: 'Mở biểu mẫu Google để gửi yêu cầu đặt hàng hoặc bảo hành.',
+    ticketFallbackIntro: 'Điền biểu mẫu bên dưới để gửi yêu cầu đến Patrick Tech.',
     chooseRequestForm: 'Bạn cần hỗ trợ gì?',
     openOrderForm: 'Mở biểu mẫu đặt hàng',
     openWarrantyForm: 'Mở biểu mẫu bảo hành',
@@ -164,12 +163,17 @@ const copy = {
     categories: 'Categories',
     featured: 'Patrick Tech Products',
     viewAll: 'View all',
-    fee: 'Platform fee',
+    paymentNote: 'Pay in VND · After-sales support',
+    skipProducts: 'Skip to products',
+    menu: 'Menu',
+    notifyStock: 'Notify me when available',
+    outOfStock: 'Out of stock',
     verified: 'Verified',
     digital: 'Digital goods',
     delivery: 'Online delivery',
     close: 'Close',
-    noResult: 'Products are not currently available in stock. Please contact an admin to place an order.',
+    noResult: 'There are no products in this category yet.',
+    noSearchResult: (query) => `No products found for '${query}'.`,
     loadingProducts: 'Loading products, please wait!',
     catalogError: 'The latest catalog could not be loaded. Reload the page or contact us on Zalo.',
     footer: 'A clear marketplace for digital resources.',
@@ -198,7 +202,8 @@ const copy = {
     ticket: 'Submit Ticket / Support',
     ticketEn: 'Submit Ticket / Support',
     ticketTitle: 'Send a request directly',
-    ticketIntro: 'Leave your details and Patrick Tech will follow up through your chosen channel.',
+    ticketIntro: 'Open a Google form to place an order or request warranty support.',
+    ticketFallbackIntro: 'Use the form below to send a request to Patrick Tech.',
     chooseRequestForm: 'How can we help?',
     openOrderForm: 'Open order form',
     openWarrantyForm: 'Open warranty form',
@@ -242,54 +247,6 @@ const copy = {
 
 const VND_PER_USD = Number(import.meta.env.VITE_USD_EXCHANGE_RATE) || 26000;
 
-// Catalog descriptions are authored in Vietnamese. Translate complete support
-// sentences before individual terms so English product details remain readable.
-const englishCatalogPhrases = [
-  [/📦\s*Định dạng:\s*Link Ưu Đãi/gi, '📦 Format: Discount link'],
-  [/⚠️\s*Lưu ý:/gi, '⚠️ Notes:'],
-  [/Sản phẩm này không bảo hành\s*,?\s*dán link lên là nhận được Plan\.?/gi, 'This product has no warranty. Paste the link to receive the plan.'],
-  [/Link nhận Plan Gemini AI Pro hạn\s*(\d+)\s*months?\.?/gi, 'Gemini AI Pro plan link valid for $1 months.'],
-  [/Không cần thêm thẻ\s*,?\s*không cần sử dụng vpn\.?/gi, 'No card needs to be added and no VPN is required.'],
-  [/Mua về chỉ cần login gmail\s*→\s*dán link\s*→\s*activation Plan\.?/gi, 'After purchase, sign in to Gmail, paste the link, and activate the plan.'],
-  [/Bảo hành 24 giờ mua về sử dụng liền không bảo hành những trường hợp ngâm link quá 24h kể từ lúc mua\.?/gi, 'The link is covered for 24 hours after purchase. Links left unused for more than 24 hours are not covered.'],
-  [/SẢN PHẨM NÀY KHÔNG BẢO HÀNH NẾU BỊ MẤT PLAN HOẶC BAN ACC, VÌ KHÔNG PHẢI ADD FAM MÀ LÀ NÂNG CẤP TRỰC TIẾP TRÊN ACC NÊN CÓ NGUY CƠ BỊ BAN ACC/gi, 'THIS PRODUCT IS NOT COVERED IF THE PLAN IS LOST OR THE ACCOUNT IS BANNED. IT IS A DIRECT ACCOUNT UPGRADE, NOT A FAMILY-PLAN ADDITION, SO ACCOUNT-BAN RISK MAY APPLY.'],
-];
-
-const englishTerms = [
-  [/không bảo hành/gi, 'no warranty'],
-  [/bảo hành/gi, 'warranty'],
-  [/link ưu đãi/gi, 'discount link'],
-  [/định dạng/gi, 'Format'],
-  [/lưu ý/gi, 'Notes'],
-  [/người dùng/gi, 'user'],
-  [/người mua/gi, 'buyer'],
-  [/sử dụng/gi, 'use'],
-  [/không cần/gi, 'not required'],
-  [/mua về/gi, 'after purchase'],
-  [/mất plan/gi, 'lose the plan'],
-  [/ban acc/gi, 'account ban'],
-  [/nâng gói/gi, 'Upgrade'],
-  [/tài khoản/gi, 'Account'],
-  [/bản quyền/gi, 'License'],
-  [/gói/gi, 'Plan'],
-  [/giảm giá/gi, 'Discount'],
-  [/phần mềm/gi, 'Software'],
-  [/tháng/gi, 'months'],
-  [/năm/gi, 'year'],
-  [/liên hệ/gi, 'Contact us'],
-  [/kích hoạt/gi, 'activation'],
-  [/hỗ trợ/gi, 'support'],
-  [/trọn đời/gi, 'lifetime'],
-  [/chính hãng/gi, 'official'],
-];
-
-function translateCatalogText(text, language) {
-  if (!text || language === 'vi') return text;
-  const translatedPhrases = englishCatalogPhrases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), text);
-  const translatedTerms = englishTerms.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), translatedPhrases);
-  return cleanEnglishDescription(translatedTerms);
-}
-
 const catalogCategoryLabels = {
   premium: { vi: 'Tài khoản Premium', en: 'Premium Accounts' },
   ai: { vi: 'API Key & AI', en: 'API Keys & AI' },
@@ -320,6 +277,7 @@ function localizedCategory(product, language) {
 }
 
 const formatPrice = (value, fallbackText, language) => {
+  if (isOutOfStock(fallbackText)) return language === 'en' ? copy.en.outOfStock : fallbackText;
   if (typeof value === 'number' && value > 0) {
     if (language === 'en') {
       return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 }).format(value / VND_PER_USD);
@@ -331,21 +289,6 @@ const formatPrice = (value, fallbackText, language) => {
 };
 
 
-function normalizeDescription(text) {
-  if (!text || typeof text !== 'string') return '';
-  return text
-    .replace(/<br\s*\/?>/gi, '\n')
-    .replace(/<\/p>/gi, '\n\n')
-    .replace(/<[^>]+>/g, ' ')
-    .replace(/&nbsp;/g, ' ')
-    .replace(/\r\n?/g, '\n')
-    .split('\n')
-    .map((line) => line.replace(/[\t ]+/g, ' ').trim())
-    .join('\n')
-    .replace(/\n{3,}/g, '\n\n')
-    .trim();
-}
-
 function isDescriptionNoise(text, priceText = '') {
   if (!text) return true;
   const normalized = text.toLowerCase().replace(/\s+/g, ' ').trim();
@@ -356,31 +299,17 @@ function isDescriptionNoise(text, priceText = '') {
   return false;
 }
 
-const catalogEntity = /&(?:#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g;
-
-function decodeCatalogTitle(title) {
-  if (typeof title !== 'string') return '';
-  if (!title.includes('&')) return title;
-  const decoder = document.createElement('textarea');
-  // Only entity tokens reach the parser. Product titles render as text.
-  return title.replace(catalogEntity, (entity) => {
-    decoder.innerHTML = entity;
-    return decoder.value;
-  });
-}
-
 function normalizeProduct(product) {
-  const title = decodeCatalogTitle(product.title);
-  const cleanedDescription = normalizeDescription(product.description);
+  const { title, description, priceText } = cleanCatalogProduct(product);
   return {
     ...product,
     id: String(product.id ?? product.path ?? title),
     title,
-    category: product.catalogCategory || 'software',
+    catalogCategory: product.catalogCategory || 'software',
+    priceText,
+    outOfStock: isOutOfStock(priceText),
     image: product.image || product.images?.[0] || 'https://stc-zh5.zdn.vn/catalog/thumb-fail.png',
-    badge: 'Sản phẩm của Patrick Tech',
-    description: isDescriptionNoise(cleanedDescription, product.priceText) ? '' : cleanedDescription,
-    sourceType: product.source === 'zalo-catalog' ? 'catalog' : 'web'
+    description: isDescriptionNoise(description, priceText) ? '' : description,
   };
 }
 
@@ -417,7 +346,7 @@ function CatalogDescription({ text }) {
 function Logo({ onClick }) {
   return (
     <a className="logo" href="/" onClick={onClick}>
-      <img src="/patrick-tech-media-icon.svg" alt="" />
+      <img src="/patrick-tech-media-icon.svg" width="34" height="34" alt="Patrick Tech" />
       <span>Patrick Tech Store</span>
     </a>
   );
@@ -467,21 +396,40 @@ function StoreFooter({ language, saved, onHome, onNavigate }) {
   );
 }
 
+const englishBadges = {
+  'Đã xác thực': 'Verified',
+  'Đáng tin cậy': 'Trusted',
+  'Hàng nội bộ': 'In-house',
+  'Tạm dừng': 'Paused',
+};
+
 function ProductCard({ product, language, saved, onToggleSave, onBuy, onViewDescription, onTicket, buyLabel, descriptionLabel, ticketLabel }) {
+  const badge = (language === 'en' && englishBadges[product.badge]) || product.badge;
   return (
-    <article className="product-card">
+    <article className={product.outOfStock ? 'product-card is-out-of-stock' : 'product-card'}>
       <div className="product-visual">
-        <img src={product.image} alt={translateCatalogText(product.title, language)} loading="lazy" />
-        <span className="badge verified-badge"><span className="badge-check">✓</span>{language === 'en' ? 'Patrick Tech product' : 'Sản phẩm của Patrick Tech'}</span>
+        <img src={product.image} alt={product.title} width="258" height="258" loading="lazy" />
+      </div>
+      <div className="product-card-status">
+        {badge && (
+          <span className="badge">
+            {product.badge === 'Đã xác thực' && <span className="badge-check" aria-hidden="true">✓</span>}
+            {badge}
+          </span>
+        )}
         <button className={saved ? 'save-button is-saved' : 'save-button'} aria-label={language === 'en' ? 'Save product' : 'Lưu sản phẩm'} aria-pressed={saved} onClick={() => onToggleSave(product.id)}>♡</button>
       </div>
       <div className="product-info">
         <p>{localizedCategory(product, language)}</p>
-        <h3>{translateCatalogText(product.title, language)}</h3>
+        <h3>{product.title}</h3>
         <strong>{formatPrice(product.price, product.priceText, language)}</strong>
         <div className="product-actions-row">
-          <button className="description-button" aria-label={descriptionLabel} title={descriptionLabel} onClick={() => onViewDescription(product)}>{descriptionLabel}</button>
-          <button className="buy-button" onClick={() => onBuy(product)}>{buyLabel}</button>
+          <button className="description-button" onClick={(event) => onViewDescription(product, event.currentTarget)}>{descriptionLabel}</button>
+          {product.outOfStock ? (
+            <a className="buy-button" href={ZALO_LINK} target="_blank" rel="noreferrer">{copy[language].notifyStock}</a>
+          ) : (
+            <button className="buy-button" onClick={(event) => onBuy(product, event.currentTarget)}>{buyLabel}</button>
+          )}
           <button className="ticket-button" onClick={() => onTicket(product)}>{ticketLabel}</button>
         </div>
       </div>
@@ -500,6 +448,8 @@ function ProductDialog({ closeLabel, onClose, children }) {
     <dialog
       ref={dialog}
       className="product-dialog"
+      role="dialog"
+      aria-modal="true"
       aria-labelledby="product-dialog-title"
       onClose={onClose}
       onClick={(event) => {
@@ -529,7 +479,7 @@ function TicketPage({ language, selectedProduct, productTitle, ticketCode, ticke
       <div className="ticket-page-intro">
         <p className="section-kicker">Patrick Tech Support</p>
         <h1>{supportOnly ? t.supportWarranty : t.ticketTitle}</h1>
-        <p>{t.ticketIntro}</p>
+        <p>{requestForms ? t.ticketIntro : t.ticketFallbackIntro}</p>
         {supportOnly && (
           <a className="button button-outline" href={refundPath} onClick={(event) => onNavigate(event, refundPath)}>
             {refundTitle[language]} <b aria-hidden="true">↗</b>
@@ -625,7 +575,19 @@ function TicketPage({ language, selectedProduct, productTitle, ticketCode, ticke
 }
 
 
-const normalizeSearch = text => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();
+function normalizeSearch(text) {
+  return text.toLowerCase().normalize('NFD')
+    .replace(/\p{M}/gu, '')
+    .replace(/đ/g, 'd')
+    .replace(/\b(?:office|microsoft)\s*365\b/g, 'microsoft365')
+    .replace(/\b(?:yt|you\s*tube)\b/g, 'youtube')
+    .replace(/\s+/g, '');
+}
+
+function readStoreFilters() {
+  const params = new URLSearchParams(window.location.search);
+  return { query: params.get('q') || '', category: params.get('cat') || 'all' };
+}
 
 function pageFromLocation() {
   const path = window.location.pathname.replace(/\/+$/, '') + '/';
@@ -636,7 +598,9 @@ function pageFromLocation() {
 
 export default function App() {
   const [language, setLanguage] = useState(() => readStorePreference(languagePreferenceKey) === 'en' ? 'en' : 'vi');
-  const [query, setQuery] = useState('');
+  const [{ query, category }, setFilters] = useState(readStoreFilters);
+  const [menuOpen, setMenuOpen] = useState(false);
+  const modalOpener = useRef(null);
   const [modal, setModal] = useState(null);
   const [notice, setNotice] = useState('');
   const [savedProductIds, setSavedProductIds] = useState(readSavedProductIds);
@@ -644,7 +608,6 @@ export default function App() {
   const [catalogStatus, setCatalogStatus] = useState('loading');
   const [selectedProduct, setSelectedProduct] = useState(null);
   const [activePage, setActivePage] = useState(pageFromLocation);
-  const [activeCategory, setActiveCategory] = useState('all');
   const [ticketSubmitting, setTicketSubmitting] = useState(false);
   const [ticketCode, setTicketCode] = useState('');
   const [ticketProductTitle, setTicketProductTitle] = useState(() => new URLSearchParams(window.location.search).get('product') || '');
@@ -653,30 +616,37 @@ export default function App() {
   const purchaseForm = modal === 'contact' ? getRequestForms(selectedProduct?.title)?.order : null;
   const isLibraryPage = activePage === '/courses/';
   const activeResourceSection = resourceSections.find((section) => section.href === activePage);
-  const localizedProducts = useMemo(() => products.map((product) => ({
-    ...product,
-    title: language === 'en'
-      ? translateCatalogText(product.title, language)
-      : product.title,
-    category: localizedCategory(product, language),
-  })), [products, language]);
-
-  const filteredProducts = useMemo(
-    () => {
-      const search = normalizeSearch(query);
-      return localizedProducts.filter((product) => {
-        const matchesCategory = activeCategory === 'all' || (product.catalogCategory || 'software') === activeCategory;
-        return matchesCategory && (!search || normalizeSearch(
-          [product.title, product.category, product.description].join(' ')
-        ).includes(search));
-      });
-    },
-    [localizedProducts, query, activeCategory]
+  const searchIndex = useMemo(() => products.map((product) => ({
+    product,
+    text: normalizeSearch([product.title, product.description, ...Object.values(catalogCategoryLabels[product.catalogCategory] ?? {})].join(' ')),
+  })).sort((a, b) => Number(a.product.outOfStock) - Number(b.product.outOfStock)), [products]);
+  const visibleCategories = catalogCategoryOptions[language].filter(({ id }) =>
+    id === 'all' || products.some((product) => product.catalogCategory === id)
+  );
+  const activeCategory = visibleCategories.some(({ id }) => id === category) ? category : 'all';
+  const categoryProducts = searchIndex.filter(({ product }) =>
+    activeCategory === 'all' || product.catalogCategory === activeCategory
   );
+  const visibleTags = hashtags.filter((tag) => categoryProducts.some(({ text }) => text.includes(normalizeSearch(tag.slice(1)))));
+  const search = normalizeSearch(query);
+  const filteredProducts = categoryProducts.filter(({ text }) => text.includes(search)).map(({ product }) => product);
+
+  function updateFilters(nextQuery, nextCategory) {
+    setFilters({ query: nextQuery, category: nextCategory });
+    const url = new URL(window.location.href);
+    if (nextQuery.trim()) url.searchParams.set('q', nextQuery);
+    else url.searchParams.delete('q');
+    if (nextCategory === 'all') url.searchParams.delete('cat');
+    else url.searchParams.set('cat', nextCategory);
+    window.history.replaceState(window.history.state, '', url);
+  }
 
   useEffect(() => {
     const restorePage = () => {
       setActivePage(pageFromLocation());
+      setFilters(readStoreFilters());
+      setMenuOpen(false);
+      modalOpener.current = null;
       setSelectedProduct(null);
       setTicketCode('');
       setTicketProductTitle(new URLSearchParams(window.location.search).get('product') || '');
@@ -689,12 +659,15 @@ export default function App() {
   useEffect(() => {
     document.documentElement.lang = language;
     const pageTitles = {
-      '/courses/': language === 'vi' ? 'Thư viện tài liệu' : 'Resource library',
+      '/': 'Premium accounts and digital products',
+      '/courses/': 'Resource library',
+      '/ticket/': 'Orders and warranty support',
       [luckyWheelPath]: luckyWheelTitle[language],
       [refundPath]: refundTitle[language],
     };
     const pageTitle = pageTitles[activePage] ?? activeResourceSection?.label[language];
-    document.title = pageTitle ? `${pageTitle} | Patrick Tech Store` : 'Patrick Tech Store';
+    document.title = (language === 'vi' && pages[activePage]?.title)
+      || (pageTitle ? `${pageTitle} | Patrick Tech Store` : 'Patrick Tech Store');
   }, [activePage, activeResourceSection, language]);
 
   const showNotice = (message) => {
@@ -716,19 +689,31 @@ export default function App() {
     writeStorePreference(savedProductsKey, [...nextIds]);
   };
 
-  const openBuyModal = (product) => {
+  const openBuyModal = (product, opener) => {
+    modalOpener.current = opener;
     setSelectedProduct(product);
     setModal('contact');
   };
 
-  const openDescriptionModal = (product) => {
+  const openDescriptionModal = (product, opener) => {
+    modalOpener.current = opener;
     setSelectedProduct(product);
     setModal('description');
   };
 
-  const selectPage = (page) => {
+  const closeModal = () => {
+    setModal(null);
+    modalOpener.current?.focus({ preventScroll: true });
+    modalOpener.current = null;
+  };
+
+  const selectPage = (page, destination = page) => {
+    modalOpener.current = null;
+    setModal(null);
+    setMenuOpen(false);
     setActivePage(page);
-    window.history.pushState({}, '', page);
+    window.history.pushState({}, '', destination);
+    if (page === '/') setFilters(readStoreFilters());
     window.scrollTo({ top: 0, behavior: 'smooth' });
   };
 
@@ -737,6 +722,7 @@ export default function App() {
 
     event.preventDefault();
     if (activePage === page) {
+      setMenuOpen(false);
       window.scrollTo({ top: 0, behavior: 'smooth' });
       return;
     }
@@ -777,9 +763,7 @@ export default function App() {
       account.warranty_period && `Hạn bảo hành: ${account.warranty_period}`,
       account.issue_description,
     ].filter(Boolean).join('\n')).join('\n\n') : firstAccount?.issue_description;
-    const productTitle = selectedProduct
-      ? (language === 'en' ? translateCatalogText(selectedProduct.title, 'en') : selectedProduct.title)
-      : ticketProductTitle;
+    const productTitle = selectedProduct?.title || ticketProductTitle;
     try {
       const response = await fetch(`${TICKET_LINK.replace(/\/$/, '')}/api/tickets`, {
         method: 'POST',
@@ -804,13 +788,11 @@ export default function App() {
   };
 
   const openTicketPage = (product = null) => {
-    const title = product ? (language === 'en' ? translateCatalogText(product.title, 'en') : product.title) : '';
+    const title = product?.title || '';
     setSelectedProduct(product);
     setTicketProductTitle(title);
     setTicketCode('');
-    setActivePage('/ticket/');
-    window.history.pushState({}, '', title ? `/ticket/?product=${encodeURIComponent(title)}` : '/ticket/');
-    window.scrollTo({ top: 0, behavior: 'smooth' });
+    selectPage('/ticket/', title ? `/ticket/?product=${encodeURIComponent(title)}` : '/ticket/');
   };
 
   useEffect(() => {
@@ -824,6 +806,7 @@ export default function App() {
         const data = await response.json();
         if (active && Array.isArray(data.products)) {
           setProducts(data.products.map(normalizeProduct));
+          setCatalogStatus('ready');
           try {
             const response = await fetch(TICKET_LINK.replace(/\/$/, '') + '/api/store-admin?public=1', {signal: AbortSignal.timeout(6000)});
             if (response.ok) {
@@ -838,7 +821,6 @@ export default function App() {
               if (active) setProducts([...items.values()].map(normalizeProduct));
             }
           } catch { /* Danh mục Zalo vẫn dùng được khi dịch vụ quản trị tạm ngưng. */ }
-          setCatalogStatus('ready');
         } else if (active) {
           setCatalogStatus('error');
         }
@@ -860,21 +842,33 @@ export default function App() {
 
   return (
     <div id="top">
-      <header className="site-header">
+      {activePage === '/' && <a className="skip-products" href="#products">{t.skipProducts}</a>}
+      <header className="site-header" onKeyDown={(event) => {
+        if (menuOpen && event.key === 'Escape') {
+          setMenuOpen(false);
+          document.getElementById('store-menu-toggle')?.focus();
+        }
+      }}>
         <div className="nav-wrap">
           <Logo onClick={goToStore} />
-          <div className="nav-actions">
-            <a className="course-header-button" href="/courses/" aria-current={isLibraryPage ? 'page' : undefined} onClick={(event) => followPageLink(event, '/courses/')}>
-              <BookOpen size={17} aria-hidden="true" />
-              {language === 'vi' ? 'Tài liệu' : 'Resources'}
-            </a>
-            <a className="domain-button" href="https://patricktechmedia.com" target="_blank" rel="noreferrer">{t.visitSite}</a>
+          <div className="header-controls">
             {storefrontForms ? (
               <a className="ticket-header-button" href={storefrontForms.order} target="_blank" rel="noreferrer">{t.headerOrder}</a>
             ) : (
               <button className="ticket-header-button" onClick={() => openTicketPage()}>{t.supportWarranty}</button>
             )}
-            <button className="language-button" onClick={toggleLanguage}>{t.language}</button>
+            <button id="store-menu-toggle" className="store-menu-toggle" type="button" aria-label={t.menu} aria-expanded={menuOpen} aria-controls="store-nav" onClick={() => setMenuOpen((open) => !open)}>
+              <Menu size={24} aria-hidden="true" />
+            </button>
+            <nav id="store-nav" className={menuOpen ? 'store-nav is-open' : 'store-nav'} aria-label={t.menu}>
+              <a className="course-header-button" href="/courses/" aria-current={isLibraryPage ? 'page' : undefined} onClick={(event) => followPageLink(event, '/courses/')}>
+                <BookOpen size={17} aria-hidden="true" />
+                {language === 'vi' ? 'Tài liệu' : 'Resources'}
+              </a>
+              <a className="language-button" href="/ticket/" aria-current={activePage === '/ticket/' ? 'page' : undefined} onClick={(event) => followPageLink(event, '/ticket/')}>{t.supportWarranty}</a>
+              <a className="domain-button" href="https://patricktechmedia.com" target="_blank" rel="noreferrer">{t.visitSite}</a>
+              <button className="language-button" onClick={toggleLanguage}>{t.language}</button>
+            </nav>
           </div>
         </div>
       </header>
@@ -907,37 +901,41 @@ export default function App() {
               <div className="media-grid"></div>
               <img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=960&q=80" alt="Lập trình trên màn hình máy tính" />
               <div className="hero-status"><span></span><div><b>{t.verified}</b><small>{t.digital}</small></div></div>
-              <div className="fee-orb"><span>{t.fee}</span><b>0.50 USD</b></div>
+              <div className="purchase-note">{t.paymentNote}</div>
             </div>
           </div>
         </section>
 
         <section className="search-region" id="explore">
-          <div className="search-bar">
-            <span>⌕</span>
-            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} />
-            <button onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}>{t.find}</button>
-          </div>
+          <form className="search-bar" role="search" onSubmit={(event) => {
+            event.preventDefault();
+            document.getElementById('products')?.focus();
+          }}>
+            <span aria-hidden="true">⌕</span>
+            <input type="search" value={query} onChange={(event) => updateFilters(event.target.value, category)} placeholder={t.search} aria-label={t.find} />
+            <button type="submit">{t.find}</button>
+          </form>
           <div className="category-row">
             <span>{t.categories}</span>
-            {categories[language].map((category) => <button key={category} onClick={() => setQuery(category)}>{category}</button>)}
-            {hashtags.map((tag) => <button key={tag} className="tag-chip" onClick={() => setQuery(tag.replace('#', ''))}>{tag}</button>)}
+            {visibleCategories.filter(({ id }) => id !== 'all').map(({ id, label }) => (
+              <button key={id} onClick={() => updateFilters('', id)}>{catalogCategoryLabels[id]?.[language] || label}</button>
+            ))}
+            {visibleTags.map((tag) => <button key={tag} className="tag-chip" onClick={() => updateFilters(tag.slice(1), activeCategory)}>{tag}</button>)}
           </div>
         </section>
 
-          <section className="content-section products-section" id="products">
+          <section className="content-section products-section" id="products" tabIndex={-1}>
             <div className="section-heading">
               <div><p className="section-kicker">{t.delivery}</p><h2>{t.featured}</h2></div>
-              <a href="#products">{t.viewAll} <b>↗</b></a>
+              <a href="#products" onClick={() => updateFilters('', 'all')}>{t.viewAll} <b>↗</b></a>
             </div>
-            <div className="product-category-picker" role="tablist" aria-label={t.categories}>
-              {catalogCategoryOptions[language].map((category) => (
+            <div className="product-category-picker" role="group" aria-label={t.categories}>
+              {visibleCategories.map((category) => (
                 <button
                   key={category.id}
-                  role="tab"
-                  aria-selected={activeCategory === category.id}
+                  aria-pressed={activeCategory === category.id}
                   className={activeCategory === category.id ? 'is-active' : ''}
-                  onClick={() => setActiveCategory(category.id)}
+                  onClick={() => updateFilters(query, category.id)}
                 >
                   {category.label}
                 </button>
@@ -962,7 +960,7 @@ export default function App() {
                 />
               )) : (
                 <div className="empty-state">
-                  <p>{t.noResult}</p>
+                  <p role="status">{search ? t.noSearchResult(query.trim()) : t.noResult}</p>
                   <div className="empty-state-actions">
                     <a className="button contact-action contact-action-zalo" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
                     <a className="button contact-action contact-action-telegram" href={TELEGRAM_LINK} target="_blank" rel="noreferrer">{t.telegram}</a>
@@ -984,15 +982,15 @@ export default function App() {
       {notice && <div className="toast">{notice}</div>}
 
       {modal && (
-        <ProductDialog closeLabel={t.close} onClose={() => setModal(null)}>
+        <ProductDialog closeLabel={t.close} onClose={closeModal}>
           {modal === 'description' ? (
             <div className="contact-sheet">
               <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
               <h2 id="product-dialog-title">{t.viewDescription}</h2>
               <div className="product-detail-summary">
-                <img src={selectedProduct?.image} alt="" />
+                <img src={selectedProduct?.image} alt="" width="96" height="96" />
                 <div>
-                  <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
+                  <p className="contact-product">{selectedProduct?.title}</p>
                   <dl className="detail-list">
                     <div><dt>{t.priceLabel}</dt><dd>{formatPrice(selectedProduct?.price, selectedProduct?.priceText, language)}</dd></div>
                     <div><dt>{t.sellerLabel}</dt><dd>{selectedProduct?.sellerName || 'Patrick Tech Media'}</dd></div>
@@ -1001,19 +999,21 @@ export default function App() {
               </div>
               <div className="description-sheet">
                 {selectedProduct?.description
-                  ? <CatalogDescription text={language === 'en'
-                    ? translateCatalogText(selectedProduct.description, 'en')
-                    : selectedProduct.description} />
+                  ? <CatalogDescription text={selectedProduct.description} />
                   : t.noDescription}
               </div>
               {selectedProduct?.path ? <a className="catalog-link" href={selectedProduct.path} target="_blank" rel="noreferrer">{t.catalogLink}</a> : null}
-              <button className="button button-primary button-full" onClick={() => setModal('contact')}>{t.contactToBuy}</button>
+              {selectedProduct?.outOfStock ? (
+                <a className="button button-primary button-full" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.notifyStock}</a>
+              ) : (
+                <button className="button button-primary button-full" onClick={() => setModal('contact')}>{t.contactToBuy}</button>
+              )}
             </div>
           ) : (
             <div className="contact-sheet">
               <p className="section-kicker">{localizedCategory(selectedProduct, language)}</p>
               <h2 id="product-dialog-title">{t.contactTitle}</h2>
-              <p className="contact-product">{language === 'en' ? translateCatalogText(selectedProduct?.title, 'en') : selectedProduct?.title}</p>
+              <p className="contact-product">{selectedProduct?.title}</p>
               <div className="contact-links">
                 {purchaseForm && <a className="button button-primary button-full" href={purchaseForm} target="_blank" rel="noreferrer">{t.openOrderForm}</a>}
                 <a className="button button-primary button-full" href={ZALO_LINK} target="_blank" rel="noreferrer">{t.zalo}</a>
diff --git a/src/catalog-text.js b/src/catalog-text.js
new file mode 100644
index 0000000..19db082
--- /dev/null
+++ b/src/catalog-text.js
@@ -0,0 +1,33 @@
+import { decodeHTMLStrict } from 'entities';
+
+export function cleanCatalogText(value) {
+  return typeof value === 'string' ? decodeHTMLStrict(value)
+    .replace(/\r\n?/g, '\n')
+    .replace(/[^\S\n]+/g, ' ')
+    .replace(/,(?: *,)+/g, ',')
+    .replace(/\](?=[\p{L}\p{N}])/gu, '] ')
+    .replace(/\bWebsibe\b/gi, 'Website')
+    .replace(/\bAntigrafity\b/gi, 'Antigravity')
+    .replace(/\b1 months\b/gi, '1 month')
+    .trim() : '';
+}
+
+export function isOutOfStock(priceText) {
+  return /^(?:hết(?: hàng)?|tạm hết(?: hàng)?|tạm ngưng)[.!]?$/iu.test(cleanCatalogText(priceText));
+}
+
+export function cleanCatalogProduct(product) {
+  const priceText = cleanCatalogText(product.priceText);
+  const description = cleanCatalogText(product.description)
+    .replace(/<br\s*\/?>/gi, '\n')
+    .replace(/<\/p>/gi, '\n\n')
+    .replace(/<\/?[a-z][\w-]*(?:\s[^<>]*)?\/?>/gi, ' ')
+    .split('\n')
+    .map((line) => line.trim())
+    .filter((line) => !isOutOfStock(priceText) || !/^(?:[✅✔✓*•\-]\s*)*Tình trạng\s*:\s*Sẵn hàng[.!]?$/iu.test(line))
+    .join('\n')
+    .replace(/\n{3,}/g, '\n\n')
+    .trim();
+
+  return { ...product, title: cleanCatalogText(product.title), description, priceText };
+}
diff --git a/src/store-metadata.js b/src/store-metadata.js
new file mode 100644
index 0000000..c83ba2c
--- /dev/null
+++ b/src/store-metadata.js
@@ -0,0 +1,21 @@
+export const STORE_URL = 'https://patricktechmedia.store';
+export const ZALO_LINK = 'https://zalo.me/0933684560';
+export const TELEGRAM_LINK = 'https://t.me/Patrick_Tech_Fullapp';
+
+export const pages = {
+  '/': {
+    title: 'Tài khoản Premium và tài nguyên số | Patrick Tech Store',
+    description: 'Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram.',
+    type: 'website',
+  },
+  '/courses/': {
+    title: 'Thư viện tài liệu | Patrick Tech Store',
+    description: 'Tìm hướng dẫn sử dụng và tài liệu khóa học tại Patrick Tech Store. Chọn nội dung theo nhu cầu và xem các tài nguyên do Patrick Tech tuyển chọn hoặc phát triển.',
+    type: 'website',
+  },
+  '/ticket/': {
+    title: 'Đặt hàng và bảo hành | Patrick Tech Store',
+    description: 'Mở biểu mẫu đặt hàng hoặc yêu cầu bảo hành của Patrick Tech Store. Xem kênh hỗ trợ qua Zalo và Telegram. Biểu mẫu bảo hành yêu cầu đăng nhập Google.',
+    type: 'website',
+  },
+};
diff --git a/src/styles.css b/src/styles.css
index 48b7afc..9dc3b79 100644
--- a/src/styles.css
+++ b/src/styles.css
@@ -591,34 +591,16 @@ nav{display:flex;gap:28px;margin-right:auto;margin-left:28px}.nav-tab{font-size:
 
   .product-info h3,
   .product-info strong,
-  .product-actions-row button {
+  .product-actions-row :is(button, a) {
     overflow-wrap: anywhere;
   }
 
-  .product-actions-row button {
+  .product-actions-row :is(button, a) {
     padding-inline: 7px;
     text-align: center;
     white-space: normal;
   }
 
-  .product-visual .badge {
-    top: 6px;
-    left: 6px;
-    max-width: calc(100% - 48px);
-    padding: 4px 6px;
-    border-radius: 6px;
-    font-size: 9px;
-    line-height: 1.25;
-  }
-
-  .product-visual .badge-check {
-    flex-shrink: 0;
-  }
-
-  .product-visual .save-button {
-    top: 6px;
-    right: 6px;
-  }
 }
 
 @media (max-width: 560px) {
@@ -638,3 +620,141 @@ nav{display:flex;gap:28px;margin-right:auto;margin-left:28px}.nav-tab{font-size:
     grid-column: 1 / -1;
   }
 }
+
+/* Store navigation, keyboard focus and catalog controls. */
+:where(button, a, input, select, textarea, summary):focus-visible {
+  outline: 3px solid var(--navy);
+  outline-offset: 2px;
+}
+
+.skip-products {
+  position: fixed;
+  z-index: 25;
+  inset: 8px auto auto 8px;
+  transform: translateY(-150%);
+  padding: 12px;
+  background: var(--ink);
+  color: #fff;
+  border-radius: 6px;
+}
+
+.skip-products:focus { transform: none; }
+.store-footer a:focus-visible { outline-color: var(--accent); }
+#products { scroll-margin-top: 76px; }
+
+.header-controls,
+.store-nav {
+  display: flex;
+  align-items: center;
+  gap: 8px;
+}
+
+.store-nav { position: static; margin: 0; padding: 0; border: 0; background: transparent; box-shadow: none; flex-direction: row; }
+.header-controls .store-menu-toggle { display: none; }
+.header-controls :is(a, button) {
+  display: inline-flex;
+  justify-content: center;
+  align-items: center;
+  min-height: 44px;
+  font-size: max(12px, 0.75rem);
+}
+
+.purchase-note {
+  position: absolute;
+  z-index: 2;
+  right: 0;
+  bottom: -10px;
+  max-width: min(100%, 275px);
+  padding: 12px 16px;
+  border-radius: 8px;
+  background: var(--accent);
+  color: var(--ink);
+  font-size: 13px;
+  font-weight: 800;
+}
+
+.category-row button,
+.product-category-picker button,
+.search-bar button,
+.product-actions-row :is(button, a),
+.ticket-contact-strip a,
+.modal-close {
+  min-height: 44px;
+  font-size: max(12px, 0.75rem);
+}
+
+.category-row,
+.product-category-picker { padding-inline: 5px; }
+.search-bar input:focus-visible { outline: 3px solid var(--navy); outline-offset: 2px; }
+.product-actions-row :is(.buy-button, .ticket-button) { white-space: normal; text-align: center; overflow-wrap: anywhere; }
+.product-actions-row a.buy-button { display: grid; place-items: center; text-decoration: none; }
+.modal-close { min-width: 44px; font-size: 25px; }
+.modal h2 { padding-right: 32px; }
+
+.product-card-status {
+  display: flex;
+  align-items: center;
+  justify-content: flex-end;
+  gap: 4px;
+  margin-top: 4px;
+}
+
+.product-card-status .badge {
+  position: static;
+  margin-right: auto;
+  padding: 4px 6px;
+  border-radius: 6px;
+  background: #e5f1eb;
+  color: #194936;
+  font-size: max(12px, 0.75rem);
+  overflow-wrap: anywhere;
+}
+
+.badge-check { flex: 0 0 16px; background: #146344; color: #fff; font-size: 12px; }
+.product-card .save-button { position: static; flex: 0 0 44px; width: 44px; height: 44px; }
+.product-card .save-button:focus-visible { outline: 3px solid var(--navy); outline-offset: 2px; }
+.product-card.is-out-of-stock .product-visual img { opacity: .8; }
+.product-info { padding-top: 6px; }
+.product-info > p { color: #52635c; font-size: max(12px, 0.75rem); }
+.section-kicker, .hero-status small { font-size: max(12px, 0.75rem); }
+.ticket-contact-strip a { display: inline-flex; align-items: center; }
+
+@media (max-width: 900px) {
+  .purchase-note {
+    position: static;
+    display: flex;
+    align-items: center;
+    max-width: none;
+    padding: 9px 12px;
+    border-radius: 6px;
+  }
+}
+
+@media (max-width: 767px) {
+  .site-header { height: 48px; }
+  .nav-wrap { height: 100%; flex-wrap: nowrap; gap: 6px; padding: 0 10px; }
+  .site-header .logo { gap: 5px; min-height: 44px; }
+  .site-header .logo img { width: 28px; height: 28px; }
+  .site-header .logo span { font-size: 13px; }
+  .header-controls { gap: 4px; }
+  .header-controls .ticket-header-button { white-space: normal; text-align: center; padding: 4px 7px; }
+  .header-controls .store-menu-toggle {
+    display: grid;
+    place-items: center;
+    width: 44px;
+    padding: 0;
+    background: transparent;
+    color: var(--ink);
+  }
+  .store-nav {
+    display: none;
+    position: absolute;
+    inset: 100% 0 auto;
+    padding: 12px;
+    border-bottom: 1px solid var(--line);
+    background: var(--paper);
+    box-shadow: 0 12px 20px #10231f1a;
+  }
+  .store-nav.is-open { display: flex; align-items: stretch; flex-direction: column; }
+  #products { scroll-margin-top: 48px; }
+}
diff --git a/vite.config.js b/vite.config.js
index 50a5d42..918d244 100644
--- a/vite.config.js
+++ b/vite.config.js
@@ -3,6 +3,7 @@ import react from '@vitejs/plugin-react';
 import { createHash } from 'node:crypto';
 import { copyFile, mkdir, readFile, writeFile } from 'node:fs/promises';
 import { resolve } from 'node:path';
+import { writeStoreSeo } from './scripts/build-seo.mjs';
 
 export default defineConfig({
   plugins: [
@@ -17,6 +18,7 @@ export default defineConfig({
           await mkdir(directory, { recursive: true });
           await copyFile(resolve(root, 'index.html'), resolve(directory, 'index.html'));
         }
+        await writeStoreSeo(root, await readFile(resolve(root, 'index.html'), 'utf8'));
 
         const adminDirectory = resolve(root, 'quanly');
         const adminIndex = resolve(adminDirectory, 'index.html');
```

### Git show của commit triển khai chính

```text
commit 45308a803668a73e996f2ca9d163dd13a95044bb
Author:     phupatrick <107125221+phupatrick@users.noreply.github.com>
AuthorDate: Tue Dec 22 01:48:10 2026 +0700
Commit:     phupatrick <107125221+phupatrick@users.noreply.github.com>
CommitDate: Tue Dec 22 01:48:10 2026 +0700

    store: SEO, 404, search/i18n fixes, catalog sanitize, a11y

 data/catalog-overrides.json       |   10 +
 package-lock.json                 |   20 +-
 package.json                      |    2 +-
 public/404.html                   |   37 +
 public/robots.txt                 |    1 +
 public/store-social.png           |  Bin 0 -> 20114 bytes
 reports/codex-2026-12-22-store.md | 2110 +++++++++++++++++++++++++++++++++++++
 scripts/build-catalog.mjs         |   20 +-
 scripts/build-seo.mjs             |   84 ++
 src/App.jsx                       |  348 +++---
 src/catalog-text.js               |   33 +
 src/store-metadata.js             |   21 +
 src/styles.css                    |  160 ++-
 vite.config.js                    |    2 +
 14 files changed, 2647 insertions(+), 201 deletions(-)
```

### Diff phục hồi Content Signals

```diff
diff --git a/public/robots.txt b/public/robots.txt
index 80ed1da..a9f9d20 100644
--- a/public/robots.txt
+++ b/public/robots.txt
@@ -1 +1,26 @@
+# As a condition of accessing this website, you agree to abide by the following
+# content signals:
+
+# (a)  If a content-signal = yes, you may collect content for the corresponding
+#      use.
+# (b)  If a content-signal = no, you may not collect content for the
+#      corresponding use.
+# (c)  If the website operator does not include a content signal for a
+#      corresponding use, the website operator neither grants nor restricts
+#      permission via content signal with respect to the corresponding use.
+
+# The content signals and their meanings are:
+
+# search:   building a search index and providing search results (e.g., returning
+#           hyperlinks and short excerpts from your website's contents). Search does not
+#           include providing AI-generated search summaries.
+# ai-input: inputting content into one or more AI models (e.g., retrieval
+#           augmented generation, grounding, or other real-time taking of content for
+#           generative AI search answers).
+# ai-train: training or fine-tuning AI models.
+
+# ANY RESTRICTIONS EXPRESSED VIA CONTENT SIGNALS ARE EXPRESS RESERVATIONS OF
+# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT
+# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.
+
 Sitemap: https://patricktechmedia.store/sitemap.xml
```

### Head của https://patricktechmedia.store/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
    <link rel="apple-touch-icon" href="/favicon.svg?v=1" />
    <title>Tài khoản Premium và tài nguyên số | Patrick Tech Store</title>
    <meta name="description" content="Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram." />
    <link rel="canonical" href="https://patricktechmedia.store/" />
    <meta property="og:title" content="Tài khoản Premium và tài nguyên số | Patrick Tech Store" />
    <meta property="og:description" content="Khám phá tài khoản Premium, API Key, công cụ và phần mềm số tại Patrick Tech Store. Xem danh mục, giá bằng VNĐ và liên hệ đặt hàng qua Zalo hoặc Telegram." />
    <meta property="og:url" content="https://patricktechmedia.store/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://patricktechmedia.store/store-social.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://patricktechmedia.store/#organization","name":"Patrick Tech Store","url":"https://patricktechmedia.store/","logo":"https://patricktechmedia.store/patrick-tech-media-icon.svg","sameAs":["https://zalo.me/0933684560","https://t.me/Patrick_Tech_Fullapp"]},{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói UNLIMITED (Không Giới Hạn) 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264152","description":"[Add Family] Gemini Ultra X20 - Gói UNLIMITED (Không Giới Hạn) 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\nChính sách Credit: Sử dụng hết credit sẽ được hỗ trợ fill ngay trong khung giờ hành chính (10h sáng - 22h đêm).\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 1 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: Không giới hạn (Unlimited). (Giải thích: Khách hàng có thể thoải mái sử dụng AI để chat, lập trình, tạo hình ảnh, video với cường độ cao mà không lo bị hết Credit giữa chừng).\n\nQuyền lợi nổi bật\n\n☁️️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/8388186994667754358/05de06c536afb6f1efbe.jpg","url":"https://catalog.zalo.me/?pid=539f76bb7bfe92a0cbef","offers":{"@type":"Offer","price":14400000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":2,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Full Family 25K Credit 12 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264151","description":"[Full Family] Gemini Ultra X20 - Gói Full Family 25K Credit 12 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nBàn giao nguyên Family độc lập cho khách.\n\nThời hạn 12 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhách hàng toàn quyền sử dụng và làm Family Manager (chủ phòng).\n\nHạn mức: 25.000 Credit độc quyền. (Giải thích: Bạn sở hữu toàn bộ lượng Credit này để thoải mái thực hiện các lệnh yêu cầu AI như chat, làm code, tạo hình ảnh/video mà không phải chia sẻ với ai khác ngoài các thành viên bạn tự thêm vào).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/8824578483416978345/cc30cc2bfc417c1f2550.jpg","url":"https://catalog.zalo.me/?pid=31651b411604ff5aa615","offers":{"@type":"Offer","price":21600000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":3,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Full Family 25K Credit 6 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264150","description":"[Full Family] Gemini Ultra X20 - Gói Full Family 25K Credit 6 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nBàn giao nguyên Family độc lập cho khách.\n\nThời hạn 6 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhách hàng toàn quyền sử dụng và làm Family Manager (chủ phòng).\n\nHạn mức: 25.000 Credit độc quyền. (Giải thích: Bạn sở hữu toàn bộ lượng Credit này để thoải mái thực hiện các lệnh yêu cầu AI như chat, làm code, tạo hình ảnh/video mà không phải chia sẻ với ai khác ngoài các thành viên bạn tự thêm vào).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/769692709421350461/8bbc84a7b4cd34936ddc.jpg","url":"https://catalog.zalo.me/?pid=55cc7ee873ad9af3c3bc","offers":{"@type":"Offer","price":14760000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":4,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Full Family 25K Credit 3 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264149","description":"[Full Family] Gemini Ultra X20 - Gói Full Family 25K Credit 3 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nBàn giao nguyên Family độc lập cho khách.\n\nThời hạn 3 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhách hàng toàn quyền sử dụng và làm Family Manager (chủ phòng).\n\nHạn mức: 25.000 Credit độc quyền. (Giải thích: Bạn sở hữu toàn bộ lượng Credit này để thoải mái thực hiện các lệnh yêu cầu AI như chat, làm code, tạo hình ảnh/video mà không phải chia sẻ với ai khác ngoài các thành viên bạn tự thêm vào).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/4568759327910917470/4b5a79bd4dd7cd8994c6.jpg","url":"https://catalog.zalo.me/?pid=87d6aff2a2b74be912a6","offers":{"@type":"Offer","price":7560000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":5,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Dùng Chung 750K Credit 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264148","description":"[Add Family] Gemini Ultra X20 - Gói Dùng Chung 750K Credit 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\nChính sách Credit: Mỗi ngày hệ thống tự động fill lại credit 1 lần.\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 1 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: 750.000 Credit dùng chung. (Giải thích: Phù hợp cho nhu cầu dùng AI mật độ cao. Credit dùng để tiêu hao cho các tác vụ nặng như tạo hình ảnh, video, phân tích dữ liệu chuyên sâu. Hạn mức khổng lồ này được dùng chung trong Family).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/5232174704945395527/bcb38d54b93e3960602f.jpg","url":"https://catalog.zalo.me/?pid=f56fdc4bd10e3850611f","offers":{"@type":"Offer","price":6300000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":6,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 1 Năm - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264147","description":"[Add Family] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 1 Năm - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 12 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: 25.000 Credit dùng chung. (Giải thích: Credit là đơn vị tiêu hao khi bạn yêu cầu AI thực hiện các tác vụ như chat, truy vấn, phân tích dữ liệu, viết code, tạo hình ảnh/video. Hạn mức này được chia sẻ chung cho các thành viên trong Family).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/476932721902765091/96cdad2a9940191e4051.jpg","url":"https://catalog.zalo.me/?pid=34a11a8517c0fe9ea7d1","offers":{"@type":"Offer","price":4500000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":7,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 6 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264146","description":"[Add Family] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 6 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 6 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: 25.000 Credit dùng chung. (Giải thích: Credit là đơn vị tiêu hao khi bạn yêu cầu AI thực hiện các tác vụ như chat, truy vấn, phân tích dữ liệu, viết code, tạo hình ảnh/video. Hạn mức này được chia sẻ chung cho các thành viên trong Family).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/4768961010013574427/dbc4e223d64956170f58.jpg","url":"https://catalog.zalo.me/?pid=ba7a955e981b7145280a","offers":{"@type":"Offer","price":2700000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":8,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 3 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264144","description":"[Add Family] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 3 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 3 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: 25.000 Credit dùng chung. (Giải thích: Credit là đơn vị tiêu hao khi bạn yêu cầu AI thực hiện các tác vụ như chat, truy vấn, phân tích dữ liệu, viết code, tạo hình ảnh/video. Hạn mức này được chia sẻ chung cho các thành viên trong Family).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/8453420499202372703/8134bdd389b909e750a8.jpg","url":"https://catalog.zalo.me/?pid=9b09b62dbb6852360b79","offers":{"@type":"Offer","price":1980000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":9,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264143","description":"[Add Family] Gemini Ultra X20 - Gói Dùng Chung 25K Credit 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Vui lòng đặt trước (sẽ giao trong 3 ngày)\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 1 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nHạn mức: 25.000 Credit dùng chung. (Giải thích: Credit là đơn vị tiêu hao khi bạn yêu cầu AI thực hiện các tác vụ như chat, truy vấn, phân tích dữ liệu, viết code, tạo hình ảnh/video. Hạn mức này được chia sẻ chung cho các thành viên trong Family).\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.","image":"https://f1-zpprd.zdn.vn/684510105893413630/db25f9c2cda84df614b9.jpg","url":"https://catalog.zalo.me/?pid=7c464e624327aa79f336","offers":{"@type":"Offer","price":720000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":10,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói 0 Credit 1 Năm - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264141","description":"[Add Family] Gemini Ultra X20 - Gói 0 Credit 1 Năm - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 12 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.\n📢 Lưu ý tạo Video (cho gói 0 Credit): Vui lòng chuyển sang dùng Google Vids (tạo video Omni 10s) tại: https://workspace.google.com/intl/vi/products/vids/ (Chỉ dùng trên máy tính).","image":"https://f1-zpprd.zdn.vn/5249721000717211258/73fa180f1365933bca74.jpg","url":"https://catalog.zalo.me/?pid=c509f52df86811364879","offers":{"@type":"Offer","price":3240000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":11,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói 0 Credit 3 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264139","description":"[Add Family] Gemini Ultra X20 - Gói 0 Credit 3 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Sẵn hàng\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 3 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.\n📢 Lưu ý tạo Video (cho gói 0 Credit): Vui lòng chuyển sang dùng Google Vids (tạo video Omni 10s) tại: https://workspace.google.com/intl/vi/products/vids/ (Chỉ dùng trên máy tính).","image":"https://f1-zpprd.zdn.vn/4291410144589934845/e4cd80388b520b0c5243.jpg","url":"https://catalog.zalo.me/?pid=896abf4eb20b5b55021a","offers":{"@type":"Offer","price":1494000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":12,"item":{"@type":"Product","name":"[Chính Chủ] Gemini Ultra X20 - Gói 0 Credit 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3264137","description":"[Add Family] Gemini Ultra X20 - Gói 0 Credit 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nTình trạng: Vui lòng đặt trước (sẽ giao trong 3 ngày)\n\nThông tin gói\n\nThêm vào Gemini Ultra X20 Family.\n\nThời hạn 1 tháng.\n\nSử dụng trên Gmail chính chủ của khách.\n\nKhông đổi email, không mất dữ liệu.\n\nKhông có quyền Family Manager.\n\nQuyền lợi nổi bật\n\n☁️ Quota Antigravity dùng chung cả fam.\n🤖 Gemini Ultra X20.\n📢 Lưu ý tạo Video (cho gói 0 Credit): Vui lòng chuyển sang dùng Google Vids (tạo video Omni 10s) tại: https://workspace.google.com/intl/vi/products/vids/ (Chỉ dùng trên máy tính).","image":"https://f1-zpprd.zdn.vn/3339849411067571469/ba43dab6d1dc518208cd.jpg","url":"https://catalog.zalo.me/?pid=727046544b11a24ffb00","offers":{"@type":"Offer","price":450000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":13,"item":{"@type":"Product","name":"[Cấp Riêng] Supper Grok 10 ngày, Bảo hành 7 ngày","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3251069","description":"✅ Bảo hành Full trong suốt 7 ngày sử dụng.\n\n📋 Thông tin gói\nSuper Grok Trial 7D-BH7D-có thể hold bill 9-10d?\n\n📝 Mô tả:\n- Super Grok Trial 7D - Bảo hành 7d (có thể trôi vài tiếng do reg trước) - có khả năng hold bill 9-10d khi ko bấm hủy gói\n- Reg hotmail\n- Nên đổi pass nhé\n- Không đổi mail để dễ check bảo hành khi bị lỗi - KBH nếu đổi mail\nHình thức: Cấp tài khoản riêng.\n\nGói: Super Grok.\nThời hạn: 7 ngày.\nBảo hành: Full.\nTài khoản sử dụng riêng, không dùng chung.\nKích hoạt nhanh, sử dụng ngay sau khi nhận tài khoản.\n\n🚀 Quyền lợi nổi bật\n\n🤖 Super Grok\n\nTruy cập các tính năng nâng cao của Grok theo quyền lợi gói hiện hành.\nHạn mức sử dụng cao hơn tài khoản miễn phí.\nHỗ trợ các nhu cầu hỏi đáp, phân tích và xử lý nội dung bằng AI.\nTruy cập các tính năng AI nâng cao được X/Grok hỗ trợ.\n\n⚡ Ưu điểm\n\nTài khoản cấp riêng, sử dụng độc lập.\nKhông phải dùng chung với người khác.\nPhù hợp dùng thử hoặc nhu cầu ngắn hạn.\nCó thể gia hạn khi hết thời hạn nếu shop còn hàng.\n\n🔒 Lưu ý sử dụng\n\nKhông tự ý thay đổi thông tin đăng nhập trong thời gian bảo hành.\nKhông chia sẻ tài khoản cho người khác để đảm bảo ổn định.\nMột số model, tính năng và hạn mức có thể thay đổi theo chính sách của Grok.\nNếu phát sinh lỗi, liên hệ shop để được hỗ trợ trong thời gian bảo hành.","image":"https://f1-zpprd.zdn.vn/426683316711789021/259a8b245941d91f8050.jpg","url":"https://catalog.zalo.me/?pid=af506f2162648b3ad275","offers":{"@type":"Offer","price":135000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":14,"item":{"@type":"Product","name":"[Cấp Riêng] Hypic Vip 1 năm, BHF","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245345","description":"171.000 đ","image":"https://f1-zpprd.zdn.vn/8470906320853437869/99d8d21d564fd6118f5e.jpg","url":"https://catalog.zalo.me/?pid=75f0e99fe4da0d8454cb","offers":{"@type":"Offer","price":171000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":15,"item":{"@type":"Product","name":"[Chính Chủ] Elsa Premium 1 năm, Bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245095","description":"Elsa Pro chính chủ 522k/1 năm, bảo hành full\nElsa Premium chính chủ 508k/3 tháng, 1080k/1 năm","image":"https://f1-zpprd.zdn.vn/1047401434140297535/4fa868f211a091fec8b1.jpg","url":"https://catalog.zalo.me/?pid=2f08b566b823517d0832","offers":{"@type":"Offer","price":1080000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":16,"item":{"@type":"Product","name":"[Chính Chủ] Elsa Premium 3 tháng, Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245093","description":"Elsa Pro chính chủ 522k/1 năm, bảo hành full\nElsa Premium chính chủ 508k/3 tháng, 1080k/1 năm","image":"https://f1-zpprd.zdn.vn/8753002592802562063/2d9c0bc67294f2caab85.jpg","url":"https://catalog.zalo.me/?pid=b915217b2c3ec5609c2f","offers":{"@type":"Offer","price":508000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":17,"item":{"@type":"Product","name":"[Cấp Riêng] ElevenLabs Creator 1 tháng, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223682","description":"Acc cấp riêng, bảo hành full\nDung lượng Credits: 121.000 credits/tháng (tương đương khoảng ~120 phút đọc Text-to-Speech với các mô hình tiêu chuẩn).\nTính năng nổi bật:\nHỗ trợ Professional Voice Cloning (PVC) — nhân bản giọng nói chuyên sâu với độ chính xác và cảm xúc cao (cần mẫu âm thanh dài).\nGiấy phép sử dụng thương mại (Commercial License).\nXuất file âm thanh chất lượng cao (192 kbps qua API / Studio).\nTruy cập các công cụ bổ trợ: Text to Speech, Speech to Text, AI Dubbing, Voice Changer, Sound Effects.\nCho phép cộng dồn (roll over) số credit chưa dùng tối đa trong 2 tháng (khi duy trì gói đăng ký).","image":"https://f1-zpprd.zdn.vn/4247038978264704011/0221234726fba7a5feea.jpg","url":"https://catalog.zalo.me/?pid=960ba9d1a4944dca1485","offers":{"@type":"Offer","price":378000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":18,"item":{"@type":"Product","name":"[Cấp Riêng] CapCut Pro 6 tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223667","description":"Capcut Pro Cá Nhân 6 tháng - Bảo hành Full.\n\n- CẦN ĐỔI MAIL CỦA TÀI KHOẢN SAU KHI MUA HÀNG TRONG VÒNG 2 NGÀY.\n\n- Format: mail | password | UID\n\n- Mail website: https://generator.email/\n\n- ĐĂNG NHẬP 2 THIẾT BỊ (kbh lỗi truy cập thường xuyên)","image":"https://f1-zpprd.zdn.vn/8885079258007766531/055953444cf8cda694e9.jpg","url":"https://catalog.zalo.me/?pid=6dfba321ae64473a1e75","offers":{"@type":"Offer","price":378000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":19,"item":{"@type":"Product","name":"[Cấp Riêng] CapCut Pro Team Full Date 30 Ngày - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223665","description":"[Cấp Riêng] CapCut Pro Team Full Date 30 Ngày - Bảo Hành Full\n\n✅ **Bảo hành Full gói Pro trong 30 ngày.**\nHỗ trợ xử lý nhanh nếu tài khoản mất quyền Pro trong thời gian bảo hành.\n\n⚠️ **Lưu ý quan trọng**\n\n* Tài khoản **CapCut Pro Team Full Date**, **Pay sạch**.\n* **Được phép đổi mật khẩu** sau khi nhận tài khoản.\n* Chỉ nên sử dụng trên **tối đa 2 thiết bị** để đảm bảo ổn định.\n* Nếu bạn là **Seller**, **không nên đăng nhập kiểm tra tài khoản** trước khi giao vì sẽ tính thêm thiết bị đăng nhập. Nên gửi trực tiếp cho khách để đảm bảo đủ số thiết bị.\n\n### Thông tin gói\n\n* Hình thức: **Cấp tài khoản riêng**.\n* Gói: **CapCut Pro Team Full Date**.\n* Thời hạn: **30 ngày**.\n* Thiết bị: **Tối đa 2 thiết bị**.\n* Bảo hành: **Full 30 ngày**.\n\n### Quyền lợi nổi bật\n\n🎬 **CapCut Pro Team đầy đủ**\n\n* Mở khóa toàn bộ tính năng Pro.\n* Xuất video chất lượng cao, không watermark.\n* Truy cập kho hiệu ứng, template, font, sticker và tài nguyên Premium.\n\n🤖 **Công cụ AI**\n\n* Sử dụng các tính năng AI của CapCut theo quyền lợi hiện hành như AI Subtitle, AI Enhance, AI Background, AI Effects và nhiều công cụ hỗ trợ chỉnh sửa khác.\n\n💻 **Đa nền tảng**\n\n* Sử dụng trên **Android, iPhone, Windows và macOS**.\n* Đồng bộ dự án giữa điện thoại và máy tính.\n\n🔐 **Đổi mật khẩu**\n\n* Được phép **đổi mật khẩu** để tăng tính riêng tư.\n\n📧 **Thông tin đăng nhập**\n\n* Định dạng: **Email | Mật khẩu CapCut**.\n* Truy cập **hộp thư được cấp**:\n\n* Có kèm mật khẩu mail: truy cập **https://mailtemp.vn/** và đăng nhập bằng email + mật khẩu được cung cấp.\n* Không có mật khẩu mail: truy cập **https://tinyhost.shop/** để nhận email xác minh.\n\n🛡️ **Chính sách bảo hành**\n\n* **Bảo hành Full gói Pro trong 30 ngày.**\n* Hỗ trợ **đổi email tối đa 2 lần** nếu tài khoản bị truy cập quá thường xuyên.\n* **Không được thay đổi Username**, nếu thay đổi sẽ không được áp dụng chính sách hỗ trợ đổi email.\n\n🔒 **Lưu ý sử dụng**\n\n* Không đăng nhập quá **2 thiết bị**.\n* Không chia sẻ tài khoản cho nhiều người cùng sử dụng.\n* Liên hệ shop ngay khi gặp sự cố để được hỗ trợ nhanh nhất.","image":"https://f1-zpprd.zdn.vn/3049633569826852884/ed3aa527ba9b3bc5628a.jpg","url":"https://catalog.zalo.me/?pid=d0881c521117f849a106","offers":{"@type":"Offer","price":68000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":20,"item":{"@type":"Product","name":"[Cấp Riêng] CapCut Pro 7 Ngày - Bảo Hành Mất Gói Pro","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223664","description":"[Cấp Riêng] CapCut Pro 7 Ngày - Bảo Hành Mất Gói Pro\n\n✅ **Bảo hành nếu mất gói Pro.**\nHỗ trợ xử lý nhanh nếu tài khoản bị mất quyền Pro trong thời gian bảo hành.\n\n⚠️ **Lưu ý quan trọng**\n\n* Đăng nhập bằng **Email + Mật khẩu** do shop cung cấp.\n* Có thể sử dụng trên **điện thoại và máy tính (PC)**.\n* **Chỉ bảo hành trường hợp mất gói Pro**, không bảo hành các lỗi phát sinh do người dùng sử dụng sai cách.\n* Để sử dụng ổn định, **chỉ nên đăng nhập tối đa 2 thiết bị**.\n\n### Thông tin gói\n\n* Hình thức: **Cấp tài khoản riêng**.\n* Gói: **CapCut Pro**.\n* Thời hạn: **7 ngày**.\n* Đăng nhập nhanh bằng Email và Mật khẩu.\n\n### Quyền lợi nổi bật\n\n🎬 **CapCut Pro đầy đủ**\n\n* Mở khóa toàn bộ tính năng Pro.\n* Xuất video chất lượng cao, không watermark theo quyền lợi hiện hành của CapCut.\n\n🤖 **Công cụ AI**\n\n* Sử dụng các tính năng AI của CapCut theo quyền lợi hiện hành như AI Subtitle, AI Enhance, AI Background, AI Effects và nhiều công cụ hỗ trợ chỉnh sửa khác.\n\n✨ **Kho tài nguyên Premium**\n\n* Hàng nghìn template, hiệu ứng, transition, font, sticker, âm thanh và tài nguyên cao cấp.\n\n💻 **Đa nền tảng**\n\n* Sử dụng trên **Android, iPhone, Windows và macOS**.\n* Đồng bộ dự án giữa điện thoại và máy tính.\n\n🔒 **Lưu ý sử dụng**\n\n* **Không đăng nhập quá 2 thiết bị.**\n* Nếu cố tình đăng nhập từ **3 thiết bị trở lên**, tài khoản có thể bị lỗi đăng nhập, lỗi truy cập hoặc bị khóa.\n* **Các trường hợp vi phạm giới hạn thiết bị sẽ không được bảo hành.**\n* Do chính sách của CapCut có thể thay đổi theo thời gian, vui lòng sử dụng đúng hướng dẫn để đảm bảo tài khoản hoạt động ổn định.","image":"https://f1-zpprd.zdn.vn/1493457136983494750/c1448b5994e515bb4cf4.jpg","url":"https://catalog.zalo.me/?pid=d59f18451500fc5ea511","offers":{"@type":"Offer","price":15000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":21,"item":{"@type":"Product","name":"[Chính Chủ] Canva Pro 1 Năm - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223086","description":"### [Add Team] Canva Pro 1 Năm - Bảo Hành Full\n\n✅ **Bảo hành Full** trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ **Lưu ý**\n\n* Thêm trực tiếp vào **Canva Team** trên tài khoản Canva chính chủ.\n* Không đổi email, không mất dữ liệu.\n* Có thể gia hạn khi hết thời gian sử dụng.\n* Không tự ý rời Team trong thời gian bảo hành.\n* Một số tính năng AI có thể thay đổi theo chính sách hiện hành của Canva.\n\n**Thông tin gói**\n\n* Hình thức: **Add Team Canva Pro**.\n* Thời hạn: **1 năm**.\n* Bảo hành: **Full**.\n* Kích hoạt nhanh, sử dụng ngay sau khi được thêm vào Team.\n\n### Quyền lợi nổi bật\n\n🎨 **Canva Pro đầy đủ**\n\n* Mở khóa toàn bộ tính năng Canva Pro.\n* Truy cập hàng triệu mẫu thiết kế, ảnh, video, icon, sticker và font Premium.\n\n🤖 **Canva AI**\n\n* Sử dụng Magic Studio, Magic Design, Magic Write, AI tạo hình ảnh và nhiều công cụ AI khác theo quyền lợi hiện hành của Canva.\n\n👥 **Làm việc theo Team**\n\n* Chia sẻ và cộng tác theo thời gian thực.\n* Quản lý thương hiệu, thư mục và tài nguyên dễ dàng.\n\n🪄 **Công cụ thiết kế chuyên nghiệp**\n\n* Xóa nền một chạm.\n* Magic Resize đổi kích thước thiết kế.\n* Xuất file chất lượng cao.\n* Bộ công cụ chỉnh sửa ảnh và video mạnh mẽ.\n\n☁️ **Đồng bộ đa nền tảng**\n\n* Sử dụng trên Web, Windows, macOS, Android và iOS.\n* Đồng bộ dữ liệu trên mọi thiết bị.\n\n🔒 **Lưu ý sử dụng**\n\n* Không tự ý rời Team hoặc thay đổi các cài đặt liên quan đến Team trong thời gian bảo hành.\n* Liên hệ shop nếu cần hỗ trợ hoặc gia hạn khi sắp hết thời gian sử dụng.","image":"https://f1-zpprd.zdn.vn/4879993883709758107/b75350ff2042a11cf853.jpg","url":"https://catalog.zalo.me/?pid=898c1a48170dfe53a71c","offers":{"@type":"Offer","price":135000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":22,"item":{"@type":"Product","name":"[Chính chủ] Canva Pro 2 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223085","description":"[Add Team] Canva Pro 2 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ Lưu ý\n\n* Thêm trực tiếp vào **Canva Team** trên tài khoản Canva chính chủ.\n* Không đổi email, không mất dữ liệu.\n* Có thể gia hạn khi hết thời gian sử dụng.\n* Không tự ý rời Team trong thời gian bảo hành.\n* Một số tính năng AI có thể thay đổi theo chính sách hiện hành của Canva.\n\nThông tin gói\n\n* Hình thức: Add Team Canva Pro.\n* Thời hạn: 1 tháng.\n* Bảo hành: Full.\n* Kích hoạt nhanh, sử dụng ngay sau khi được thêm vào Team.\n\n### Quyền lợi nổi bật\n\n🎨 Canva Pro đầy đủ\n\n* Mở khóa toàn bộ tính năng Canva Pro.\n* Truy cập hàng triệu mẫu thiết kế, ảnh, video, icon, sticker và font Premium.\n\n🤖 **Canva AI**\n\n* Sử dụng Magic Studio, Magic Design, Magic Write, AI tạo hình ảnh và nhiều công cụ AI theo quyền lợi hiện hành của Canva.\n\n👥 **Làm việc theo Team**\n\n* Chia sẻ và cộng tác theo thời gian thực.\n* Quản lý thương hiệu, thư mục và tài nguyên dễ dàng.\n\n🪄 **Công cụ thiết kế chuyên nghiệp**\n\n* Xóa nền một chạm.\n* Magic Resize đổi kích thước thiết kế.\n* Bộ công cụ chỉnh sửa ảnh, video và xuất file chất lượng cao.\n\n☁️ **Đồng bộ đa nền tảng**\n\n* Sử dụng trên Web, Windows, macOS, Android và iOS.\n* Đồng bộ dữ liệu trên mọi thiết bị.\n\n🔒 **Lưu ý sử dụng**\n\n* Không tự ý rời Team hoặc thay đổi các cài đặt liên quan đến Team trong thời gian bảo hành.\n* Liên hệ shop nếu cần hỗ trợ hoặc gia hạn khi sắp hết thời gian sử dụng.","image":"https://f1-zpprd.zdn.vn/7786852407778199876/24ddc171b1cc309269dd.jpg","url":"https://catalog.zalo.me/?pid=ba942a502715ce4b9704","offers":{"@type":"Offer","price":28000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":23,"item":{"@type":"Product","name":"[Chính Chủ] Canva Edu chính chủ 1 năm, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223084","description":"Giống như Canva Pro, nhưng ít chức năng hơn\nNâng acc chính chủ\nGửi mail cho admin -> done\nBảo hành 1 năm","image":"https://f1-zpprd.zdn.vn/8948527102511563242/e41300bf7002f15ca813.jpg","url":"https://catalog.zalo.me/?pid=5c25cde1c0a429fa70b5","offers":{"@type":"Offer","price":45000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":24,"item":{"@type":"Product","name":"[Chính Chủ] Google AI Pro 12 Tháng Chính Chủ - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223083","description":"[Add Family] Google AI Pro 12 Tháng Chính Chủ - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng.\nLỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\nKhông bảo hành credit\n\nThông tin gói\n\n* Thêm vào Google AI Pro Family.\n* Thời hạn 12 tháng.\n* Sử dụng trên Gmail chính chủ của khách.\n* Không đổi email, không mất dữ liệu.\n* Không có quyền Family Manager.\n\nQuyền lợi nổi bật\n\n☁️ 5 TB lưu trữ đám mây\n\n* Google Drive, Gmail và Google Photos.\n\n🤖 Google AI Pro\n\n* Gemini 3.1 Pro & Gemini Live.\n* Hạn mức AI cao hơn bản miễn phí.\n* Deep Research hỗ trợ nghiên cứu, phân tích và tạo báo cáo chuyên sâu.\n\n📄 Gemini trong Google Workspace\n\n* AI tích hợp trực tiếp trong Gmail, Docs, Sheets và Slides.\n\n📚 NotebookLM Pro\n\n* Hạn mức sử dụng cao hơn.\n* Audio & Video Overviews.\n* Flashcards, Quiz và Slide tóm tắt.\n\n🎬 Google Flow & Google Vids\n\n* Tạo hình ảnh, video và nội dung bằng AI.\n\n💻 Công cụ AI cho lập trình\n\n* Jules hỗ trợ viết, sửa và tối ưu code.\n\n▶️ YouTube Premium Lite\n\n* Hỗ trợ tại một số quốc gia theo chính sách của Google.\n\n🔒 An toàn & riêng tư\n\n* Dữ liệu Gmail, Drive, Photos và lịch sử Gemini được tách biệt, chủ Family không thể truy cập dữ liệu cá nhân của bạn.","image":"https://f1-zpprd.zdn.vn/7892664312294446814/b95958f52848a916f059.jpg","url":"https://catalog.zalo.me/?pid=ab923d563013d94d8002","offers":{"@type":"Offer","price":250000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":25,"item":{"@type":"Product","name":"[Chính Chủ] Link nâng gói Gemini Pro 18 tháng, không bảo hành","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223080","description":"📦 Định dạng: Link Ưu Đãi\n⚠️ Lưu ý:\n- Sản phẩm này không bảo hành,dán link lên là nhận được gói .\n• Link nhận gói Gemini AI Pro hạn 18 tháng.\n• Không cần thêm thẻ, không cần sử dụng vpn.\n• Mua về chỉ cần login gmail -> dán link -> kích hoạt gói.\n• Bảo hành 24 giờ mua về sử dụng liền không bảo hành những trường hợp ngâm link quá 24h kể từ lúc mua.\n\nSẢN PHẨM NÀY KHÔNG BẢO HÀNH NẾU BỊ MẤT GÓI HOẶC BAN ACC, VÌ KHÔNG PHẢI ADD FAM MÀ LÀ NÂNG CẤP TRỰC TIẾP TRÊN ACC NÊN CÓ NGUY CƠ BỊ BAN ACC","image":"https://f1-zpprd.zdn.vn/5324603076659760120/93d37f7f0fc28e9cd7d3.jpg","url":"https://catalog.zalo.me/?pid=fd2468e065a58cfbd5b4","offers":{"@type":"Offer","price":35000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":26,"item":{"@type":"Product","name":"[Chính Chủ] YouTube Premium Family 12 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223079","description":"Bảo hành Full trong suốt 12 tháng sử dụng.\nHỗ trợ xử lý nhanh các lỗi phát sinh từ Family của shop.\n\n⚠️ Lưu ý quan trọng\n\nThêm trực tiếp vào YouTube Premium Family trên tài khoản Google chính chủ.\n\nTrong quá trình sử dụng, nếu Family gặp lỗi từ phía shop sẽ được hỗ trợ xử lý.\n\nNếu tự ý rời Family khi Family không gặp lỗi, có thể phải chờ một thời gian theo chính sách của Google mới được tham gia lại.\n\nKhông hỗ trợ đổi Family hoặc đổi email nếu khách đã tham gia Family thành công và Family của shop vẫn hoạt động bình thường.\n\n#Thông tin gói\n\nHình thức: Add Family.\n\nGói: YouTube Premium Family.\n\nThời hạn: 12 tháng.\n\nBảo hành: Full.\n\nKích hoạt nhanh sau khi nhận email Google.\n\nQuyền lợi nổi bật\n▶️ YouTube Premium\n\nXem video không quảng cáo.\n\nPhát video và nhạc khi tắt màn hình.\n\nTải video để xem ngoại tuyến.\n\nTruy cập đầy đủ quyền lợi của YouTube Premium.\n\n🎵 YouTube Music Premium\n\nNghe nhạc không quảng cáo.\n\nPhát nhạc nền.\n\nTải nhạc để nghe ngoại tuyến.\n\n📱 Đa nền tảng\n\nSử dụng trên Android, iPhone, iPad, Smart TV và PC.\n\nĐồng bộ trên tài khoản Google chính chủ.\n\nKhắc phục một số lỗi thường gặp\n🔸 Lỗi phải chờ 12 tháng để tham gia Family\n\nĐăng nhập đúng tài khoản Google cần tham gia.\n\nNhấn vào Avatar ở góc trên bên phải.\n\nChuyển sang đúng email đang bị giới hạn 12 tháng rồi tham gia lại Family.\n\nĐây là cách xử lý nhanh và thuận tiện nhất trong nhiều trường hợp.\n\n🔸 Lỗi \"Không cùng quốc gia\"\n\nTruy cập pay.google.com.\n\nVào Cài đặt.\n\nChọn Hồ sơ thanh toán và xóa hồ sơ hiện tại.\n\nBật VPN Việt Nam.\n\nTham gia lại Family.\n\nChính sách hỗ trợ\nTrong một số trường hợp, sau khoảng 1 tháng sử dụng, nếu Google phát sinh lỗi liên quan đến Family, shop có thể hỗ trợ chuyển sang Family khác hoặc đổi email để tiếp tục sử dụng.\n\nViệc hỗ trợ chỉ áp dụng khi lỗi phát sinh từ phía Family của shop.\n\n🔒 Lưu ý sử dụng\n\nKhông tự ý rời Family trong thời gian bảo hành.\n\nLiên hệ shop trước khi tự thao tác nếu gặp lỗi để được hỗ trợ nhanh nhất.\n\nChỉ bảo hành các lỗi phát sinh từ phía Family của shop.","image":"https://f1-zpprd.zdn.vn/8854588924054699570/a7004eac3e11bf4fe600.jpg","url":"https://catalog.zalo.me/?pid=6db7f773fa3613684a27","offers":{"@type":"Offer","price":450000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":27,"item":{"@type":"Product","name":"[Chính Chủ] Youtube Premium 6 tháng, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223078","description":"Bảo hành Full trong suốt 6 tháng sử dụng.\nHỗ trợ xử lý nhanh các lỗi phát sinh từ Family của shop.\n\n⚠️ Lưu ý quan trọng\n\nThêm trực tiếp vào YouTube Premium Family trên tài khoản Google chính chủ.\n\nTrong quá trình sử dụng, nếu Family gặp lỗi từ phía shop sẽ được hỗ trợ xử lý.\n\nNếu tự ý rời Family khi Family không gặp lỗi, có thể phải chờ một thời gian theo chính sách của Google mới được tham gia lại.\n\nKhông hỗ trợ đổi Family hoặc đổi email nếu khách đã tham gia Family thành công và Family của shop vẫn hoạt động bình thường.\n\n#Thông tin gói\n\nHình thức: Add Family.\n\nGói: YouTube Premium Family.\n\nThời hạn: 6 tháng.\n\nBảo hành: Full.\n\nKích hoạt nhanh sau khi nhận email Google.\n\nQuyền lợi nổi bật\n▶️ YouTube Premium\n\nXem video không quảng cáo.\n\nPhát video và nhạc khi tắt màn hình.\n\nTải video để xem ngoại tuyến.\n\nTruy cập đầy đủ quyền lợi của YouTube Premium.\n\n🎵 YouTube Music Premium\n\nNghe nhạc không quảng cáo.\n\nPhát nhạc nền.\n\nTải nhạc để nghe ngoại tuyến.\n\n📱 Đa nền tảng\n\nSử dụng trên Android, iPhone, iPad, Smart TV và PC.\n\nĐồng bộ trên tài khoản Google chính chủ.\n\nKhắc phục một số lỗi thường gặp\n🔸 Lỗi phải chờ 12 tháng để tham gia Family\n\nĐăng nhập đúng tài khoản Google cần tham gia.\n\nNhấn vào Avatar ở góc trên bên phải.\n\nChuyển sang đúng email đang bị giới hạn 12 tháng rồi tham gia lại Family.\n\nĐây là cách xử lý nhanh và thuận tiện nhất trong nhiều trường hợp.\n\n🔸 Lỗi \"Không cùng quốc gia\"\n\nTruy cập pay.google.com.\n\nVào Cài đặt.\n\nChọn Hồ sơ thanh toán và xóa hồ sơ hiện tại.\n\nBật VPN Việt Nam.\n\nTham gia lại Family.\n\nChính sách hỗ trợ\nTrong một số trường hợp, sau khoảng 1 tháng sử dụng, nếu Google phát sinh lỗi liên quan đến Family, shop có thể hỗ trợ chuyển sang Family khác hoặc đổi email để tiếp tục sử dụng.\n\nViệc hỗ trợ chỉ áp dụng khi lỗi phát sinh từ phía Family của shop.\n\n🔒 Lưu ý sử dụng\n\nKhông tự ý rời Family trong thời gian bảo hành.\n\nLiên hệ shop trước khi tự thao tác nếu gặp lỗi để được hỗ trợ nhanh nhất.\n\nChỉ bảo hành các lỗi phát sinh từ phía Family của shop.","image":"https://f1-zpprd.zdn.vn/3815170690532321499/bc33549f2422a57cfc33.jpg","url":"https://catalog.zalo.me/?pid=81561a9217d7fe89a7c6","offers":{"@type":"Offer","price":270000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":28,"item":{"@type":"Product","name":"[Cấp Riêng] Xinhtu Vip 1 tháng, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223075","description":"Mở khóa full tính năng VIP, kho bộ lọc (filter) độc quyền, công cụ chỉnh dáng AI, xóa vật thể nâng cao, kho template chỉnh ảnh hot trend và xuất ảnh chất lượng cao không logo.","image":"https://f1-zpprd.zdn.vn/5117830109627463479/b1b9c0aeb013314d6802.jpg","url":"https://catalog.zalo.me/?pid=c4ea5a2e576bbe35e77a","offers":{"@type":"Offer","price":135000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":29,"item":{"@type":"Product","name":"[Cấp Riêng] Wink Vip+ 7 ngày, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223074","description":"Wink gói VIP+ 7 Ngày BHF 100 credits login 1 thiết bị\n- Định dạng: email|pass\n- Web mail: tinyhost.shop\n\nLưu ý: Khách nào login vào đúng tài khoản mà bị lỗi về free thì thường do máy đó đã đăng ký trial rồi, thiết bị đã bị ban, họ yêu cầu phải mua tài khoản trả phí để tiếp tục, nên login tk trial 7 ngày mới vào là sẽ bị lỗi, nếu với máy Android cần vào Cài Đặt của máy điện thoại, vào mục Ứng dụng tìm app Meitu hoặc Wink xoá bộ nhớ, và xoá bộ nhớ đệm đi rồi thử lạ, còn máy chạy iOS thì shop đang ngâm cứu cách fix @@","image":"https://f1-zpprd.zdn.vn/6490057201988023612/2c7f5c682cd5ad8bf4c4.jpg","url":"https://catalog.zalo.me/?pid=49ccd608db4d32136b5c","offers":{"@type":"Offer","price":27000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":30,"item":{"@type":"Product","name":"[Cấp Riêng] Wink Vip 1 tháng, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223073","description":"Lưu ý: Tài khoản chỉ dành cho IOS\nMở khóa full kho công cụ làm đẹp AI, tính năng làm nét video 4K, xóa vật thể nâng cao, hiệu ứng chuyển cảnh VIP, xuất file chất lượng cao không logo\nMỗi tài khoản chỉ đăng nhập trên 1 thiết bị","image":"https://f1-zpprd.zdn.vn/4236196080944264062/1b916486143b9565cc2a.jpg","url":"https://catalog.zalo.me/?pid=3327afe3a2a64bf812b7","offers":{"@type":"Offer","price":135000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":31,"item":{"@type":"Product","name":"[Cấp Riêng] Meitu Vip 7 ngày, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223072","description":"Meitu VIP 7 Ngày login 1 thiết bị(ko dùng được trên PC)\n- Định dạng email|pass\n- Web mail: tinyhost.shop\nLưu ý: Khách nào login vào đúng tài khoản mà bị lỗi về free thì thường do máy đó đã đăng ký trial rồi, thiết bị đã bị ban, họ yêu cầu phải mua tài khoản trả phí để tiếp tục, nên login tk trial 7 ngày mới vào là sẽ bị lỗi, nếu với máy Android cần vào Cài Đặt của máy điện thoại, vào mục Ứng dụng tìm app Meitu hoặc Wink xoá bộ nhớ, và xoá bộ nhớ đệm đi rồi thử lạ, còn máy chạy iOS thì shop đang ngâm cứu cách fix @@","image":"https://f1-zpprd.zdn.vn/3951028943588028762/27f05be72b5aaa04f34b.jpg","url":"https://catalog.zalo.me/?pid=8a7617b21af7f3a9aae6","offers":{"@type":"Offer","price":27000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":32,"item":{"@type":"Product","name":"[Cấp Riêng] Meitu Vip+ 1 tháng, Bảo hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223069","description":"Meitu Svip dùng được 1 thiết bị, bảo hành full 1 tháng\nMở khóa full kho Filter VIP, công cụ AI, xóa vật thể, xuất file HD/4K không logo.\nMỗi tài khoản chỉ đăng nhập trên 1 thiết bị","image":"https://f1-zpprd.zdn.vn/822293451466542948/9baa7be80c558d0bd444.jpg","url":"https://catalog.zalo.me/?pid=809420502d15c44b9d04","offers":{"@type":"Offer","price":117000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":33,"item":{"@type":"Product","name":"[Chính Chủ] Spotify Premium 1 năm, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3212486","description":"Nâng chính chủ Spotify 1 năm\nBảo hành full\nVui lòng giao tài khoản + mật khẩu Spotify cho shop nâng cấp\nTrước khi giao vui lòng reset mật khẩu\n\nCách đặt lại mật khẩu Spotify\nBước 1: Truy cập vào đường link sau:\nhttps://accounts.spotify.com/vi-VN/password-reset\nBước 2: Nhập email đang dùng để đăng nhập tài khoản Spotify.\nBước 3: Kiểm tra hộp thư email, mở thư từ Spotify và làm theo hướng dẫn để đặt lại mật khẩu mới","image":"https://f1-zpprd.zdn.vn/2080139715879829240/037a3c150fb98ee7d7a8.jpg","url":"https://catalog.zalo.me/?pid=2ab651585c1db543ec0c","offers":{"@type":"Offer","price":360000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":34,"item":{"@type":"Product","name":"[Chính Chủ] Locket Gold 1 năm, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3207306","description":"### [Add Team] Locket Gold 1 Năm - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt 1 năm sử dụng.\n\n📋 Thông tin gói\n\n* Hình thức: Add Team.\n* Gói: Locket Gold.\n* Thời hạn: 1 năm.\n* Bảo hành: Full.\n* Add trực tiếp vào tài khoản Locket của khách.\n* Giữ nguyên tài khoản và dữ liệu cá nhân.\n\n✨ Quyền lợi Locket Gold\n\n* Mở khóa các tính năng Gold theo gói hiện hành.\n* Trải nghiệm Locket với đầy đủ các tính năng Premium.\n* Tận hưởng thêm các tùy chọn và tính năng nâng cao dành cho thành viên Gold.\n* Sử dụng trực tiếp trên tài khoản Locket chính chủ.\n\n🔒 Lưu ý sử dụng\n\n* Không tự ý rời Team trong thời gian sử dụng.\n* Không thay đổi các thông tin liên quan đến Team nếu chưa được shop hướng dẫn.\n* Nếu gặp lỗi hoặc mất quyền Gold, liên hệ shop để được hỗ trợ bảo hành.\n* Có thể hỗ trợ gia hạn khi hết thời hạn sử dụng.","image":"https://f1-zpprd.zdn.vn/4349381845860594453/d691f7828225037b5a34.jpg","url":"https://catalog.zalo.me/?pid=321804020847e119b856","offers":{"@type":"Offer","price":149000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":35,"item":{"@type":"Product","name":"[Cấp Riêng] Perplexity Pro 1 tháng, bảo hành full, có thể gia hạn","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3207303","description":"[Cấp Riêng] Perplexity Pro 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt 1 tháng sử dụng.\n🔄 Có thể gia hạn khi hết hạn.\n\n📋 Thông tin gói\n\nHình thức: Cấp tài khoản riêng.\nGói: Perplexity Pro.\nThời hạn: 1 tháng.\nBảo hành: Full.\nCó thể gia hạn tiếp khi hết hạn.\nSử dụng độc lập, không dùng chung.\n\n🚀 Quyền lợi nổi bật\n\nTruy cập các model AI cao cấp được Perplexity hỗ trợ.\nPro Search cho nhu cầu tìm kiếm và phân tích chuyên sâu.\nResearch hỗ trợ nghiên cứu, tổng hợp thông tin nhiều bước.\nTăng hạn mức sử dụng các tính năng AI.\nHỗ trợ tải lên và phân tích file, hình ảnh.\nTruy cập các tính năng tạo hình ảnh và những công cụ AI nâng cao theo quyền lợi hiện hành.\nCâu trả lời có nguồn tham khảo, thuận tiện kiểm tra thông tin.\n\n🔒 Lưu ý sử dụng\n\nĐây là tài khoản cấp riêng, không chia sẻ cho người khác.\nKhông tự ý thay đổi các thông tin quan trọng của tài khoản.\nMột số model và tính năng có thể có giới hạn sử dụng tùy chính sách hiện hành của Perplexity.\nLiên hệ shop ngay khi gặp lỗi để được hỗ trợ trong thời gian bảo hành.","image":"https://f1-zpprd.zdn.vn/7305829151700295048/cf7a0b1c42bbc3e59aaa.jpg","url":"https://catalog.zalo.me/?pid=77d04cca408fa9d1f09e","offers":{"@type":"Offer","price":180000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":36,"item":{"@type":"Product","name":"[Cấp riêng] Slot Netflix Premium 2 thiết bị, 1 tháng, bảo hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3204273","description":"Shop giao Mail + pass + Phòng + Pin phòng\nCó thể đăng nhập 2 thiết bị và dùng cùng lúc 1 thiết bị","image":"https://f1-zpprd.zdn.vn/8659614997438790857/1aedab49f7ec76b22ffd.jpg","url":"https://catalog.zalo.me/?pid=fed3f3ddff9816c64f89","offers":{"@type":"Offer","price":99000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":37,"item":{"@type":"Product","name":"[Chính Chủ] iCloud+ 2TB + Apple Music 3 Tháng – Riêng Tư, Ổn Định","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3203473","description":"[Add Fam] iCloud+ 2TB + Apple Music – Riêng Tư, Ổn Định\n\n💾 iCloud+ 2TB + Apple Music\nThêm trực tiếp vào Apple ID chính chủ, không cần cung cấp mật khẩu.\n\n⚠️ Lưu ý quan trọng\n\n* Dùng Apple ID chính chủ của khách.\n* Dữ liệu cá nhân được tách riêng giữa các thành viên Family.\n* Ảnh, video, file, danh bạ và dữ liệu iCloud cá nhân không hiển thị cho thành viên khác.\n* Shop không cần mật khẩu Apple ID của khách.\n* Dung lượng 2TB dành cho tài khoản sử dụng trong Family, dữ liệu vẫn riêng tư.\n* Không tự ý rời Family khi gói đang hoạt động.\n\n☁️ iCloud+ 2TB\n\n* Mở rộng dung lượng iCloud lên 2TB.\n* Lưu trữ ảnh, video, file và bản sao lưu iPhone/iPad.\n* Đồng bộ dữ liệu trên các thiết bị Apple.\n* Giữ nguyên Apple ID và dữ liệu hiện có.\n\n🎵 Apple Music\n\n* Nghe nhạc không quảng cáo.\n* Truy cập thư viện Apple Music.\n* Tải nhạc để nghe ngoại tuyến.\n* Sử dụng trên iPhone, iPad, Mac và các thiết bị được hỗ trợ.\n\n🔒 Riêng tư\n\n* Mỗi thành viên sử dụng Apple ID riêng.\n* Không chia sẻ dữ liệu iCloud cá nhân giữa các thành viên.\n* Không cần đổi tài khoản hoặc mật khẩu.\n\n📱 Hỗ trợ iPhone / iPad / Mac\n\n* Add trực tiếp vào Apple ID chính chủ.\n* Kích hoạt nhanh, sử dụng thuận tiện.\n* Giữ nguyên dữ liệu và tài khoản cá nhân.","image":"https://f1-zpprd.zdn.vn/6580740483726127255/b0b9f779f3e272bc2bf3.jpg","url":"https://catalog.zalo.me/?pid=c838e533e97600285967","offers":{"@type":"Offer","price":297000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":38,"item":{"@type":"Product","name":"[Chính Chủ] Super Duolingo 1 Năm - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3177850","description":"[Nâng Gói Chính Chủ] Super Duolingo 1 Năm - Bảo Hành Full\n\n✅ Bảo hành Full 12 tháng.\nAdd trực tiếp vào **tài khoản Duolingo chính chủ**, hỗ trợ nhanh nếu phát sinh lỗi trong thời gian bảo hành.\n\n⚠️ Lưu ý quan trọng\n\n* Sau khi đặt hàng, vui lòng gửi User Duolingo cho shop để tiến hành nâng cấp.\n* Ví dụ User:** `ducvinh06`\n* Không cần cung cấp mật khẩu tài khoản.\n* **Nếu sử dụng iPhone/iPad (iOS)**, chỉ cần gửi **User Duolingo** như bình thường, shop sẽ hỗ trợ nâng cấp.\n\n### Thông tin gói\n\n* Hình thức: **Nâng cấp chính chủ (Add Family)**.\n* Gói: **Super Duolingo**.\n* Thời hạn: **1 năm**.\n* Bảo hành: **Full 12 tháng**.\n* Không đổi email.\n* Không mất dữ liệu học tập.\n* Kích hoạt nhanh sau khi nhận User.\n\n### Quyền lợi nổi bật\n\n📚 **Super Duolingo đầy đủ**\n\n* Học không giới hạn Hearts.\n* Không quảng cáo.\n* Luyện tập không giới hạn.\n* Mở khóa toàn bộ quyền lợi của Super Duolingo.\n\n📈 **Học tập hiệu quả hơn**\n\n* Ôn tập cá nhân hóa.\n* Theo dõi tiến độ học tập.\n* Luyện đầy đủ các kỹ năng Nghe, Nói, Đọc và Viết.\n\n🌍 **Đồng bộ đa nền tảng**\n\n* Sử dụng trên Android, iPhone, iPad và PC.\n* Đồng bộ dữ liệu trên mọi thiết bị bằng tài khoản chính chủ.\n\n🔒 **Lưu ý sử dụng**\n\n* Không tự ý rời Family trong thời gian bảo hành.\n* Liên hệ shop trước nếu cần thay đổi thông tin tài khoản.\n* Hỗ trợ nhanh chóng trong suốt thời gian bảo hành.","image":"https://f1-zpprd.zdn.vn/3458316154985647858/e6279c3b35c3b49dedd2.jpg","url":"https://catalog.zalo.me/?pid=9f3559a255e7bcb9e5f6","offers":{"@type":"Offer","price":288000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":39,"item":{"@type":"Product","name":"[Cấp Riêng] Notion Plus Edu 2 Năm - Bảo Hành 1 năm","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3177827","description":"[Cấp Riêng] Notion Plus Edu 2 Năm - Bảo Hành 1 năm\n\n✅ **Bảo hành Full** trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ **Lưu ý**\n\n* Cấp **tài khoản Notion Plus Education** riêng.\n* Thời hạn **1 năm**.\n* Đăng nhập và sử dụng ngay sau khi nhận tài khoản.\n* Một số tính năng có thể thay đổi theo chính sách hiện hành của Notion.\n\n**Thông tin gói**\n\n* Cấp **tài khoản Notion Plus Education** riêng.\n* Thời hạn **1 năm**.\n* Tài khoản sử dụng độc lập.\n* Kích hoạt nhanh sau khi bàn giao.\n\n### Quyền lợi nổi bật\n\n📝 **Notion Plus Education**\n\n* Sử dụng đầy đủ các tính năng của gói Notion Plus dành cho giáo dục.\n* Không giới hạn Blocks, Pages và File Uploads theo quyền lợi của gói.\n\n🤖 **Notion AI (Tùy quyền lợi tài khoản)**\n\n* Có thể sử dụng Notion AI nếu tài khoản được cấp kèm quyền AI.\n* Hỗ trợ viết nội dung, tóm tắt tài liệu, brainstorm và dịch thuật.\n\n📂 **Quản lý học tập & công việc**\n\n* Ghi chú, Wiki, Database, Kanban, Calendar, Timeline.\n* Quản lý tài liệu, dự án và công việc hiệu quả.\n\n☁️ **Đồng bộ đa nền tảng**\n\n* Hỗ trợ Web, Windows, macOS, Android và iOS.\n* Đồng bộ dữ liệu trên mọi thiết bị.\n\n🎓 **Phù hợp cho học tập**\n\n* Lý tưởng cho học sinh, sinh viên, giáo viên và người làm việc cần quản lý kiến thức, ghi chú và dự án.\n\n🔒 **Lưu ý sử dụng**\n\n* Không thay đổi thông tin bảo mật trong thời gian bảo hành.\n* Liên hệ shop khi cần hỗ trợ để được xử lý nhanh nhất.","image":"https://f1-zpprd.zdn.vn/4475251793060210116/f580344f99b718e941a6.jpg","url":"https://catalog.zalo.me/?pid=d26b0dfc01b9e8e7b1a8","offers":{"@type":"Offer","price":180000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":40,"item":{"@type":"Product","name":"[Chính Chủ] Notion Business 5 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3177824","description":"[Add Team] Notion Business 5 Tháng - Bảo Hành Full\n\n✅ **Bảo hành Full** trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ **Lưu ý**\n\n* Thêm trực tiếp vào **Notion Business Workspace**.\n* Sử dụng trên **tài khoản Notion chính chủ**.\n* Không đổi email, không mất dữ liệu.\n* Có thể gia hạn khi hết thời gian sử dụng.\n* Một số tính năng có thể thay đổi theo chính sách hiện hành của Notion.\n\n**Thông tin gói**\n\n* Thêm vào **Notion Business Workspace**.\n* Thời hạn **1 tháng**.\n* Sử dụng trên **tài khoản Notion chính chủ**.\n* Kích hoạt nhanh sau khi thêm vào Workspace.\n\n### Quyền lợi nổi bật\n\n📝 **Notion Business**\n\n* Quản lý ghi chú, tài liệu, Wiki và cơ sở dữ liệu chuyên nghiệp.\n* Không gian làm việc mạnh mẽ cho học tập và doanh nghiệp.\n\n🤖 **Notion AI**\n\n* Hỗ trợ viết nội dung, tóm tắt tài liệu, dịch thuật và brainstorm ý tưởng.\n* Tự động hỗ trợ quản lý công việc và ghi chú bằng AI *(theo quyền lợi hiện hành của Workspace).*\n\n👥 **Làm việc theo Team**\n\n* Chia sẻ Workspace với thành viên.\n* Phân quyền linh hoạt.\n* Cộng tác và chỉnh sửa theo thời gian thực.\n\n📂 **Quản lý dự án**\n\n* Kanban, Calendar, Timeline, Database.\n* Theo dõi tiến độ công việc và quản lý tài liệu tập trung.\n\n💻 **Đa nền tảng**\n\n* Hỗ trợ Web, Windows, macOS, Android và iOS.\n* Đồng bộ dữ liệu trên mọi thiết bị.\n\n🔒 **Lưu ý sử dụng**\n\n* Không tự ý rời Workspace trong thời gian bảo hành.\n* Liên hệ shop trước khi thực hiện các thay đổi liên quan đến Workspace để được hỗ trợ nhanh nhất.","image":"https://f1-zpprd.zdn.vn/5706397549196142611/a01e67d1ca294b771238.jpg","url":"https://catalog.zalo.me/?pid=7137ada0a1e548bb11f4","offers":{"@type":"Offer","price":250000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":41,"item":{"@type":"Product","name":"[Chính Chủ] Microsoft 365 Premium 1 Năm - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3164384","description":"[Add Family] Microsoft 365 Premium 1 Năm - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ Lưu ý\n\n* Thêm trực tiếp vào Microsoft Family trên tài khoản Microsoft chính chủ.\n* Không đổi email, không mất dữ liệu.\n* Có thể gia hạn khi hết thời gian sử dụng.\n* Một số quyền lợi có thể thay đổi theo chính sách hiện hành của Microsoft.\n\nThông tin gói\n\n* Thêm vào Microsoft 365 Family.\n* Thời hạn 1 năm.\n* Sử dụng trên tài khoản Microsoft chính chủ.\n* Kích hoạt nhanh sau khi thêm vào Family.\n\nQuyền lợi nổi bật\n\n☁️ 1 TB OneDrive\n\n* 1 TB dung lượng lưu trữ đám mây.\n* Đồng bộ dữ liệu trên Windows, macOS, iPhone và Android.\n\n📄 Microsoft 365 Premium\n\n* Sử dụng Word, Excel, PowerPoint, Outlook và OneNote bản Premium.\n* Luôn được cập nhật phiên bản mới nhất.\n\n🤖 Microsoft Copilot\n\n* Truy cập Copilot trong Microsoft 365 theo quyền lợi hiện hành của gói.\n* Hỗ trợ soạn thảo, phân tích, tóm tắt và làm việc hiệu quả hơn.\n\n🛡️ Bảo mật nâng cao\n\n* OneDrive Personal Vault.\n* Chống mã độc tống tiền và khôi phục tệp.\n* Bảo vệ dữ liệu và đồng bộ an toàn.\n\n📱 Đa nền tảng\n\n* Sử dụng trên Windows, macOS, iPhone, iPad và Android.\n* Đăng nhập nhiều thiết bị với cùng một tài khoản.\n\n🔒 Lưu ý sử dụng\n\n* Không tự ý rời Microsoft Family trong thời gian bảo hành.\n* Liên hệ shop trước khi thực hiện các thay đổi liên quan đến Family để được hỗ trợ nhanh nhất.","image":"https://f1-zpprd.zdn.vn/4807482088501786924/1e5cb43477dff681afce.jpg","url":"https://catalog.zalo.me/?pid=e737bb95b7d05e8e07c1","offers":{"@type":"Offer","price":250000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":42,"item":{"@type":"Product","name":"[Chính Chủ] Microsoft 365 Premium 1 tháng - Bảo Hành full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3164361","description":"[Add Family] Microsoft 365 Premium 1 Tháng- Bảo Hành 1 Tháng\n\n✅ Bảo hành 1 tháng.\nHỗ trợ đổi mới nếu phát sinh lỗi trong thời gian bảo hành.\n\n⚠️ Lưu ý\n\n* Thêm trực tiếp vào Microsoft Family trên tài khoản Microsoft chính chủ.\n* Không đổi email, không mất dữ liệu.\n* Có thể gia hạn khi hết thời gian sử dụng.\n* Một số quyền lợi có thể thay đổi theo chính sách hiện hành của Microsoft.\n\nThông tin gói\n\n* Thêm vào Microsoft 365 Family.\n* Thời hạn 1 Tháng.\n* Sử dụng trên tài khoản Microsoft chính chủ.\n* Kích hoạt nhanh sau khi thêm vào Family.\n\nQuyền lợi nổi bật\n\n☁️ 1 TB OneDrive\n\n* 1 TB dung lượng lưu trữ đám mây cho mỗi thành viên.\n* Đồng bộ dữ liệu trên Windows, macOS, iPhone và Android.\n\n📄 Bộ Office Premium\n\n* Word, Excel, PowerPoint, Outlook và OneNote bản Premium.\n* Luôn được cập nhật phiên bản mới nhất.\n\n🤖 Microsoft Copilot\n\n* Sử dụng Copilot trong các ứng dụng Microsoft 365 theo quyền lợi hiện hành của gói.\n* Hỗ trợ soạn thảo, phân tích và làm việc hiệu quả hơn.\n\n🛡️ Bảo mật nâng cao\n\n* OneDrive Personal Vault.\n* Chống mã độc tống tiền và khôi phục tệp.\n* Bảo vệ dữ liệu và đồng bộ an toàn.\n\n📱 Đa nền tảng\n\n* Sử dụng trên Windows, macOS, iPhone, iPad và Android.\n* Đăng nhập nhiều thiết bị với cùng một tài khoản.\n\n🔒 Lưu ý sử dụng\n\n* Không tự ý rời Family trong thời gian bảo hành.\n* Liên hệ shop trước khi thực hiện các thay đổi liên quan đến Family để được hỗ trợ nhanh nhất.","image":"https://f1-zpprd.zdn.vn/7028147077739399094/a2ac9bf55e1edf40860f.jpg","url":"https://catalog.zalo.me/?pid=ad6fd8cdd4883dd66499","offers":{"@type":"Offer","price":0,"priceCurrency":"VND","availability":"https://schema.org/OutOfStock"}}},{"@type":"ListItem","position":43,"item":{"@type":"Product","name":"[Chính Chủ] ChatGPT Business 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3164355","description":"[Add Team] ChatGPT Team 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng.\n📩 Chỉ cần gửi Email ChatGPT, shop sẽ tiến hành thêm vào gói.\n\n⚠️ Lưu ý\n\nThêm trực tiếp vào tài khoản ChatGPT chính chủ của khách.\nChỉ cần cung cấp Email để nhận lời mời, không cần giao mật khẩu.\nĐây là slot riêng, sử dụng cá nhân.\nDữ liệu và lịch sử chat cá nhân được tách biệt với các thành viên khác trong workspace.\nCó thể gia hạn hàng tháng để tiếp tục sử dụng và giữ nguyên dữ liệu trên tài khoản.\nQuyền lợi và hạn mức có thể thay đổi theo chính sách hiện hành của OpenAI.\nThông tin gói\nHình thức: Add vào workspace.\nGói: ChatGPT Business (Team).\nThời hạn: 1 tháng.\nBảo hành: Full.\nTài khoản: Email ChatGPT chính chủ.\nKhông cần đổi Email.\nKhông mất lịch sử chat và dữ liệu cá nhân.\nKích hoạt nhanh sau khi nhận Email.\n🚀 Ưu điểm nổi bật\n\n🔒 Riêng tư\n\nSử dụng slot riêng, không dùng chung cuộc trò chuyện.\nLịch sử chat và Codex của mỗi thành viên được tách biệt.\nThành viên khác không tự động xem được các cuộc trò chuyện riêng của bạn.\n\n🤖 AI & Codex\n\nTruy cập các tính năng ChatGPT và Codex theo quyền lợi của Business seat.\nHỗ trợ lập trình, phân tích, nghiên cứu và các tác vụ AI nâng cao.\nQuota Codex theo gói/shop cung cấp, hỗ trợ mức sử dụng lên đến khoảng 40$ theo cấu hình sản phẩm.\n\n⚡ Trải nghiệm cao hơn Plus\n\nPhù hợp với người sử dụng ChatGPT thường xuyên.\nBusiness có hệ thống seat và hạn mức riêng cho workspace.\nCó Standard và Premium seat với mức sử dụng khác nhau; Premium hiện có hạn mức cao hơn Standard.\n\n🧠 Tính năng nâng cao\n\nGPT-5 và các model được OpenAI hỗ trợ theo quyền lợi hiện hành.\nCodex.\nDeep Research.\nProjects.\nPhân tích tài liệu.\nTạo hình ảnh.\nVoice và các tính năng AI nâng cao khác theo chính sách hiện hành.\n\n🔄 Gia hạn dễ dàng\n\nCó thể gia hạn từng tháng.\nGia hạn liên tục giúp duy trì quyền truy cập và tiếp tục sử dụng dữ liệu trên tài khoản.\nKhông cần tạo tài khoản mới mỗi tháng.\n\n🛡️ Bảo hành\n\nBảo hành Full trong thời gian sử dụng.\nNếu phát sinh lỗi từ phía gói/shop, liên hệ ngay để được kiểm tra và hỗ trợ.\nKhông tự ý rời workspace hoặc thay đổi các thông tin quan trọng khi đang cần bảo hành.","image":"https://f1-zpprd.zdn.vn/2456271266656808382/485f7baefae37abd23f2.jpg","url":"https://catalog.zalo.me/?pid=c9f6b654ba11534f0a00","offers":{"@type":"Offer","price":450000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":44,"item":{"@type":"Product","name":"[Dùng Chung] ChatGPT Plus 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3164201","description":"✅ Bảo hành Full trong suốt 1 tháng sử dụng.\n\n📋 Thông tin gói\n\n* Gói: ChatGPT Plus.\n* Thời hạn: 1 tháng.\n* Hình thức: Dùng chung.\n* Hỗ trợ sử dụng tối đa 2 thiết bị / 2 mã xác thực.\n* Nếu cần thêm 1 thiết bị, chỉ cần phụ thu 50.000đ.\n* Hỗ trợ đổi mới nếu phát sinh lỗi thuộc phạm vi bảo hành.\n\n🚀 Quyền lợi\n\n* Truy cập các tính năng nâng cao của ChatGPT Plus theo quyền lợi hiện hành.\n* Hỗ trợ các model AI cao cấp theo hạn mức của gói.\n* Tạo và chỉnh sửa hình ảnh bằng AI.\n* Phân tích file và tài liệu.\n* Deep Research và các công cụ AI nâng cao.\n* Voice và các tính năng được OpenAI hỗ trợ trên Plus.\n* Hỗ trợ Codex theo quyền lợi và hạn mức hiện hành của tài khoản. ([OpenAI Help Center][1])\n\n📱 Quy định thiết bị\n\n* Gói mặc định hỗ trợ 2 thiết bị / 2 mã xác thực.\n* Muốn thêm thiết bị thứ 3: phụ thu 50.000đ.\n* Không nên đăng nhập quá nhiều thiết bị hoặc thao tác liên tục để đảm bảo quá trình sử dụng ổn định.\n\n🛡️ Bảo hành\n\n* Bảo hành Full trong thời gian sử dụng.\n* Nếu gặp lỗi, vui lòng liên hệ shop để được kiểm tra và hỗ trợ.\n* Không tự ý thay đổi thông tin tài khoản hoặc các thiết lập quan trọng khi đang cần bảo hành.","image":"https://f1-zpprd.zdn.vn/5385832151795013817/bde8979d9b761a284367.jpg","url":"https://catalog.zalo.me/?pid=d02d458f49caa094f9db","offers":{"@type":"Offer","price":90000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":45,"item":{"@type":"Product","name":"[Chính Chủ] ChatGPT Plus 1 Tháng Chính Chủ - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3164197","description":"✅ Bảo hành Full trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ Lưu ý\n\n* Bao gồm Codex theo quyền lợi của ChatGPT Plus.\n* Nâng trực tiếp trên tài khoản ChatGPT chính chủ của khách.\n* Không đổi email, không mất dữ liệu.\n* Một số tính năng và hạn mức có thể thay đổi theo chính sách hiện hành của OpenAI.\n\nThông tin gói\n\n* Nâng cấp ChatGPT Plus trên tài khoản chính chủ.\n* Thời hạn 1 tháng.\n* Giữ nguyên toàn bộ lịch sử chat, GPTs đã tạo và dữ liệu tài khoản.\n* Không cần đổi sang tài khoản khác.\n\nQuyền lợi nổi bật\n\n🤖 ChatGPT Plus\n\n* Truy cập các mô hình AI cao cấp của ChatGPT.\n* Phản hồi nhanh, ưu tiên truy cập trong giờ cao điểm.\n* Hỗ trợ học tập, làm việc, lập trình và sáng tạo nội dung.\n\n💻 Codex\n\n* Bao gồm Codex theo quyền lợi của ChatGPT Plus.\n* Hỗ trợ viết, sửa lỗi, tối ưu và phân tích mã nguồn.\n\n🖼️ Tạo hình ảnh bằng AI\n\n* Tạo và chỉnh sửa hình ảnh trực tiếp trong ChatGPT.\n\n📄 Phân tích tài liệu\n\n* Đọc, tóm tắt và phân tích nhiều định dạng tài liệu.\n\n🎙️ Trò chuyện bằng giọng nói\n\n* Hỗ trợ hội thoại bằng giọng nói và các tính năng nâng cao theo quyền lợi của ChatGPT Plus.\n\n🔒 Lưu ý sử dụng\n\n* Đây là gói nâng cấp trên tài khoản chính chủ, vui lòng không thay đổi thông tin tài khoản trong thời gian xử lý nâng cấp để đảm bảo quá trình kích hoạt diễn ra thuận lợi.","image":"https://f1-zpprd.zdn.vn/7955735329817165739/71914a3e4bd5ca8b93c4.jpg","url":"https://catalog.zalo.me/?pid=2f2bb689bacc53920add","offers":{"@type":"Offer","price":450000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":46,"item":{"@type":"Product","name":"[Cấp Riêng] ChatGPT Plus 1 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3160343","description":"[Cấp Riêng] ChatGPT Plus 1 Tháng - Bảo Hành Full\n\n✅ Bảo hành Full trong suốt thời gian sử dụng.\nLỗi hỗ trợ đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.\n\n⚠️ Lưu ý\n\n* Cần xác thực số điện thoại để dùng Codex.\n* Một số tính năng có thể thay đổi theo chính sách hiện hành của OpenAI.\n* Không đảm bảo quyền truy cập các tính năng chỉ dành riêng cho gói hoặc chương trình khác ngoài ChatGPT Plus.\n\nThông tin gói\n\n* Cấp tài khoản ChatGPT Plus riêng.\n* Thời hạn 1 tháng.\n* Tài khoản sử dụng độc lập.\n* Đăng nhập và sử dụng ngay sau khi nhận tài khoản.\n\nQuyền lợi nổi bật\n\n🤖 ChatGPT Plus\n\n* Truy cập các mô hình AI cao cấp của ChatGPT.\n* Phản hồi nhanh, ưu tiên truy cập trong giờ cao điểm.\n* Hỗ trợ học tập, làm việc, lập trình và sáng tạo nội dung.\n\n🖼️ Tạo hình ảnh bằng AI\n\n* Tạo và chỉnh sửa hình ảnh trực tiếp trong ChatGPT theo quyền lợi của gói.\n\n📄 Phân tích tài liệu\n\n* Đọc, tóm tắt và phân tích nhiều định dạng tài liệu.\n\n💻 Hỗ trợ lập trình\n\n* Viết, sửa lỗi, tối ưu và giải thích mã nguồn.\n\n🎙️ Trò chuyện bằng giọng nói\n\n* Hỗ trợ hội thoại bằng giọng nói và các tính năng nâng cao theo quyền lợi của ChatGPT Plus.\n\n🔒 Lưu ý sử dụng\n\n* Đây là tài khoản cấp riêng, vui lòng không thay đổi thông tin bảo mật hoặc chia sẻ tài khoản trong thời gian bảo hành để đảm bảo được hỗ trợ đầy đủ.","image":"https://f1-zpprd.zdn.vn/1884600148843376006/38a5ec86476ac6349f7b.jpg","url":"https://catalog.zalo.me/?pid=2a0d81de8d9b64c53d8a","offers":{"@type":"Offer","price":380000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":47,"item":{"@type":"Product","name":"[Chính Chủ hoặc Cấp Riêng] ChatGPT Plus 4 Tháng - Bảo Hành Full","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3160180","description":"Nhận làm ChatGPT Plus chính chủ 4 tháng\n\nLưu ý, nếu khách hàng tự pay được thì giảm 200k\n\nBảo hành gói 4 tháng, khách hàng vi phạm các điều khoản của ChatGPT dẫn đến việc khoá tài khoản, xin phép không bảo hành\nHàng làm thủ công, khách hàng cần gửi tài khoản ChatGPT để shop nâng cấp","image":"https://f1-zpprd.zdn.vn/1270947569442882945/d61442e6910a1054491b.jpg","url":"https://catalog.zalo.me/?pid=b9d271007d45941bcd54","offers":{"@type":"Offer","price":1400000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":48,"item":{"@type":"Product","name":"[Cấp Riêng] ChatGPT Plus 4 Tháng - Không Bảo Hành","sku":"CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3160163","description":"Nhận làm ChatGPT Plus chính chủ 4 tháng\n\nLưu ý, nếu khách hàng tự pay được thì giảm 200k\n\nHàng làm thủ công, khách hàng cần gửi tài khoản ChatGPT để shop nâng cấp","image":"https://f1-zpprd.zdn.vn/8185580017220315055/1c5afa08d16d5133087c.jpg","url":"https://catalog.zalo.me/?pid=9c9e434c4f09a657ff18","offers":{"@type":"Offer","price":810000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":49,"item":{"@type":"Product","name":"API KIMI & DEEPSEEK, 100M Token, 4 ngày","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3264522","description":"🛡️ Cam kết 100% API chính hãng (Hoàn tiền 100% nếu phát hiện hàng giả/không đúng cam kết).\n⚡ Tương thích mượt mà với mọi công cụ/IDE: 9router, Cursor, VS Code, Roo Code, Cline,...\n⏳ Thời hạn sử dụng: 4 Ngày\n\n📋 Hướng Dẫn Kích Hoạt & Sử Dụng:\n🔹 Bước 1: Truy cập 👉 https://miraiapi.com/usage/#redeem để đổi mã (Nhập mã code được gửi trong thông tin đơn hàng).\n🔹 Bước 2: Truy cập 👉 https://miraiapi.com/usage/#config để cấu hình API Key, chọn Ứng dụng (App) và Model phù hợp với nhu cầu.\n✨ Hoàn tất & Sẵn sàng sử dụng!\n\n🌐 Base URL: https://api.miraiapi.com/v1\n🔑 API Key: sk-...\n🤖 Model có sẵn:\n🌙 kimi-k3\n🧠 deepseek-v4-pro\n⚡ deepseek-v4-flash\n🔮 qwen3.8-max\n🌊 hy3\n🚀 glm-5.3-flash\n📊 Kiểm tra dung lượng (Quota) & hạn sử dụng tại: 🔗 https://miraiapi.com/usage/\n\n📖 Tài liệu & Hướng dẫn chi tiết: 🔗 https://docs.google.com/document/d/1h_jEcA9xoB209mjSecvlhplun7NfOfeVBqHRSz6CpEI/edit?usp=sharing\n\n⚠️ Lưu ý quan trọng: Thời hạn sử dụng chỉ bắt đầu được tính khi quý khách kích hoạt (redeem) mã code. Quý khách có thể lưu trữ để sử dụng hoặc bán lại tối đa trong vòng 30 ngày.","image":"https://f1-zpprd.zdn.vn/3944494105097019960/a242fed4fda17dff24b0.jpg","url":"https://catalog.zalo.me/?pid=47f6f0ccfd8914d74d98","offers":{"@type":"Offer","price":89000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":50,"item":{"@type":"Product","name":"API KIMI & DEEPSEEK, 50M Token, 2 ngày","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3264521","description":"🛡️ Cam kết 100% API chính hãng (Hoàn tiền 100% nếu phát hiện hàng giả/không đúng cam kết).\n⚡ Tương thích mượt mà với mọi công cụ/IDE: 9router, Cursor, VS Code, Roo Code, Cline,...\n⏳ Thời hạn sử dụng: 2 Ngày\n\n📋 Hướng Dẫn Kích Hoạt & Sử Dụng:\n🔹 Bước 1: Truy cập 👉 https://miraiapi.com/usage/#redeem để đổi mã (Nhập mã code được gửi trong thông tin đơn hàng).\n🔹 Bước 2: Truy cập 👉 https://miraiapi.com/usage/#config để cấu hình API Key, chọn Ứng dụng (App) và Model phù hợp với nhu cầu.\n✨ Hoàn tất & Sẵn sàng sử dụng!\n\n🌐 Base URL: https://api.miraiapi.com/v1\n🔑 API Key: sk-...\n🤖 Model có sẵn:\n🌙 kimi-k3\n🧠 deepseek-v4-pro\n⚡ deepseek-v4-flash\n🔮 qwen3.8-max\n🌊 hy3\n🚀 glm-5.3-flash\n📊 Kiểm tra dung lượng (Quota) & hạn sử dụng tại: 🔗 https://miraiapi.com/usage/\n\n📖 Tài liệu & Hướng dẫn chi tiết: 🔗 https://docs.google.com/document/d/1h_jEcA9xoB209mjSecvlhplun7NfOfeVBqHRSz6CpEI/edit?usp=sharing\n\n⚠️ Lưu ý quan trọng: Thời hạn sử dụng chỉ bắt đầu được tính khi quý khách kích hoạt (redeem) mã code. Quý khách có thể lưu trữ để sử dụng hoặc bán lại tối đa trong vòng 30 ngày.","image":"https://f1-zpprd.zdn.vn/7830828620466108286/5e4d01db02ae82f0dbbf.jpg","url":"https://catalog.zalo.me/?pid=1b71af4ba20e4b50121f","offers":{"@type":"Offer","price":45000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":51,"item":{"@type":"Product","name":"API CLAUDE KIRO 500$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243609","description":"Claude API 500$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/5243500968291245752/b715f7c3aa952acb7384.jpg","url":"https://catalog.zalo.me/?pid=a9374da340e6a9b8f0f7","offers":{"@type":"Offer","price":1350000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":52,"item":{"@type":"Product","name":"API CLAUDE KIRO 200$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243602","description":"Claude API 200$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/3191083636471610727/fadebd08e05e6000394f.jpg","url":"https://catalog.zalo.me/?pid=35f6da62d7273e796736","offers":{"@type":"Offer","price":540000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":53,"item":{"@type":"Product","name":"API CLAUDE KIRO 100$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243601","description":"Claude API 100$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/1100359450348325515/6b612db770e1f0bfa9f0.jpg","url":"https://catalog.zalo.me/?pid=47d0ab44a6014f5f1610","offers":{"@type":"Offer","price":324000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":54,"item":{"@type":"Product","name":"API CLAUDE KIRO 50$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243600","description":"Claude API 20$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/7494687890250633653/c8e08d36d060503e0971.jpg","url":"https://catalog.zalo.me/?pid=95a4783075759c2bc564","offers":{"@type":"Offer","price":162000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":55,"item":{"@type":"Product","name":"API CLAUDE KIRO 20$/ 1 tháng, Bảo hành full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243598","description":"Claude API 20$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/6845153370496350294/ba7681a0dcf65ca805e7.jpg","url":"https://catalog.zalo.me/?pid=2365d0f1ddb434ea6da5","offers":{"@type":"Offer","price":72000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":56,"item":{"@type":"Product","name":"API CLAUDE KIRO 10$/ 1 Tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3243597","description":"Claude API 10$ đúng lượng theo Claude\nHàng kiro đè tem, nhưng vẫn mượt\nBảo hành full 1 tháng\nSử dụng full Model\nKhông ảnh hưởng đến tài khoản Claude\nAn toàn - thông minh","image":"https://f1-zpprd.zdn.vn/2016798335701170294/5d8767513a07ba59e316.jpg","url":"https://catalog.zalo.me/?pid=ab8e5b1a565fbf01e64e","offers":{"@type":"Offer","price":36000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":57,"item":{"@type":"Product","name":"Key ElevenLabs 1M Credit/1 tháng, Bảo hành full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3225378","description":"ELEVENLABS & MINIMAX AI VOICE — MODEL GỐC, CREDIT TỐI ƯU\nThời hạn sử dụng mãi mãi .\n📦 Nhận ngay 01 mã Vibi CDK trị giá 1M credits, giao tự động sau khi thanh toán.\n\nVibi tích hợp trực tiếp các model giọng nói ElevenLabs và MiniMax trong một nền tảng duy nhất. Khách vẫn được sử dụng chất lượng giọng đọc tự nhiên, model và cách vận hành quen thuộc mà không cần mua tài khoản quốc tế giá cao.\n\n💎 TẠI SAO NÊN CHỌN VIBI?\n\n✅ Chạy trực tiếp model giọng nói ElevenLabs & MiniMax, không phải giọng giả lập hoặc chỉ gắn tên\n✅ Mức tiêu hao credit minh bạch, không tự nhân hệ số và không “đốt” credit ngầm\n✅ Các model thông thường tính tương đương khoảng 1:1 theo model gốc\n✅ Một số model được tối ưu giúp giảm khoảng 40–50% lượng credit tiêu hao\n✅ Hơn 10.000 giọng đọc đa ngôn ngữ, chất lượng đầu ra tự nhiên\n✅ Chuyển văn bản thành giọng nói, nhân bản giọng, lồng tiếng và tạo phụ đề\n✅ Tích hợp thêm MiniMax, CapCut TTS và nhiều công cụ AI trên cùng tài khoản\n✅ Credits không bị giới hạn theo tháng — còn bao nhiêu dùng tiếp bấy nhiêu\n✅ Không cần mua hoặc quản lý nhiều tài khoản riêng, thao tác nhanh trên một giao diện\n✅ Kích hoạt tức thì bằng CDK, sử dụng được ngay sau khi nạp\n\n🛡Bảo hành đầy đủ nếu mã không kích hoạt được, cộng sai credits hoặc xảy ra lỗi kỹ thuật từ hệ thống Vibi. Hỗ trợ kiểm tra và xử lý trong suốt quá trình sử dụng.Không refund sau khi mua 1 tuần . Các bác yên tâm dùng vì hệ thống bên em update thêm tính năng liên tục !\n\n⚠️ Sản phẩm là credits dùng trên Vibi để chạy các model ElevenLabs và MiniMax đã được tích hợp trực tiếp\n⚠️ Mỗi CDK chỉ kích hoạt được một lần. Hãy đăng nhập đúng tài khoản trước khi nạp; mã đã sử dụng không thể chuyển sang tài khoản khác.\n\nSử dụng tại: https://vibi.pro","image":"https://f1-zpprd.zdn.vn/1647474070207887165/7b0bbdb5700cf152a81d.jpg","url":"https://catalog.zalo.me/?pid=4032dfefd2aa3bf462bb","offers":{"@type":"Offer","price":558000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":58,"item":{"@type":"Product","name":"Key ElevenLabs 300K Credit/ 1 tháng, Bảo hành full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3224670","description":"🔥 ELEVENLABS & MINIMAX AI VOICE — MODEL GỐC, CREDIT TỐI ƯU\nThời hạn sử dụng mãi mãi .\n📦 Nhận ngay 01 mã Vibi CDK trị giá 300k credits, giao tự động sau khi thanh toán.\n\nVibi tích hợp trực tiếp các model giọng nói ElevenLabs và MiniMax trong một nền tảng duy nhất. Khách vẫn được sử dụng chất lượng giọng đọc tự nhiên, model và cách vận hành quen thuộc mà không cần mua tài khoản quốc tế giá cao.\n\n💎 TẠI SAO NÊN CHỌN VIBI?\n\n✅ Chạy trực tiếp model giọng nói ElevenLabs & MiniMax, không phải giọng giả lập hoặc chỉ gắn tên\n✅ Mức tiêu hao credit minh bạch, không tự nhân hệ số và không “đốt” credit ngầm\n✅ Các model thông thường tính tương đương khoảng 1:1 theo model gốc\n✅ Một số model được tối ưu giúp giảm khoảng 40–50% lượng credit tiêu hao\n✅ Hơn 10.000 giọng đọc đa ngôn ngữ, chất lượng đầu ra tự nhiên\n✅ Chuyển văn bản thành giọng nói, nhân bản giọng, lồng tiếng và tạo phụ đề\n✅ Tích hợp thêm MiniMax, CapCut TTS và nhiều công cụ AI trên cùng tài khoản\n✅ Credits không bị giới hạn theo tháng — còn bao nhiêu dùng tiếp bấy nhiêu\n✅ Không cần mua hoặc quản lý nhiều tài khoản riêng, thao tác nhanh trên một giao diện\n✅ Kích hoạt tức thì bằng CDK, sử dụng được ngay sau khi nạp\n\n🛡Bảo hành đầy đủ nếu mã không kích hoạt được, cộng sai credits hoặc xảy ra lỗi kỹ thuật từ hệ thống Vibi. Hỗ trợ kiểm tra và xử lý trong suốt quá trình sử dụng. Không refund sau khi mua 1 tuần . Các bác yên tâm dùng vì hệ thống bên em update thêm tính năng liên tục !\n\n⚠️ Sản phẩm là credits dùng trên Vibi để chạy các model ElevenLabs và MiniMax đã được tích hợp trực tiếp\n⚠️ Mỗi CDK chỉ kích hoạt được một lần. Hãy đăng nhập đúng tài khoản trước khi nạp; mã đã sử dụng không thể chuyển sang tài khoản khác.\n\nSử dụng tại: https://vibi.pro","image":"https://f1-zpprd.zdn.vn/5098491093136162253/09c7d1791cc09d9ec4d1.jpg","url":"https://catalog.zalo.me/?pid=b3dc50025d47b419ed56","offers":{"@type":"Offer","price":252000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":59,"item":{"@type":"Product","name":"API CODEX 500$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3223006","description":"Lượng credit 500$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/2043822318326588277/701cfbe2b75f36016f4e.jpg","url":"https://catalog.zalo.me/?pid=fc619fa692e37bbd22f2","offers":{"@type":"Offer","price":1350000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":60,"item":{"@type":"Product","name":"API CODEX 200$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3223003","description":"Lượng credit 200$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/8858126750815161289/40e6ca1886a507fb5eb4.jpg","url":"https://catalog.zalo.me/?pid=9f82f945f4001d5e4411","offers":{"@type":"Offer","price":540000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":61,"item":{"@type":"Product","name":"API CODEX 100$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3223000","description":"Lượng credit 100$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/1321936468962330943/f94e71b03d0dbc53e51c.jpg","url":"https://catalog.zalo.me/?pid=e52980ee8dab64f53dba","offers":{"@type":"Offer","price":324000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":62,"item":{"@type":"Product","name":"API CODEX 50$/ 1 tháng, Bảo hành Full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3222997","description":"Lượng credit 50$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/3608253126145004891/6acee430a88d29d3709c.jpg","url":"https://catalog.zalo.me/?pid=448b2c4c2109c8579118","offers":{"@type":"Offer","price":162000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":63,"item":{"@type":"Product","name":"API CODEX 20$ 1 tháng, Bảo hành full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3222993","description":"Lượng credit 20$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/5288204939355467774/08e2851cc9a148ff11b0.jpg","url":"https://catalog.zalo.me/?pid=2a3d46fa4bbfa2e1fbae","offers":{"@type":"Offer","price":72000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":64,"item":{"@type":"Product","name":"API CODEX 10$/ 1 tháng, Bảo hành full","sku":"CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3222992","description":"Lượng credit 10$ bằng với lượng credit bán trên OpenAI\nBảo hành full 1 tháng\nSử dụng Model 5.6 SOL, 5.6 Terra\nAPI Codex, đổi API không mất dự án, lịch sử\nHàng chuẩn của OpenAI, không phải hàng trôi nổi\nDễ dàng cài đặt\nTham gia nhóm API Patrick Tech để nhận bộ tài liệu cài đặt và trao đổi cùng Anh em","image":"https://f1-zpprd.zdn.vn/6292171512658805813/f39a3ba17b1cfa42a30d.jpg","url":"https://catalog.zalo.me/?pid=ba39d7fedabb33e56aaa","offers":{"@type":"Offer","price":36000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":65,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 lượt xem Tiktok, bảo hành 1 tháng","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223656","description":"🌴 DỊCH VỤ TĂNG LƯỢT XEM VIDEO TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 100 – 100.000.000 lượt xem\n⚡️ Tốc độ: 10.000 – 100.000 lượt xem/ngày\n🛡️ Bảo hành & nạp lại: 30 ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/@tiktok/video\n\n━━━━━━━━━━━━━━\n\n🟢 GÓI TRUNG BÌNH – ỔN ĐỊNH\n\nGói Trung Bình phù hợp với nhu cầu tăng lượt xem TikTok, ưu tiên sự ổn định và khả năng duy trì tốt hơn so với Gói Cơ bản.\n\nDịch vụ được kiểm tra về chất lượng và khả năng duy trì, giúp cân bằng giữa tốc độ tăng và độ ổn định trong quá trình sử dụng.\n\n🛡️ BẢO HÀNH 30 NGÀY\n\nNếu lượt xem bị giảm trong thời gian bảo hành và đáp ứng điều kiện của dịch vụ, hệ thống sẽ hỗ trợ nạp lại số lượng bị thiếu.\n\n📋 ĐỂ ĐƯỢC BẢO HÀNH\n\n• Vui lòng lưu lại ID đơn hàng sau khi đặt.\n• Khi cần bảo hành hoặc nạp lại, gửi ID đơn hàng kèm yêu cầu để được kiểm tra và hỗ trợ.\n\n⚠️ LƯU Ý\n\n• Tài khoản TikTok phải đang hoạt động và có nội dung.\n• Video/hồ sơ phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/5858876413135128313/cbd388ce9772162c4f63.jpg","url":"https://catalog.zalo.me/?pid=412494fe99bb70e529aa","offers":{"@type":"Offer","price":2808,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":66,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 lượt xem Tiktok, Không bảo hành","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223653","description":"🌴 DỊCH VỤ TĂNG LƯỢT XEM VIDEO TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 100 – 100.000.000 lượt xem\n⚡️ Tốc độ: 10.000 – 100.000 lượt xem/ngày\n🛡️ Bảo hành: Không có\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/p/.../\n\n━━━━━━━━━━━━━━\n\n🟡 GÓI CƠ BẢN – KHÔNG BẢO HÀNH\n\nGói Cơ bản có mức giá tiết kiệm, phù hợp với nhu cầu tăng lượt xem video TikTok với chi phí thấp.\n\nDịch vụ được thực hiện tự động nên lượt xem có thể giảm hoặc tốc độ tăng có thể chậm hơn tùy từng thời điểm. Gói này không hỗ trợ bảo hành hoặc nạp lại khi lượt xem bị giảm.\n\n⚠️ LƯU Ý\n\n• Video TikTok phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/5587969499062953550/6864d179cec54f9b16d4.jpg","url":"https://catalog.zalo.me/?pid=7c82a458a91d4043190c","offers":{"@type":"Offer","price":470,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":67,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Tim Tiktok, bảo hành 1 tháng","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223649","description":"🌴 DỊCH VỤ TĂNG LƯỢT THÍCH TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 10 – 1.000.000 lượt thích\n⚡️ Tốc độ: 500 – 2.000 lượt thích/ngày\n🛡️ Bảo hành & nạp lại: 30 ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/@tiktok/video\n\n━━━━━━━━━━━━━━\n\n🟢 GÓI TRUNG BÌNH – ỔN ĐỊNH\n\nGói Trung Bình phù hợp với nhu cầu tăng lượt thích TikTok, ưu tiên sự ổn định và khả năng duy trì tốt hơn so với Gói Cơ bản.\n\nDịch vụ được kiểm tra về chất lượng và khả năng duy trì, giúp cân bằng giữa tốc độ tăng và độ ổn định.\n\n🛡️ BẢO HÀNH 30 NGÀY\n\nNếu lượt thích bị giảm trong thời gian bảo hành và đáp ứng điều kiện của dịch vụ, hệ thống sẽ hỗ trợ nạp lại số lượng bị thiếu.\n\n📋 ĐỂ ĐƯỢC BẢO HÀNH\n\n• Vui lòng lưu lại ID đơn hàng sau khi đặt.\n• Khi cần bảo hành hoặc nạp lại, gửi ID đơn hàng kèm yêu cầu để được kiểm tra và hỗ trợ.\n\n⚠️ LƯU Ý\n\n• Tài khoản phải đang hoạt động và có nội dung.\n• Hồ sơ phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/8926227047359395229/eaa5658a7936f868a127.jpg","url":"https://catalog.zalo.me/?pid=e3cc3f163253db0d8242","offers":{"@type":"Offer","price":6560,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":68,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Tim Tiktok, Không bảo hành","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223648","description":"🌴 DỊCH VỤ TĂNG LƯỢT THÍCH TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 10 – 1.000.000 lượt thích\n⚡️ Tốc độ: 500 – 2.000 lượt thích/ngày\n🛡️ Bảo hành: Không có\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/@tiktok/video\n\n━━━━━━━━━━━━━━\n\n🟡 GÓI CƠ BẢN – KHÔNG BẢO HÀNH\n\nGói Cơ bản có mức giá tiết kiệm, phù hợp với nhu cầu tăng lượt thích TikTok với chi phí thấp.\n\nDịch vụ được thực hiện tự động nên số lượng lượt thích có thể giảm hoặc tốc độ tăng có thể chậm hơn tùy từng thời điểm. Gói này không hỗ trợ bảo hành hoặc nạp lại khi số lượng bị giảm.\n\n⚠️ LƯU Ý\n\n• Video TikTok phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển tài khoản về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/7232490327991786351/8f6c02431eff9fa1c6ee.jpg","url":"https://catalog.zalo.me/?pid=c1991c431106f858a117","offers":{"@type":"Offer","price":5150,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":69,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Follow Tiktok, bảo hành 1 tháng","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223645","description":"🌴 DỊCH VỤ TĂNG NGƯỜI THEO DÕI TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 10 – 1.000.000 người theo dõi\n⚡️ Tốc độ: 1.000 – 5.000 người theo dõi/ngày\n🛡️ Bảo hành & nạp lại: 30 ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/xxxx/\n\n━━━━━━━━━━━━━━\n\n🟢 GÓI TRUNG BÌNH – ỔN ĐỊNH\n\nGói Trung Bình phù hợp nếu bạn muốn tăng người theo dõi với mức độ ổn định tốt hơn, cân bằng giữa tốc độ và khả năng duy trì.\n\nDịch vụ được kiểm tra về chất lượng và khả năng duy trì trước khi cung cấp, phù hợp với nhu cầu tăng người theo dõi TikTok lâu dài hơn.\n\n🛡️ BẢO HÀNH 30 NGÀY\n\nNếu số lượng người theo dõi bị giảm trong thời gian bảo hành và đáp ứng điều kiện của dịch vụ, hệ thống sẽ hỗ trợ nạp lại số lượng bị thiếu.\n\n📋 ĐỂ ĐƯỢC BẢO HÀNH\n\n• Vui lòng lưu lại ID đơn hàng sau khi đặt.\n• Khi cần bảo hành hoặc nạp lại, gửi ID đơn hàng kèm yêu cầu để được kiểm tra và hỗ trợ.\n\n⚠️ LƯU Ý\n\n• Hồ sơ TikTok phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/6751697675089345205/fd737f5c63e0e2bebbf1.jpg","url":"https://catalog.zalo.me/?pid=390ed9d4d4913dcf6480","offers":{"@type":"Offer","price":78160,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":70,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Follow Tiktok, Không bảo hành","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223613","description":"🌴 DỊCH VỤ TĂNG NGƯỜI THEO DÕI TIKTOK\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 100 – 1.000.000 người theo dõi\n⚡️ Tốc độ: 100 – 300 người theo dõi/ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.tiktok.com/xxxx/\n\n━━━━━━━━━━━━━━\n\n🟡 GÓI CƠ BẢN – KHÔNG BẢO HÀNH\n\nGói Cơ bản có mức giá tiết kiệm, phù hợp với nhu cầu tăng người theo dõi với chi phí thấp.\n\nDịch vụ được thực hiện tự động nên số lượng người theo dõi có thể giảm hoặc tốc độ tăng có thể chậm hơn tùy từng thời điểm. Gói này không có chính sách bảo hành hoặc nạp lại khi số lượng bị giảm.\n\n⚠️ LƯU Ý\n\n• Hồ sơ TikTok phải ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/8980255794116892397/56d27e7f06c3879dded2.jpg","url":"https://catalog.zalo.me/?pid=7309f3d3fe9617c84e87","offers":{"@type":"Offer","price":53400,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":71,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 like bài đăng Instargram, bảo hành 30 ngày","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223601","description":"🌴 DỊCH VỤ TĂNG LƯỢT THÍCH INSTAGRAM\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 50 – 100.000 lượt thích\n⚡️ Tốc độ: 5.000 – 10.000 lượt thích/ngày\n🛡️ Bảo hành: 30 ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.instagram.com/p/xxxx/\n\n━━━━━━━━━━━━━━\n\n🟢 GÓI TRUNG BÌNH\n\nGói Trung Bình phù hợp với nhu cầu tăng lượt thích với mức độ ổn định tốt, cân bằng giữa tốc độ và khả năng duy trì.\n\n🛡️ BẢO HÀNH 30 NGÀY\n\nTrong thời gian bảo hành, nếu lượt thích bị giảm theo điều kiện của dịch vụ, hệ thống sẽ hỗ trợ nạp lại số lượng bị thiếu.\n\n📋 ĐỂ ĐƯỢC BẢO HÀNH\n\n• Vui lòng lưu lại ID đơn hàng sau khi đặt.\n• Khi cần bảo hành hoặc nạp lại, gửi ID đơn hàng kèm yêu cầu để được kiểm tra và hỗ trợ.\n\n⚠️ LƯU Ý\n\n• Bài đăng phải ở chế độ \"Công khai\" để đơn hàng bắt đầu.\n• Sau khi hoàn tất, bạn có thể chuyển lại về chế độ riêng tư.\n• Tốc độ thực tế có thể thay đổi tùy tình trạng hệ thống.","image":"https://f1-zpprd.zdn.vn/9050862112524469589/32b2178f6133e06db922.jpg","url":"https://catalog.zalo.me/?pid=39e5b53fb87a5124086b","offers":{"@type":"Offer","price":3300,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":72,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Follow Instagram, bảo hành 1 tháng","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223596","description":"🌴 DỊCH VỤ TĂNG LƯỢT THEO DÕI INSTAGRAM\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 100 – 100.000 người theo dõi\n⚡️ Tốc độ: 1.000 – 10.000 người theo dõi/ngày\n🛡️ Bảo hành & nạp lại: 30 ngày\n📦 Có thể đặt số lượng lớn hơn\n\n🍺 Ví dụ liên kết: https://www.instagram.com/xxxx/\n\n⚠️ Hồ sơ Instagram phải được đặt ở chế độ \"Công khai\" thì đơn hàng mới có thể bắt đầu. Sau khi đơn hàng hoàn tất, bạn có thể chuyển lại về chế độ riêng tư.\n\n━━━━━━━━━━━━━━\n\n🟢 GÓI TRUNG BÌNH – ỔN ĐỊNH & TIN CẬY\n\nGói Trung Bình phù hợp với khách hàng muốn tăng lượt theo dõi với sự cân bằng giữa tốc độ, độ ổn định và khả năng duy trì.\n\nSo với Gói Cơ bản, dịch vụ được lựa chọn và kiểm tra kỹ hơn nhằm mang lại chất lượng ổn định hơn trong quá trình sử dụng.\n\n🛡️ BẢO HÀNH 30 NGÀY\n\nTrong thời gian bảo hành, nếu số lượng người theo dõi bị giảm theo điều kiện của dịch vụ, hệ thống sẽ hỗ trợ nạp lại để bù số lượng bị thiếu.\n\n📌 THÔNG TIN DỊCH VỤ\n\n• Tốc độ: 1.000 – 10.000 người theo dõi/ngày\n• Bảo hành & nạp lại: 30 ngày\n• Số lượng tối thiểu: 100\n• Số lượng tối đa: 100.000\n• Khu vực: Toàn cầu\n• Có thể đặt số lượng lớn hơn theo nhu cầu\n\n⚠️ LƯU Ý\n\n• Hồ sơ phải ở chế độ \"Công khai\" trong thời gian đơn hàng được xử lý.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển hồ sơ về chế độ riêng tư.\n• Thời gian bắt đầu và tốc độ thực tế có thể thay đổi tùy thời điểm.\n• Chính sách nạp lại được áp dụng trong 30 ngày theo điều kiện của dịch vụ.","image":"https://f1-zpprd.zdn.vn/283160186434159737/aa5f5f92142e9570cc3f.jpg","url":"https://catalog.zalo.me/?pid=0bc89a1297577e092746","offers":{"@type":"Offer","price":74412,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":73,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Follow Instagram, Không bảo hành","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3223591","description":"🌴 DỊCH VỤ TĂNG NGƯỜI THEO DÕI INSTAGRAM\n\n🌎 Khu vực: Toàn cầu\n⌚️ Thời gian bắt đầu: 0–6 giờ\n🔼 Số lượng: 100 – 100.000 người theo dõi\n⚡️ Tốc độ: 1.000 – 10.000 người theo dõi/ngày\n📦 Có thể đặt số lượng lớn hơn\n\n⚠️ Hồ sơ Instagram phải được đặt ở chế độ \"Công khai\" để đơn hàng có thể bắt đầu. Sau khi đơn hàng hoàn tất, bạn có thể chuyển về chế độ riêng tư.\n\n🍺 Ví dụ liên kết: https://www.instagram.com/xxxx/\n\n━━━━━━━━━━━━━━\n\n🟡 GÓI CƠ BẢN – KHÔNG BẢO HÀNH\n\nGói Cơ bản có mức giá tiết kiệm, phù hợp với nhu cầu tăng người theo dõi với chi phí thấp.\n\nDịch vụ được thực hiện bằng hệ thống tự động nên mức độ ổn định sẽ thấp hơn các gói cao hơn. Trong quá trình chạy, số lượng người theo dõi có thể bị giảm hoặc tốc độ tăng có thể chậm hơn tùy từng thời điểm.\n\n⚠️ Gói này không có bảo hành và không hỗ trợ nạp lại nếu số lượng người theo dõi bị giảm.\n\n📌 THÔNG TIN DỊCH VỤ\n\n• Tốc độ: 1.000 – 10.000 người theo dõi/ngày\n• Nạp lại: Không có\n• Bảo hành: Không có\n• Số lượng tối thiểu: 100\n• Số lượng tối đa: 100.000\n• Khu vực: Toàn cầu\n• Có thể đặt số lượng lớn hơn theo nhu cầu\n\n⚠️ LƯU Ý\n\n• Tài khoản/hồ sơ Instagram bắt buộc phải ở chế độ \"Công khai\" khi đặt đơn.\n• Sau khi đơn hàng hoàn tất, bạn có thể chuyển về chế độ riêng tư.\n• Thời gian bắt đầu và tốc độ thực tế có thể thay đổi tùy thời điểm.\n• Do không có bảo hành, trường hợp người theo dõi bị giảm sau khi hoàn tất sẽ không được nạp lại.","image":"https://f1-zpprd.zdn.vn/1272561856784655035/6800298a6736e668bf27.jpg","url":"https://catalog.zalo.me/?pid=81661bbc16f9ffa7a6e8","offers":{"@type":"Offer","price":71600,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":74,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 thành viên nhóm Facebook, Không bảo hành, ít tuột","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207955","description":"🌴 Dịch vụ tăng lượt thích bài đăng/video/Reels trên Facebook\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-6 giờ\n🔼 Tối thiểu - Tối đa: 100 - 10.000\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" thì đơn hàng mới bắt đầu. Sau khi hoàn tất, bạn có thể đóng lại.\n\n🍺Ví dụ liên kết: https://www.facebook.com/post/mtp\n\n🟡 CƠ BẢN: Gói Cơ bản của chúng tôi cung cấp dịch vụ BOT giá cả phải chăng nhất với chất lượng tương đối thấp hơn. Mặc dù chúng tôi cố gắng mang lại kết quả như mong muốn, nhưng xin lưu ý rằng có thể thỉnh thoảng sẽ có hiện tượng giảm hoặc chậm, và chúng tôi không thể đảm bảo cho gói này.\n\nNạp lại: Không\nTốc độ: 10k lượt mỗi ngày","image":"https://f1-zpprd.zdn.vn/4314186494412901560/ed1b11d5a473252d7c62.jpg","url":"https://catalog.zalo.me/?pid=2c76836f8f2a66743f3b","offers":{"@type":"Offer","price":31000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":75,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Like Facebook, Không bảo hành, ít tuột","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207954","description":"🌴 Dịch vụ Tăng Lượt Thích Bài Đăng Facebook\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-6 giờ\n🔼 Tối thiểu - Tối đa: 10 - 10.000.000\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" thì đơn hàng mới bắt đầu. Sau khi hoàn thành, bạn có thể đóng lại.\n\n🍺Ví dụ liên kết: https://www.facebook.com/photo/mtp\n\nHỆ THỐNG PHÂN LOẠI MÀU SẮC DỊCH VỤ MTP\n\n🟡 CƠ BẢN: Gói Cơ bản của chúng tôi cung cấp các dịch vụ BOT giá cả phải chăng nhất với chất lượng tương đối thấp hơn. Mặc dù chúng tôi cố gắng cung cấp kết quả như mong muốn, nhưng xin lưu ý rằng có thể thỉnh thoảng sẽ có sự sụt giảm hoặc chậm lại, và chúng tôi không thể đảm bảo cho gói này.\n\nTốc độ: 1-10K mỗi ngày","image":"https://f1-zpprd.zdn.vn/3562203487307043463/1e79e3b75611d74f8e00.jpg","url":"https://catalog.zalo.me/?pid=5932f72bfb6e12304b7f","offers":{"@type":"Offer","price":8500,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":76,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Follow Facebook, bảo hành 1 tháng","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207953","description":"🌴 Dịch vụ Tăng Lượt Theo Dõi Trang/Hồ Sơ Facebook\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-15 phút\n🔼 Tối thiểu - Tối đa: 10 - 100.000\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" thì đơn hàng mới bắt đầu. Sau khi hoàn tất, bạn có thể đóng lại.\n\n🍺 Ví dụ liên kết: https://www.facebook.com/p/\n\nHỆ THỐNG PHÂN LOẠI MÀU SẮC DỊCH VỤ MTP\n\n🟢 TRUNG BÌNH:\nGói Trung Bình là nơi chất lượng đi đôi với độ tin cậy. Các dịch vụ này được thiết kế để mang lại hiệu suất ổn định và tương tác thực tế. Cho dù bạn đang tăng lượt xem, người theo dõi hay bất kỳ chỉ số nào khác, các tùy chọn Trung Bình được thiết kế để cân bằng giữa tốc độ và sự ổn định.\n\nMặc dù một số dịch vụ Trung Bình bao gồm đảm bảo nạp lại, nhưng không phải tất cả đều như vậy — điều này phụ thuộc vào nguồn và phương thức phân phối. Tuy nhiên, điều bạn luôn nhận được là một dịch vụ đã được kiểm tra về chất lượng và khả năng duy trì, mang đến cho bạn sự tăng trưởng chân thực hơn mà không có những chiêu trò quảng cáo.\n\nNạp lại: 30 ngày\nTốc độ: 1-3K mỗi ngày","image":"https://f1-zpprd.zdn.vn/32715298415799679/5baeb9600cc68d98d4d7.jpg","url":"https://catalog.zalo.me/?pid=70aaddb3d1f638a861e7","offers":{"@type":"Offer","price":8800,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":77,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 lượt xem video ngắn Youtube, Không bảo hành, ít tuột","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207952","description":"🌴 Dịch vụ xem video ngắn trên Youtube\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-6 giờ\n🔼 Tối thiểu - Tối đa: 100 - 1.000.000\n\n🍺Ví dụ liên kết: https://youtube.com/shorts/II2JeibbXD4\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" nếu không đơn hàng sẽ không bắt đầu. Sau khi hoàn tất, bạn có thể đóng lại.\n\nHỆ THỐNG PHÂN LOẠI MÀU SẮC DỊCH VỤ MTP HỆ THỐNG\n\nPHÂN LOẠI MÀU SẮC DỊCH VỤ MTP\n\n🟡 CƠ BẢN: Gói Cơ bản của chúng tôi cung cấp các dịch vụ BOT giá cả phải chăng nhất với chất lượng tương đối thấp hơn. Mặc dù chúng tôi cố gắng cung cấp kết quả như mong muốn, nhưng xin lưu ý rằng có thể thỉnh thoảng sẽ có hiện tượng giảm hoặc chậm, và chúng tôi không thể đảm bảo cho gói này.\n\nNạp lại: -\nTốc độ: 250-500 mỗi ngày","image":"https://f1-zpprd.zdn.vn/8455854272116666645/a06343adf60b77552e1a.jpg","url":"https://catalog.zalo.me/?pid=0c41a058ac1d45431c0c","offers":{"@type":"Offer","price":28200,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":78,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 lượt xem video Youtube, Không bảo hành, ít tuột","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207951","description":"🌴 Dịch vụ tăng lượt xem Youtube\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-6 giờ\n🔼 Tối thiểu - Tối đa: 100 - 10.000.000\n\n🍺 Ví dụ liên kết: https://www.youtube.com/watch?v=mkji57lBZyo\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" nếu không đơn hàng sẽ không bắt đầu. Sau khi hoàn tất, bạn có thể đóng lại.\n\nHỆ THỐNG PHÂN LOẠI MÀU SẮC DỊCH VỤ MTP\n\n🟢 TRUNG BÌNH:\nCấp độ Trung bình là nơi chất lượng gặp gỡ độ tin cậy. Các dịch vụ này được thiết kế để cung cấp hiệu suất ổn định và tương tác thực tế. Cho dù bạn đang tăng lượt xem, người theo dõi hay bất kỳ chỉ số nào khác, các tùy chọn Trung bình được thiết kế để cân bằng giữa tốc độ và sự ổn định. Mặc dù\n\nmột số dịch vụ Trung bình bao gồm đảm bảo nạp lại, nhưng không phải tất cả đều như vậy - điều này phụ thuộc vào nguồn và phương thức phân phối. Tuy nhiên, điều bạn luôn nhận được là một dịch vụ đã được kiểm tra về chất lượng và khả năng duy trì, mang đến cho bạn sự thúc đẩy chân thực hơn mà không có những chiêu trò không cần thiết.\n\nTốc độ: 100-300 mỗi ngày","image":"https://f1-zpprd.zdn.vn/5427484171771114798/9a757bbbce1d4f43160c.jpg","url":"https://catalog.zalo.me/?pid=9c3a2f232366ca389377","offers":{"@type":"Offer","price":16400,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":79,"item":{"@type":"Product","name":"[Dịch Vụ Tăng Tương Tác] 1000 Đăng ký Youtube, Không bảo hành, ít tuột","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3207950","description":"🌴 Dịch vụ tăng người đăng ký Youtube\n\n🌎 Khu vực địa lý: Toàn cầu\n⌚️ Thời gian bắt đầu: 0-6 giờ\n🔼 Tối thiểu - Tối đa: 10 - 2.000\n\n⚠️ Hồ sơ phải được đặt ở chế độ \"công khai\" nếu không đơn hàng sẽ không bắt đầu. Sau khi hoàn tất, bạn có thể đóng lại.\n\n🍺 Ví dụ liên kết: https://www.youtube.com/@MoreThanPanel\n\nHỆ THỐNG PHÂN LOẠI MÀU SẮC DỊCH VỤ MTP\n\n🟡 CƠ BẢN: Gói Cơ bản của chúng tôi cung cấp các dịch vụ BOT giá cả phải chăng nhất với chất lượng tương đối thấp hơn. Mặc dù chúng tôi cố gắng cung cấp kết quả tốt nhất, nhưng xin lưu ý rằng có thể thỉnh thoảng sẽ có hiện tượng giảm hoặc chậm, và chúng tôi không thể đảm bảo cho gói này.\n\nNạp lại: -\nTốc độ: 500-1K mỗi ngày","image":"https://f1-zpprd.zdn.vn/5483990296448573880/2506c3c8766ef730ae7f.jpg","url":"https://catalog.zalo.me/?pid=0670b469b82c5172083d","offers":{"@type":"Offer","price":33700,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":80,"item":{"@type":"Product","name":"Dịch vụ Unban Facebook","sku":"CjN8J3-Id0z6gxfKF9BWVp2Wo51Sv-aQ8z2pFohbbM1PqRyrL9IQ6G:3113269","description":"Liên hệ","image":"https://f1-zpprd.zdn.vn/971100506443553058/0a8ad4db2aebabb5f2fa.jpg","url":"https://catalog.zalo.me/?pid=3657a03cb3795a270368","offers":{"@type":"Offer","price":0,"priceCurrency":"VND","availability":"https://schema.org/OutOfStock"}}},{"@type":"ListItem","position":81,"item":{"@type":"Product","name":"Website Full Deploy (Trọn Gói + Đưa Lên Internet)","sku":"CjN8J3-IdGz6gxjKF9BXVp2WoL1Sv-WQ8z2oFohbb61PqRurL9IR6G:3213155","description":"Mô tả sản phẩm:\n\nBao gồm mọi hạng mục ở Gói 3\nSetup domain + hosting năm đầu (tiêu chuẩn), deploy website chạy thật\nHướng dẫn sử dụng, bàn giao tài khoản quản trị\nHỗ trợ kỹ thuật miễn phí 30 ngày sau bàn giao\n\nDịch vụ phát sinh (báo giá riêng):\n\nDomain đẹp/thương hiệu riêng (ngắn, dễ nhớ): +200.000 – 1.000.000đ tùy tên miền\nHosting cao cấp (tốc độ cao, dung lượng lớn): +500.000 – 2.000.000đ/năm\nTối ưu SEO cơ bản (từ khóa, meta, Google Search Console): +1.000.000 – 2.000.000đ\nGia hạn hỗ trợ kỹ thuật sau 30 ngày: +300.000đ/tháng hoặc +2.500.000đ/năm\nGia hạn domain/hosting năm sau: theo giá thị trường tại thời điểm gia hạn\n\nCam kết bảo mật: Như Gói Thiết Kế theo yêu cầu — thiết kế và hệ thống không bán lại, không chia sẻ cho bên thứ ba.","image":"https://f1-zpprd.zdn.vn/1853454070011260598/55057e9b3626b778ee37.jpg","url":"https://catalog.zalo.me/?pid=36d3e83ee57b0c25556a","offers":{"@type":"Offer","price":9000000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":82,"item":{"@type":"Product","name":"Website Trọn Gói (Thiết kế + Backend)","sku":"CjN8J3-IdGz6gxjKF9BXVp2WoL1Sv-WQ8z2oFohbb61PqRurL9IR6G:3213154","description":"Mô tả sản phẩm:\n\nBao gồm mọi hạng mục ở thiết kế theo yêu cầu\nXây dựng hệ thống quản trị nội dung (CMS) cơ bản — tự đăng bài, sửa nội dung/sản phẩm\nTích hợp form liên hệ/đăng ký cơ bản\nCài đặt bảo mật SSL cơ bản\n\nDịch vụ phát sinh (báo giá riêng):\n\nTích hợp giỏ hàng / quản lý đơn hàng: +1.000.000 – 2.000.000đ\nTích hợp thanh toán online (Momo, VNPay, chuyển khoản tự động): +500.000 – 1.500.000đ\nThêm ngôn ngữ (đa ngữ): +500.000đ/ngôn ngữ\nTài khoản quản trị phân quyền nhiều cấp: +300.000 – 800.000đ\n\nCam kết bảo mật: Như Gói 2 — thiết kế và hệ thống không bán lại, không chia sẻ cho bên thứ ba.","image":"https://f1-zpprd.zdn.vn/2271127266516768148/55727fec3751b60fef40.jpg","url":"https://catalog.zalo.me/?pid=8c4e53a35ee6b7b8eef7","offers":{"@type":"Offer","price":4500000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":83,"item":{"@type":"Product","name":"Thiết Kế Website mẫu","sku":"CjN8J3-IdGz6gxjKF9BXVp2WoL1Sv-WQ8z2oFohbb61PqRurL9IR6G:3213109","description":"Khách hàng chọn mẫu thiết kế phù hợp từ bộ sưu tập có sẵn\nCung cấp dữ liệu thương hiệu: logo, bảng màu, nội dung, hình ảnh\nHỗ trợ setup 1 lần theo dữ liệu đã cung cấp\n\nDịch vụ phát sinh (báo giá riêng):\n\nĐổi sang mẫu khác sau khi đã chọn: +100.000 – 200.000đ/lần\nThêm trang mới ngoài mẫu gốc: +150.000 – 300.000đ/trang\nChỉnh sửa bố cục, thêm tính năng (form, popup, slider...): tùy độ phức tạp","image":"https://f1-zpprd.zdn.vn/4736402850838597855/22b20b2c4391c2cf9b80.jpg","url":"https://catalog.zalo.me/?pid=51bdd950d4153d4b6404","offers":{"@type":"Offer","price":100000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}},{"@type":"ListItem","position":84,"item":{"@type":"Product","name":"Thiết Kế Website theo yêu cầu","sku":"CjN8J3-IdGz6gxjKF9BXVp2WoL1Sv-WQ8z2oFohbb61PqRurL9IR6G:3213108","description":"Tư vấn ý tưởng & phác thảo bố cục (wireframe) — khách duyệt trước khi làm chi tiết\nThiết kế giao diện (UI) riêng theo yêu cầu\nChỉnh sửa tối đa 4 lần, trong 10 ngày kể từ khi gửi demo\nBàn giao file thiết kế gốc\n\nDịch vụ phát sinh (báo giá riêng):\n\nChỉnh sửa vượt 4 lần: +100.000 – 200.000đ/lần\nThay đổi concept/cấu trúc sau khi đã duyệt bố cục: tính như làm lại từ đầu\nGia hạn thời gian hỗ trợ sau 10 ngày: +200.000đ/tuần\nThêm trang thiết kế ngoài phạm vi ban đầu: +300.000 – 500.000đ/trang\n\nCam kết bảo mật: Thiết kế riêng theo yêu cầu và dữ liệu thương hiệu khách hàng. Không sử dụng lại, bán lại hoặc chia sẻ cho bên thứ ba dưới bất kỳ hình thức nào. Toàn bộ file thiết kế thuộc quyền sở hữu khách hàng sau khi bàn giao và thanh toán đầy đủ.","image":"https://f1-zpprd.zdn.vn/2274128779690233895/1ef9396771daf084a9cb.jpg","url":"https://catalog.zalo.me/?pid=67faee17e3520a0c5343","offers":{"@type":"Offer","price":1500000,"priceCurrency":"VND","availability":"https://schema.org/InStock"}}}]}]}</script>
    <script type="module" crossorigin src="/assets/index-PKIYLZhZ.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-DFGDRgoa.css">
  </head>
```

### Head của https://patricktechmedia.store/courses/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
    <link rel="apple-touch-icon" href="/favicon.svg?v=1" />
    <title>Thư viện tài liệu | Patrick Tech Store</title>
    <meta name="description" content="Tìm hướng dẫn sử dụng và tài liệu khóa học tại Patrick Tech Store. Chọn nội dung theo nhu cầu và xem các tài nguyên do Patrick Tech tuyển chọn hoặc phát triển." />
    <link rel="canonical" href="https://patricktechmedia.store/courses/" />
    <meta property="og:title" content="Thư viện tài liệu | Patrick Tech Store" />
    <meta property="og:description" content="Tìm hướng dẫn sử dụng và tài liệu khóa học tại Patrick Tech Store. Chọn nội dung theo nhu cầu và xem các tài nguyên do Patrick Tech tuyển chọn hoặc phát triển." />
    <meta property="og:url" content="https://patricktechmedia.store/courses/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://patricktechmedia.store/store-social.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="module" crossorigin src="/assets/index-PKIYLZhZ.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-DFGDRgoa.css">
  </head>
```

### Head của https://patricktechmedia.store/ticket/

```html
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="theme-color" content="#f7faf8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=1" />
    <link rel="apple-touch-icon" href="/favicon.svg?v=1" />
    <title>Đặt hàng và bảo hành | Patrick Tech Store</title>
    <meta name="description" content="Mở biểu mẫu đặt hàng hoặc yêu cầu bảo hành của Patrick Tech Store. Xem kênh hỗ trợ qua Zalo và Telegram. Biểu mẫu bảo hành yêu cầu đăng nhập Google." />
    <link rel="canonical" href="https://patricktechmedia.store/ticket/" />
    <meta property="og:title" content="Đặt hàng và bảo hành | Patrick Tech Store" />
    <meta property="og:description" content="Mở biểu mẫu đặt hàng hoặc yêu cầu bảo hành của Patrick Tech Store. Xem kênh hỗ trợ qua Zalo và Telegram. Biểu mẫu bảo hành yêu cầu đăng nhập Google." />
    <meta property="og:url" content="https://patricktechmedia.store/ticket/" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:image" content="https://patricktechmedia.store/store-social.png" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="module" crossorigin src="/assets/index-PKIYLZhZ.js"></script>
    <link rel="stylesheet" crossorigin href="/assets/index-DFGDRgoa.css">
  </head>
```

### [scripts/build-seo.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-seo.mjs)

```javascript
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { cleanCatalogProduct } from '../src/catalog-text.js';
import { pages, STORE_URL, TELEGRAM_LINK, ZALO_LINK } from '../src/store-metadata.js';

const escapeHtml = (value) => value.replace(/[&<">]/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '"': '&quot;', '>': '&gt;',
})[char]);

function catalogSchema(products) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${STORE_URL}/#organization`,
        name: 'Patrick Tech Store',
        url: `${STORE_URL}/`,
        logo: `${STORE_URL}/patrick-tech-media-icon.svg`,
        sameAs: [ZALO_LINK, TELEGRAM_LINK],
      },
      {
        '@type': 'ItemList',
        itemListElement: products.map((source, index) => {
          const product = cleanCatalogProduct(source);
          const price = Number(product.price) || 0;
          return {
            '@type': 'ListItem',
            position: index + 1,
            item: {
              '@type': 'Product',
              name: product.title,
              sku: String(product.id),
              description: product.description || undefined,
              image: product.image || product.images?.[0],
              url: product.path,
              offers: {
                '@type': 'Offer',
                price,
                priceCurrency: 'VND',
                availability: `https://schema.org/${price > 0 ? 'InStock' : 'OutOfStock'}`,
              },
            },
          };
        }),
      },
    ],
  };
}

export async function writeStoreSeo(root, template) {
  const { products } = JSON.parse(await readFile(resolve(root, 'catalog.json'), 'utf8'));
  const schema = JSON.stringify(catalogSchema(products)).replace(/</g, '\\u003c');
  const image = `${STORE_URL}/store-social.png`;
  for (const [route, { title, description, type }] of Object.entries(pages)) {
    const url = STORE_URL + route;
    const head = [
      `<title>${escapeHtml(title)}</title>`,
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:title" content="${escapeHtml(title)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:type" content="${type}" />`,
      '<meta property="og:locale" content="vi_VN" />',
      `<meta property="og:image" content="${image}" />`,
      '<meta property="og:image:width" content="1200" />',
      '<meta property="og:image:height" content="630" />',
      '<meta name="twitter:card" content="summary_large_image" />',
    ];
    if (route === '/') head.push(`<script type="application/ld+json">${schema}</script>`);
    const html = template.replace(/<title>[^<]*<\/title>/, () => head.join('\n    '));
    await writeFile(resolve(root, `.${route}index.html`), html);
  }

  const urls = Object.keys(pages).map((route) => `  <url><loc>${STORE_URL}${route}</loc></url>`);
  await writeFile(resolve(root, 'sitemap.xml'), [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n'));
}
```

### [scripts/build-catalog.mjs](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/scripts/build-catalog.mjs)

```javascript
// Fetch Zalo catalog products at build time and write a static catalog.json.
// GitHub Pages is static-only, so the client reads this pre-built file instead of /api/products.
import { readFile, writeFile } from 'node:fs/promises';
import { getCatalogProducts } from '../api/_lib/zalo.js';
import { cleanCatalogProduct, cleanCatalogText } from '../src/catalog-text.js';

const OUT = new URL('../public/catalog.json', import.meta.url);

try {
  const data = await getCatalogProducts();
  if (data.errors.length) {
    throw new Error(`Zalo catalog sync incomplete (${data.errors.length} failed catalogs).`);
  }
  const overrides = JSON.parse(await readFile(new URL('../data/catalog-overrides.json', import.meta.url), 'utf8'));
  const products = data.products.map((product) => {
    const sourceTitle = cleanCatalogText(product.title);
    const sourceDescription = cleanCatalogText(product.description);
    if (/bảo hành\s+\d+\s+ngày/iu.test(sourceTitle)) {
      const mismatch = sourceDescription.split('\n').find((line) => /bảo hành\s+full/iu.test(line));
      if (mismatch) console.warn(`Cảnh báo bảo hành [${product.id}] ${sourceTitle} | ${mismatch.trim()}`);
    }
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

### [src/catalog-text.js](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/src/catalog-text.js)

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

### [data/catalog-overrides.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/data/catalog-overrides.json)

```json
{
  "CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3339100": {
    "description": "Dịch vụ hỗ trợ khi tài khoản Google báo lỗi không thể tham gia nhóm gia đình. Hãy liên hệ qua Zalo để mô tả lỗi và hỏi về phương án xử lý.",
    "todo": "TODO: Chủ shop duyệt phạm vi hỗ trợ và điều kiện áp dụng."
  },
  "CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3245345": {
    "description": "Gói Hypic VIP cấp riêng, thời hạn 1 năm. Hãy liên hệ qua Zalo để xác nhận cách bàn giao và điều kiện bảo hành.",
    "todo": "TODO: Chủ shop xác nhận cách bàn giao và điều kiện bảo hành."
  }
}
```

### [public/404.html](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/404.html)

```html
<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <title>Không tìm thấy trang | Patrick Tech Store</title>
    <style>
      * { box-sizing: border-box; }
      body { margin: 0; min-height: 100dvh; display: grid; place-items: center; padding: 20px; background: #ecf3ef; color: #10231f; font: 16px/1.5 system-ui, sans-serif; }
      main { max-width: 540px; padding: clamp(24px, 6vw, 48px); background: #fff; border: 1px solid #d9e2df; border-radius: 12px; }
      header { display: flex; align-items: center; gap: 12px; font-weight: 800; }
      h1 { margin: 24px 0 8px; line-height: 1.15; }
      p { margin: 0 0 24px; color: #52635c; }
      nav { display: flex; flex-wrap: wrap; gap: 10px; }
      a { display: inline-flex; min-height: 44px; align-items: center; padding: 8px 14px; border: 1px solid #bfcfc8; border-radius: 6px; color: inherit; font-weight: 700; }
      a:first-child { background: #10231f; color: #fff; }
      a:focus-visible { outline: 3px solid #0b2f4a; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <main>
      <header>
        <img src="/patrick-tech-media-icon.svg" width="48" height="48" alt="Biểu trưng Patrick Tech" />
        Patrick Tech Store
      </header>
      <h1>Không tìm thấy trang</h1>
      <p>Về trang chủ để xem danh mục sản phẩm hoặc liên hệ Patrick Tech nếu bạn cần hỗ trợ.</p>
      <nav aria-label="Điều hướng">
        <a href="/">Về trang chủ</a>
        <a href="https://zalo.me/0933684560">Zalo</a>
        <a href="https://t.me/Patrick_Tech_Fullapp">Telegram</a>
      </nav>
    </main>
  </body>
</html>
```

### [public/robots.txt](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/public/robots.txt)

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

## 4. Kết quả kiểm tra

### `npm run build` sau chỉnh CSS

```text
> patrick-tech-store@0.0.0 build
> vite build

vite v8.1.5 building client environment for production...

transforming...✓ 1792 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.59 kB │ gzip:   0.34 kB
dist/assets/index-DFGDRgoa.css   34.49 kB │ gzip:   8.07 kB
dist/assets/index-PKIYLZhZ.js   288.88 kB │ gzip: 102.80 kB

✓ built in 1.74s
```

Không có script lint hoặc test trong repo. `node --check` đạt cho `scripts/build-catalog.mjs`, `scripts/build-seo.mjs`, `src/catalog-text.js`, `src/store-metadata.js`. `git diff --check` đạt ở lượt cuối.

```text
Scripts available in patrick-tech-store@0.0.0 via `npm run`:
  dev
    vite
  build
    vite build
  preview
    vite preview
```

### Kiểm tra trong dist và kiểm tra catalog hiện tại

```text
PASS / | 154 ký tự | Tài khoản Premium và tài nguyên số | Patrick Tech Store | https://patricktechmedia.store/ | https://patricktechmedia.store/store-social.png
PASS /courses/ | 159 ký tự | Thư viện tài liệu | Patrick Tech Store | https://patricktechmedia.store/courses/ | https://patricktechmedia.store/store-social.png
PASS /ticket/ | 148 ký tự | Đặt hàng và bảo hành | Patrick Tech Store | https://patricktechmedia.store/ticket/ | https://patricktechmedia.store/store-social.png
PASS JSON-LD parse được, Organization, ItemList và 84 Product/Offer từ danh mục cục bộ
PASS XML sitemap, 3 URL canonical
PASS robots.txt, 404.html, ảnh OG 1200 × 630
PASS tương phản dấu ✓ 7.25:1, nhãn danh mục 6.02:1
PASS Websibe 0 kết quả
PASS Antigrafity 0 kết quả
PASS &amp; 0 kết quả
PASS 1 months 0 kết quả
PASS 70 sản phẩm hiện tại, 7 sản phẩm tạm hết, 2 ID ghi đè
```

### QA trình duyệt

- Microsoft Edge qua Python Playwright trên bản `dist` được phục vụ tại loopback, danh mục công khai 70 sản phẩm. Có trang chủ, thư viện, ticket và trang lỗi 404. Trang render, tiêu đề đúng và không có overlay Vite.
- Luồng chính: tìm kiếm và mở modal trên trang chủ, đóng bằng Escape để trả focus, rồi Back về trang ticket khi modal đang mở. Đã mở đường tới ticket bằng menu mobile và xem ghi chú đăng nhập Google.
- Lượt đầu dùng dữ liệu local cũ có 16 sản phẩm Mạng xã hội. Đã sửa điều kiện kiểm thử theo catalog dùng thực tế. Máy chủ từ chối HTTP client Python ở lượt nạp catalog, sau đó `curl.exe` tải được dữ liệu công khai.

```text
PASS desktop 1366 × 900: identity, skip link, bộ lọc URL/reload, alias YT/YouTube, hashtag, tiếng Anh, modal/focus, Back, ticket, courses và 404
PASS mobile 390 × 844: header 48 px, hit target tối thiểu 44 px, ảnh không bị đè, không tràn ngang
PASS mobile 320 × 568: header 48 px, hit target tối thiểu 44 px, ảnh không bị đè, không tràn ngang
PASS mobile 767 × 720: header 48 px, hit target tối thiểu 44 px, ảnh không bị đè, không tràn ngang
PASS menu mobile, không có lỗi JavaScript hoặc lỗi / cảnh báo ứng dụng trong console
```

### Bổ sung sau lượt Pages 50873241707

[Lượt 50873241707](https://github.com/phupatrick/patrick-tech-store-live/actions/runs/50873241707) deploy thành công `index-PKIYLZhZ.js` và ghi 70 sản phẩm, 0 lỗi catalog. Lượt đồng bộ có cảnh báo đúng ID `3347949`. GitHub báo deprecation cho Node.js 20 trong các action hiện có.

Khi kiểm tra production, GitHub Pages đã phục vụ ba bộ metadata, 70 Product/Offer, sitemap và trang 404. Cloudflare ngừng tự thêm khối chú thích Content Signals khi thấy robots.txt của origin. Chủ shop đã duyệt commit bổ sung để chép lại nguyên văn phần chú thích như trước deploy và giữ dòng Sitemap. Phần này không thay đổi chính sách crawler tại dashboard Cloudflare. Commit đồng thời [3f936d8](https://github.com/phupatrick/patrick-tech-store-live/commit/3f936d8a8cceceea6f21e69c9fbd8ed4ae04e472) từ phiên khác đã đổi nút đầu trang trước lượt khôi phục robots. Commit bổ sung kế thừa thay đổi đó. [Tài liệu Cloudflare](https://developers.cloudflare.com/bots/additional-configurations/managed-robots-txt/)

```text
> patrick-tech-store@0.0.0 build
> vite build

vite v8.1.5 building client environment for production...

transforming...✓ 1792 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   0.59 kB │ gzip:   0.34 kB
dist/assets/index-DFGDRgoa.css   34.49 kB │ gzip:   8.07 kB
dist/assets/index-DIqT1vaT.js   288.95 kB │ gzip: 102.81 kB

✓ built in 4.71s
# RIGHTS UNDER ARTICLE 4 OF THE EUROPEAN UNION DIRECTIVE 2019/790 ON COPYRIGHT
# AND RELATED RIGHTS IN THE DIGITAL SINGLE MARKET.

Sitemap: https://patricktechmedia.store/sitemap.xml
PASS robots.txt giữ Content Signals và Sitemap, dist khớp nguồn.
```

## 5. C4 và C5

### C4 — Tên miền bên thứ ba trong mô tả Zalo

- **[Chính chủ] Google AI Ultra 20X, 0 Credit, 3 tháng, Bảo Hành Full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3347947`
  Tên miền [workspace.google.com](https://workspace.google.com/).

> 📢 Lưu ý tạo Video (cho gói 0 Credit): Vui lòng chuyển sang dùng Google Vids (tạo video Omni 10s) tại: <https://workspace.google.com/intl/vi/products/vids/> (Chỉ dùng trên máy tính).

- **[Chính chủ] Google AI Ultra 20X full limit riêng, 0 Credit, 1 tháng, Bảo Hành Full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3347946`
  Tên miền [workspace.google.com](https://workspace.google.com/).

> 📢 Lưu ý tạo Video (cho gói 0 Credit): Vui lòng chuyển sang dùng Google Vids (tạo video Omni 10s) tại: <https://workspace.google.com/intl/vi/products/vids/> (Chỉ dùng trên máy tính).

- **[Chính Chủ] Link nâng gói Gemini Pro 3 tháng, không bảo hành** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3339098`
  Tên miền [renewgpt.online](https://renewgpt.online/).

> Kích hoạt tại: <https://renewgpt.online/>

- **[Cấp riêng] Slot Premium 4K, 1 tháng, bảo hành full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3329107`
  Tên miền [vuanetflix.shop](https://vuanetflix.shop/).

> Sau khi thanh toán, truy cập: 🌐 vuanetflix.shop

- **[Cấp Riêng] Adobe All Apps 7 ngày, Bảo hành Full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3300054`
  Tên miền [reseller.ado-besoft.com](https://reseller.ado-besoft.com/).

> <https://reseller.ado-besoft.com/status>

- **[Cấp Riêng] Figma Pro Edu 1 năm, Bảo hành Full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3294660`
  Tên miền [outlook.office.com](https://outlook.office.com/).

> <https://outlook.office.com/mail/>

- **[Chính Chủ] YouTube Premium Family 12 Tháng - Bảo Hành Full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223079`
  Tên miền [pay.google.com](https://pay.google.com/).

> Truy cập pay.google.com.

- **[Chính Chủ] Youtube Premium 6 tháng, bảo hành full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223078`
  Tên miền [pay.google.com](https://pay.google.com/).

> Truy cập pay.google.com.

- **[Cấp Riêng] Wink Vip+ 7 ngày, bảo hành full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223074`
  Tên miền [tinyhost.shop](https://tinyhost.shop/).

> - Web mail: tinyhost.shop

- **[Cấp Riêng] Meitu Vip 7 ngày, bảo hành full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3223072`
  Tên miền [dongvanfb.net](https://dongvanfb.net/), [meitu.vi.uptodown.com](https://meitu.vi.uptodown.com/).

> - Có đính kèm token đọc hotmail nhanh, web đọc token: <https://dongvanfb.net/read_mail_box>
>
> <https://meitu.vi.uptodown.com/windows>
>
> <https://meitu.vi.uptodown.com/mac>

- **[Chính Chủ] Spotify Premium 1 năm, bảo hành full** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3212486`
  Tên miền [accounts.spotify.com](https://accounts.spotify.com/).

> <https://accounts.spotify.com/vi-VN/password-reset>

- **API KIMI & DEEPSEEK, 500M Token, 7 ngày** — `CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3313328`
  Tên miền [miraiapi.com](https://miraiapi.com/), [api.miraiapi.com](https://api.miraiapi.com/), [docs.google.com](https://docs.google.com/).

> 🔹 Bước 1: Truy cập 👉 <https://miraiapi.com/usage/#redeem> để đổi mã (Nhập mã code được gửi trong thông tin đơn hàng).
>
> 🔹 Bước 2: Truy cập 👉 <https://miraiapi.com/usage/#config> để cấu hình API Key, chọn Ứng dụng (App) và Model phù hợp với nhu cầu.
>
> 🌐 Base URL: <https://api.miraiapi.com/v1>
>
> 📊 Kiểm tra dung lượng (Quota) & hạn sử dụng tại: 🔗 <https://miraiapi.com/usage/>
>
> 📖 Tài liệu & Hướng dẫn chi tiết: 🔗 <https://docs.google.com/document/d/1h_jEcA9xoB209mjSecvlhplun7NfOfeVBqHRSz6CpEI/edit?usp=sharing>

- **API KIMI & DEEPSEEK, 100M Token, 4 ngày** — `CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3264522`
  Tên miền [miraiapi.com](https://miraiapi.com/), [api.miraiapi.com](https://api.miraiapi.com/), [docs.google.com](https://docs.google.com/).

> 🔹 Bước 1: Truy cập 👉 <https://miraiapi.com/usage/#redeem> để đổi mã (Nhập mã code được gửi trong thông tin đơn hàng).
>
> 🔹 Bước 2: Truy cập 👉 <https://miraiapi.com/usage/#config> để cấu hình API Key, chọn Ứng dụng (App) và Model phù hợp với nhu cầu.
>
> 🌐 Base URL: <https://api.miraiapi.com/v1>
>
> 📊 Kiểm tra dung lượng (Quota) & hạn sử dụng tại: 🔗 <https://miraiapi.com/usage/>
>
> 📖 Tài liệu & Hướng dẫn chi tiết: 🔗 <https://docs.google.com/document/d/1h_jEcA9xoB209mjSecvlhplun7NfOfeVBqHRSz6CpEI/edit?usp=sharing>

- **API KIMI & DEEPSEEK, 50M Token, 2 ngày** — `CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3264521`
  Tên miền [miraiapi.com](https://miraiapi.com/), [api.miraiapi.com](https://api.miraiapi.com/), [docs.google.com](https://docs.google.com/).

> 🔹 Bước 1: Truy cập 👉 <https://miraiapi.com/usage/#redeem> để đổi mã (Nhập mã code được gửi trong thông tin đơn hàng).
>
> 🔹 Bước 2: Truy cập 👉 <https://miraiapi.com/usage/#config> để cấu hình API Key, chọn Ứng dụng (App) và Model phù hợp với nhu cầu.
>
> 🌐 Base URL: <https://api.miraiapi.com/v1>
>
> 📊 Kiểm tra dung lượng (Quota) & hạn sử dụng tại: 🔗 <https://miraiapi.com/usage/>
>
> 📖 Tài liệu & Hướng dẫn chi tiết: 🔗 <https://docs.google.com/document/d/1h_jEcA9xoB209mjSecvlhplun7NfOfeVBqHRSz6CpEI/edit?usp=sharing>

- **Key ElevenLabs 1M Credit/1 tháng, Bảo hành full** — `CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3225378`
  Tên miền [vibi.pro](https://vibi.pro/).

> Sử dụng tại: <https://vibi.pro>

- **Key ElevenLabs 300K Credit/ 1 tháng, Bảo hành full** — `CjN8JpoKdmn5hRbNFvJZV3EcorDVuUeP8DQmF2dZbcDQrxmsLvAP6W:3224670`
  Tên miền [vibi.pro](https://vibi.pro/).

> Sử dụng tại: <https://vibi.pro>

### C5 — Thời hạn bảo hành mâu thuẫn

- **[Chính chủ] Google AI Ultra 20X, random 25k Credit, 1 tháng, Bảo Hành 20 ngày** — `CjB4IZYLbGb1hBDIEvNfUJUdmLPRuE0S9DUwEItYd6PUrhOpKvEJ7m:3347949`

> [Chính chủ] Google AI Ultra 20X, random 25k Credit, Bảo hành 20 ngày, Bảo Hành Full
>
> ✅ Bảo hành Full trong suốt thời gian sử dụng. Lỗi đổi mới nhanh chóng, không xử lý được sẽ hoàn tiền theo thời gian còn lại.

## 6. Quyết định và sai lệch so với yêu cầu

- Báo cáo nằm trong cùng commit với mã nguồn. Chính SHA của commit phụ thuộc vào nội dung báo cáo, nên dùng ref phát hành `store-2026-12-22` cho các liên kết trong tệp. Commit chính dùng ref phát hành nêu trên. Sau kiểm tra production, chủ shop đã duyệt một commit bổ sung để phục hồi phần chú thích Content Signals. SHA, link blob và kết quả phát hành cuối được đưa vào bàn giao.
- Mục 3 lưu nguyên văn diff nhị phân và thống kê của phần triển khai đã stage trước khi ghi báo cáo. Bản vá GitHub trong mục 0 chứa cả thay đổi của chính tệp báo cáo. Nội dung tĩnh lấy từ bản dựng đã kiểm tra trước push. Khoảng trắng đầu các dòng trống dùng làm ngữ cảnh trong diff được giữ nguyên.
- Local và CI dùng hai ảnh chụp catalog ở các thời điểm khác nhau. Lượt kiểm tra local dùng 84 sản phẩm sẵn có để parse JSON-LD và dùng snapshot công khai 70 sản phẩm để kiểm tra luồng người dùng. Workflow tái đồng bộ Zalo và tạo lại tất cả đầu ra.
- Repo Vite chỉ khai báo `dev`, `build`, `preview`; repo không có lệnh `lint` hoặc `test`. Đã dùng `node --check`, `git diff --check`, kiểm tra đầu ra có cấu trúc và kiểm thử Microsoft Edge bằng Playwright. Browser plugin và skill browser không có trong phiên.
- `npm run build` chạy lại sau khi ảnh kiểm thử phát hiện nút hamburger hiện trên desktop và nhãn thanh toán đè nhãn xác thực ở bố cục hẹp. Chỉnh CSS cho hai tình huống rồi kiểm lại.
- Các liên kết ngoài trong mục C4 là chứng cứ từ mô tả nguồn. Đợt này chỉ thống kê để chủ shop duyệt. C5 chỉ cảnh báo, giữ nguyên điều kiện bảo hành trong nguồn.
- Ảnh Zalo tiếp tục dùng URL hiện tại. Mục C6 là đề xuất tùy chọn và còn chờ quyết định xử lý ở một lượt riêng.

## 7. Việc còn tồn đọng / đề xuất

- Chủ shop duyệt hai mô tả tạm trong [catalog-overrides.json](https://github.com/phupatrick/patrick-tech-store-live/blob/store-2026-12-22/data/catalog-overrides.json).
- Chủ shop đối chiếu gói Google AI Ultra 20X, ID `3347949`, và quyết định cách xử lý các miền được liệt kê.
- Cân nhắc đồng bộ ảnh WebP nội bộ ở một lượt riêng nếu ảnh CDN bắt đầu hết hạn. Trang hiện có kích thước khung ảnh để giữ bố cục.
