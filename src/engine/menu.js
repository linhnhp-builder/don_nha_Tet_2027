// ================= tờ giấy việc nhà: ba chặng, hai miền
let chang='truoc';
// ảnh thẻ của từng việc, chụp sẵn bằng scripts/anh-the.mjs
const anhViec=id=>THE[VUNG.v]?.[id]||'';
const nutXoa=document.createElement('button');nutXoa.id='reset';nutXoa.textContent='Chơi lại từ đầu';
// nhiều người chơi chung một máy: lối nhỏ ở cuối danh sách. Máy mới có một tên thì hỏi luôn miền và tên của người mới
const nutThem=document.createElement('button');nutThem.id='themnguoi';nutThem.onclick=()=>{if(busy)return;audio();const nhieu=dsKhac().length>0;$('list').hidden=true;fade(()=>{raPho();if(nhieu){busy=false;hienNguoi();busy=true}else{nhaMoi=true;hoiMien()}})};
// tranh cành đào, cành mai cho màn chọn miền
function veCanh(c,bac){const p=Math.min(3,devicePixelRatio||1),b=c.getBoundingClientRect(),w=b.width||360,h=b.height||260;c.width=w*p;c.height=h*p;const x=c.getContext('2d'),r=TX.rng(bac?19:27),K=[];x.scale(p,p);x.lineCap='round';x.strokeStyle=bac?'#5b2b34':'#6b4020';
  const nhanh=(X,Y,a,L,d,lv)=>{const n=9;for(let i=0;i<n;i++){const t=i/n;x.lineWidth=d*(1-t*.62);const X2=X+Math.cos(a)*L/n,Y2=Y+Math.sin(a)*L/n;if(Y2>h*.6&&X2<w*.7)return;x.beginPath();x.moveTo(X,Y);x.lineTo(X2,Y2);x.stroke();X=X2;Y=Y2;a+=(r()-.5)*.3;if(lv&&i>1&&r()<.5)nhanh(X,Y,a+(r()>.5?.8:-.8)*(.6+r()*.5),L*.46,d*.44,lv-1);if(lv<2&&r()<.62)K.push([X,Y])}K.push([X,Y])};
  const S0=Math.min(w,h*1.5);nhanh(w+6,h*.12,Math.PI*.9,S0*.86,S0*.034,2);nhanh(w+6,h*.5,Math.PI*1.06,S0*.42,S0*.02,2);
  for(const[X,Y]of K)if((Y<h*.6||X>w*.66)&&r()<.72)TET.hoa(x,X+(r()-.5)*12,Y+(r()-.5)*12,S0*(.022+r()*r()*.05),bac,r()*6)}
function veChon(){document.querySelectorAll('#mien canvas').forEach((c,i)=>TET.hoa(c.getContext('2d'),36,38,33,!i));if(!$('chon').hidden)document.querySelectorAll('#chon canvas').forEach((c,i)=>veCanh(c,!i))}
const vao=i=>{if(DAY[i].id==='giao-thua'&&!sv.done['giao-thua']&&conSot().length){nhacSot();return}chang=DAY[i].gd;DAY[i].viec?go(i):eve()};
// việc trước Tết chưa làm (không tính việc còn khoá): bấm đón giao thừa thì nhắc trước, không chặn. Đón rồi thì thôi nhắc
const conSot=()=>DAY.map((d,i)=>i).filter(i=>DAY[i].gd==='truoc'&&!sv.done[DAY[i].id]&&!conKhoa(DAY[i]));
function nhacSot(){const L=conSot(),di=i=>{$('sot').hidden=true;vao(i)},ol=$('dssot');ol.innerHTML='';
 $('sotnoi').textContent=`Còn ${L.length} việc trước giao thừa. `+(L.some(i=>DAY[i].id==='quet-nha')?'Mùng Một kiêng quét nhà, làm luôn cho kịp nha.':'Làm nốt rồi đón năm mới cho trọn nha.');
 for(const i of L){const li=document.createElement('li'),b=document.createElement('button'),m=document.createElement('img'),s=document.createElement('span');m.alt='';m.draggable=false;m.src=anhViec(DAY[i].id);s.textContent=tx(DAY[i].n);b.append(m,s);b.onclick=mo(()=>di(i));li.append(b);ol.append(li)}
 $('sotlam').textContent='Làm trước: '+tx(DAY[L[0]].n);$('sotlam').onclick=mo(()=>di(L[0]));$('sotdon').onclick=mo(()=>{$('sot').hidden=true;chang='trong';eve()});$('sot').hidden=false;ol.scrollTop=0}
