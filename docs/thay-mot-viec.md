# Thay một việc nhà

1. Tạo `src/chores/ten-viec/index.js`, viết một hàm trả về:
   - `begin()` chạy khi vào phòng
   - `down(p)`, `move(p)`, `up()` là ngón tay chạm, kéo, nhấc
   - `tick(dt, t)` chạy mỗi khung hình
   - `leave()` dọn sạch những gì đã thêm vào phòng
2. Xong việc thì gọi `finish()`.
3. Cuối file ghi `CHORE['ten-viec']=tenHam;`.
4. Trong `content/days.js`, cho ngày muốn thay trỏ tới `viec:'ten-viec'`.
5. Thêm một kịch bản chơi vào `tests/play.mjs`.

Có sẵn để dùng: `Film` (lớp dơ lau được), `dragger` (kéo thả), `ghost` (đốm sáng chỉ tay), `say` (lời nhắc), `ping` (nốt của câu hôm nay).

Giới hạn hiện tại: tờ nhạc có đúng bảy dòng, nên chỉ thay được việc, chưa thêm được ngày thứ tám. Phòng mới thì thêm vào `src/art/rooms.js`, góc máy `SHOT` và đèn `RIG` ở `src/engine/core.js`.
