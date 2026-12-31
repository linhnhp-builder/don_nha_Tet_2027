# Áp dụng skill Three.js cho game

Dùng 3 skill từ [threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) (MIT) để làm căn nhà đổi dần qua bảy ngày, rồi nâng hình phòng khách.

## Có gì ở đâu

| File | Để làm gì | Ai sửa |
|---|---|---|
| `huong-game.md` | Luật game và nhà đổi theo từng ngày | Lin |
| `ke-hoach.md` | Các bước, có chỗ DỪNG chờ Lin duyệt | Claude Code làm theo |
| `/CLAUDE.md` | Luật chung, Claude Code tự đọc mỗi lần mở repo | Ít khi sửa |
| `/.claude/skills/` | 3 skill, Claude Code tự nhận | Không sửa |

## Cách chạy
1. Sửa `huong-game.md` cho đúng ý.
2. Mở Claude Code trong repo này (Terminal, desktop hoặc web đều được), gõ:
   ```text
   Làm theo docs/ap-dung-skill/ke-hoach.md. Dừng đúng ở các chỗ ghi DỪNG.
   ```
3. Ở mỗi chỗ dừng: duyệt ý hoặc xem ảnh, rồi trả lời để làm tiếp.
4. Chơi thử trên điện thoại. Ưng thì Lin tự gộp nhánh vào `main`.
