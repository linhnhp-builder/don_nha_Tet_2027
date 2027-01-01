// ================= chơi theo tên: mỗi tên nhà là một lượt riêng, nhiều người chơi chung một máy không lẫn nhau
// Lượt đang chơi vẫn nằm ở 'don-nha' như trước. Lượt của những người khác nằm ở 'don-nha-khac', là một danh sách.
const KHAC='don-nha-khac',cungTen=(a,b)=>gonTen(a).toLowerCase()===gonTen(b).toLowerCase();
function dsKhac(){let L=[];try{L=JSON.parse(localStorage.getItem(KHAC))||[]}catch{}return Array.isArray(L)?L.filter(q=>q&&q.done&&q.ten&&!cungTen(q.ten,sv.ten)):[]}
const ghiKhac=L=>{try{localStorage.setItem(KHAC,JSON.stringify(L.slice(0,60)))}catch{}};
let nhaMoi=false; // đang đặt tên cho người mới, chưa tính là đổi lượt
const coChoi=s=>Object.keys(s.done).length+Object.keys(s.buoc||{}).length>0;
// đổi sang lượt khác: cất lượt đang chơi vào danh sách rồi mới mở lượt kia
function doiLuot(x){const L=dsKhac().filter(q=>!cungTen(q.ten,x.ten));if(sv.ten&&!cungTen(sv.ten,x.ten))L.unshift(sv);ghiKhac(L);sv={...moi(),...x};store.set();VUNG.v=sv.mien==='bac'?'bac':'nam';document.body.dataset.mien=VUNG.v;const n=DAY.find(d=>!sv.done[d.id]&&!conKhoa(d));chang=n?n.gd:'truoc';list()}
function hienNguoi(){if(busy)return;say('');ghost();$('pho').hidden=true;$('ten').hidden=true;$('nguoi').hidden=false;const ol=$('dsnguoi');ol.innerHTML='';
 for(const s of [...(sv.ten?[sv]:[]),...dsKhac()]){const li=document.createElement('li'),a=document.createElement('button'),b=document.createElement('button'),n=DAY.filter(d=>s.done[d.id]).length,ten='Nhà '+gonTen(s.ten);a.className='tiep';a.innerHTML='<b></b><small></small>';a.children[0].textContent=ten;a.children[1].textContent=(s.mien==='bac'?'Tết Bắc':'Tết Nam')+' · '+(n?`xong ${n}/${DAY.length} việc`:'chưa làm việc nào');a.setAttribute('aria-label',`Chơi tiếp ${ten}, ${a.children[1].textContent}`);a.onclick=()=>vaoLuot(s);
  b.className='lai';b.textContent='Chơi lại';b.hidden=!coChoi(s);b.setAttribute('aria-label','Chơi lại từ đầu: '+ten);b.onclick=()=>{if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='Xoá hết?';setTimeout(()=>{b.dataset.s='';b.textContent='Chơi lại'},2600);return}vaoLuot({...moi(),mien:s.mien,ten:s.ten})};li.append(a,b);ol.append(li)}}
function vaoLuot(s){if(busy)return;audio();ac?.resume();S.go(74,.5);$('nguoi').hidden=true;if(s===sv){$('pho').hidden=false;ghiTen();moiVe();return}fade(()=>{doiLuot(s);raPho()})}
$('pnguoi').onclick=()=>hienNguoi();$('nguoimoi').onclick=()=>{if(busy)return;$('nguoi').hidden=true;nhaMoi=true;hoiTen()};
