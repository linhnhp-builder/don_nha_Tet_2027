# Dọn nhà đón Tết · Đo người chơi

**Trả lời ba câu:** người chơi từ đâu tới, làm được mấy việc, bỏ ở việc nào.
Trạng thái 1/1/2027: code xong trên nhánh `do-luong/ga4-utm`, chưa lên web, **còn thiếu mã GA4**.

## 1. Link để gửi (gửi chỗ nào lấy link chỗ đó)

| Gửi ở đâu | Link |
|---|---|
| Nhóm thử game, qua Zalo | `https://don-nha-don-tet.pages.dev/?utm_source=zalo&utm_medium=social&utm_campaign=thu-nghiem` |
| Nhóm thử game, qua Messenger | `https://don-nha-don-tet.pages.dev/?utm_source=messenger&utm_medium=social&utm_campaign=thu-nghiem` |
| Bài đăng Facebook cá nhân | `https://don-nha-don-tet.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=ra-mat&utm_content=bai-ca-nhan` |
| Bài trong nhóm Facebook | `https://don-nha-don-tet.pages.dev/?utm_source=facebook&utm_medium=social&utm_campaign=ra-mat&utm_content=ten-nhom` |
| Bio TikTok | `https://don-nha-don-tet.pages.dev/?utm_source=tiktok&utm_medium=social&utm_campaign=ra-mat&utm_content=bio` |
| Bio hoặc story Instagram | `https://don-nha-don-tet.pages.dev/?utm_source=instagram&utm_medium=social&utm_campaign=ra-mat&utm_content=bio` |
| LinkedIn | `https://don-nha-don-tet.pages.dev/?utm_source=linkedin&utm_medium=social&utm_campaign=ra-mat` |
| Mã QR in ra | `https://don-nha-don-tet.pages.dev/?utm_source=qr&utm_medium=offline&utm_campaign=ra-mat` |

**Luật đặt tên:** chữ thường, không dấu, nối bằng gạch ngang.
- `utm_source`: nơi đặt link.
- `utm_campaign`: đợt. Dùng `thu-nghiem`, `ra-mat`, `ong-tao`, `giao-thua`.
- `utm_content`: bài nào, nhóm nào.

Cần link ngắn thì dùng `?src=zalo`. Game hiểu là `utm_source=zalo`, `utm_medium=social`.

Quên gắn đuôi cũng không mất hết: link mở ngay trong Zalo, Messenger, Facebook, Instagram, TikTok thì game đoán theo app và ghi `utm_content=doan-theo-app`. Mở bằng trình duyệt ngoài thì không đoán được, GA ghi là Direct.

## 2. Game gửi gì

| Sự kiện | Khi nào | Kèm theo |
|---|---|---|
| `page_view` | Mở trang (GA tự gửi) | nguồn, `ban`, `mo_trong` |
| `mo_game` | Game tải xong, chơi được | `giay`: số giây chờ |
| `chon_mien` | Chọn hoặc đổi miền | `mien` |
| `bat_dau_viec` | Vào một việc | `viec`, `lam_lai` |
| `xong_viec` | Xong một việc | `viec`, `lam_lai`, `giay`, `so_viec`: tổng việc đã xong |
| `xong_het` | Xong đủ mọi việc | |
| `loi_game` | Game lỗi, tối đa 3 lần mỗi lượt mở | `loi` |

Mọi sự kiện, trừ `page_view`, đều kèm `mien`. Bỏ dở = `bat_dau_viec` trừ `xong_viec` của cùng một việc.
Khi làm nút chia sẻ: gọi `DL.gui('bam_gui')`, và link gửi đi gắn `?utm_source=nguoi-choi&utm_medium=social&utm_campaign=chia-se`.

Không gửi tên nhà. Đã tắt phần quảng cáo của Google. GA có đặt cookie để đếm một người mở nhiều lần.

## 3. Bật lên

| Bước | PIC |
|---|---|
| 1. Vào analytics.google.com, tạo property "Dọn nhà đón Tết", múi giờ Việt Nam, thêm Web stream `https://don-nha-don-tet.pages.dev` | Lin |
| 2. Chép mã `G-...` gửi Claude, hoặc tự dán vào `GA_ID` trong `content/do-luong.js` | Lin |
| 3. Trong GA, Admin → Custom definitions: thêm dimension phạm vi Event `viec`, `mien`, `mo_trong`, `lam_lai`, `ban`, `loi`, và metric `giay`, `so_viec`. Làm trước khi gửi link, vì GA không tính ngược | Lin |
| 4. Admin → Data retention: đổi 2 tháng thành 14 tháng | Lin |
| 5. Gộp nhánh vào `main` | Lin |
| 6. Trên máy của mình, mở `https://don-nha-don-tet.pages.dev/?noibo=1` một lần. Lượt của máy đó ghi là nội bộ và hiện ở DebugView. Bỏ bằng `?noibo=0` | Lin |
| 7. Thấy số chạy đúng rồi thì bật bộ lọc Internal Traffic trong Admin → Data filters, từ Testing sang Active | Lin |

Người thử game **không** mở link `?noibo=1`, gửi họ link có `utm_campaign=thu-nghiem`.

## 4. Xem ở đâu

| Muốn biết | Trong GA4 |
|---|---|
| Có đang chạy không | Reports → Realtime |
| Người chơi từ đâu | Reports → Acquisition → Traffic acquisition, chọn Session source / medium, thêm Session campaign |
| Nguồn nào ra người chơi thật | Explore → Free form: hàng là Session source / medium, số là Total users, lọc Event name = `xong_viec` |
| Bỏ ở việc nào | Explore → Free form: hàng là `viec`, cột là Event name, số là Event count |
| Từ mở tới xong việc đầu | Explore → Funnel: `mo_game` → `bat_dau_viec` → `xong_viec` |

Báo cáo thường có số sau 24 đến 48 giờ, Realtime thì có ngay.

Code: `src/engine/do-luong.js`. Thử: `node tests/qc.mjs nguon`.