$('sot').onclick=e=>{if(e.target===$('sot'))$('sot').hidden=true};
// việc mới mở khi người thân về. Mười bảy việc đầu không bao giờ khoá
const conKhoa=d=>!!d.mo&&!sv.done[d.mo]&&!sv.done[d.id];
const mo=f=>()=>{if(busy)return;audio();ac?.resume();f()};
// hỏi miền trước, rồi mới hỏi tên. Người mới chơi chung máy cũng được hỏi, chưa đụng tới lượt của người đang chơi
function hoiMien(){say('');ghost();$('pho').hidden=$('ten').hidden=$('nguoi').hidden=true;$('chonlui').hidden=!nhaMoi;$('loimoi').textContent=nhaMoi?'':loiRu();$('chon').hidden=false;veChon()}
const veMien=()=>{VUNG.v=sv.mien==='bac'?'bac':'nam';document.body.dataset.mien=VUNG.v};
function chonMien(v){const hoi=!$('chon').hidden,lam=()=>{VUNG.v=v;if(!nhaMoi){const khac=sv.mien!==v;sv.mien=v;store.set();if(khac)DL.gui('chon_mien')}document.body.dataset.mien=v;$('chon').hidden=true;if(ren&&document.body.classList.contains('ready'))st==='pho'?raPho():backdrop();list();if(hoi)hoiTen()};
  // phố của miền này chưa dựng thì máy mất một lúc: che lại và báo cho người chơi biết
  if(st==='pho'&&!PHO.CO[v])fade(lam,['Chờ xíu nha',v==='bac'?'Tết Bắc':'Tết Nam',v==='bac'?'Đang bày cành đào ra phố':'Đang bày chậu mai ra hẻm']);else lam()}
