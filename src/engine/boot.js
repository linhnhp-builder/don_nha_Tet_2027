// ---- ngón tay
let pid=null;const E=e=>({x:e.clientX,y:e.clientY,t:e.pointerType==='touch'});
function down(e){if(e.target!==ren?.domElement||pid!==null||busy)return;pid=e.pointerId;idle=0;$('hint').classList.toggle('mo',e.pointerType==='touch');if(ac&&ac.state!=='running')ac.resume();const p=E(e);if(!MAN){const v=document.createElement('span');v.className='cham';v.style.left=p.x+'px';v.style.top=p.y+'px';v.onanimationend=()=>v.remove();document.body.append(v)}if(st==='dan'||st==='het')tapKey(p);else CH?.down?.(p)}
addEventListener('pointerdown',e=>{if(e.target===ren?.domElement)e.preventDefault();down(e)},{passive:false});
addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;idle=0;const L=e.getCoalescedEvents?.();for(const q of L?.length?L:[e])CH?.move?.(E(q))});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==pid)return;pid=null;$('hint').classList.remove('mo');CH?.up?.(E(e))});
for(const n of['touchstart','touchmove'])$('c').addEventListener(n,e=>e.preventDefault(),{passive:false});for(const n of['gesturestart','contextmenu'])addEventListener(n,e=>{if(e.target===$('c'))e.preventDefault()});
addEventListener('keydown',e=>{if(st==='dan'&&(e.code==='Space'||e.code==='Enter')&&!e.repeat&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();tapKey(scr(V(40+kx(want().m),2.4,2.4)))}});
addEventListener('resize',()=>{if(!$('chon').hidden)veChon();if(!busy&&document.body.classList.contains('ready'))st==='list'?backdrop():st==='pho'&&khungPho()});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();if(document.hidden){pid=null;CH?.up?.()}});
// ---- mỗi khung hình
function tick(dt){clock+=dt;idle+=dt;for(let i=tws.length-1;i>=0;i--){const w=tws[i];if(!w||clock<w.t0)continue;const e=Math.min(1,(clock-w.t0)/w.d);w.f(e);if(e>=1){const k=tws.indexOf(w);if(k>=0)tws.splice(k,1);w.done?.()}}sqTick();lateTick();if(ev.length){const n=now(),d=ev.filter(q=>q[0]<=n);if(d.length){ev=ev.filter(q=>q[0]>n);d.forEach(q=>q[1]())}}
 scrV*=Math.exp(-dt*8);if(scr0){scr0.gain.setTargetAtTime(pid!==null?Math.min(.17,scrV*.14):0,ac.currentTime,.03);scrF.frequency.setTargetAtTime(scrHz+scrV*400,ac.currentTime,.05)}
 if(st==='dan'||st==='het'){if(W.parlor.visible)pianoTick(dt,clock)}else CH?.tick?.(dt,clock);ghTick(dt);bitTick(dt);TET.tick(dt,clock);PHO.chay(dt,clock);camera(dt)}
