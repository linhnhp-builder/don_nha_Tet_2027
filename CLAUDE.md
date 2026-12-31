# Dọn nhà đón Tết: luật cho Claude Code

Đọc `README.md` để biết cách build, test và sửa từng việc nhà.

## Luật chung
- Mỗi lần sửa: tạo nhánh ngắn từ `main`. Không push hay gộp vào `main`, vì `main` tự lên web qua Cloudflare. Gộp là việc của Lin.
- Một việc nhà không gọi mã của việc khác (`src/chores/<việc>/`).
- Không đổi cấu trúc dữ liệu lưu (`sv`) khi chưa được Lin đồng ý.
- Không nâng cấp Three.js, không đổi sang TypeScript, không thêm hậu kỳ, không giảm độ nét.
- Sửa xong chạy `npm test` và `npm run qc`. Hỏng thì sửa trước khi báo xong.

## Khi Lin nhờ cải thiện hình ảnh hoặc flow
- Làm theo `docs/ap-dung-skill/ke-hoach.md`, dừng đúng ở các chỗ ghi DỪNG.
- `docs/ap-dung-skill/huong-game.md` là luật của game. Nếu skill gợi ý khác file này, làm theo file này.
- Skill có sẵn trong `.claude/skills/`: `threejs-gameplay-systems` (flow), `threejs-aaa-graphics-builder` (hình), `threejs-game-ui-designer` (giao diện).
- Không dùng phần tạo ảnh, mô hình hay âm thanh bằng API, không chấm điểm "premium/AAA".
