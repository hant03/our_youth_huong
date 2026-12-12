# Nối Guestbook với Google Sheet (khoảng 5 phút)

Sheet đã tạo sẵn trong Drive của chị: **Our Youth – Guestbook Thùy Hương**
https://docs.google.com/spreadsheets/d/1Ln3waszvd1dLIQAm0deYa7bqldDCmFJMnehlEsKb-jY/edit

1. Mở Sheet trên → menu **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Xoá hết code mẫu, dán toàn bộ nội dung file `Code.gs` này vào → bấm 💾 Lưu.
3. Bấm **Triển khai (Deploy) → Tùy chọn triển khai mới (New deployment)**.
   - Bánh răng ⚙ → chọn **Ứng dụng web (Web app)**
   - Thực thi dưới dạng (Execute as): **Tôi (Me)**
   - Người có quyền truy cập (Who has access): **Bất kỳ ai (Anyone)**
4. Bấm **Triển khai** → **Cấp quyền truy cập** → chọn tài khoản → *Nâng cao → Đi tới … (không an toàn)* → **Cho phép**
   (Google hỏi vì script cần ghi vào Sheet và lưu ảnh vào Drive của chị).
5. Copy **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`)
   và dán vào `assets/js/config.js` ở dòng `guestbookApi: "…"`.

Xong! Lời chúc mới sẽ hiện thành từng dòng trong Sheet, ảnh dán kèm nằm trong thư mục Drive
**Our Youth – Ảnh Guestbook**.

- Muốn ẩn một lời chúc: gõ `hide` vào cột **H** của dòng đó.
- Sửa code Apps Script thì phải **Deploy → Quản lý triển khai → Sửa → Phiên bản mới** thì mới có hiệu lực.