// Độ nét: vẽ gần đủ số điểm ảnh thật của màn hình. Máy yếu thì hạ từng nấc, không bao giờ xuống dưới 1.75 (dưới mức đó là mờ).
const DAY_DU=Math.min(devicePixelRatio||1,LOW?2.6:2),SAN=Math.min(DAY_DU,1.75),NAC=[...new Set([DAY_DU,Math.max(SAN,Math.min(DAY_DU,2.1)),SAN])];
let last=0,fr=0,nac=0,t60=0,n60=0,cho=0;try{nac=Math.min(NAC.length-1,+sessionStorage.getItem('net')||0)}catch{}
const cap=()=>{const p=NAC[nac],a=innerWidth*innerHeight*p*p;return a>4.2e6?p*Math.sqrt(4.2e6/a):p};
function paint(){const s=ren.shadowMap;if(tws.length||CH?.live||shadowDirty>0||pid!==null){if(!LOW||fr%2===0||shadowDirty>0)s.needsUpdate=true;if(shadowDirty>0)shadowDirty--}ren.render(scene,cam)}
// màn 120 Hz vẫn chỉ vẽ 60 hình mỗi giây, máy đỡ nóng và đỡ tốn pin
let due60=0;function raf(ms){requestAnimationFrame(raf);if(ms<due60-3)return;due60=Math.max(ms,due60)+1000/60;if(due60-ms>34)due60=ms+1000/60;fr++;if(st==='list'&&!busy&&fr%4)return;const d=(ms-last)/1000||0,dt=Math.min(.05,d);last=ms;tick(dt);if(!lost)paint();if(st==='list'||st==='pho'||busy){cho=0;return}cho+=d;if(cho<2.5||d>.3)return;t60+=d;if(++n60<90)return;const tb=t60/n60;t60=n60=0;if(tb>.036&&nac<NAC.length-1){nac++;cho=0;try{sessionStorage.setItem('net',nac)}catch{}ren.setPixelRatio(cap());size()}}
function size(){ren.setPixelRatio(cap());const v=$('c').getBoundingClientRect();VW=Math.max(200,v.width||innerWidth);VH=Math.max(200,v.height||innerHeight);ren.setSize(VW,VH,false);shadowDirty=2}
let lost=false;
async function boot(){const n0=DAY.find(d=>!sv.done[d.id]);if(n0)chang=n0.gd;list();$('chon').hidden=!!sv.mien;veChon();$('veil').classList.remove('on');try{ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!MAN})}catch{$('list').hidden=false;$('chon').hidden=true;$('sub').hidden=false;$('sub').textContent='Máy này chưa bật đồ hoạ 3D nên game không chạy được.';document.querySelectorAll('#rows button,#tiep,#nutdan').forEach(b=>b.disabled=true);return}
 $('c').addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});$('c').addEventListener('webglcontextrestored',()=>location.reload());
 ren.setPixelRatio(cap());ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.type=T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.04;size();addEventListener('resize',size);window.visualViewport?.addEventListener('resize',size);
 await Promise.all([...[600,700,800].map(w=>document.fonts.load(w+' 40px Phudu','Dọn nhà đón Tết')),document.fonts.load("500 40px 'Be Vietnam Pro'",'Dọn nhà đón Tết Chạp')]).catch(()=>{});await new Promise(r=>setTimeout(r,60));if(st!=='list')return;W.build(ren);raPho();if(sv.mien&&!sv.ten)hoiTen();khungPho();camera(0);document.body.classList.add('ready');if(!MAN)requestAnimationFrame(raf)}
$('snd').onclick=()=>{mute=!mute;if(out0)out0.gain.value=mute?0:.9;$('snd').setAttribute('aria-pressed',mute);$('snd').textContent=mute?'Bật tiếng':'Tắt tiếng'};
document.querySelectorAll('#mien button,#chon button').forEach(b=>b.onclick=()=>{if(!busy)chonMien(b.dataset.v)});
$('back').onclick=()=>{if(!busy)home()};nutXoa.onclick=()=>{const b=nutXoa;if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='Chạm lần nữa để xoá hết';setTimeout(()=>{b.dataset.s='';b.textContent='Chơi lại từ đầu'},2600);return}b.dataset.s='';b.textContent='Chơi lại từ đầu';sv={...moi(),mien:VUNG.v,ten:sv.ten};store.set();chang='truoc';backdrop();list()};
if(MAN||window.__OFF)window.G={step(s,dt=1/60){for(let i=0;i<s/dt-1e-6;i++){man+=dt;fr++;tick(dt)}},draw(){shadowDirty=2;paint()},get st(){return st},get CH(){return CH},get P(){return P},get busy(){return busy},sv:()=>sv,due,want,now,scr:v=>{const q=scr(v);return[q.x,q.y]},kx,O,W,RM,V,go,home,eve,toPiano,unit,info:()=>ren.info,audio,S,get hint(){return hint},LV,boxOf,late,DAY,NHAC,VUNG,chonMien,TET,PK,SHOT,finish,ngam,PHO,raPho,vaoNha,tenNha,denPhong,coXem,get rig(){return rig},vao,idx:id=>DAY.findIndex(d=>d.id===id)};
// chơi được khi mất mạng, sau lần mở đầu tiên
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
