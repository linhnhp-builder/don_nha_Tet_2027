// ---- ngón tay
let pid=null;const E=e=>({x:e.clientX,y:e.clientY,t:e.pointerType==='touch'});
function down(e){if(e.target!==ren?.domElement||pid!==null||busy)return;pid=e.pointerId;idle=0;$('hint').classList.toggle('mo',e.pointerType==='touch');if(ac&&ac.state!=='running')ac.resume();const p=E(e);if(st==='dan'||st==='het')tapKey(p);else CH?.down?.(p)}
addEventListener('pointerdown',e=>{if(e.target===ren?.domElement)e.preventDefault();down(e)},{passive:false});
addEventListener('pointermove',e=>{if(e.pointerId!==pid)return;idle=0;const L=e.getCoalescedEvents?.();for(const q of L?.length?L:[e])CH?.move?.(E(q))});
for(const n of['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId!==pid)return;pid=null;$('hint').classList.remove('mo');CH?.up?.(E(e))});
for(const n of['touchstart','touchmove'])$('c').addEventListener(n,e=>e.preventDefault(),{passive:false});for(const n of['gesturestart','contextmenu'])addEventListener(n,e=>{if(e.target===$('c'))e.preventDefault()});
addEventListener('keydown',e=>{if(st==='dan'&&(e.code==='Space'||e.code==='Enter')&&!e.repeat&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();tapKey(scr(V(40+kx(want().m),2.4,2.4)))}});
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();if(document.hidden){pid=null;CH?.up?.()}});
// ---- mỗi khung hình
function tick(dt){clock+=dt;idle+=dt;for(let i=tws.length-1;i>=0;i--){const w=tws[i];if(!w||clock<w.t0)continue;const e=Math.min(1,(clock-w.t0)/w.d);w.f(e);if(e>=1){const k=tws.indexOf(w);if(k>=0)tws.splice(k,1);w.done?.()}}sqTick();lateTick();if(ev.length){const n=now(),d=ev.filter(q=>q[0]<=n);if(d.length){ev=ev.filter(q=>q[0]>n);d.forEach(q=>q[1]())}}
 scrV*=Math.exp(-dt*8);if(scr0){scr0.gain.setTargetAtTime(pid!==null?Math.min(.17,scrV*.14):0,ac.currentTime,.03);scrF.frequency.setTargetAtTime(scrHz+scrV*400,ac.currentTime,.05)}
 if(st==='dan'||st==='het'){if(W.parlor.visible)pianoTick(dt,clock)}else CH?.tick?.(dt,clock);ghTick(dt);bitTick(dt);camera(dt)}
let last=0,slow=0,pr=1,fr=0;const cap=()=>Math.min(devicePixelRatio||1,LOW?1.6:1.75);
function paint(){const s=ren.shadowMap;if(tws.length||CH?.live||shadowDirty>0||pid!==null){if(!LOW||fr%2===0||shadowDirty>0)s.needsUpdate=true;if(shadowDirty>0)shadowDirty--}ren.render(scene,cam)}
// màn 120 Hz vẫn chỉ vẽ 60 hình mỗi giây, máy đỡ nóng và đỡ tốn pin
let due60=0;function raf(ms){requestAnimationFrame(raf);if(ms<due60-3)return;due60=Math.max(ms,due60)+1000/60;if(due60-ms>34)due60=ms+1000/60;fr++;if(st==='list'&&!busy&&fr%4)return;const d=(ms-last)/1000||0,dt=Math.min(.05,d);last=ms;tick(dt);if(!lost)paint();if(st==='list'||busy)return;if(d>.027&&d<.4)slow++;else slow=Math.max(0,slow-.5);if(slow>24&&pr>.9){slow=0;pr=Math.max(.9,pr-.25);ren.setPixelRatio(pr);size()}}
function size(){const v=$('c').getBoundingClientRect();VW=Math.max(200,v.width||innerWidth);VH=Math.max(200,v.height||innerHeight);ren.setSize(VW,VH,false);shadowDirty=2}
let lost=false;
async function boot(){list();$('veil').classList.remove('on');try{ren=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:!!MAN})}catch{$('sub').textContent='Máy này chưa bật đồ hoạ 3D nên game không chạy được.';$('rows').querySelectorAll('button').forEach(b=>b.disabled=true);return}
 $('c').addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});$('c').addEventListener('webglcontextrestored',()=>location.reload());
 pr=cap();ren.setPixelRatio(pr);ren.shadowMap.enabled=true;ren.shadowMap.autoUpdate=false;ren.shadowMap.type=LOW?T.PCFShadowMap:T.PCFSoftShadowMap;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.04;size();addEventListener('resize',size);window.visualViewport?.addEventListener('resize',size);
 await Promise.all([600,700,800].map(w=>document.fonts.load(w+' 40px Phudu','Dọn nhà đón Tết'))).catch(()=>{});await new Promise(r=>setTimeout(r,60));if(st!=='list')return;W.build(ren);backdrop();camera(0);document.body.classList.add('ready');if(!MAN)requestAnimationFrame(raf)}
$('snd').onclick=()=>{mute=!mute;if(out0)out0.gain.value=mute?0:.9;$('snd').setAttribute('aria-pressed',mute);$('snd').textContent=mute?'Bật tiếng':'Tắt tiếng'};
$('boqua').onclick=()=>{if(!busy&&st==='dan')ngam()};$('back').onclick=()=>{if(!busy)home()};$('reset').onclick=()=>{const b=$('reset');if(b.dataset.s!=='1'){b.dataset.s='1';b.textContent='Chạm lần nữa để xoá hết';setTimeout(()=>{b.dataset.s='';b.textContent='Dọn lại từ đầu'},2600);return}b.dataset.s='';b.textContent='Dọn lại từ đầu';sv={done:{},song:[],room:{}};store.set();backdrop();list()};
if(MAN||window.__OFF)window.G={step(s,dt=1/60){for(let i=0;i<s/dt-1e-6;i++){man+=dt;fr++;tick(dt)}},draw(){shadowDirty=2;paint()},get st(){return st},get CH(){return CH},get P(){return P},get busy(){return busy},sv:()=>sv,due,want,now,scr:v=>{const q=scr(v);return[q.x,q.y]},kx,O,W,RM,V,go,home,eve,toPiano,unit,info:()=>ren.info,audio,S,get hint(){return hint},LV,boxOf,late,DAY,finish,TET,SHOT,denPhong,get rig(){return rig}};
// chơi được khi mất mạng, sau lần mở đầu tiên
if('serviceWorker'in navigator&&/^https?:$/.test(location.protocol)&&!/claude/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
boot();
