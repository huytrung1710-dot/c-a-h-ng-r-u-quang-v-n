# Rượu Quang Vân – Website showroom rượu ngoại

Website Node.js (Express + EJS), render phía server nên tốt cho SEO. Không cần database.

## Chạy trên máy

```bash
npm install
npm start        # http://localhost:3000
```

## Cấu trúc

| Đường dẫn | Việc cần sửa |
|---|---|
| `data/site.js` | Tên, số điện thoại, Zalo, email, địa chỉ, giờ mở cửa, danh mục, bài viết |
| `data/products.js` | Danh sách sản phẩm (hiện là **dữ liệu mẫu**, hãy thay giá và mô tả thật) |
| `public/images/products/<slug>.webp` | Ảnh sản phẩm thật. Có file này thì website tự dùng, không cần sửa code |
| `public/images/logo.svg` | Logo |
| `public/css/style.css` | Màu sắc, kiểu chữ (biến ở đầu file) |
| `views/` | Giao diện từng trang |

Slug của sản phẩm là tên viết thường không dấu, nối bằng dấu gạch ngang. Ví dụ `Macallan 12 Năm Double Cask` → `macallan-12-nam-double-cask.webp`. Xem slug tại địa chỉ `/san-pham/...` của sản phẩm.

Ảnh hiện tại là ảnh chai minh họa tự vẽ bằng SVG. Hãy chụp hoặc lấy ảnh sản phẩm bạn có quyền sử dụng (tỷ lệ gợi ý 5:6, nền trong suốt hoặc trắng).

Form liên hệ lưu vào `storage/contacts.jsonl` trên server. Nên xem thêm mục "Nhận yêu cầu liên hệ" bên dưới.

## Đưa lên GitHub

```bash
git init
git add .
git commit -m "Khởi tạo website Rượu Quang Vân"
git branch -M main
git remote add origin https://github.com/<tai-khoan>/<ten-repo>.git
git push -u origin main
```

## Deploy lên Hostinger (gói Business / Cloud có Node.js)

1. Vào hPanel, chọn **Websites → Add website → Node.js Apps**.
2. Chọn **Import Git Repository**, kết nối GitHub và chọn repo vừa push, nhánh `main`.
3. Cấu hình build:
   - Framework: **Express** (hoặc Other)
   - Node version: 18 trở lên (khuyến nghị 20 hoặc 22)
   - Install command: `npm install`
   - Start command: `npm start`
   - Entry file: `server.js`
4. Thêm biến môi trường: `SITE_URL=https://ten-mien-cua-ban.vn` (dùng cho sitemap và thẻ canonical). Không cần đặt `PORT`, Hostinger tự cấp.
5. Bấm **Deploy**. Mỗi lần push lên `main`, bạn có thể bật tự động deploy lại.
6. Trỏ tên miền về website trong hPanel và bật SSL (Let's Encrypt).

## Nhận yêu cầu liên hệ

File `storage/contacts.jsonl` có thể mất khi deploy lại. Giải pháp nên làm khi chạy thật:
- Gửi email bằng SMTP của Hostinger (thêm `nodemailer` vào `server.js`), hoặc
- Chuyển yêu cầu sang Telegram/Zalo OA bằng webhook.

## Trước khi mở cho khách

- Thay toàn bộ thông tin trong `data/site.js` (số điện thoại, địa chỉ hiện là giá trị giả).
- Thay giá và ảnh sản phẩm bằng dữ liệu thật.
- Giá nên cập nhật theo thời điểm. Trang đang ghi chú "Giá có thể thay đổi".
- Quảng cáo rượu ở Việt Nam có quy định riêng. Cổng xác nhận 18+ đã có sẵn, nhưng bạn nên tự kiểm tra các quy định hiện hành.

## Chạy ổn định 24/7

- Hostinger Node.js Apps tự khởi động lại ứng dụng khi bị lỗi hoặc khi máy chủ khởi động lại, bạn không cần cài PM2.
- **Trước khi push, luôn chạy `npm test`.** Lệnh này mở server thật và gọi mọi trang (hơn 50 trang). Có trang lỗi thì không push.
- Địa chỉ `/healthz` trả về `ok` khi website còn sống. Dùng để theo dõi tự động.
- Khi website báo "Đã có lỗi xảy ra", mở hPanel → Node.js Apps → **Logs** để xem nguyên nhân chi tiết.
- Nên đăng ký theo dõi miễn phí (UptimeRobot hoặc Better Stack) cho `https://ruouquangvan.com/healthz`: sẽ báo email khi website sập.
- Đổi tên hoặc xóa sản phẩm trong `data/products.js` thì kiểm tra lại các chỗ nhắc tới slug cũ, rồi chạy `npm test`.