function list(){
  document.body.dataset.mien=VUNG.v;
  const nx=DAY.findIndex(d=>!sv.done[d.id]&&!conKhoa(d));
  document.querySelectorAll('#mien button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===VUNG.v));
  const tab=$('tabs');tab.innerHTML='';
  for(const[k,n]of GD){const L=DAY.filter(d=>d.gd===k),b=document.createElement('button');b.setAttribute('role','tab');b.setAttribute('aria-selected',k===chang);b.innerHTML='<span></span><small></small>';b.children[0].textContent=n;b.children[1].textContent=`${L.filter(d=>sv.done[d.id]).length}/${L.length}`;b.onclick=()=>{chang=k;list();$('rows').scrollTop=0};tab.append(b)}
  const ol=$('rows');ol.innerHTML='';let k=0;
  DAY.forEach((d,i)=>{if(d.gd!==chang)return;const dn=!!sv.done[d.id],li=document.createElement('li'),b=document.createElement('button');li.style.setProperty('--k',k++);b.className=dn?'xong':i===nx?'toi':'';b.dataset.id=d.id;b.innerHTML='<img alt="" draggable="false"><i></i><span></span>';const[im,ng,ten]=b.children,a=anhViec(d.id);if(a)im.src=a;ng.textContent=d.mo?'Tất niên':d.d[0]==='M'?'Mùng '+d.d.slice(1):d.d==='Đêm'?'Đêm 29':d.d+' Chạp';ten.textContent=tx(d.n);b.setAttribute('aria-label',`${tx(d.ngay)}: ${tx(d.n)}${dn?', đã xong':''}`);if(conKhoa(d)){b.className='khoa';b.disabled=true;const s=document.createElement('small');s.textContent=d.khoa;ten.append(s);b.setAttribute('aria-label',`${tx(d.n)}: chưa mở. ${d.khoa}`)}else if(!dn&&sv.buoc[d.id]){const s=document.createElement('small');s.textContent='Đang làm dở';ten.append(s)}else if(!dn&&d.mo){const s=document.createElement('small');s.textContent='Mới mở';ten.append(s)}else if(!dn&&d.id==='giao-thua'&&conSot().length){const s=document.createElement('small');s.textContent=`Còn ${conSot().length} việc chưa dọn`;ten.append(s)}b.onclick=mo(()=>vao(i));li.append(b);ol.append(li)});
  {const li=document.createElement('li');li.className='het';li.style.setProperty('--k',k);if(Object.keys(sv.done).length)li.append(nutXoa);nutThem.textContent=dsKhac().length?'Đổi người chơi':'Thêm người chơi khác';li.append(nutThem);ol.append(li)}
  const t=$('tiep');t.hidden=nx<0;if(nx>=0){t.textContent=(Object.keys(sv.done).length?'Làm tiếp: ':'Bắt đầu: ')+tx(DAY[nx].n);t.onclick=mo(()=>vao(nx))}else{t.hidden=false;t.textContent='Làm thiệp hết Tết';t.onclick=mo(()=>{$('list').hidden=true;moThiep('het')})}
  $('nutdan').onclick=mo(()=>{$('list').hidden=true;$('back').hidden=false;const n=NHAC.findIndex((_,i)=>!sv.dan[i]);toPiano(n<0?0:n)});
}
function leave(){$('mung').innerHTML='';ghiBuoc();thoai();pid=null;showMarks(null);ghost();btn('');say('');late.length=0;ev=[];tws.length=0;if(P){P.L.forEach(q=>q.pr&&q.pr.o.parent?.remove(q.pr.o));P=null}bits.splice(0).forEach(q=>scene.remove(q));orb.visible=false;trail.forEach(q=>q.visible=false);orbL.color.set('#ffc46b');orbL.distance=3.6;CH?.leave?.();CH=null}
const phongCua=d=>Array.isArray(d.phong)?tx(d.phong):d.phong;
function go(i){$('list').hidden=true;$('back').hidden=false;const d=DAY[i];DL.bd(d);fade(()=>{leave();cur=i;D=d;pi=0;viecMoi='';st='viec';CH=CHORE[d.viec]();light(phongCua(d));camera(0);try{ren.compile(scene,cam)}catch{}wait(.45,()=>CH?.begin())},[tx(d.ngay),tx(d.n),tx(d.l),anhViec(d.id)],1350)}
function home(){fade(()=>{leave();cur=-1;st='list';backdrop();list();$('list').hidden=false;$('back').hidden=true})}
// bìa: phòng khách với cây của miền đang chọn, đứng giữa nhà cho dễ thấy
function backdrop(){living(true);light(denPhong());sangTho(mucTho());const o=LV.o.mai;o.position.set(.25,0,1.7);o.rotation.y=.4;o.userData.tree.userData.bloom(1);for(const id of IDS){if(id==='mai'||id==='tham')continue;if(id==='dan'){LV.o.dan.visible=false;continue}const q=LV.o[id];q.visible=Math.hypot(q.position.x-.25,q.position.z-1.7)>1.5&&q.position.z<2}const ng=innerWidth>innerHeight||innerWidth>=760,x=innerHeight<=520?162.1:157.6;SHOT.biangang[0][0]=SHOT.biangang[1][0]=x;look(ng?'biangang':innerWidth>=600?'biavua':'bia',true)}
