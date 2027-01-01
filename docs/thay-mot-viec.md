# Thêm hoặc thay một việc

1. Tạo `src/chores/ten-viec/index.js`, viết một hàm trả về:
   - `begin()` chạy khi vào phòng
   - `down(p)`, `move(p)`, `up()` là ngón tay chạm, kéo, nhấc
   - `tick(dt, t)` chạy mỗi khung hình
   - `leave()` dọn sạch những gì đã thêm vào phòng
2. Xong việc thì gọi `finish()`. Game tự hiện câu kết và nút sang việc kế tiếp.
3. Cuối file ghi `CHORE['ten-viec']=tenHam;`.
4. Trong `content/days.js`, thêm một mục có `id` riêng, `viec:'ten-viec'`, `gd` là `truoc`, `trong` hoặc `sau`. `id` là khoá lưu tiến trình, đặt rồi thì đừng đổi.
5. Thêm một kịch bản chơi vào `tests/play.mjs` và tên việc vào `VIEC` trong `tests/qc.mjs`.

Có sẵn để dùng: `Film` (lớp dơ lau được), `dragger` (kéo thả), `ghost` (đốm sáng chỉ tay), `say` (lời nhắc), `ping` (một nốt nhỏ khi làm được), `TET.san()` (sân nhà), `dotLua()` (thau lửa), `laCay()` (lá trên cây).

Tờ nhạc có đúng bảy dòng, ứng với bảy việc có `cau`. Việc mới không cần `cau`. Phòng mới thì thêm vào `src/art/rooms.js` hoặc `src/art/tet.js`, góc máy `SHOT` và đèn `RIG` ở `src/engine/core.js`.

Việc nhiều bước thì xem mẫu `src/chores/don-giuong/index.js`: mỗi bước một khối, xong gọi `qua()`, gọi `ghiBuoc(bước, tên các bước)` để hiện chấm tròn. File phụ để cạnh `index.js` thì build tự nạp trước.
