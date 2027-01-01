// ================= thiệp và lời rủ: chữ người chơi gửi đi. Sửa ở đây không cần đụng mã.
// câu chúc trên thiệp, người chơi bấm "Đổi câu chúc" để lần lượt qua từng câu. Dấu | là chỗ xuống dòng trên thiệp
const LOI_CHUC={
  'giao-thua':{bac:['Chúc cả nhà năm mới|bình an, sum vầy!','Năm mới sức khoẻ,|vạn sự như ý!','Tết này nhà sạch,|cả năm nhà vui!'],
    nam:['Chúc cả nhà năm mới|vui vẻ, khoẻ mạnh!','Năm mới an khang,|tiền vô như nước!','Tết này nhà sạch,|cả năm nhà vui!']},
  het:{bac:['Hết Tết rồi,|hẹn cả nhà năm sau!','Cả nhà mạnh khoẻ,|Tết sau lại về!'],
    nam:['Hết Tết rồi,|hẹn cả nhà năm sau nha!','Cả nhà mạnh khoẻ,|Tết sau gặp lại!']}};
// link gửi đi. Đuôi nguồn theo docs đo lường: người chơi tự gửi
const LINK_GAME='https://don-nha-don-tet.pages.dev/',NGUON_GUI='utm_source=nguoi-choi&utm_medium=social&utm_campaign=chia-se';
