# Kế hoạch 2: áp dụng skill cho bản có Tết Bắc và Tết Nam

Lin đã duyệt. Thay cho kế hoạch 1, vốn viết cho bản bảy ngày chỉ có cây mai.
Claude Code: làm theo đúng thứ tự. Ở chỗ ghi DỪNG, báo kết quả rồi chờ Lin trả lời, không tự làm tiếp.
Luôn tuân theo docs/ap-dung-skill/huong-game.md. Ý nào trái file đó thì bỏ.

## Đang ở đâu
- `main` là bản 2.1.1: 17 việc, ba chặng (trước, trong, sau Tết), hai miền, đàn là thú vui riêng.
- Nhánh `phong-khach/nha-doi-theo-ngay` đã xong Bước 3 và 4 của kế hoạch 1, nhưng tách từ bản 1.0.1.
  Gộp thử vào `main` thì 13 file xung đột. Nhánh này giữ làm bản tham khảo, không gộp.

## Giữ, sửa, bỏ
| Phần đã làm | Với bản 2.1.1 |
| --- | --- |
| Xong việc thì về ngắm phòng khách | Giữ ý, gắn lại: trước đây chạy sau bài đàn, nay chạy sau chữ "Xong!" và trước nút việc kế tiếp |
| Lịch bloc, dép và túi của mẹ, thêm dép ở cửa, bụi sàn | Giữ, đổi từ số ngày sang `id` của việc |
| Hai liễn đỏ | Giữ, dời khỏi chữ "Phúc" bản mới đã treo trên cùng bức tường |
| Cây mai, cây đào vẽ mới | Giữ, dùng chung cho phòng khách, sân, bìa. Phải bổ sung `tips` cho việc lặt lá và trồng lại cây |
| Đèn 26, 27, 28 | Sửa: mỗi miền một bộ. Bắc âm u, se lạnh; Nam nắng vàng. Đổi tên đèn `chieu` vì bản mới đã dùng tên này |
| Sàn, gỗ, tường, bóng ở chân đồ | Giữ |
| Nút bỏ qua đàn | Bỏ: đàn không còn chắn đường nữa |
| Tên chung `TET` trong do-tet.js | Đổi tên: trùng với `src/art/tet.js` |

## Phòng khách đổi theo việc (17 việc)
| Việc (`id`) | Người chơi thấy gì khi về phòng khách | Nguồn |
| --- | --- | --- |
| tuot-la | không đổi | |
| ong-tao | treo lịch bloc | đã có |
| rua-chen | không đổi | |
| don-ban | treo liễn | đã có |
| don-giuong | dép và túi của mẹ ở cửa | đã có |
| ke-nha | cây đào hoặc cây mai vào nhà | đã có |
| goi-banh | bánh chưng hoặc bánh tét trên bàn | mới |
| quet-nha | sàn hết bụi, đèn chiều theo miền | đã có, thêm miền Bắc |
| lau-nha | sàn bóng, lên đèn | đã có, thêm miền Bắc |
| ban-tho | bàn thờ sáng, thêm dép ở cửa | đã có |
| giao-thua | không đổi | |
| li-xi | bao lì xì treo trên cây | đã có, dời sang việc này |
| mam-co, bau-cua | không đổi | |
| hoa-vang | bàn thờ dịu lại, bớt dép ở cửa | mới |
| quet-hoa | hoa thưa đi, sàn sạch xác hoa | mới |
| trong-cay | cây ra khỏi nhà, lịch sang mùng Bảy | mới |

Việc ghi "không đổi" thì mời thẳng việc kế tiếp, không dừng ở phòng khách.

## Bước 1. Dựng lại nền (xong)
- Nhánh mới `phong-khach/hai-mien` từ `main` mới nhất.
- Mang `CLAUDE.md`, `docs/ap-dung-skill`, `.claude/skills` sang, để mọi phiên Claude dùng chung một bộ luật.
- Sửa README của `main`: câu "Test chạy qua thì gộp vào main" thành "gộp là việc của Lin".
- Chụp phòng khách, bìa, sân của cả hai miền để so trước và sau.

## Bước 2. Chuyển flow sang bản mới (xong, Lin đã duyệt)
- Đã chạy với 8 việc: ong-tao, don-ban, don-giuong, ke-nha, quet-nha, lau-nha, ban-tho, li-xi. Bốn việc ghi "mới" trong bảng làm ở Bước 4.
- Từ mùng Một, phòng khách sáng trở lại. Đèn miền Bắc mới là bộ số đầu tiên, chỉnh kỹ ở Bước 3.
- Về ngắm phòng khách, và các thay đổi có sẵn trong bảng trên, tính theo `sv.done[id]`.
- Không đổi cấu trúc dữ liệu lưu.
- Thêm kiểm tra vào QC: mỗi việc hiện đúng món, ở cả hai miền, kể cả khi làm lệch thứ tự.

DỪNG: gửi ảnh từng việc, Bắc và Nam cạnh nhau.

## Bước 3. Chuyển hình sang bản mới, mỗi mục một commit (xong, Lin đã duyệt)
1. Cây đào và cây mai ở phòng khách, sân, bìa (xong).
2. Đèn 26, 27, 28 cho từng miền (xong).
3. Sàn, gỗ, tường và bóng ở chân đồ (xong).

DỪNG: Lin xem ảnh và chơi thử trên điện thoại. Bản mới vẽ nét hơn bản cũ nên máy phải làm nhiều hơn, cần thử máy thật.

## Bước 4. Phần mới cho trong và sau Tết (xong, Lin đã duyệt)
- Bánh trên bàn, bàn thờ dịu lại, hoa thưa đi, cây ra khỏi nhà.
- Hoá vàng mà bàn thờ chưa lên đèn thì nhà không có gì đổi, nên mời thẳng việc kế tiếp.
- Cây rời nhà chỉ trong cảnh ngắm phòng khách. Trên bìa và khi chơi lại việc cũ, cây vẫn còn.

DỪNG: Lin xem ảnh.

## Bước 5. Kiểm tra cuối (xong)
- Chụp lại ảnh thẻ việc: `npm run build && node scripts/anh-the.mjs && npm run build`.
- Test cả hai miền: `node tests/play.mjs tat-ca nam`, `node tests/play.mjs tat-ca bac`, `npm run qc`.
- Báo các file đã đổi và rủi ro còn lại.
- Không gộp vào `main`: gộp là Cloudflare tự build bản web, việc này Lin tự làm.

Kết quả:
- 17 việc ở cả hai miền chơi hết, không lỗi. QC 105/105.
- Phòng khách nặng hơn `main`: cảnh kê nhà từ 45 lên 77 lượt vẽ, số tam giác từ 95 lên 162 nghìn (Nam), từ 114 lên 201 nghìn (Bắc). Cảnh bàn thờ không đổi. Chưa đo trên điện thoại thật.
- Bản lưu cũ dùng tiếp được, cấu trúc lưu không đổi.

## Để sau, nhánh riêng
- Làm hình cho sân, bếp, chiếu bánh theo cùng cách với phòng khách.
- Lịch bloc thay danh sách việc: xem lại có cần không, vì danh sách nay đã là thẻ ảnh.

## Đề nghị sửa huong-game.md (file của Lin, chưa sửa)
- "Đàn là tuỳ chọn, bỏ qua vẫn xem được giao thừa" thành "Đàn là thú vui riêng, không nằm trong việc Tết".
- Bảng "23 đến 29" thay bằng bảng 17 việc ở trên.
- Thêm: "Hai miền ngang nhau: việc nào, món nào cũng phải có bản Bắc và bản Nam".
