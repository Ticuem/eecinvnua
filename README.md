# Website EEC – CLB Tiếng Anh Khoa Kinh tế và Quản lý (VNUA)

Website 1 trang, song ngữ Việt/Anh (mặc định tiếng Việt). Không cần cài đặt gì: mở `index.html` là chạy.

## Cấu trúc
```
index.html        – khung trang
css/style.css     – giao diện (tông đỏ đô + vàng)
js/data.js        – ⭐ TOÀN BỘ NỘI DUNG: sửa file này
js/main.js        – logic (đa ngôn ngữ, đếm ngược, pop-up, gallery, hoạt ảnh)
images/           – ảnh
```

## Cập nhật nội dung (chỉ sửa `js/data.js`)
- **Sự kiện sắp diễn ra**: mục `upcomingEvent` – đặt `enabled: true`, sửa `start`/`end`
  (VD `"2026-12-20T18:00:00+07:00"`), tên, chủ đề, địa điểm, link đăng ký.
  Pop-up tự mở khi vào trang (1 lần/phiên), thanh thông báo có đếm ngược;
  tự chuyển "Đang diễn ra" khi tới giờ, tự ẩn khi kết thúc.
- **Giới thiệu**: `about` – ngày thành lập, tiểu sử, các đời chủ nhiệm, số liệu.
- **Thành tích**: `achievements`.
- **Sự kiện**: `events` – mỗi sự kiện bao nhiêu ảnh cũng được (mới nhất ở trên).
- **Mạng xã hội**: `social` – Facebook, Messenger, Instagram, email.

⚠️ Thông tin hiện tại là **dữ liệu mẫu** – cần thay bằng thông tin thật của CLB.

## Ảnh
Chép ảnh vào `images/` đúng tên (thiếu ảnh nào web tự hiện ảnh minh hoạ):
| File | Dùng cho |
|---|---|
| `images/logo.png` | Logo CLB (vuông, nền trong suốt càng tốt) |
| `images/hero.jpg` | Ảnh tròn lớn ở đầu trang (tuỳ chọn) |
| `images/upcoming.jpg` | Poster sự kiện sắp diễn ra |
| `images/events/<tên-sự-kiện>/1.jpg, 2.jpg…` | Ảnh sự kiện (bao nhiêu ảnh cũng được) |
| `images/og.jpg` | Ảnh hiển thị khi chia sẻ link (1200×630) |

Nên nén ảnh (~1600px, < 400KB) để web tải nhanh.

## Đưa lên mạng (miễn phí)
Kéo thả cả thư mục vào **Netlify Drop** (app.netlify.com/drop), hoặc dùng GitHub Pages / Vercel.

## Thêm ảnh/sự kiện mới
1. Nén ảnh: `python tools/optimize_images.py <thư-mục-ảnh-gốc>` → chép kết quả vào `images/events/<năm-tên-sự-kiện>/1.jpg, 2.jpg…`
2. Thêm sự kiện vào **cuối** danh sách `events` trong `js/data.js` (số EVENT tự đánh từ cũ đến mới).
3. Tạo ảnh thu nhỏ cho thẻ sự kiện (web nhẹ trên điện thoại): `python tools/make_thumbs.py`
4. Tính lại điểm lấy nét (giữ mặt người khi ảnh bị cắt khung):
   `pip install opencv-contrib-python-headless` rồi `python tools/compute_focus.py` → cập nhật `js/focus.js`.
