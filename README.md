# Our Youth ♡ — Thanh xuân là để nhớ

Website kỷ niệm tặng **Nguyễn Thùy Hương** (30.09.2009 · Thiên Bình · Kỷ Sửu · Class of 2027).

## Cấu trúc
```
index.html              Trang chính (thiệp mở đầu + website)
assets/css/style.css    Giao diện + hiệu ứng
assets/css/fonts.css    Font chữ (đã kèm sẵn, chạy được cả khi không có mạng)
assets/js/config.js     ✏️ NỘI DUNG: tên, lời thiệp, lời chúc, nhạc… sửa ở đây
assets/js/photos.js     ✏️ Danh sách ID ảnh trên Google Drive (131 ảnh)
assets/js/main.js       Xử lý hiệu ứng, nhạc, slideshow, thiệp, guestbook
assets/img/             Art tách từ ảnh thiết kế (phong bì, bé bò, sáp niêm, biển chỉ đường, nền…)
assets/music/           Đặt file nhạc ở đây (xem bên dưới)
```

## Nhạc "A Thousand Years"
(Web phát MV chính thức trên YouTube; muốn đổi video thì dán link YouTube vào `youtubeId` trong `config.js`.)
- Cách 1: đặt file `a-thousand-years.mp3` vào `assets/music/` → web phát file này (chạy cả khi mở trực tiếp file).
- Cách 2: không có file → web tự phát MV chính thức trên YouTube. Cách này **chỉ chạy khi mở qua http/https**
  (ví dụ GitHub Pages), không chạy khi bấm đúp mở file `index.html`.

## Ảnh
Ảnh lấy trực tiếp từ thư mục Google Drive (thư mục phải để chế độ *Bất kỳ ai có đường liên kết*).
Mỗi lần mở web, ảnh được xáo ngẫu nhiên nên lần nào cũng là một bộ kỷ niệm khác.
Muốn thêm/bớt ảnh: sửa `assets/js/photos.js`.

## Guestbook (dán ảnh + sticker, lưu Google Sheet)
- Bấm tờ "Dear Us" → viết lời chúc, dán ảnh, chọn sticker (kéo để đổi chỗ, chạm 2 lần để gỡ), chọn màu giấy.
- Lưu vào Google Sheet **Our Youth – Guestbook Thùy Hương** qua Apps Script:
  làm theo `google-apps-script/HUONG-DAN.md`, rồi dán link `/exec` vào `guestbookApi` trong `config.js`.
- Chưa dán link thì lời chúc chỉ lưu tạm trên máy người viết.

## Đưa lên GitHub Pages
Đẩy cả thư mục lên một repo public → Settings → Pages → chọn nhánh `main`, thư mục `/root`.
