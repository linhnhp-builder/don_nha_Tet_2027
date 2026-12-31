# Bắt đầu ở đây

Gói này giúp Claude Code dùng 3 skill Three.js để làm căn nhà đổi dần qua bảy ngày, rồi nâng hình phòng khách. Nội dung giống nhánh `huong-dan/ap-dung-skill` trên GitHub, chọn một trong hai cách là đủ.

## Cách 1: dùng nhánh trên GitHub (nhanh nhất)
Mở Claude Code trong repo `don_nha_Tet_2027`, gõ:
```text
Chuyển sang nhánh huong-dan/ap-dung-skill, rồi làm theo docs/ap-dung-skill/ke-hoach.md. Dừng đúng ở các chỗ ghi DỪNG.
```

## Cách 2: dùng file zip này
1. Giải nén vào thư mục gốc của `don_nha_Tet_2027`, cùng cấp với `package.json`. Trên Mac, thư mục `.claude` bị ẩn, nhấn Cmd+Shift+. để thấy.
2. Sửa `docs/ap-dung-skill/huong-game.md` cho đúng ý.
3. Mở Claude Code trong thư mục game, gõ:
   ```text
   Làm theo docs/ap-dung-skill/ke-hoach.md. Dừng đúng ở các chỗ ghi DỪNG.
   ```

## Trong gói có gì
| File | Để làm gì | Ai sửa |
|---|---|---|
| `CLAUDE.md` | Luật chung, Claude Code tự đọc mỗi lần mở repo | Ít khi sửa |
| `docs/ap-dung-skill/huong-game.md` | Luật game, nhà đổi theo từng ngày | Lin |
| `docs/ap-dung-skill/ke-hoach.md` | Các bước, 3 chỗ DỪNG chờ Lin duyệt | Claude Code làm theo |
| `docs/ap-dung-skill/README.md` | Giải thích cấu trúc | Không cần sửa |
| `.claude/skills/` | 3 skill: flow, hình, giao diện | Không sửa |

## Lin làm ở mỗi chỗ DỪNG
1. **Sau khi có đề xuất:** chọn ý nào được làm.
2. **Sau khi làm flow:** xem ảnh trước và sau.
3. **Sau khi làm hình:** chơi thử trên điện thoại thật.

Ưng rồi thì Lin tự gộp nhánh vào `main`. Gộp là Cloudflare tự đưa bản mới lên web.
