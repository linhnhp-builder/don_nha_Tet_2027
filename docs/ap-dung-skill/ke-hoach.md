# Kế hoạch áp dụng skill cho Dọn nhà đón Tết

Claude Code: làm theo đúng thứ tự. Ở chỗ ghi DỪNG, báo kết quả rồi chờ Lin trả lời, không tự làm tiếp.
Luôn tuân theo docs/ap-dung-skill/huong-game.md. Ý nào trái file đó thì bỏ.

## Bước 1. Chuẩn bị
- Tạo nhánh `phong-khach/nha-doi-theo-ngay` từ `main`.
- Chạy `npm install`, `npx playwright install chromium`, `npm test`.
- Chép `tests/anh` sang `tests/anh-goc` để so trước và sau.

## Bước 2. Đề xuất flow, chưa sửa code
- Dùng skill threejs-gameplay-systems. Đọc docs/ap-dung-skill/huong-game.md, content/days.js và src/.
- Đề xuất tối đa 8 thay đổi. Mỗi ý ghi: người chơi thấy gì, sửa file nào, rủi ro gì.
- Tự chấm mỗi ý theo 4 câu:
  1. Làm rõ cảm giác "nhà đang thành Tết"?
  2. Người chơi thấy ngay, không cần đọc chữ?
  3. Giữ luật không điểm, không thua?
  4. Làm xong và thử được trong một nhánh ngắn?
- Xếp mỗi ý vào: Làm / Sửa nhỏ lại / Để sau / Bỏ.

DỪNG: Lin chọn ý nào được làm.

## Bước 3. Làm flow
- Chỉ làm các ý Lin đã chọn.
- Căn nhà đổi theo từng việc đã xong trong `sv.done`, không theo số lượng, vì người chơi có thể làm lệch ngày.
- Không đổi cấu trúc dữ liệu lưu.
- Thêm nút bỏ qua đàn.
- Chạy `npm test` và `npm run qc`. Commit.

DỪNG: gửi ảnh chụp trước và sau cho Lin xem.

## Bước 4. Làm hình, chỉ phòng khách
Dùng skill threejs-aaa-graphics-builder. Làm từng mục, mỗi mục một commit, chụp trước và sau:
1. Ánh sáng riêng cho ngày 26, 27, 28: sáng, chiều vàng, lên đèn.
2. Độ bóng và độ sần cho sàn, gỗ, tường.
3. Bóng tối nhẹ ở góc và chân đồ đạc.
Bỏ qua phần chấm điểm "premium/AAA" và mục tạo ảnh hay mô hình bằng API.

DỪNG: Lin xem ảnh và chơi thử trên điện thoại.

## Bước 5. Kiểm tra cuối
- `npm test` và `npm run qc` đều qua.
- Báo các file đã đổi và rủi ro còn lại.
- Không gộp vào `main`: gộp là Cloudflare tự build bản web, việc này Lin tự làm.

## Để sau, nhánh riêng
- Lịch bloc thay danh sách việc (skill threejs-game-ui-designer).
- Chọn Tết Bắc hoặc Tết Nam.
