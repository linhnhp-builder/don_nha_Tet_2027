// ================= lời mẹ gọi: khung chữ nhỏ ở mép trên, có mặt mẹ
// thoai({ten, chu, giu: số giây}) là câu nói thường, tự ẩn. Gọi thoai() để cất.
// thoai({ten, chu, chon:[[chữ trên nút, việc làm khi bấm],...]}) là câu hỏi: đứng chờ tới khi người chơi trả lời.
function veMe(x){const b=VUNG.bac;x.fillStyle=b?'#f6d3c8':'#cfe9df';x.fillRect(0,0,160,160);x.fillStyle='#2a1a16';x.beginPath();x.arc(80,36,24,0,7);x.fill();x.beginPath();x.ellipse(80,84,55,56,0,0,7);x.fill();x.fillStyle=b?'#9c3f52':'#3f7f86';x.beginPath();x.ellipse(80,172,62,40,0,0,7);x.fill();x.fillStyle='#f0bb8c';x.beginPath();x.ellipse(80,92,43,46,0,0,7);x.fill();x.fillStyle='#2a1a16';x.beginPath();x.moveTo(36,86);x.quadraticCurveTo(42,42,84,44);x.quadraticCurveTo(64,58,36,86);x.moveTo(124,86);x.quadraticCurveTo(118,42,76,44);x.quadraticCurveTo(98,56,124,86);x.fill();
 x.fillStyle='rgba(232,110,84,.5)';for(const s of[-1,1]){x.beginPath();x.ellipse(80+s*27,106,9,6,0,0,7);x.fill()}x.fillStyle='#2a1a14';for(const s of[-1,1]){x.beginPath();x.ellipse(80+s*17,92,4.5,6.5,0,0,7);x.fill()}x.fillStyle='#a8382a';x.beginPath();x.arc(80,106,12,.1,Math.PI-.1);x.closePath();x.fill()}
let thoaiSo=0;
function thoai(o){const e=$('thoai'),so=++thoaiSo,L=$('tchon');e.hidden=true;L.innerHTML='';if(!o)return;
 veMe(e.querySelector('canvas').getContext('2d'));$('tten').textContent=o.ten;$('tchu').textContent=o.chu;
 for(const[chu,f]of o.chon||[]){const b=document.createElement('button');b.type='button';b.textContent=chu;b.onclick=()=>{if(so!==thoaiSo)return;S.go(72,.5);buzz(8);thoai();f()};L.append(b)}
 void e.offsetWidth;e.hidden=false;S.noi(3);if(!o.chon)wait(o.giu||3.2,()=>{if(so===thoaiSo)thoai()})}
// chạm ra ngoài lúc mẹ đang chờ trả lời: khung rung nhẹ để nhắc
const rungThoai=()=>{buzz(10);$('thoai').animate?.([0,-7,7,-4,0].map(x=>({translate:x+'px 0'})),{duration:320})};
