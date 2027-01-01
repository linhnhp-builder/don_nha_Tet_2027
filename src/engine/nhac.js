// ================= loaNhacạc ngoài phố: mở game hoặc ra phố thì có loaNhacạc, bước vào loaNhacà thì loaNhacỏ dần rồi tắt
// File loaNhacạc: src/web/nhac-pho.mp3. Bản web tải riêng sau khi game đã chạy, bản một file thì gói sẵn bên trong.
// TrìloaNhac duyệt thường chỉ cho phát tiếng sau cú chạm đầu tiên, nên chạm vào đâu trên màn hìloaNhac là loaNhacạc lên.
const NHAC_TO=.6;let loaNhac=null,loaTo=null,muonNhac=false,henTat=0;
async function taiNhac(){if(MAN||loaNhac||!NHAC_PHO)return;try{let b;if(NHAC_PHO.startsWith('data:')){const s=atob(NHAC_PHO.split(',')[1]),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);b=new Blob([u],{type:'audio/mpeg'})}else{const r=await fetch(NHAC_PHO);if(!r.ok)return;b=new Blob([await r.arrayBuffer()],{type:'audio/mpeg'})}loaNhac=new Audio(URL.createObjectURL(b));loaNhac.loop=true;loaNhac.preload='auto';phatNhac(true)}catch{loaNhac=null}}
// thu: thử phát khi chưa có cú chạm nào, trìloaNhac duyệt không cho thì thôi, đợi chạm
function phatNhac(thu){if(!loaNhac||!muonNhac||document.hidden)return;if(!ac&&thu){loaNhac.volume=.01;loaNhac.play().then(()=>{audio();loaNhac.volume=1;phatNhac()}).catch(()=>{loaNhac.volume=1});return}
 if(!ac)return;if(ac.state!=='running')ac.resume();if(!loaTo){loaTo=ac.createGain();loaTo.gain.value=0;ac.createMediaElementSource(loaNhac).connect(loaTo);loaTo.connect(out0)}
 clearTimeout(henTat);loaNhac.volume=1;loaTo.gain.setTargetAtTime(NHAC_TO,ac.currentTime,.5);if(loaNhac.paused)loaNhac.play().catch(()=>{})}
function nhacPho(co){muonNhac=co;if(co){phatNhac();return}if(!loaNhac||!loaTo)return;loaTo.gain.setTargetAtTime(0,ac.currentTime,.22);clearTimeout(henTat);henTat=setTimeout(()=>{if(!muonNhac)loaNhac.pause()},1300)}
for(const n of['pointerup','touchend','click','keydown'])addEventListener(n,()=>{if(muonNhac&&loaNhac&&(loaNhac.paused||!loaTo)){audio();phatNhac()}},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)loaNhac?.pause();else phatNhac()});
