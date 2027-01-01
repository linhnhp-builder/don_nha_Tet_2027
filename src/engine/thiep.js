// ================= khoe nhà và rủ bạn: tấm thiệp có ảnh mặt tiền nhà mình, nút gửi, link mời
// Tên nhà nằm sau dấu # trong link, nên máy chủ và bộ đo lường không nhận được. Người mở link đọc xong thì xoá khỏi thanh địa chỉ.
const TW=1080,TH=1350;
let nguoiRu='';try{const m=/[#&]nha=([^&]*)/.exec(location.hash);if(m){nguoiRu=gonTen(decodeURIComponent(m[1]));history.replaceState(history.state,'',location.pathname+location.search)}}catch{}
const loiRu=()=>nguoiRu?`Nhà ${nguoiRu} rủ bạn dọn nhà đón Tết`:'';
const linkMoi=()=>{const n=gonTen(sv.ten);return LINK_GAME+'?'+NGUON_GUI+(n&&!cungTen(n,'Mình')?'#nha='+encodeURIComponent(n):'')};
const baoGui=kieu=>{try{if(typeof DL!=='undefined')DL.gui('bam_gui',{kieu})}catch{}};
async function chepLink(){const l=linkMoi();try{await navigator.clipboard.writeText(l);return true}catch{}
 // khung của Zalo và máy cũ hay chặn cách trên: chép qua một ô chữ ẩn
 const o=document.createElement('textarea');o.value=l;o.readOnly=true;o.style.cssText='position:fixed;left:0;top:0;opacity:0;font-size:16px;user-select:text;-webkit-user-select:text';document.body.append(o);o.select();o.setSelectionRange(0,l.length);let r=false;try{r=document.execCommand('copy')}catch{}o.remove();return r}
// ---- rủ bạn ngoài góc phố: chỉ gửi link
let noiHen=0;const noiPho=s=>{say(s);clearTimeout(noiHen);noiHen=setTimeout(()=>{if(hint===s)say('')},4200)};
async function ruBan(){if(busy)return;baoGui('link');if(navigator.share)try{await navigator.share({title:'Dọn nhà đón Tết',text:'Qua dọn nhà đón Tết với mình nè!',url:linkMoi()});return}catch(e){if(e.name==='AbortError')return}
 noiPho(await chepLink()?'Đã chép link. Dán vào Zalo gửi bạn bè nha.':'Máy không cho chép. Bấm dấu ba chấm ở góc trên để gửi link.')}
$('pru').onclick=ruBan;
// ---- thiệp: chụp góc phố thật của người chơi, rồi vẽ khung và chữ lên
let thKieu='',thCau=0,thAnh=null,thTep=null;
function chupNha(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;ren.setScissorTest(false);ren.setPixelRatio(1);ren.setSize(w,h,false);VW=w;VH=h;look('thiep',true);camera(0);ren.shadowMap.needsUpdate=true;ren.render(scene,cam);c.getContext('2d').drawImage(ren.domElement,0,0,w,h);size();return c}
// chữ tự nhỏ lại cho vừa bề ngang
function chuVua(x,L,cx,y,kieu,co,rong){do x.font=kieu.replace('CO',co);while(Math.max(...L.map(t=>x.measureText(t).width))>rong&&(co-=2)>20);L.forEach((t,i)=>x.fillText(t,cx,y+(i-(L.length-1)/2)*co*1.12))}
const cauChuc=()=>{const C=LOI_CHUC[thKieu][VUNG.v];return C[thCau%C.length]},cauLien=()=>cauChuc().replace('|',' ');
function veThiep(){const c=document.createElement('canvas'),x=c.getContext('2d'),bac=VUNG.bac,cuoi=thKieu==='het';c.width=TW;c.height=TH;
 x.fillStyle='#fbf3df';x.fillRect(0,0,TW,TH);x.strokeStyle='#a5281c';x.lineWidth=10;x.strokeRect(25,25,TW-50,TH-50);x.strokeStyle='#e0b04e';x.lineWidth=4;x.strokeRect(41,41,TW-82,TH-82);
 x.drawImage(thAnh,70,70,940,820);x.strokeStyle='#8e3f22';x.lineWidth=8;x.strokeRect(70,70,940,820);
 const r=TX.rng(bac?5:9);for(const[X,Y,n]of[[70,890,9],[1010,890,9],[1010,70,7]])for(let i=0;i<n;i++)TET.hoa(x,X+(r()-.5)*150,Y+(r()-.5)*96,20+r()*24,bac,r()*6);
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#a5281c';chuVua(x,cauChuc().split('|'),TW/2,1058,'800 COpx Phudu',82,860);
 const n=DAY.filter(d=>sv.done[d.id]&&(cuoi||d.gd==='truoc')).length;x.fillStyle='#4a1f10';chuVua(x,[n?`${tenNha()} đã dọn xong ${n} việc ${cuoi?'mùa Tết':'đón Tết'} Đinh Mùi`:`${tenNha()} đón Tết Đinh Mùi`],TW/2,1196,"500 COpx 'Be Vietnam Pro'",33,860);
 x.fillStyle='#7a5a3c';x.font="500 27px 'Be Vietnam Pro'";x.fillText('Chơi cùng tại '+LINK_GAME.replace(/^https:\/\/|\/$/g,''),TW/2,1252);
 // ảnh dạng chữ để nhấn giữ là lưu được, tệp thì để sẵn cho bảng chia sẻ: máy chỉ cho mở bảng đó ngay trong cú chạm
 const u=c.toDataURL('image/jpeg',.9);$('thanh').src=u;$('thanh').alt='Thiệp: '+cauLien();const b=atob(u.split(',')[1]),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);thTep=new File([a],'thiep-don-nha-don-tet.jpg',{type:'image/jpeg'})}
const guiDuocAnh=()=>{try{return!!navigator.canShare?.({files:[thTep]})}catch{return false}};
function nutThiep(duoc){const cham=matchMedia('(pointer:coarse)').matches;$('thgui').textContent=duoc?'Gửi thiệp':'Chép link mời';$('thgui').dataset.k=duoc?'anh':'link';$('thnoi').textContent=duoc?'':cham?'Nhấn giữ tấm thiệp để lưu ảnh, rồi gửi kèm link.':'Lưu ảnh về máy, rồi gửi kèm link.';$('thluu').hidden=duoc||cham;$('thluu').href=$('thanh').src}
function moThiep(kieu){if(busy)return;thKieu=kieu;thCau=0;const dem=kieu==='giao-thua';fade(()=>{$('back').hidden=true;raPho();$('pho').hidden=true;if(dem){PHO.dat({ten:tenNha(),toi:true,mon:monPho()});light('pho-toi')}for(const o of PHO.CO[VUNG.v].di)o.m.visible=false;thAnh=chupNha(940,820);for(const o of PHO.CO[VUNG.v].di)o.m.visible=true;khungPho();veThiep();nutThiep(guiDuocAnh());$('thiep').hidden=false},['Cười lên nào',tenNha(),'Đang chụp ảnh làm thiệp'],900)}
$('thdoi').onclick=()=>{thCau++;S.giay(.7);veThiep();nutThiep($('thgui').dataset.k==='anh')};
$('thgui').onclick=async()=>{if($('thgui').dataset.k==='anh'){baoGui('thiep');try{await navigator.share({files:[thTep],text:cauLien()+' '+linkMoi()});return}catch(e){if(e.name==='AbortError')return;nutThiep(false);return}}
 baoGui('link-thiep');$('thnoi').textContent=await chepLink()?'Đã chép link. Dán vào Zalo gửi kèm tấm thiệp nha.':'Máy không cho chép. Bấm dấu ba chấm ở góc trên để gửi link.'};
$('thdong').onclick=()=>{if(busy)return;const n=DAY.findIndex(d=>!sv.done[d.id]&&!conKhoa(d));if(n>=0)chang=DAY[n].gd;vaoNha(1);$('thiep').hidden=true};
