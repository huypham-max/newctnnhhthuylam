# Thủy Sản Thùy Lam

## Chạy trên máy

Cài Node.js 22 trở lên. Giải nén ZIP, mở terminal trong thư mục mã nguồn và chạy:

```sh
npm ci
npm run dev
```

Mở `http://127.0.0.1:5000`. Website có trang Sản phẩm và nút lấy báo giá riêng cho cá bò fillet.

## Nhận yêu cầu báo giá qua email

Sao chép `.env.example` thành `.env` và điền ba thông tin bên dưới. Khởi động lại máy chủ sau khi sửa.

- `EMAIL_USER` là địa chỉ Gmail gửi thư.
- `EMAIL_PASSWORD` là mật khẩu ứng dụng của tài khoản Gmail.
- `ADMIN_EMAIL` là địa chỉ của Thùy Lam nhận yêu cầu.

Website gửi yêu cầu qua `/api/contact`. Khi bấm nút báo giá ở trang Sản phẩm, tên sản phẩm tự đi kèm với yêu cầu.

## Build

- `npm run build` rồi `npm start` để chạy bản production có máy chủ Express. Khi triển khai lên hosting Node.js, đặt `HOST=0.0.0.0` nếu nhà cung cấp yêu cầu và đặt các biến email qua cấu hình hosting.
- `npm run build:site` để tạo bản tĩnh trong `dist/`. Ở bản tĩnh, form mở bản nháp email. Để chuyển lại bản chạy Express, chạy `npm run build` lần nữa.
