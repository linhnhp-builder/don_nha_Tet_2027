// Bảy ngày: chữ, thứ tự và câu nhạc. Sửa ở đây không cần đụng mã.
// viec: tên thư mục trong src/chores · phong: phòng và đèn · cau: 8 nhịp, 0 là nghỉ, số là nốt MIDI
// ve: câu hiện ra khi về ngắm phòng khách buổi tối
// nhipRieng: việc tự bật nhịp khi người chơi bắt đầu xếp
const BPM=84;
const DAY=[
  {
    d:23, viec:'rua-chen', phong:'bep', nhipRieng:true,
    n:'Rửa chén',
    l:'Tiễn ông Táo xong còn năm món.',
    ve:'Treo lịch bloc, đếm từng ngày tới Tết.',
    cau:[69,0,72,74,0,72,69,0],
    ch:[[53,57,60,64],[50,57,60,65]], b:[41,38]
  },
  {
    d:24, viec:'don-ban', phong:'ban', nhipRieng:true,
    n:'Dọn bàn làm việc',
    l:'Sách lên kệ, giấy vụn vô sọt.',
    ve:'Liễn đỏ lên tường rồi.',
    cau:[74,0,77,0,72,74,0,69],
    ch:[[58,62,65,69],[52,55,60,67]], b:[34,36]
  },
  {
    d:25, viec:'don-giuong', phong:'giuong',
    n:'Dọn giường',
    l:'Tối nay mẹ về ngủ.',
    ve:'Mẹ về tới rồi!',
    cau:[69,0,72,0,74,72,0,69],
    ch:[[50,57,60,65],[52,57,60,64]], b:[38,33]
  },
  {
    d:26, viec:'ke-nha', phong:'nha',
    n:'Kê lại nhà',
    l:'Dời đồ cho có chỗ để cây mai.',
    ve:'Cây mai vô nhà, bông bắt đầu nở.',
    cau:[74,0,77,74,72,0,69,0],
    ch:[[58,62,65,70],[53,57,60,65]], b:[34,33]
  },
  {
    d:27, viec:'quet-nha', phong:'nha',
    n:'Quét nhà',
    l:'Quét hôm nay, mùng Một khỏi quét.',
    ve:'Hết bụi, nắng chiều vô tới sàn.',
    cau:[67,69,72,0,74,0,79,0],
    ch:[[55,58,62,65],[55,58,60,65]], b:[31,36]
  },
  {
    d:28, viec:'lau-nha', phong:'nha',
    n:'Lau nhà',
    l:'Lau xong, trời cũng vừa tối.',
    ve:'Nhà lên đèn, sàn bóng loáng.',
    cau:[77,0,74,77,81,0,79,77],
    ch:[[50,57,60,65],[58,62,65,69]], b:[38,34]
  },
  {
    d:29, viec:'ban-tho', phong:'tho',
    n:'Lau bàn thờ',
    l:'Xong việc này là rước ông bà về.',
    ve:'Bàn thờ sáng đèn, cả nhà về đủ.',
    cau:[72,0,74,77,0,72,69,65],
    ch:[[58,62,65,72],[53,60,65,69]], b:[34,41]
  },
];
