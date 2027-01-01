// Mọi việc trong mùa Tết: chữ, thứ tự và câu nhạc. Sửa ở đây không cần đụng mã.
// Chữ nào khác nhau giữa hai miền thì viết ['Bắc','Nam'], giống nhau thì viết một chuỗi.
// id: khoá lưu tiến trình, đặt rồi thì đừng đổi · viec: tên thư mục trong src/chores · kieu: biến thể của việc đó
// gd: truoc | trong | sau · d: số ngày ghi trên tờ giấy · ngay: ghi đầy đủ trên thẻ · phong: phòng và đèn
// n: tên · l: câu mở đầu · x: câu lúc xong · ve: câu khi về ngắm phòng khách, chỉ có ở việc làm nhà đổi khác
// cau: câu nhạc 8 nhịp, 0 là nghỉ, số là nốt MIDI. Bảy câu này là bài tập trên cây đàn.
const BPM=84;
// tên nhà gợi ý lúc treo biển, người chơi gõ tên khác cũng được. Biển luôn viết "Nhà" ở trước
const TEN_NHA={bac:['Bà Nội','Mẹ Hương','Bác Cả','Cô Hoa','Cậu Út','Mình'],nam:['Má Hường','Ngoại','Út Lan','Cô Ba','Chú Bảy','Mình']};
const GD=[['truoc','Trước Tết'],['trong','Trong Tết'],['sau','Sau Tết']];
// mo: việc mới, chỉ mở sau khi làm xong việc có id này · khoa: câu ghi trên thẻ lúc chưa mở
const DAY=[
  // ---------------- trước Tết
  {
    id:'tuot-la', gd:'truoc', d:'15', ngay:'Rằm tháng Chạp', viec:'tuot-la', phong:'san',
    n:['Tuốt lá đào','Lặt lá mai'],
    l:['Tuốt sạch lá thì hoa mới nở đúng Tết.','Lặt sạch lá thì bông mới nở đúng Tết.'],
    x:['Nụ lộ ra rồi. Hơn hai tuần nữa là hồng cả cây.','Nụ lộ ra rồi. Hai tuần nữa là vàng cả cây.'],
    ch:[[53,57,60,64],[50,57,60,65]], b:[41,38]
  },
  {
    id:'ong-tao', gd:'truoc', d:'23', ngay:'23 tháng Chạp', viec:'ong-tao', phong:['ao','san'],
    n:['Thả cá chép','Đưa ông Táo'],
    l:['Ba con cá chở ba vị Táo về trời.','Bộ cò bay, ngựa chạy đưa ông Táo về trời.'],
    x:['Thả cá thôi, túi ni lông mang về nhé.','Ông Táo đi rồi, đêm giao thừa rước về.'],
    ve:'Treo lịch, đếm từng ngày tới Tết.',
    ch:[[58,62,65,69],[52,55,60,67]], b:[34,36]
  },
  {
    id:'rua-chen', gd:'truoc', d:'23', ngay:'23 tháng Chạp', viec:'rua-chen', phong:'bep',
    n:['Rửa bát','Rửa chén'],
    l:['Cúng ông Táo xong còn năm món. Có mấy chú dê ngồi xem.','Cúng ông Táo xong còn năm món. Có mấy chú dê ngồi coi.'],
    x:['Bát đĩa sạch bong, chờ cỗ Tết.','Chén dĩa sạch bong, chờ mâm cơm Tết.'],
    cau:[69,0,72,74,0,72,69,0],
    ch:[[53,57,60,64],[50,57,60,65]], b:[41,38]
  },
  {
    id:'don-ban', gd:'truoc', d:'24', ngay:'24 tháng Chạp', viec:'don-ban', phong:'ban',
    n:'Dọn bàn làm việc',
    l:['Sách lên giá, giấy vụn vào sọt.','Sách lên kệ, giấy vụn vô sọt.'],
    x:'Bàn trống rồi, việc để qua Tết tính.',
    ve:['Câu đối đỏ lên tường rồi.','Liễn đỏ lên tường rồi.'],
    cau:[74,0,77,0,72,74,0,69],
    ch:[[58,62,65,69],[52,55,60,67]], b:[34,36]
  },
  {
    id:'don-giuong', gd:'truoc', d:'25', ngay:'25 tháng Chạp', viec:'don-giuong', phong:'giuong',
    n:'Dọn phòng ngủ',
    l:'Tối nay mẹ về, dọn cả phòng cho mẹ.',
    x:['Phòng sáng trưng, chăn gối thơm mùi nắng.','Phòng sáng trưng, mền gối thơm mùi nắng.'],
    ve:'Mẹ về tới rồi!',
    cau:[69,0,72,0,74,72,0,69],
    ch:[[50,57,60,65],[52,57,60,64]], b:[38,33]
  },
  {
    id:'ke-nha', gd:'truoc', d:'26', ngay:'26 tháng Chạp', viec:'ke-nha', phong:'nha',
    n:'Kê lại nhà',
    l:['Dời đồ cho có chỗ đặt cây đào.','Dời đồ cho có chỗ để cây mai.'],
    x:['Có cây đào vào là thấy Tết.','Có cây mai vô là thấy Tết.'],
    ve:['Cây đào vào nhà, hoa bắt đầu nở.','Cây mai vô nhà, bông bắt đầu nở.'],
    cau:[74,0,77,74,72,0,69,0],
    ch:[[58,62,65,70],[53,57,60,65]], b:[34,33]
  },
  {
    id:'goi-banh', gd:'truoc', d:'27', ngay:'27 tháng Chạp', viec:'goi-banh', phong:'chieu',
    n:['Gói bánh chưng','Gói bánh tét'],
    l:['Lá dong, gạo nếp, đỗ xanh, thịt mỡ.','Lá chuối, nếp, đậu xanh, thịt mỡ.'],
    x:['Vuông vắn rồi. Giờ canh nồi bánh thâu đêm.','Tròn trịa rồi. Giờ canh nồi bánh thâu đêm.'],
    ve:['Bánh chưng chín rồi, bày lên bàn.','Bánh tét chín rồi, bày lên bàn.'],
    ch:[[50,57,60,65],[58,62,65,69]], b:[38,34]
  },
  {
    id:'quet-nha', gd:'truoc', d:'27', ngay:'27 tháng Chạp', viec:'quet-nha', phong:'nha',
    n:'Quét nhà',
    l:['Quét hôm nay, mùng Một kiêng quét.','Quét hôm nay, mùng Một khỏi quét.'],
    x:'Mùng Một mà quét là quét luôn cả lộc.',
    ve:['Hết bụi, chiều xuống tới hiên rồi.','Hết bụi, nắng chiều vô tới sàn.'],
    cau:[67,69,72,0,74,0,79,0],
    ch:[[55,58,62,65],[55,58,60,65]], b:[31,36]
  },
  {
    id:'lau-nha', gd:'truoc', d:'28', ngay:'28 tháng Chạp', viec:'lau-nha', phong:'nha',
    n:'Lau nhà',
    l:'Lau xong, trời cũng vừa tối.',
    x:'Sàn mát chân, đi rón rén thôi.',
    ve:'Nhà lên đèn, sàn bóng loáng.',
    cau:[77,0,74,77,81,0,79,77],
    ch:[[50,57,60,65],[58,62,65,69]], b:[38,34]
  },
  {
    id:'ban-tho', gd:'truoc', d:'29', ngay:'29 tháng Chạp', viec:'ban-tho', phong:'tho',
    n:'Lau bàn thờ',
    l:['Xong việc này là đón các cụ về.','Xong việc này là rước ông bà về.'],
    x:['Các cụ về ăn Tết với cả nhà.','Ông bà về ăn Tết với cả nhà.'],
    ve:'Bàn thờ sáng đèn, cả nhà về đủ.',
    cau:[72,0,74,77,0,72,69,65],
    ch:[[58,62,65,72],[53,60,65,69]], b:[34,41]
  },
  {
    id:'nau-an', gd:'truoc', d:'29', ngay:'Chiều tất niên', viec:'nau-an', phong:'bepcui',
    mo:'don-giuong', khoa:'Dọn xong phòng ngủ thì mẹ về nấu cùng',
    n:['Nấu canh măng với mẹ','Kho nồi thịt với mẹ'],
    l:['Măng khô, chân giò. Mẹ nấu, mình phụ một tay.','Thịt ba rọi, hột vịt, nước dừa. Mẹ nấu, mình phụ một tay.'],
    x:['Mẹ nếm rồi gật đầu. Mâm tất niên có món đầu tiên.','Mẹ nếm rồi gật đầu. Mâm tất niên có món đầu tiên.'],
    ch:[[58,62,65,69],[53,57,60,65]], b:[34,33]
  },
  // ---------------- trong Tết
  {
    id:'giao-thua', gd:'trong', d:'Đêm', ngay:'Đêm 29 tháng Chạp', viec:'', phong:'toi',
    n:'Đón giao thừa',
    l:'Tết Đinh Mùi 2027, tháng Chạp chỉ có 29 ngày.',
    x:'',
    ch:[[58,62,65,72],[53,60,65,69]], b:[34,41]
  },
  {
    id:'li-xi', gd:'trong', d:'M1', ngay:'Mùng Một Tết', viec:'li-xi', phong:'san',
    n:['Mừng tuổi','Lì xì'],
    l:['Có người đến xông đất kìa.','Có người tới xông đất kìa.'],
    x:'Chúc nhau xong rồi, vô ăn miếng mứt.',
    ve:['Mừng tuổi xong, lộc treo đầy cành.','Lì xì xong, lộc treo đầy cành.'],
    ch:[[53,57,60,64],[58,62,65,69]], b:[41,34]
  },
  {
    id:'mam-co', gd:'trong', d:'M2', ngay:'Mùng Hai Tết', viec:'mam-co', phong:'chieu',
    n:['Bày mâm cỗ','Dọn mâm cơm Tết'],
    l:['Bảy món, bày sao cho đầy mâm.','Bảy món, bày sao cho đầy mâm.'],
    x:'Mời cả nhà ngồi vào mâm.',
    ch:[[58,62,65,69],[53,57,60,65]], b:[34,41]
  },
  {
    id:'bau-cua', gd:'trong', d:'M2', ngay:'Chiều mùng Hai', viec:'bau-cua', phong:'chieu',
    n:'Chơi bầu cua',
    l:'Đặt bằng kẹo, thua thì cũng được ăn.',
    x:'Kẹo chia cho mấy đứa nhỏ hết.',
    ch:[[50,57,60,65],[55,58,62,65]], b:[38,31]
  },
  // ---------------- sau Tết
  {
    id:'hoa-vang', gd:'sau', d:'M3', ngay:'Mùng Ba Tết', viec:'hoa-vang', phong:'san',
    n:['Hoá vàng','Đưa ông bà'],
    l:['Hết ba ngày Tết, tiễn các cụ về.','Hết ba ngày Tết, tiễn ông bà đi.'],
    x:['Các cụ đi rồi. Sang năm lại về.','Ông bà đi rồi. Sang năm lại về.'],
    ve:'Đèn thờ dịu lại, khách cũng về bớt.',
    ch:[[50,57,60,65],[52,57,60,64]], b:[38,33]
  },
  {
    id:'quet-hoa', gd:'sau', d:'M4', ngay:'Mùng Bốn Tết', viec:'quet-nha', kieu:'hoa', phong:'nha',
    n:['Quét hoa rụng','Quét bông rụng'],
    l:'Qua ba ngày Tết rồi, giờ mới được quét.',
    x:'Hết xác hoa, nhà lại là nhà ngày thường.',
    ve:['Hoa thưa rồi, lá non nhú lên.','Bông thưa rồi, lá non nhú lên.'],
    ch:[[55,58,62,65],[55,58,60,65]], b:[31,36]
  },
  {
    id:'trong-cay', gd:'sau', d:'M7', ngay:'Mùng Bảy Tết', viec:'trong-cay', phong:'san',
    n:['Hạ nêu, trồng lại đào','Hạ nêu, trồng lại mai'],
    l:'Hạ cây nêu xuống là hết Tết.',
    x:['Cây khoẻ rồi. Hẹn hoa đào năm sau.','Cây khoẻ rồi. Hẹn bông mai năm sau.'],
    ve:['Cây đào ra vườn, nhà trống một góc.','Cây mai ra vườn, nhà trống một góc.'],
    ch:[[58,62,65,70],[53,57,60,65]], b:[34,33]
  },
];
