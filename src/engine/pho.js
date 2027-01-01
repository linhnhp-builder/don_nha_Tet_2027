// ================= góc phố: mở game là đứng ngoài phố, bấm nút Vào nhà hoặc chạm thẳng vào nhà mình để về
const gonTen=s=>String(s??'').replace(/[\u0000-\u001f<>]/g,'').replace(/\s+/g,' ').trim().replace(/^nhà\s+/i,'').slice(0,16).trim(),tenNha=()=>'Nhà '+(gonTen(sv.ten)||'Mình');
let daVe=false; // lần về đầu tiên trong buổi chơi mới có tấm thẻ chào
// nhà ngoài phố cũng đổi theo việc đã làm: cây nêu, câu đối, chậu hoa, dây đèn, người thân đứng cửa
const ghiTen=()=>{const t=tenNha();$('pten').textContent=t;$('pvao').style.fontSize=t.length>13?'min(4.1vw,20px)':''}; // tên dài thì chữ trên nút nhỏ lại cho vừa
const monPho=()=>{const d=sv.done,sau=d['trong-cay'];return{lien:d['don-ban'],neu:d['ong-tao']&&!sau,cay:d['ke-nha']&&!sau,den:d['lau-nha'],me:d['don-giuong'],ong:d['ban-tho']&&!d['hoa-vang']}};
function khungPho(tuc=true){const ng=innerWidth>innerHeight*1.05,ten=!$('ten').hidden;look(ten?(innerWidth<=innerHeight||innerHeight>520?'photen':'photenngang'):ng?'phongang':'pho',tuc)}
function raPho(){leave();cur=-1;st='pho';nhacPho(true);const toi=!nhaMoi&&denPhong()==='len-den';PHO.dat({ten:tenNha(),toi,mon:nhaMoi?{}:monPho()});light(toi?'pho-toi':'pho');khungPho();$('list').hidden=true;$('back').hidden=true;$('pho').hidden=false;ghiTen();document.querySelectorAll('#mien2 button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===VUNG.v));
  // chạm bất cứ chỗ nào trên nhà mình, từ thềm lên tới mái
  const O2=(x,y,z)=>scr(V(400+x,y,z)),trong=p=>{const a=O2(-PHO.NW-.3,7.4,0),b=O2(PHO.NW+.3,0,2.2);return p.x>Math.min(a.x,b.x)&&p.x<Math.max(a.x,b.x)&&p.y>a.y&&p.y<b.y};
  CH={T:{trong,cua:V(400,1.8,.3)},down(p){if($('nguoi').hidden&&trong(p))vaoNha()}}}
function vaoNha(ngay){if(busy||st!=='pho')return;const vao1=()=>{nhacPho(false);$('chon').hidden=$('ten').hidden=$('nguoi').hidden=$('pho').hidden=true;leave();st='list';backdrop();list();$('list').hidden=false};if(ngay===1){vao1();return}
  audio();ac?.resume();busy=true;say('');ghost();$('pho').hidden=true;PHO.nhuong();S.goc(.8);S.vai(.8);buzz(10);look('phovao');wait(.75,()=>{fade(vao1,daVe?0:['Về tới nhà rồi',tenNha(),v2('Cửa mở sẵn đấy. Vào dọn nhà đón Tết thôi.','Cửa mở sẵn đó. Vô dọn nhà đón Tết thôi.')],daVe?0:1500);daVe=true})}
// ---- đặt tên nhà: tấm biển trong khung gõ chữ và tấm biển ngoài phố đổi cùng lúc
function hoiTen(){const o=$('oten');say('');ghost();$('pho').hidden=true;$('ten').hidden=false;o.value=nhaMoi?'':gonTen(sv.ten);const L=$('goiy');L.innerHTML='';for(const n of TEN_NHA[VUNG.v]){const b=document.createElement('button');b.type='button';b.textContent=n;b.onclick=()=>{o.value=n;thuTen();S.go(74,.4)};L.append(b)}thuTen();khungPho(false)}
function thuTen(){const n=gonTen($('oten').value);PHO.vietTen('Nhà '+(n||'Mình'));$('goiy').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===n));const cu=nhaMoi&&n&&timLuot(n);$('tren').textContent=cu?'Chơi tiếp nhà '+gonTen(cu.ten):'Treo biển';$('huy').hidden=!nhaMoi}
// tên đã có người chơi trên máy này thì vào tiếp lượt đó, không tạo lượt mới đè lên
const timLuot=n=>[sv,...dsKhac()].find(q=>q.ten&&cungTen(q.ten,n));
function treoBien(){let n=gonTen($('oten').value);if(nhaMoi){nhaMoi=false;const cu=n&&timLuot(n);if(!n){n='Mình';for(let i=2;timLuot(n);i++)n='Mình '+i}$('oten').blur();$('ten').hidden=true;audio();fade(()=>{if(cu!==sv)doiLuot(cu||{...moi(),mien:VUNG.v,ten:n});else veMien();if(!cu)DL.gui('chon_mien');raPho();PHO.vietTen(tenNha());S.xong()});return}
  // sửa tên nhà đang chơi: trùng tên người khác thì thêm số cho khỏi lẫn
  n=n||'Mình';if(dsKhac().some(q=>cungTen(q.ten,n))){const g=n.slice(0,13).trim();for(let i=2;dsKhac().some(q=>cungTen(q.ten,n));i++)n=g+' '+i}sv.ten=n;store.set();$('oten').blur();$('ten').hidden=true;$('pho').hidden=false;ghiTen();PHO.vietTen(tenNha());khungPho(false);audio();S.xong();for(let i=0;i<10;i++)spark(V(400+(i-4.5)*.42,5.1,1.9))}
$('oten').oninput=thuTen;$('ten').onsubmit=e=>e.preventDefault();
// gọi thẳng từ nút, không qua gửi biểu mẫu: khung xem trước chặn gửi biểu mẫu. Gõ Enter cũng đi qua nút này
$('tren').onclick=e=>{e.preventDefault();treoBien()};
$('pvao').onclick=()=>vaoNha();$('huy').onclick=$('chonlui').onclick=()=>{if(busy)return;nhaMoi=false;$('oten').blur();$('ten').hidden=$('chon').hidden=true;veMien();raPho();if(dsKhac().length)hienNguoi()};$('pdoi').onclick=()=>{if(!busy)hoiTen()};$('rapho').onclick=()=>{if(!busy)fade(raPho)};
document.querySelectorAll('#mien2 button').forEach(b=>b.onclick=()=>{if(!busy)chonMien(b.dataset.v)});
