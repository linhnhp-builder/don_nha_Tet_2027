# Dọn nhà đón Tết

Game 3D trên điện thoại: bảy ngày dọn nhà, từ 23 Chạp tới giao thừa.

```
npm install
npm run build                     # ra dist/index.html, mở là chơi
npx playwright install chromium   # chỉ lần đầu, để chạy test
npm test                          # máy chơi hết bảy ngày
npm run qc                        # cỡ máy, thao tác sai, lưu, mất mạng
node tests/play.mjs 4             # chỉ thử một việc, 0 là việc đầu
```

| Muốn sửa | Vào đâu | Thử lại gì |
|---|---|---|
| Chữ, câu nhạc | `content/days.js` | Xem nhanh |
| Một việc nhà | `src/chores/<việc>/` | Việc đó |
| Phòng khách, đồ đạc | `src/living-room/`, `src/art/rooms.js` | Kê nhà, quét, lau, giao thừa |
| Đàn mỗi tối, giao thừa | `src/evening/` | Một việc bất kỳ và giao thừa |
| Máy quay, cảm ứng, tiếng, lưu | `src/engine/` | Tất cả |
| Nâng hình và flow bằng skill | `docs/ap-dung-skill/` | Theo kế hoạch trong đó |

Luật: việc này không gọi mã của việc kia. Muốn biết đồ kê ở đâu thì đọc dữ liệu đã lưu.

Mỗi lần sửa tạo một nhánh ngắn từ `main`, ví dụ `quet-nha/them-la-kho`. Test chạy qua thì gộp vào `main`.

Web: Cloudflare Pages tự build từ `main` bằng `npm run build`, lấy thư mục `dist`. Đang chặn công cụ tìm kiếm trong `src/web/_headers`, bỏ dòng `X-Robots-Tag` khi ra mắt.
