# EEC – Economics English Club · Khoa Kinh tế và Quản lý (VNUA)

Website giới thiệu CLB Tiếng Anh EEC – 1 trang, song ngữ Việt/Anh (mặc định tiếng Việt).
HTML/CSS/JS thuần, **không cần cài đặt hay build**: mở `index.html` là chạy.

## Cấu trúc
```
index.html            khung trang
_headers · build.sh   bảo mật & đóng gói khi đưa lên Cloudflare (xem mục Bảo mật)
css/style.css         giao diện (đỏ đô + vàng)
js/data.js            ⭐ TOÀN BỘ NỘI DUNG – thường chỉ cần sửa file này
js/main.js            logic: đổi ngôn ngữ, pop-up sự kiện, thư viện ảnh, hoạt ảnh
js/focus.js           điểm lấy nét của ảnh (tự tạo bằng tools/compute_focus.py)
fonts/ · css/fonts.css  phông Be Vietnam Pro tự lưu (không tải từ Google, nhanh hơn)
sitemap.xml           sơ đồ trang cho Google
images/logo.png       logo CLB · images/og.jpg ảnh hiện khi chia sẻ link (1200×630)
images/events/        ảnh sự kiện: <năm-tên>/1.jpg… và bản thu nhỏ trong <năm-tên>/thumb/
brand/                bộ logo gốc độ phân giải cao
tools/                công cụ xử lý ảnh (Python)
```

## Sửa nội dung (`js/data.js`)
Mỗi đoạn chữ có 2 bản `{ vi: "...", en: "..." }` – nhớ sửa cả hai.

| Mục | Nội dung |
|---|---|
| `social` | Facebook, Messenger, Instagram, email |
| `upcomingEvent` | Pop-up + thanh đếm ngược sự kiện sắp tới. Đang **tắt** (`enabled: false`). Bật: đổi thành `true`, sửa `start`/`end` (VD `"2026-12-20T18:00:00+07:00"`), tên, chủ đề, địa điểm, link đăng ký, ảnh `images/upcoming.jpg`. Tự ẩn khi sự kiện kết thúc. |
| `about` | Câu chuyện, thông tin CLB, số liệu, các đời Chủ nhiệm |
| `achievements` | Thành tích (web tự sắp xếp mới nhất ở trên). `wide: true` = thẻ nổi bật rộng hết hàng |
| `events` | Sự kiện – ghi từ **cũ → mới**, thêm sự kiện mới vào **cuối**. Web tự đánh số EVENT và hiển thị mới nhất ở trên |

## Đổi 4 ảnh polaroid ở đầu trang
Trong `index.html`, tìm `<div class="stack">`: mỗi ảnh là một dòng `<figure class="pol …">` gồm đường dẫn ảnh
(nên dùng bản `thumb/` cho nhẹ) và chú thích viết tay trong `<figcaption>`. Ảnh `pol--4` nằm trên cùng.
Chú thích nên ngắn (dưới ~28 ký tự) để không bị cắt trên điện thoại. Sửa xong chạy lại `node tools/prerender.js`.

## Thêm sự kiện / ảnh mới
Cần Python 3: `pip install pillow opencv-contrib-python-headless`
1. Nén ảnh gốc: `python tools/optimize_images.py "<thư-mục-ảnh>"` → chép ảnh đã nén vào
   `images/events/<năm-tên-sự-kiện>/` và đặt tên `1.jpg, 2.jpg, …` (đuôi `.jpg` viết thường).
2. Thêm sự kiện vào cuối danh sách `events` trong `js/data.js`.
3. Tạo ảnh thu nhỏ (web nhẹ trên điện thoại): `python tools/make_thumbs.py`
4. Tính điểm lấy nét (giữ khuôn mặt khi ảnh bị cắt khung): `python tools/compute_focus.py`

5. **Viết sẵn nội dung cho SEO** (bot không chạy JavaScript như ChatGPT Search, Zalo… vẫn đọc được):
   `npm install playwright` (một lần) rồi `node tools/prerender.js`. **Chạy lại mỗi khi sửa `js/data.js`.**

Quên bước 3–5 web vẫn chạy bình thường với người xem, chỉ là nặng hơn / cắt khung kém đẹp hơn / bot đọc bản cũ.

## Đưa lên mạng: GitHub + Cloudflare Pages (miễn phí)
1. **GitHub** – repo Private, nhánh `main`.
2. **Cloudflare Pages** – dash.cloudflare.com → *Workers & Pages* → *Create* → *Pages* →
   *Connect to Git* → chọn repo → cấu hình:
   - Framework preset: **None**
   - Build command: **`bash build.sh`**
   - Build output directory: **`dist`**
   → *Save and Deploy*. Web chạy tại `https://<tên-dự-án>.pages.dev`.
3. Mỗi lần đẩy code lên GitHub, Cloudflare **tự cập nhật web** sau ~1 phút.
4. Sau khi có địa chỉ web, sửa `og:image` trong `index.html` thành đường dẫn đầy đủ
   (hiện đã đặt là `https://eecinvnua.pages.dev/images/og.jpg`) để Facebook/Zalo hiện ảnh khi chia sẻ link.
5. (Tuỳ chọn) Gắn tên miền riêng: Cloudflare Pages → *Custom domains*.

## Bảo mật
- `build.sh` chỉ đưa lên web các file cần thiết (`index.html`, `css/`, `js/`, `images/`);
  `tools/`, `brand/`, `README.md`, `.git` **không** bị công khai.
- `_headers`: các lớp bảo vệ trình duyệt (CSP, chống nhúng trang, HTTPS bắt buộc…).
  ⚠️ Nếu sửa đoạn `<script>` nhỏ trong `<head>` của `index.html`, phải cập nhật mã `sha256-…`
  trong `_headers`, nếu không trình duyệt sẽ chặn đoạn script đó.
- Email được lưu dạng `["tên", "tên-miền"]` trong `data.js` để bot quét thư rác không đọc được.

## Tạm đóng / mở lại web
**Cách nhanh nhất (bấm nút, làm được trên điện thoại):**
GitHub → repo → tab **Actions** → **Đóng / mở website** → **Run workflow** → chọn *Đóng web* hoặc *Mở web* → **Run workflow**.
Khoảng 30 giây sau Cloudflare cập nhật web.

**Cách thủ công:** tạo file `MAINTENANCE` ở thư mục gốc (đóng) / xoá file đó (mở) rồi đẩy lên GitHub.

Xem thử trên máy: mở `index.html`, hoặc trong VS Code cài extension **Live Server** → *Open with Live Server*.
