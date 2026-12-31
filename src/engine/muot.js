// ================= chạy mượt trên điện thoại: bộ tô nhẹ, nhịp vẽ đều, tự chọn độ nét vừa sức máy
// Máy cảm ứng dùng bộ tô nhẹ hơn. Bóng đổ lấy 9 điểm thay cho 25, mép vẫn mềm. Đồ nhám thì ánh phản chiếu gần như
// trùng với ánh hắt chung nên dùng lại, khỏi tính lần nữa.
if(LOW){const K=T.ShaderChunk;
 K.shadowmap_pars_fragment=K.shadowmap_pars_fragment.replace(/(#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \))[\s\S]*?(#elif defined\( SHADOWMAP_TYPE_VSM \))/,`$1
 vec2 tx=1./shadowMapSize,q=shadowCoord.xy*shadowMapSize,c=floor(q)+.5,d=q-c,w0=.5*(.5-d)*(.5-d),w2=.5*(.5+d)*(.5+d),w1=1.-w0-w2;c*=tx;float z=shadowCoord.z;
 #define BONG(X,Y) texture2DCompare(shadowMap,c+vec2(X,Y)*tx,z)
 shadow=w0.y*(w0.x*BONG(-1.,-1.)+w1.x*BONG(0.,-1.)+w2.x*BONG(1.,-1.))+w1.y*(w0.x*BONG(-1.,0.)+w1.x*BONG(0.,0.)+w2.x*BONG(1.,0.))+w2.y*(w0.x*BONG(-1.,1.)+w1.x*BONG(0.,1.)+w2.x*BONG(1.,1.));
 $2`);
 K.lights_fragment_maps=K.lights_fragment_maps.replace('radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );','if(material.roughness>.74)radiance+=iblIrradiance*RECIPROCAL_PI;else radiance+=getIBLRadiance(geometryViewDir,geometryNormal,material.roughness);')
  .replace('iblIrradiance += getIBLIrradiance( geometryNormal );','iblIrradiance+=getLightProbeIrradiance(lightProbe,geometryNormal)*envMapIntensity;');
 K.lights_fragment_begin=K.lights_fragment_begin.replace('irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );','')}
const hatDen=LOW&&new T.LightProbe;if(hatDen)scene.add(hatDen);
function hatMoi(e){if(hatDen&&e?.userData.sh)hatDen.sh.copy(e.userData.sh)}

// Độ nét: vẽ gần đủ số điểm ảnh thật của màn hình. Máy yếu thì hạ từng nấc, không bao giờ xuống dưới 1.75 (dưới mức đó là mờ).
const DAY_DU=Math.min(devicePixelRatio||1,LOW?2.6:2),SAN=Math.min(DAY_DU,1.75),NAC=[...new Set([DAY_DU,Math.max(SAN,Math.min(DAY_DU,2.1)),SAN])];
let nac=0,daDo=false;try{const n=sessionStorage.getItem('net');if(n!==null){nac=Math.min(NAC.length-1,+n||0);daDo=true}}catch{}
const cap=()=>{const p=NAC[nac],a=innerWidth*innerHeight*p*p;return a>4.2e6?p*Math.sqrt(4.2e6/a):p};
const nhoNac=()=>{try{sessionStorage.setItem('net',nac)}catch{}};
// lúc mở game, sau tấm màn: vẽ thử vài khung góc phố rồi chọn luôn nấc vừa sức, khỏi để người chơi chịu giật mới hạ
function doMay(){if(daDo||NAC.length<2)return;daDo=true;const gl=ren.getContext(),px=new Uint8Array(4),ve=()=>{const t=performance.now();ren.render(scene,cam);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-t};ve();let b=ve();for(let i=0;i<4&&b<90;i++)b=Math.min(b,ve());const p=NAC[nac];while(nac<NAC.length-1&&b*(NAC[nac]/p)**2>11)nac++;nhoNac();size()}

// Nhịp vẽ: tối đa khoảng 60 hình mỗi giây và các khung cách đều nhau. Màn 90 Hz thành 45, 120 Hz thành 60, 144 Hz thành 72.
let vs=16.7,rL=0,nua=false,giu=false,truoc=0,cho=0,tong=0,dem=0,biet=false;const DM=[];
const BUOC=()=>nua?1000/30:1000/60,LECH=3.5,tuNhien=()=>Math.ceil((BUOC()-LECH)/vs)*vs;
function nhipMan(ms){const d=ms-rL;rL=ms;if(d<2||d>400)return;DM.push(d);if(DM.length<(biet?50:24))return;DM.sort((a,b)=>a-b);vs=Math.min(17,DM[DM.length/5|0]);biet=true;DM.length=0}
// Khung hình chậm hơn nhịp màn thì hạ một nấc nét. Hạ mà không nhanh hơn thì không phải tại độ nét: trả nấc cũ.
// Vẫn không kịp thì giữ đều 30 hình mỗi giây, đều tay hơn là lúc nhanh lúc chậm. Sang phòng khác thì thử lại 60.
function xetNhip(tb){const n=tuNhien(),cham=tb>n*1.2,t=truoc;truoc=0;
 if(!cham)return 0;
 if(t&&tb>t*.93){nac--;giu=true;return 1}
 if(!giu&&nac<NAC.length-1){truoc=tb;nac++;return 1}
 if(!nua&&tb>n*1.3)nua=true;return 0}
function doNhip(d){if(!biet||st==='list'||busy){cho=tong=dem=0;return}cho+=d;if(cho<.4||d>.4)return;tong+=d*1000;if(++dem<36)return;const tb=tong/dem;tong=dem=0;if(xetNhip(tb)){cho=0;nhoNac();size()}}
function nhipMoi(){nua=giu=false;truoc=cho=tong=dem=0}

// Bảng đo: chạm năm lần liền vào tên game (ngoài phố hoặc ở danh sách việc) để hiện hoặc tắt
let bang=null,bT=0,bN=0,bM=0,cT=0,cN=0;
document.querySelectorAll('#pho h1,#list h1').forEach(h=>{h.style.pointerEvents='auto';h.addEventListener('click',e=>{cN=e.timeStamp-cT<600?cN+1:1;cT=e.timeStamp;if(cN<5)return;cN=0;if(bang){bang.remove();bang=null;return}bang=document.createElement('div');bang.id='do';bang.style.cssText="position:fixed;left:8px;bottom:calc(8px + env(safe-area-inset-bottom));z-index:9;padding:5px 9px;border-radius:9px;background:#201510;color:#ffe3a1;font:500 13px/1.3 'Be Vietnam Pro',sans-serif;pointer-events:none";bang.textContent='Đang đo';document.body.append(bang);bT=bN=bM=0})});
function doBang(d){if(!bang)return;bT+=d;bN++;bM=Math.max(bM,d);if(bT<1)return;bang.textContent=Math.round(bN/bT)+' hình/giây · khung lâu nhất '+Math.round(bM*1000)+' ms · nét '+NAC[nac].toFixed(2)+(nua?' · giữ 30':'')+' · màn '+Math.round(1000/vs)+' Hz';bT=bN=bM=0}

// Đèn điểm tắt rồi mà còn trong cảnh thì máy vẫn tính cho từng điểm ảnh. Chỉ bật khi phòng đó có dùng.
const denDiem=(den,lua)=>{W.lamp.visible=!!den;orbL.visible=!!lua};
// Danh sách việc che gần hết màn: chỉ vẽ phần nhà còn thấy phía trên (hoặc bên trái khi xoay ngang)
let dsTu=0;function catKhung(){let r=null;if(st==='list'&&!busy&&!$('list').hidden){dsTu||=clock;if(clock-dsTu>1.2){const b=document.querySelector('.giay').getBoundingClientRect(),t=30;if(b.width>VW-2&&b.bottom>VH-2)r=[0,VH-Math.min(VH,b.top+t),VW,Math.min(VH,b.top+t)];else if(b.top<2&&b.right>VW-2&&b.bottom>VH-2)r=[0,0,Math.min(VW,b.left+t),VH]}}else dsTu=0;ren.setScissorTest(!!r);if(r)ren.setScissor(...r)}
