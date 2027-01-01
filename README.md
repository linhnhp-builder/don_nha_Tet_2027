# Dọn nhà đón Tết

Game 3D trên điện thoại: mười tám việc trước, trong và sau Tết. Mỗi người chơi một tên, mỗi tên một lượt riêng. Chọn Tết Bắc (cây đào) hoặc Tết Nam (cây mai).

```
npm install
npm run build                     # ra dist/index.html, mở là chơi
npx playwright install chromium   # chỉ lần đầu, để chạy test
npm test                          # máy chơi hết các việc, Tết Nam
node tests/play.mjs tat-ca bac    # máy chơi hết các việc, Tết Bắc
npm run qc                        # cỡ máy, thao tác sai, lưu, mất mạng, hai miền
node tests/play.mjs goi-banh bac  # chỉ thử một việc
```

| Muốn sửa | Vào đâu | Thử lại gì |
|---|---|---|
| Chữ, thứ tự việc, câu nhạc | `content/days.js` | Xem nhanh |
| Một việc | `src/chores/<việc>/` | Việc đó, cả hai miền |
| Phòng ngủ: bốn bước, làm dở thì lần sau làm tiếp | `src/chores/don-giuong/` (`index.js` các bước, `do-phong.js` đồ đạc, `giuong.js` bước dọn giường) | `node tests/qc.mjs moi` |
| Nấu ăn với mẹ | `src/chores/nau-an/` | `node tests/play.mjs nau-an bac`, rồi `nam` |
| Nhạc ngoài phố | `src/engine/nhac.js`, file `src/web/nhac-pho.mp3` | Nghe thử, `node tests/qc.mjs web` |
| Câu chúc trên thiệp, link gửi đi | `content/loi-chuc.js` | `node tests/qc.mjs gui` |
| Thiệp, nút gửi, Rủ bạn, lời mời | `src/engine/thiep.js` | `node tests/qc.mjs gui` |
| Màn chờ lúc mở game | Đầu `<body>` trong `src/page.html` (`#cho`), các mốc `choToi` trong `src/engine/boot.js` | `node tests/qc.mjs web` |
| Đổi người chơi, mỗi tên một lượt | `src/engine/nguoi-choi.js` | `node tests/qc.mjs moi` |
| Phòng khách, đồ đạc, cây đào và cây mai | `src/living-room/`, `src/art/rooms.js` | Kê nhà, quét, lau, giao thừa |
| Món Tết hiện trong phòng khách sau mỗi việc, cảnh về ngắm nhà | `src/living-room/do-tet.js` | `node tests/qc.mjs phong` |
| Cây đào, cây mai, cành cắm bình | `src/art/cay.js` | Phòng khách, tuốt lá, trồng cây, bàn thờ, đàn |
| Góc phố lúc mở game, xóm giềng quanh phòng khách, biển tên nhà | `src/art/pho.js` (hình), `src/engine/pho.js` (chạm vào nhà, đặt tên) | `node tests/qc.mjs pho` |
| Sân nhà, thau lửa, lá cây | `src/san/`, `src/art/tet.js` | Tuốt lá, ông Táo, lì xì, hoá vàng, trồng cây |
| Món ăn, bánh, người, bầu cua | `src/art/tet.js` | Việc có món đó |
| Cây đàn (tuỳ chọn), giao thừa | `src/evening/` | Rửa bát và giao thừa |
| Đo người chơi từ đâu tới, làm việc nào | `content/do-luong.js` (mã GA4), `src/engine/do-luong.js`, hướng dẫn ở `docs/do-luong.md` | `node tests/qc.mjs nguon` |
| Máy quay, cảm ứng, tiếng, lưu, độ nét | `src/engine/` | Tất cả |

## Ra bản mới

1. Tăng `version` trong `package.json` và `package-lock.json`, thêm mục mới lên đầu `CHANGELOG.md`, ghi theo từng màn.
2. Có màn mới hoặc đổi nhiều thì viết `docs/release/<bản>.md` kèm ảnh trước và sau.
3. Chạy `npm test` và `npm run qc`, gộp vào `main`. Cloudflare Pages tự deploy.
4. Mở https://don-nha-don-tet.pages.dev/version.json xem đúng số bản chưa, rồi tạo Release trên GitHub.

Tiêu đề và mô tả khi chia sẻ link nằm ở `src/page.html`, ảnh là `src/web/anh-chia-se.jpg`.

## Luật

- Mười bảy việc đầu không bao giờ khoá. Việc mới thì có `mo:'id-việc'` trong `content/days.js`: xong việc đó, người thân về, việc mới mở ra. Không dùng điểm hay sao.
- Còn việc trước Tết chưa làm thì nhắc trước khi đón giao thừa (`conSot`, `nhacSot` trong `src/engine/menu.js`), chỉ nhắc chứ không chặn.
- Việc nhiều bước nhớ số bước đã xong ở `sv.buoc[id]`. Xong cả việc thì xoá đi.
- Lượt đang chơi nằm ở `don-nha` như cũ, lượt của các tên khác nằm ở `don-nha-khac`. Chỉ lưu trên máy của người chơi, không gửi đi đâu. Đo lường chỉ gửi mã việc, miền, thời gian và nguồn tới, không gửi tên nhà.
- Việc này không gọi mã của việc kia. Đồ dùng chung nằm ở `src/san/`, `src/living-room/`, `src/art/`.
- Khác nhau giữa hai miền: trong `content/days.js` viết `['Bắc','Nam']`, trong mã dùng `v2('Bắc','Nam')` hoặc `VUNG.bac`.
- Đàn là thú vui lúc rảnh, không thuộc việc Tết: chỉ mở từ lối "Phòng đàn" nhỏ trong cảnh nhà ở bìa, xong việc không mời đàn.
- Việc nào làm nhà đổi khác thì có tên trong `XEM` (`src/living-room/do-tet.js`) và có câu `ve` trong `content/days.js`: xong việc sẽ về ngắm phòng khách rồi mới mời việc kế. Món nào hiện là theo `sv.done[id]`, không theo số việc đã xong.
- Mở game là đứng ngoài phố, chạm vào nhà mình thì vào danh sách việc. Tên nhà người chơi đặt nằm ở `sv.ten` (không có chữ "Nhà" ở trước), gợi ý tên ở `TEN_NHA` trong `content/days.js`. Ai chưa có tên thì được hỏi miền rồi hỏi tên, kể cả bản lưu cũ.
- Nhà ngoài phố đổi theo việc đã làm: bảng `monPho` trong `src/engine/pho.js`.
- Ảnh thẻ việc ở `content/the/`. Đổi cảnh thì chụp lại: `npm run build && node scripts/anh-the.mjs && npm run build`.
- Độ nét và nhịp vẽ nằm ở `src/engine/muot.js`. Lúc mở, game đo máy rồi chọn nấc nét vừa sức, không xuống dưới 1.75 điểm ảnh cho mỗi điểm màn hình. Máy vẫn không kịp thì giữ đều 30 hình mỗi giây. Sửa xong chạy `node tests/qc.mjs muot`.
- Xem máy chạy bao nhiêu hình mỗi giây: chạm năm lần liền vào tên game.

Mỗi lần sửa tạo một nhánh ngắn từ `main`, ví dụ `quet-nha/them-la-kho`. Test chạy qua thì báo Lin; gộp vào `main` là việc của Lin, vì `main` tự lên web.

Web: Cloudflare Pages tự build từ `main` bằng `npm run build`, lấy thư mục `dist`. Đang chặn công cụ tìm kiếm trong `src/web/_headers`, bỏ dòng `X-Robots-Tag` khi ra mắt.
