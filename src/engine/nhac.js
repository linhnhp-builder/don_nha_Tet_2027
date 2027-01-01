// ================= nhạc ngoài phố: mở game hoặc ra phố thì có nhạc, bước vào nhà thì nhỏ dần rồi tắt
// File nhạc: src/web/nhac-pho.mp3. Bản web tải riêng sau khi game đã chạy, bản một file thì gói sẵn bên trong.
// Nhạc phát chung đường với tiếng động trong game, không dùng thẻ <audio>, vì khung xem trước hay chặn thẻ đó.
// Trình duyệt thường chỉ cho phát tiếng sau cú chạm đầu tiên, nên chạm vào đâu trên màn hình là nhạc lên.
const NHAC_TO=.85;let baiNhac=null,loaNhac=null,loaTo=null,muonNhac=false,tuGiay=0,batDau=0;
async function taiNhac(){if(MAN||baiNhac)return;try{let u;if(NHAC_PHO.startsWith('data:')){const s=atob(NHAC_PHO.split(',')[1]);u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);u=u.buffer}else{const r=await fetch(NHAC_PHO);if(!r.ok)throw Error(r.status);u=await r.arrayBuffer()}
  // giải nén sẵn trước khi có cú chạm, ở 32 kHz cho đỡ tốn bộ nhớ điện thoại
  const O=window.OfflineAudioContext||window.webkitOfflineAudioContext,giai=hz=>{const b=u.slice(0);return new Promise((ok,loi)=>{const q=new O(2,1,hz).decodeAudioData(b,ok,loi);q?.catch?.(loi)})};try{baiNhac=await giai(32000)}catch{baiNhac=await giai(44100)}
  phatNhac()}catch(e){console.warn('Không mở được nhạc ngoài phố:',e)}}
function phatNhac(){if(!baiNhac||!muonNhac||!ac)return;if(ac.state!=='running'){ac.resume().then(()=>{if(ac.state==='running')phatNhac()},()=>{});return}
 const t=ac.currentTime;if(!loaNhac){loaNhac=ac.createBufferSource();loaNhac.buffer=baiNhac;loaNhac.loop=true;loaTo=ac.createGain();loaTo.gain.value=0;loaNhac.connect(loaTo);loaTo.connect(out0);loaNhac.start(t,tuGiay);batDau=t-tuGiay}
 loaTo.gain.cancelScheduledValues(t);loaTo.gain.setTargetAtTime(NHAC_TO,t,.35)}
function nhacPho(co){muonNhac=co;if(co){phatNhac();return}if(!loaNhac)return;const t=ac.currentTime,n=loaNhac;loaNhac=null;tuGiay=(t-batDau)%baiNhac.duration;loaTo.gain.cancelScheduledValues(t);loaTo.gain.setTargetAtTime(0,t,.25);n.stop(t+1.5)}
// cú chạm đầu tiên mở tiếng
for(const n of['pointerup','touchend','click','keydown'])addEventListener(n,()=>{if(!muonNhac||loaNhac)return;audio();if(ac&&ac.state!=='running')ac.resume();phatNhac()},{passive:true});
// máy nào cho tự phát thì lên nhạc ngay lúc mở: thử bằng một tiếng lặng, được thì mới mở
async function thuTuPhat(){if(MAN||ac)return;try{const a=new Audio('data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=');await Promise.race([a.play(),new Promise((_,k)=>setTimeout(k,1500))]);if(!muonNhac)return;audio();phatNhac()}catch{}}
