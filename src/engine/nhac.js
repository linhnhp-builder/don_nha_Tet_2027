// ================= nhạc ngoài phố: mở game hoặc ra phố thì có nhạc, bước vào nhà thì nhỏ dần rồi tắt
// File nhạc: src/web/nhac-pho.mp3. Bản web bắt đầu tải ngay trong lúc màn chờ đang chạy, bản một file thì gói sẵn bên trong.
// Nhạc phát chung đường với tiếng động trong game, không dùng thẻ <audio>, vì khung xem trước hay chặn thẻ đó.
// Trình duyệt thường chỉ cho phát tiếng sau cú chạm đầu tiên, nên chạm vào đâu trên màn hình là nhạc lên.
const NHAC_TO=.85;let baiNhac=null,loaNhac=null,loaTo=null,muonNhac=false,tuGiay=0,batDau=0,tep=null,dangTai=false,lanTai=0;
async function layTep(){if(NHAC_PHO.startsWith('data:')){const s=atob(NHAC_PHO.split(',')[1]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer}const r=await fetch(NHAC_PHO);if(!r.ok)throw Error(r.status);return r.arrayBuffer()}
// giải nén sẵn trước khi có cú chạm, ở 32 kHz cho đỡ tốn bộ nhớ điện thoại. Máy nào không chịu thì nhờ bộ tiếng của game
async function giaiNhac(u){const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,giai=q=>new Promise((ok,loi)=>{const h=q.decodeAudioData(u.slice(0),ok,loi);h?.catch?.(loi);setTimeout(()=>loi(Error('giải nén lâu quá')),15000)});
 for(const hz of[32000,44100])try{return await giai(new O(2,1,hz))}catch{}if(ac)return giai(ac);throw Error('máy không giải nén được nhạc')}
// mạng chập chờn thì thử lại: 2, 4, 8 giây rồi thôi. Sau đó mỗi cú chạm là một lần thử nữa
async function taiNhac(){if(MAN||baiNhac||dangTai)return;dangTai=true;try{tep||=await layTep();baiNhac=await giaiNhac(tep);tep=null;phatNhac()}catch(e){console.warn('Chưa mở được nhạc ngoài phố:',e);if(++lanTai<4)setTimeout(taiNhac,1000*2**lanTai)}dangTai=false}
addEventListener('online',taiNhac);
function phatNhac(){if(!baiNhac||!muonNhac||!ac)return;if(ac.state!=='running'){ac.resume().then(()=>{if(ac.state==='running')phatNhac()},()=>{});return}
 const t=ac.currentTime;if(!loaNhac){loaNhac=ac.createBufferSource();loaNhac.buffer=baiNhac;loaNhac.loop=true;loaTo=ac.createGain();loaTo.gain.value=0;loaNhac.connect(loaTo);loaTo.connect(out0);loaNhac.start(t,tuGiay);batDau=t-tuGiay}
 loaTo.gain.cancelScheduledValues(t);loaTo.gain.setTargetAtTime(NHAC_TO,t,.35)}
function nhacPho(co){muonNhac=co;if(co){phatNhac();return}if(!loaNhac)return;const t=ac.currentTime,n=loaNhac;loaNhac=null;tuGiay=(t-batDau)%baiNhac.duration;loaTo.gain.cancelScheduledValues(t);loaTo.gain.setTargetAtTime(0,t,.25);n.stop(t+1.5)}
// Đời iPhone cũ: gạt nút im lặng là mất luôn tiếng game. Phát kèm một tiếng lặng bằng thẻ <audio> thì máy coi là đang nghe nhạc và cho ra tiếng.
// Đời mới có navigator.audioSession lo việc này rồi, xem audio() trong core.js.
let tiengLang=null;const LANG=()=>{const n=8000,b=new Uint8Array(44+n).fill(128),d=new DataView(b.buffer),c=(i,s)=>{for(let k=0;k<s.length;k++)b[i+k]=s.charCodeAt(k)};c(0,'RIFF');d.setUint32(4,36+n,true);c(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);c(36,'data');d.setUint32(40,n,true);return URL.createObjectURL(new Blob([b],{type:'audio/wav'}))};
function moLoaCu(){if(navigator.audioSession||!('ontouchend'in document)||!/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent))return;try{if(!tiengLang){tiengLang=new Audio(LANG());tiengLang.loop=true;tiengLang.setAttribute('playsinline','')}if(tiengLang.paused)tiengLang.play().catch(()=>{})}catch{}}
// Cú chạm nào cũng mở lại tiếng nếu máy đang ngắt (lần đầu vào, có cuộc gọi, chuyển qua app khác rồi quay lại), kể cả chạm vào nút
for(const n of['pointerup','touchend','click','keydown'])addEventListener(n,()=>{if(MAN)return;audio();if(!ac)return;if(ac.state!=='running')ac.resume().catch(()=>{});moLoaCu();if(!muonNhac)return;if(!baiNhac)taiNhac();else if(!loaNhac)phatNhac()},{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(tiengLang)document.hidden?tiengLang.pause():tiengLang.play().catch(()=>{})});
// máy nào cho tự phát thì lên nhạc ngay lúc mở: thử bằng một tiếng lặng, được thì mới mở
async function thuTuPhat(){if(MAN||ac)return;try{const a=new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');await Promise.race([a.play(),new Promise((_,k)=>setTimeout(k,1500))]);if(!muonNhac)return;audio();phatNhac()}catch{}}
