// Góc phố ngày Tết, có nhà mình ở giữa. Mỗi miền một con phố, dựng khi mở lần đầu rồi giữ lại.
// Đồ trong phố tô màu thẳng vào đỉnh lưới và gom theo chất liệu, nên cả phố đông mà máy chỉ vẽ vài chục lượt.
const PHO=(()=>{
const T=THREE,{std,tex,nhe,mesh}=W,{V,room}=RM,{hoa,chu,giay}=TET,rng=TX.rng,TAU=Math.PI*2,mem=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const B=(w,h,d,hs=1)=>new T.BoxGeometry(w,h,d,1,hs,1),C=(a,b,h,n=10,mo=false)=>new T.CylinderGeometry(a,b,h,n,1,mo),S=(r,a=12,b=9)=>new T.SphereGeometry(r,a,b),ICO=(r,n=1)=>new T.IcosahedronGeometry(r,n),P=(w,h,a=1,b=1)=>new T.PlaneGeometry(w,h,a,b),vong=(R,r,a=5,b=18)=>new T.TorusGeometry(R,r,a,b),tien=(p,n=12)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);
const ONG=(L,r,n=10,k=4)=>new T.TubeGeometry(new T.CatmullRomCurve3(L.map(q=>V(...q))),n,r,k);

// ---- gom khối: thêm bao nhiêu món cũng ra một lưới. Màu nằm ở đỉnh, chân đồ sẫm hơn, càng xa càng lẫn vào trời.
class Khoi{
 constructor(suong){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];this.m=new T.Matrix4;this.s=suong&&new T.Color(suong)}
 // dời gốc toạ độ trong lúc dựng một cụm
 o(p,ry,s,f){const g=this.m;this.m=g.clone().multiply(new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(0,ry,0)),V(s,s,s)));f();this.m=g}
 // o.uv: ô trên tờ tranh chung · o.tam: tâm tán lá để mặt lá đón sáng tròn trịa · o.ao: 0 là không sẫm chân
 them(g,mau,p=[0,0,0],r=[0,0,0],s=1,o={}){
  const M=this.m.clone().multiply(new T.Matrix4().compose(V(...p),new T.Quaternion().setFromEuler(new T.Euler(...r)),Array.isArray(s)?V(...s):V(s,s,s))),NM=new T.Matrix3().getNormalMatrix(M),a=g.attributes,b=this.p.length/3,v=V(0,0,0),n=V(0,0,0),c=new T.Color,fm=typeof mau==='function'?mau:null,c0=fm?null:new T.Color(mau),t=o.tam&&V(...o.tam).applyMatrix4(this.m);
  for(let i=0;i<a.position.count;i++){v.fromBufferAttribute(a.position,i);c.copy(fm?fm(v,i):c0);n.fromBufferAttribute(a.normal,i).applyMatrix3(NM).normalize();v.applyMatrix4(M);if(t)n.copy(v).sub(t).normalize();
   this.p.push(v.x,v.y,v.z);this.n.push(n.x,n.y,n.z);
   if(o.uv){const[e,f,h,k]=o.uv;this.u.push(e+(h-e)*a.uv.getX(i),f+(k-f)*a.uv.getY(i))}
   else{const X=Math.abs(n.x),Y=Math.abs(n.y),Z=Math.abs(n.z);Y>X&&Y>Z?this.u.push(v.x*.2,v.z*.2):X>Z?this.u.push(v.z*.2,v.y*.2):this.u.push(v.x*.2,v.y*.2)}
   if(o.ao!==0)c.multiplyScalar(.7+.3*mem(-.1,1.1,v.y));if(this.s)c.lerp(this.s,.72*mem(4,34,-v.z));this.c.push(c.r,c.g,c.b)}
  if(g.index)for(let i=0;i<g.index.count;i++)this.i.push(b+g.index.getX(i));else for(let i=0;i<a.position.count;i++)this.i.push(b+i);g.dispose();return this}
 xong(m,to,bong=true,nhan=true){const g=new T.BufferGeometry;for(const[k,L,n]of[['position',this.p,3],['normal',this.n,3],['color',this.c,3],['uv',this.u,2]])g.setAttribute(k,new T.Float32BufferAttribute(L,n));g.setIndex(this.i);const q=mesh(g,m,null,{to,c:bong?1:0});q.receiveShadow=nhan;q.raycast=()=>{};return q}}

const cum=(L,p,ry,s,f)=>{const g=L.map(k=>k.m);L[0].o(p,ry,s,()=>{for(const k of L)k.m=L[0].m;f()});L.forEach((k,i)=>k.m=g[i])};

// ---- tờ tranh chung: biển hiệu, mái ngói, cửa chớp, lan can, tán lá, chùm hoa
class To{constructor(w=2048,h=2048){[this.cv,this.x]=TX.cv(w,h);this.w=w;this.h=h;this.X=this.Y=this.H=0;this.k={}}
 ve(k,w,h,f){if(this.k[k])return this.k[k];if(this.X+w+6>this.w){this.X=0;this.Y+=this.H+6;this.H=0}const X=this.X+3,Y=this.Y+3,x=this.x;if(Y+h>this.h)throw Error('tờ tranh phố hết chỗ: '+k);this.X+=w+6;this.H=Math.max(this.H,h);x.save();x.beginPath();x.rect(X,Y,w,h);x.clip();x.translate(X,Y);x.textAlign='center';x.textBaseline='middle';f(x,w,h);x.restore();return this.k[k]=[(X+.5)/this.w,1-(Y+h-.5)/this.h,(X+w-.5)/this.w,1-(Y+.5)/this.h]}}
// tấm phẳng chia ô, mỗi ô lặp lại trọn một hình trên tờ tranh
const oVuong=(w,h,nx,ny)=>{const g=P(w,h,nx,ny).toNonIndexed(),u=g.attributes.uv;for(let i=0;i<u.count;i+=6){const L=[0,1,2,3,4,5].map(k=>[u.getX(i+k)*nx,u.getY(i+k)*ny]),a=Math.floor(Math.min(...L.map(q=>q[0]))+.01),b=Math.floor(Math.min(...L.map(q=>q[1]))+.01);L.forEach((q,k)=>u.setXY(i+k,q[0]-a,q[1]-b))}return g};

// hạt vữa nhẹ, nhân lên mọi màu tường và gỗ
const hat=()=>{const n=512,[c,x]=TX.cv(n),r=rng(61);x.fillStyle='#f6f4f0';x.fillRect(0,0,n,n);for(let i=0;i<90;i++){const R=20+r()*90,X=r()*n,Y=r()*n,k=r()>.45?'150,140,126':'255,255,255';for(const a of[-n,0,n])for(const b of[-n,0,n]){const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,R);g.addColorStop(0,`rgba(${k},.2)`);g.addColorStop(1,`rgba(${k},0)`);x.fillStyle=g;x.fillRect(X+a-R,Y+b-R,2*R,2*R)}}for(let i=0;i<5200;i++){x.fillStyle=r()>.5?'rgba(255,255,255,.22)':'rgba(60,44,30,.13)';x.fillRect(r()*n,r()*n,1.6,1.6)}return c};
const nhuaDuong=()=>{const n=512,[c,x]=TX.cv(n),r=rng(12);x.fillStyle='#fff';x.fillRect(0,0,n,n);for(let i=0;i<60;i++){const R=30+r()*110,X=r()*n,Y=r()*n;for(const a of[-n,0,n])for(const b of[-n,0,n]){const g=x.createRadialGradient(X+a,Y+b,0,X+a,Y+b,R);g.addColorStop(0,`rgba(${r()>.5?'120,116,120':'255,250,240'},.16)`);g.addColorStop(1,'rgba(120,116,120,0)');x.fillStyle=g;x.fillRect(X+a-R,Y+b-R,2*R,2*R)}}for(let i=0;i<9000;i++){x.fillStyle=r()>.5?'rgba(255,255,255,.2)':'rgba(30,26,30,.2)';const s=1+r()*1.6;x.fillRect(r()*n,r()*n,s,s)}return c};
const M={};
const chatLieu=()=>{if(M.tho)return;const h=nhe(tex(hat(),{rep:[1,1]}));M.tho=std({vertexColors:true,map:h,roughness:.93,side:T.DoubleSide});M.nhan=std({vertexColors:true,roughness:.42,side:T.DoubleSide});M.den=std({vertexColors:true,emissive:'#ff4a18',emissiveIntensity:.35,roughness:.65});M.cua=new T.MeshBasicMaterial({vertexColors:true,toneMapped:false})};

// ================= các hình trên tờ tranh
const VANG='#f3c95f',DO='#b3231b';
const HINH={
 ngoi:(x,w,h,r)=>{x.fillStyle='#7d3a26';x.fillRect(0,0,w,h);const n=6,m=6,a=w/n,b=h/m;for(let j=-1;j<=m;j++)for(let i=-1;i<=n;i++){const X=i*a+(j%2?a/2:0),Y=j*b,k=r();x.fillStyle=['#b4593a','#a64c30','#c06a46','#96432b','#ad5f45'][k*5|0];x.beginPath();x.moveTo(X,Y);x.lineTo(X+a,Y);x.lineTo(X+a,Y+b*.75);x.quadraticCurveTo(X+a*.5,Y+b*1.5,X,Y+b*.75);x.fill();x.strokeStyle='rgba(60,20,10,.55)';x.lineWidth=2.4;x.stroke();x.fillStyle='rgba(255,214,170,.16)';x.fillRect(X+a*.18,Y+b*.3,a*.2,b*.5)}},
 chop:(x,w,h)=>{x.fillStyle='#dcdcd8';x.fillRect(0,0,w,h);for(const s of[0,1]){const X=s*w/2;x.fillStyle='#fff';x.fillRect(X+3,3,w/2-6,h-6);x.fillStyle='#bdbdb8';x.fillRect(X+11,12,w/2-22,h-24);for(let y=14;y<h-16;y+=9){x.fillStyle='#f6f6f2';x.fillRect(X+12,y,w/2-24,5);x.fillStyle='#8d8d88';x.fillRect(X+12,y+5,w/2-24,2)}x.fillStyle='#fff';x.fillRect(X+10,h*.5-5,w/2-20,10)}x.fillStyle='rgba(40,40,40,.6)';x.fillRect(w/2-1.5,0,3,h)},
 kinh:(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#7f9fa8');g.addColorStop(.5,'#47626e');g.addColorStop(1,'#2f4550');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='rgba(255,238,210,.5)';x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(w*.4,h*.4,w*.12,h);x.lineTo(0,h);x.fill();x.beginPath();x.moveTo(w,0);x.quadraticCurveTo(w*.6,h*.4,w*.88,h);x.lineTo(w,h);x.fill();x.fillStyle='#f3efe4';for(const q of[0,w/2-4,w-8])x.fillRect(q,0,8,h);for(const q of[0,h*.32,h-8])x.fillRect(0,q,w,8)},
 lancan:(x,w,h)=>{x.strokeStyle='#fff';x.lineCap='round';x.lineWidth=8;x.beginPath();x.moveTo(0,5);x.lineTo(w,5);x.moveTo(0,h-5);x.lineTo(w,h-5);x.stroke();x.lineWidth=5;const n=6,a=w/n;for(let i=0;i<n;i++){const X=i*a+a/2;x.beginPath();x.moveTo(X-a/2,5);x.lineTo(X-a/2,h-5);x.moveTo(X,5);x.bezierCurveTo(X-a*.62,h*.4,X+a*.62,h*.6,X,h-5);x.moveTo(X,5);x.bezierCurveTo(X+a*.62,h*.4,X-a*.62,h*.6,X,h-5);x.stroke();x.beginPath();x.arc(X,h/2,6,0,7);x.stroke()}x.beginPath();x.moveTo(w-2,5);x.lineTo(w-2,h-5);x.stroke()},
 cuon:(x,w,h)=>{x.fillStyle='#c9ccca';x.fillRect(0,0,w,h);for(let y=0;y<h;y+=10){x.fillStyle='#e9ebe8';x.fillRect(0,y,w,5);x.fillStyle='#8b908e';x.fillRect(0,y+8,w,2)}},
 bat:(x,w,h)=>{for(let i=0;i<8;i++){x.fillStyle=i%2?'#fff':'#bbb';x.fillStyle=i%2?'#fbf4e4':'#ffffff';if(!(i%2))x.fillStyle='#8a8a8a';x.fillRect(i*w/8,0,w/8+1,h)}},
 tan:(x,w,h,r)=>{for(let i=0;i<120;i++){const a=r()*TAU,R=Math.sqrt(r())*w*.42,X=w/2+Math.cos(a)*R,Y=h/2+Math.sin(a)*R;x.save();x.translate(X,Y);x.rotate(r()*7);const g=120+r()*120|0;x.fillStyle=`rgb(${g-14},${g+14},${g-34})`;x.beginPath();x.ellipse(0,0,w*.075,w*.034,0,0,7);x.fill();x.strokeStyle='rgba(60,70,50,.45)';x.lineWidth=1.4;x.beginPath();x.moveTo(-w*.07,0);x.lineTo(w*.07,0);x.stroke();x.restore()}},
 hoagiay:(x,w,h,r)=>{for(let i=0;i<34;i++){const a=r()*TAU,R=Math.sqrt(r())*w*.42;x.save();x.translate(w/2+Math.cos(a)*R,h/2+Math.sin(a)*R);x.rotate(r()*7);x.fillStyle='#4f7d3a';x.beginPath();x.ellipse(0,0,w*.08,w*.04,0,0,7);x.fill();x.restore()}for(let i=0;i<110;i++){const a=r()*TAU,R=Math.sqrt(r())*w*.42;x.save();x.translate(w/2+Math.cos(a)*R,h/2+Math.sin(a)*R);x.rotate(r()*7);x.fillStyle=['#d92f86','#ee4f9e','#b81f6e','#f679b6'][r()*4|0];for(let k=0;k<3;k++){x.rotate(TAU/3);x.beginPath();x.ellipse(0,-w*.032,w*.026,w*.036,0,0,7);x.fill()}x.fillStyle='#fff3c8';x.beginPath();x.arc(0,0,w*.009,0,7);x.fill();x.restore()}},
 chum:(x,w,h,r,bac)=>{x.strokeStyle=bac?'#6a3b36':'#74502c';x.lineCap='round';for(let i=0;i<6;i++){x.lineWidth=5-i*.4;x.beginPath();x.moveTo(w/2,h*.98);x.quadraticCurveTo(w*(.3+r()*.4),h*.6,w*(.1+r()*.8),h*(.06+r()*.4));x.stroke()}for(let i=0;i<30;i++){const a=r()*TAU,R=Math.sqrt(r())*w*.38;if(r()<.35){x.save();x.translate(w/2+Math.cos(a)*R,h*.46+Math.sin(a)*R);x.rotate(r()*7);x.fillStyle=bac?'#8fae4c':'#a8b84a';x.beginPath();x.ellipse(0,0,w*.05,w*.018,0,0,7);x.fill();x.restore()}hoa(x,w/2+Math.cos(a)*R,h*.46+Math.sin(a)*R,w*(.055+r()*.05),bac,r()*7)}},
 co:(x,w,h)=>{x.fillStyle='#d3261d';x.fillRect(0,0,w,h);x.fillStyle='#ffd93b';x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,R=(i%2?.118:.31)*h;x.lineTo(w/2+Math.cos(a)*R,h/2+Math.sin(a)*R)}x.fill()},
 trong:(x,w,h)=>{const q=x.createLinearGradient(0,0,0,h);q.addColorStop(0,'#5a2c16');q.addColorStop(.5,'#a65c28');q.addColorStop(1,'#d88f45');x.fillStyle=q;x.fillRect(0,0,w,h);const g=x.createRadialGradient(w/2,h*.36,4,w/2,h*.36,w*.62);g.addColorStop(0,'rgba(255,226,150,.95)');g.addColorStop(1,'rgba(255,190,90,0)');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#4a1d0e';x.fillRect(w*.16,h*.5,w*.68,h*.035);x.fillRect(w*.22,h*.53,w*.05,h*.3);x.fillRect(w*.73,h*.53,w*.05,h*.3);x.fillStyle='#7b2416';x.fillRect(w*.22,h*.56,w*.56,h*.09);x.fillStyle=VANG;for(const k of[.3,.5,.7]){x.beginPath();x.arc(w*k,h*.605,w*.03,0,7);x.fill()}x.fillStyle='#8a2a1a';x.fillRect(w*.33,h*.25,w*.34,h*.17);x.fillStyle=VANG;chu(x,'Phúc',w/2,h*.34,w*.2,w*.3);x.fillStyle='#d8301c';for(const k of[.26,.74]){x.fillRect(w*k-3,h*.4,6,h*.1);x.fillStyle='#ffdf7a';x.beginPath();x.ellipse(w*k,h*.385,5,9,0,0,7);x.fill();x.fillStyle='#d8301c'}x.fillStyle='rgba(120,52,20,.55)';x.beginPath();x.moveTo(0,h);x.lineTo(w*.14,h*.83);x.lineTo(w*.86,h*.83);x.lineTo(w,h);x.fill()},
 lien:(t,ca=t)=>(x,w,h)=>{x.fillStyle=DO;x.fillRect(0,0,w,h);x.strokeStyle='#e2b04a';x.lineWidth=5;x.strokeRect(6,6,w-12,h-12);x.fillStyle=VANG;const co=TET.coChung(x,ca,w*.5,w-20);t.forEach((s,i)=>chu(x,s,w/2,h*(.14+i*.24),co,w))},
 // kệ hàng nhìn từ ngoài phố
 ke:(kieu)=>(x,w,h,r)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#5b3a24');g.addColorStop(1,'#8a5a34');x.fillStyle=g;x.fillRect(0,0,w,h);const e=x.createRadialGradient(w/2,h*.1,8,w/2,h*.2,w*.6);e.addColorStop(0,'rgba(255,226,160,.75)');e.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=e;x.fillRect(0,0,w,h);
  if(kieu==='nuoc'){x.fillStyle='#e9dcc0';x.fillRect(w*.06,h*.5,w*.88,h*.1);x.fillStyle='#6d3b22';x.fillRect(w*.06,h*.6,w*.88,h*.4);for(let i=0;i<7;i++){const X=w*(.13+i*.12);x.fillStyle=['#d94a2e','#f0b43a','#4f8c78','#e9e3d2','#7a3a20'][i%5];x.beginPath();x.moveTo(X-11,h*.5);x.lineTo(X-14,h*.34);x.lineTo(X+14,h*.34);x.lineTo(X+11,h*.5);x.fill();x.fillStyle='rgba(255,255,255,.35)';x.fillRect(X-9,h*.36,5,h*.12)}for(let i=0;i<5;i++){x.fillStyle=['#c4291c','#f6d06e'][i%2];x.fillRect(w*(.1+i*.18),h*.06,w*.13,h*.16)}return}
  for(let j=0;j<4;j++){const Y=h*(.24+j*.235);x.fillStyle='#4a2814';x.fillRect(w*.03,Y,w*.94,7);let X=w*.05;while(X<w*.9){const a=12+r()*20,b=22+r()*28,m=kieu==='mut'?['#d8301c','#f2b93a','#e8688f','#f6e3b0','#7fa557','#b3231b']:kieu==='vai'?['#c2365f','#2f6b8a','#e0a01c','#7a4a8c','#4f8c78','#f2e2c4']:['#d8301c','#2f7fb5','#f2c23a','#4b9a5a','#f4efe2','#e07a2a'];x.fillStyle=m[r()*m.length|0];if(kieu==='mut'&&r()<.6){x.beginPath();x.ellipse(X+a/2,Y-b/2,a/2,b/2,0,0,7);x.fill();x.fillStyle='#c4291c';x.fillRect(X+2,Y-b-1,a-4,7)}else x.fillRect(X,Y-b,a,b);x.fillStyle='rgba(255,255,255,.28)';x.fillRect(X+3,Y-b+4,4,b*.6);X+=a+4}}},
 bien:(ten,nen,chuM,vien,phu)=>(x,w,h)=>{x.fillStyle=nen;x.fillRect(0,0,w,h);x.strokeStyle=vien;x.lineWidth=7;x.strokeRect(8,8,w-16,h-16);x.fillStyle=chuM;chu(x,ten,w/2,h*(phu?.42:.54),h*.5,w-44);if(phu){x.font=`500 ${h*.19}px 'Be Vietnam Pro',sans-serif`;x.fillText(phu,w/2,h*.79,w-40)}},
 chuDo:t=>(x,w,h)=>{x.fillStyle='#c4291c';x.fillRect(0,0,w,h);x.strokeStyle='#f0c25a';x.lineWidth=4;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#fbe08a';chu(x,t,w/2,h/2+3,h*.42,w-18)},
 bang:t=>(x,w,h)=>{x.fillStyle='#c3271b';x.fillRect(0,0,w,h);x.fillStyle=VANG;x.fillRect(0,6,w,5);x.fillRect(0,h-11,w,5);chu(x,t,w/2,h*.55,h*.5,w-210);for(const s of[46,w-46])hoa(x,s,h/2,h*.3,VUNG.bac)}
};

// ================= đồ nhỏ, dùng lại nhiều lần
const DA='#eeb68a';
// người nhỏ kiểu tò he, quay mặt về +z. o: ao, quan, toc, non (nón lá), mu (mũ bảo hiểm), khan (khăn xếp), dai (áo dài), tay [trái,phải] góc giơ
function nguoi(K,o={}){const{ao='#c4291c',quan='#2a2a34',toc='#221612',be=1}=o,ngoi=o.ngoi,y0=ngoi?-.42:0,t=o.tay||[.25,.25];
 if(!ngoi)for(const s of[-1,1]){K.them(C(.1,.11,.6,7),quan,[s*.13,.34,0]);K.them(S(.12,7,5),'#3a2018',[s*.13,.05,.05],[0,0,0],[.85,.5,1.35])}
 else for(const s of[-1,1]){K.them(C(.11,.1,.5,7),quan,[s*.14,.2,.24],[1.35,0,0]);K.them(C(.09,.09,.42,7),quan,[s*.14,-.02,.46],[-.15,0,0]);K.them(S(.11,7,5),'#3a2018',[s*.14,-.22,.52],[0,0,0],[.85,.5,1.35])}
 K.them(tien(o.dai?[[.001,.36],[.37,.36],[.34,.6],[.27,.95],[.27,1.12],[.22,1.3],[.1,1.4],[.001,1.4]]:[[.001,.58],[.29,.58],[.3,.75],[.28,1.0],[.26,1.2],[.2,1.33],[.1,1.4],[.001,1.4]],12),o.vien?v=>new T.Color(v.y<.42?o.vien:ao):ao,[0,y0,0],[0,0,0],[1,1,.8]);
 for(const[s,a]of[[-1,t[0]],[1,t[1]]]){const x=Math.sin(a),y=-Math.cos(a);K.them(C(.07,.085,.5,7),ao,[s*(.24+x*.22),1.22+y0+y*.22,.03],[0,0,s*a]);K.them(S(.075,7,5),DA,[s*(.24+x*.5),1.22+y0+y*.5,.03])}
 const Y=1.72+y0,R=.36*(be<1?1.08:1);K.them(S(R,18,14),DA,[0,Y,0],[0,0,0],[1,.96,.96]);
 for(const s of[-1,1]){K.them(S(.042,7,6),'#2a1a14',[s*.125,Y+.0,R*.915],[0,0,0],[1,1.35,.5]);K.them(S(.062,8,5),'#ea8a68',[s*.21,Y-.1,R*.82],[0,s*.5,0],[1,.65,.3]);K.them(S(.06,6,5),DA,[s*R*.98,Y-.01,0])}
 K.them(new T.TorusGeometry(.066,.016,4,8,Math.PI),'#9a3426',[0,Y-.09,R*.93],[.12,0,Math.PI]);
 if(o.non){K.them(new T.ConeGeometry(.6,.36,18,1,true),v=>new T.Color(v.y>.12?'#efdcae':v.y<-.1?'#cdb27c':'#e2cb95'),[0,Y+.32,-.02],[-.08,0,0]);K.them(S(R*1.04,14,8),toc,[0,Y+.02,-.07],[0,0,0],[1,.98,.94])}
 else if(o.mu){K.them(new T.SphereGeometry(R*1.16,16,9,0,TAU,0,Math.PI*.5),o.mu,[0,Y+.04,-.02],[-.12,0,0]);K.them(vong(R*1.12,.035,4,18),'#f4efe2',[0,Y+.05,-.02],[Math.PI/2-.12,0,0]);K.them(S(R*1.02,14,8),toc,[0,Y-.03,-.08],[0,0,0],[1,1,.92])}
 else{K.them(new T.SphereGeometry(R*1.07,16,10,0,TAU,0,Math.PI*.47),toc,[0,Y+.01,-.03],[-.32,0,0]);if(o.khan)K.them(tien([[.26,0],[.35,.01],[.37,.11],[.3,.18],[.24,.17]],14),'#1c1a22',[0,Y+.16,-.03],[-.14,0,0]);if(o.bui){K.them(S(.15,9,7),toc,[0,Y+.2,-.36]);}if(o.dai2)K.them(S(.3,10,8),toc,[0,Y-.16,-.14],[0,0,0],[1.1,1.25,.7]);if(o.no)for(const s of[-1,1])K.them(S(.13,8,6),toc,[s*.29,Y+.24,-.06])}}
const dan=(K,p,ry,s,o)=>K.o(p,ry,s,()=>nguoi(K,o));
// chậu và hoa
const chauDat=(K,p,R=.24,mau='#b5603a')=>K.them(tien([[.001,0],[R*.66,0],[R*.95,R*1.35],[R*1.1,R*1.4],[R*1.06,R*1.6],[R*.86,R*1.55],[.001,R*1.5]],10),mau,p);
function hoaChau(K,p,r,L=['#f6a81a','#ee7a1a'],s=1,chauM){K.o(p,r()*6,s,()=>{chauDat(K,[0,0,0],.24,chauM);K.them(ICO(.34,1),v=>new T.Color('#4b7a36').multiplyScalar(.8+.5*(v.y+.3)),[0,.56,0],[0,0,0],[1,.72,1]);for(let i=0;i<11;i++){const a=i*2.4,R=.06+Math.sqrt(i)*.095;K.them(ICO(.115,0),v=>new T.Color(L[i%L.length]).multiplyScalar(.86+1.6*Math.max(0,v.y)),[Math.cos(a)*R,.86-R*.42,Math.sin(a)*R],[r(),r(),0],[1,.75,1])}})}
function quatCay(K,p,r,s=1){K.o(p,r()*6,s,()=>{K.them(tien([[.001,0],[.26,0],[.38,.42],[.42,.46],[.4,.52],[.001,.48]],12),'#e8e4d8',[0,0,0]);for(let i=0;i<8;i++)K.them(B(.09,.09,.02),'#3d6d9a',[Math.sin(i*.785)*.36,.28,Math.cos(i*.785)*.36],[0,i*.785,0]);K.them(C(.04,.05,.5,6),'#5b4030',[0,.66,0]);
  for(const[y,R,h]of[[1.05,.58,.62],[1.5,.42,.6],[1.92,.24,.52]])K.them(ICO(1,2),v=>new T.Color('#3f7038').multiplyScalar(.62+.34*(v.y+1)+(Math.sin(v.x*31+v.z*17+v.y*23)*.16)),[0,y,0],[0,y,0],[R,h*.72,R]);for(let i=0;i<46;i++){const y=(i+.5)/46,a=i*2.399,R=.64*(1-y)+.1;K.them(ICO(.075,s<.75?0:1),v=>new T.Color('#f3921d').multiplyScalar(.85+2.2*Math.max(-.05,v.y)),[Math.cos(a)*R,.78+y*1.5,Math.sin(a)*R])}})}
// cây đào, cây mai: cành gộp vào khối gỗ, chùm hoa là những tấm tranh đan nhau
function cayHoa(K,H,uv,p,r,h=2.4,n=26,mau='#fff'){const bac=VUNG.bac,g=bac?'#5d3a34':'#6b4c30';K.o(p,r()*6,1,()=>{const L=[];for(let i=0;i<7;i++){const a=i*2.4,R=h*(.16+.2*r()),y=h*(.52+.46*r()),q=[Math.cos(a)*R,y,Math.sin(a)*R];K.them(ONG([[0,.3,0],[q[0]*.25,h*.35,q[2]*.25],[q[0]*.7,y*.8,q[2]*.8],q],.011*h,7,5),g);L.push(q)}K.them(C(.018*h,.034*h,h*.4,7),g,[0,.2+h*.2,0]);
  H.o(p,0,1,()=>{n=Math.round(n*1.5);for(let i=0;i<n;i++){const q=L[i%7],k=.4+r()*.7,s=h*(.25+r()*.14),c=[q[0]*k+(r()-.5)*h*.18,h*.3+(q[1]-h*.3)*k+(r()-.2)*h*.14,q[2]*k+(r()-.5)*h*.18];H.them(P(s,s),mau,c,[(r()-.5)*.9,(r()-.5)*2.2,(r()-.5)*1.2],1,{uv,tam:[0,h*.5,-h*.3],ao:0})}})})}
function duaHau(K,p,s=1,ry=0){K.them(S(.3*s,16,10),(v,i)=>new T.Color((i%17)%4<2?'#5c9a48':'#1f5230').multiplyScalar(.85+.5*Math.max(0,v.y)),p,[.3,ry,.2],[.95,1.08,.95])}
const lonDen=(D,K,p,s=1,mau='#e23a22')=>{D.them(tien([[.001,-.3],[.15,-.3],[.33,-.16],[.38,0],[.33,.16],[.15,.3],[.001,.3]],12),(v,i)=>new T.Color(mau).multiplyScalar(i%14%2?1:.8),p,[0,0,0],s,{ao:0});for(const y of[-.32,.32])K.them(C(.15*s,.15*s,.06*s,9),'#e8b654',[p[0],p[1]+y*s,p[2]],[0,0,0],1,{ao:0});K.them(C(.05*s,.012*s,.34*s,6),'#f0c25a',[p[0],p[1]-.52*s,p[2]],[0,0,0],1,{ao:0})};
// dây chùng giữa hai điểm, f(điểm,k) treo đồ lên dây
function day(K,a,b,chung,r,mau,n=0,f){const L=[];for(let i=0;i<=12;i++){const t=i/12;L.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-chung*4*t*(1-t),a[2]+(b[2]-a[2])*t])}K.them(ONG(L,r,14,4),mau,[0,0,0],[0,0,0],1,{ao:0});for(let i=1;i<=n;i++){const t=i/(n+1);f([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t-chung*4*t*(1-t),a[2]+(b[2]-a[2])*t],i)}}
// xe máy, đầu xe hướng +x
function xeMay(K,N,mau){for(const x of[-.66,.68]){N.them(vong(.29,.085,7,20),'#26242a',[x,.34,0]);N.them(C(.2,.2,.05,14),'#c9ccd0',[x,.34,0],[Math.PI/2,0,0]);N.them(C(.07,.07,.12,8),'#8a8d92',[x,.34,0],[Math.PI/2,0,0])}
 N.them(S(1,14,9),mau,[-.42,.72,0],[0,0,.14],[.52,.17,.16]);N.them(S(1,14,8),'#241f22',[-.3,.88,0],[0,0,.05],[.5,.09,.17]);N.them(B(.34,.3,.2),'#9a9da2',[-.02,.42,0]);N.them(B(.5,.1,.3),'#33313a',[.12,.36,0]);
 N.them(B(.09,.72,.44),mau,[.44,.66,0],[0,0,.34]);N.them(S(1,12,8),mau,[.66,.62,0],[0,0,-.3],[.3,.1,.12]);N.them(C(.035,.035,.72,6),'#b9bcc0',[.52,.72,0],[0,0,.36]);N.them(S(.16,12,9),mau,[.4,1.08,0],[0,0,0],[.9,.8,1.1]);N.them(S(.1,10,8),'#fff3cf',[.52,1.08,0]);N.them(C(.025,.025,.66,6),'#34323a',[.34,1.16,0],[Math.PI/2,0,0]);for(const s of[-1,1]){N.them(C(.012,.012,.22,4),'#34323a',[.34,1.28,s*.26],[0,0,.2]);N.them(S(.07,8,6),'#aab4ba',[.32,1.4,s*.27],[0,0,0],[.4,1,1])}N.them(S(.06,8,6),'#e2301f',[-.93,.78,0]);N.them(C(.045,.06,.62,8),'#c9ccd0',[-.45,.32,.17],[0,0,1.5])}
function xeDap(N,mau='#2f6b57'){for(const x of[-.62,.62]){N.them(vong(.4,.03,5,24),'#26242a',[x,.42,0]);for(let i=0;i<4;i++)N.them(C(.007,.007,.78,3),'#c9ccd0',[x,.42,0],[0,0,i*.785])}const t=(a,b,r=.028,m=mau)=>N.them(ONG([a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],r,2,5),m);t([-.62,.42,0],[-.12,.42,0]);t([-.12,.42,0],[-.26,1,0]);t([-.62,.42,0],[-.24,.86,0]);t([-.12,.42,0],[.42,.94,0]);t([-.24,.9,0],[.42,.98,0]);t([.62,.42,0],[.4,1.16,0]);t([.34,1.16,-.26],[.34,1.16,.26],.02,'#c9ccd0');N.them(S(1,10,6),'#4a2a1a',[-.28,1.05,0],[0,0,0],[.18,.06,.11]);N.them(B(.6,.03,.3),'#8a8d92',[-.7,.9,0])}
// dù che sạp
function du(K,p,R,L,h=2.5){K.them(C(.035,.035,h,6),'#d8d4c8',[p[0],p[1]+h/2,p[2]]);const g=new T.ConeGeometry(R,R*.42,16,1,true).toNonIndexed(),m=(v,i)=>new T.Color(L[(i/6|0)/2%L.length|0]);K.them(g,m,[p[0],p[1]+h,p[2]],[0,.2,.03])}
const ban=(K,p,w,d,h,vai,mat='#a8683a')=>{K.them(B(w,.08,d),mat,[p[0],p[1]+h,p[2]]);if(vai)K.them(B(w*.98,h*.8,.04),vai,[p[0],p[1]+h*.56,p[2]+d/2]);for(const a of[-1,1])for(const b of[-1,1])K.them(B(.08,h,.08),mat,[p[0]+a*(w/2-.08),p[1]+h/2,p[2]+b*(d/2-.08)])};
const ghe=(K,p,mau)=>{K.them(B(.42,.06,.42),mau,[p[0],p[1]+.4,p[2]]);for(const a of[-1,1])for(const b of[-1,1])K.them(C(.03,.04,.4,5),mau,[p[0]+a*.16,p[1]+.2,p[2]+b*.16])};

// ================= nhà ống. x0..x1 bề ngang, mặt tiền ở z, tang: chiều cao từng tầng
function nhaOng(K,o){const{T0:t,N,C0:H,tr}=K,{x0,x1,z=0,tang,mau,vien='#f4ead2',cua='#4f8c78',sau=9,r}=o,w=x1-x0,x=(x0+x1)/2,cao=tang.reduce((a,b)=>a+b,0);
 t.them(B(w,cao,sau,6),mau,[x,cao/2,z-sau/2]);let y=0;
 tang.forEach((h,i)=>{if(i){t.them(B(w+.1,.16,.3),vien,[x,y,z+.02]);t.them(B(w+.02,.06,.38),vien,[x,y+.1,z+.02]);const n=w>3.3?2:1,bc=o.bc?.includes(i),ww=n>1?w*.3:Math.min(1.7,w*.5),wh=bc?h*.74:h*.54,wy=bc?y+.12+wh/2:y+h*.52;
   for(let k=0;k<n;k++){const X=x+(n>1?(k-.5)*w*.46:0),hinh=(o.kinh&&(i+k)%2)?tr.kinh:tr.chop;t.them(B(ww+.24,wh+.22,.12),vien,[X,wy,z+.02]);H.them(P(ww,wh),hinh===tr.chop?cua:'#fff',[X,wy,z+.1],[0,0,0],1,{uv:hinh});t.them(B(ww+.4,.1,.34),vien,[X,wy+wh/2+.18,z+.12]);if(!bc)t.them(B(ww+.36,.09,.3),vien,[X,wy-wh/2-.12,z+.12]);K.sang.push([X,wy,z+.115,ww*.94,wh*.92])}
   if(bc){t.them(B(w*.94,.13,1),vien,[x,y+.02,z+.5]);const L=(a,b,c,d,ry)=>H.them(oVuong(a,.72,Math.max(1,Math.round(a/1.1)),1),o.sat||'#3f5a52',[b,y+.44,c],[0,ry,0],1,{uv:tr.lancan});L(w*.92,x,z+.98,0,0);for(const s of[-1,1])L(.94,x+s*w*.46,z+.5,0,Math.PI/2);t.them(B(w*.95,.06,.08),o.sat||'#3f5a52',[x,y+.82,z+.98]);
    const m=2+(r()*2|0);for(let k=0;k<m;k++){const X=x+(k-(m-1)/2)*w*.26+(r()-.5)*.2;chauDat(t,[X,y+.1,z+.74],.15,'#b5603a');const hg=r()<.6;for(let q=0;q<4;q++)H.them(P(.62,.62),hg?'#fff':['#86a35a','#9db866'][q%2],[X+(r()-.5)*.2,y+.56+r()*.22,z+.74+(r()-.5)*.2],[(r()-.5)*.6,r()*3,0],1,{uv:hg?tr.hoagiay:tr.tan,tam:[X,y+.4,z+.4]})}
    if(o.phoi===i){const Y=y+h*.72;t.them(C(.018,.018,w*.8,4),'#8a8d92',[x,Y,z+.7],[0,0,Math.PI/2]);for(let k=0;k<5;k++)t.them(P(.38,.5+r()*.16),['#e8d9b8','#c4574a','#6f9fb5','#f2c86a','#f4efe4'][k],[x+(k-2)*w*.15,Y-.28,z+.7],[0,(r()-.5)*.3,0])}}
   else if(r()<.75){const X=x+(n>1?0:w*.33);N.them(B(.66,.44,.34),'#eceae2',[X,y+h*.34,z+.2]);N.them(C(.15,.15,.02,14),'#6d7276',[X-.1,y+h*.34,z+.38],[Math.PI/2,0,0]);N.them(C(.02,.02,h*.3,4),'#d8d4c8',[X+.26,y+h*.06,z+.1])}}
  y+=h});
 // tầng trệt mở cửa bán hàng
 const h0=tang[0],hw=w*.82,hh=h0*.64;t.them(B(w,.34,.08),'#8c4a34',[x,.17,z+.03]);H.them(P(hw,hh),'#fff',[x,hh/2+.12,z+.05],[0,0,0],1,{uv:tr['ke-'+o.ke],ao:0});for(const s of[-1,1])t.them(B(w*.09,h0,.22,3),vien,[x+s*(w/2-w*.045),h0/2,z+.06]);N.them(B(hw+.1,.22,.24),'#b9bcb8',[x,hh+.2,z+.1]);
 if(o.bien){const bw=Math.min(w*.9,3.3),bh=bw*.25;N.them(B(bw+.12,bh+.12,.14),'#6b3a20',[x,h0-.56,z+.24]);H.them(P(bw,bh),'#fff',[x,h0-.56,z+.32],[0,0,0],1,{uv:tr[o.bien],ao:0})}
 if(o.bat){const a=.42,d=1.5;H.them(P(w*.98,d),o.bat,[x,hh+.12-Math.sin(a)*d/2,z+.16+Math.cos(a)*d/2],[-Math.PI/2+a,0,0],1,{uv:tr.bat,ao:0});H.them(P(w*.98,.24),o.bat,[x,hh-Math.sin(a)*d-.01,z+.16+Math.cos(a)*d],[0,0,0],1,{uv:tr.bat,ao:0})}
 if(o.mai==='ngoi'){const d=sau*.5+.5,a=.62,L=d/Math.cos(a);H.them(oVuong(w+.3,L,Math.max(2,Math.round(w/1.3)),4),'#fff',[x,cao+Math.tan(a)*(d/2-.35),z+.45-d/2],[-Math.PI/2+a,0,0],1,{uv:tr.ngoi});t.them(B(w+.36,.16,.16),'#7a3a24',[x,cao-.1,z+.46]);t.them(C(.13,.13,w+.4,8),'#8d4128',[x,cao+Math.tan(a)*(d-.35),z+.45-d],[0,0,Math.PI/2])
  // tường hồi hai bên
  for(const s of[-1,1]){const f=new T.Shape;f.moveTo(.35,0);f.lineTo(d-.4,Math.tan(a)*(d-.55));f.lineTo(d-.4,0);t.them(new T.ShapeGeometry(f),mau,[x+s*w/2,cao,z+.45],[0,Math.PI/2,0])}}
 else{t.them(B(w+.16,.2,sau+.1),vien,[x,cao+.02,z-sau/2+.04]);t.them(B(w,.72,.16),mau,[x,cao+.42,z-.02]);t.them(B(w+.12,.12,.28),vien,[x,cao+.8,z]);if(o.mai==='bon'){for(const s of[-.24,.24])for(const q of[-.24,.24])N.them(B(.05,.5,.05),'#7a7d80',[x+w*.18+s,cao+.3,z-1.3+q]);N.them(C(.42,.42,1.15,14),v=>new T.Color('#c9d2d6').multiplyScalar(.86+.18*Math.sin(v.y*22)),[x+w*.18,cao+1,z-1.3],[0,0,Math.PI/2]);t.them(C(.02,.02,2,4),'#6a6d70',[x-w*.3,cao+1.6,z-.8]);for(let i=0;i<4;i++)t.them(C(.012,.012,.8-.12*i,4),'#8a8d90',[x-w*.3,cao+2.4-i*.18,z-.8],[0,0,Math.PI/2])}else{for(const[s,k]of[[-.3,1],[0,.8],[.3,1.1]]){chauDat(t,[x+s*w,cao+.9,z],.16);for(let q=0;q<4;q++)H.them(P(.7*k,.7*k),['#7d9a4e','#96b05c'][q%2],[x+s*w+(r()-.5)*.2,cao+1.4,z+(r()-.5)*.2],[(r()-.5)*.6,r()*3,0],1,{uv:tr.tan,tam:[x+s*w,cao+1.1,z-.4]})}}}
 if(o.co)K.co.push([x+(o.co>0?1:-1)*(w/2-.3),tang[0]+.5,z+.15]);return cao}

// tường bên hông nhà nhìn ra hẻm
function hong(K,x,s,z0,z1,cao,mau,vien,cua,r){const{T0:t,C0:H,N,tr}=K;for(let i=0;i<Math.floor((z0-z1)/2.6);i++)for(let y=2.2;y<cao-1.2;y+=3){const Z=z0-1.5-i*2.6;t.them(B(.1,1.5,1.1),vien,[x+s*.03,y,Z]);H.them(P(.9,1.3),cua,[x+s*.09,y,Z],[0,s*Math.PI/2,0],1,{uv:tr.chop});if(r()<.35)N.them(B(.3,.42,.62),'#e6e4dc',[x+s*.2,y-1.15,Z]);K.sangHong.push([x+s*.1,y,Z,s])}}
const cayTo=(K,p,r,h,R,n,mau)=>{const{T0:t,C0:H,tr}=K;t.them(ONG([[p[0],p[1],p[2]],[p[0]+.12,p[1]+h*.4,p[2]],[p[0]-.1,p[1]+h*.75,p[2]]],.2,8,8),'#6d5442');for(let i=0;i<5;i++){const a=i*1.3;t.them(ONG([[p[0],p[1]+h*.6,p[2]],[p[0]+Math.cos(a)*R*.4,p[1]+h*.8,p[2]+Math.sin(a)*R*.3],[p[0]+Math.cos(a)*R*.8,p[1]+h,p[2]+Math.sin(a)*R*.5]],.07,6,5),'#6d5442')}for(let i=0;i<n;i++){const a=r()*TAU,b=Math.acos(2*r()-1),k=.55+.5*r(),c=[p[0]+Math.cos(a)*Math.sin(b)*R*k,p[1]+h+Math.cos(b)*R*.55*k,p[2]+Math.sin(a)*Math.sin(b)*R*.7*k],s=R*(.62+r()*.3);H.them(P(s,s),mau[i%mau.length],c,[(r()-.5)*1.1,(r()-.5)*2,r()*6],1,{uv:tr.tan,tam:[p[0],p[1]+h-R*.5,p[2]-R*.4],ao:0})}};
const dua=(K,p,r,h)=>{const{T0:t}=K,q=[p[0]+h*.12,p[1]+h,p[2]];t.them(ONG([p,[p[0]+h*.02,p[1]+h*.5,p[2]],q],.13,10,7),'#8b745a');for(let i=0;i<13;i++){const a=i*TAU/13+r()*.3,L=1.9+r()*.6,g=P(.62,L,2,6);g.translate(0,L/2,0);const v=g.attributes.position;for(let j=0;j<v.count;j++){const y=v.getY(j)/L,x=v.getX(j);v.setXYZ(j,x*(.25+1.5*y*(1.12-y)),y*L*.92,Math.abs(x)*.5+y*y*L*.62)}g.rotateX(.78);g.computeVertexNormals();t.them(g,w=>new T.Color(i%2?'#5f8f3c':'#79a548').multiplyScalar(.9+Math.abs(w.x)),q,[0,a,0],1,{ao:0})}for(let i=0;i<4;i++)t.them(S(.17,8,6),'#8a9a4a',[q[0]+Math.cos(i*1.6)*.2,q[1]-.2,q[2]+Math.sin(i*1.6)*.2],[0,0,0],1,{ao:0})};

// ================= nhà mình: nhà trệt mái ngói, hiên có hai cột, cửa mở sẵn
const NW=3.2,NC=4.1; // nửa bề ngang, chiều cao tường
function nhaMinh(K,bac,r){const{T0:t,N,C0:H,tr}=K,tuong=bac?'#ffdc84':'#a4dccb',vien=bac?'#fff1c8':'#fdf3da',go='#7a3b20',cua=bac?'#3f7a5c':'#2f7f86',sau=6.4;
 t.them(B(NW*2,NC,sau,6),tuong,[0,NC/2,-sau/2]);t.them(B(NW*2+.06,.5,.1),bac?'#8c4a34':'#b5583c',[0,.43,0]);for(const s of[-1,1])t.them(B(.34,NC,.16,4),vien,[s*(NW-.17),NC/2,.03]);t.them(B(NW*2,.22,.16),vien,[0,NC-.12,.04]);
 // thềm hai bậc
 t.them(B(NW*2+.2,.26,1.7),'#c9b48e',[0,.13,.85]);t.them(B(2.8,.14,.5),'#bda57c',[0,.07,1.9]);
 // cửa giữa, trong nhà sáng đèn
 H.them(P(1.9,3.05),'#fff',[0,1.78,.06],[0,0,0],1,{uv:tr.trong,ao:0});for(const s of[-1,1]){t.them(B(.16,3.2,.26),go,[s*1.02,1.84,.1]);H.them(P(.92,3),bac?'#5f9a78':'#4fa0a4',[s*1.42,1.78,.44],[0,s*-1.02,0],1,{uv:tr.canh});H.them(P(.92,3),bac?'#4a7d62':'#3d8286',[s*1.44,1.78,.42],[0,Math.PI-s*1.02,0],1,{uv:tr.canh})}t.them(B(2.3,.2,.3),go,[0,3.42,.1]);
 // hai cửa sổ chớp có bệ hoa
 for(const s of[-1,1]){const X=s*2.42;t.them(B(1.02,1.7,.12),vien,[X,2.18,.03]);H.them(P(.82,1.48),cua,[X,2.18,.11],[0,0,0],1,{uv:tr.chop});t.them(B(1.16,.1,.34),vien,[X,1.28,.14]);K.sang.push([X,2.18,.125,.76,1.4])}
 // cột hiên, xà, mái ngói
 for(const s of[-1,1]){t.them(C(.12,.15,3.72,10),bac?go:vien,[s*(NW-.2),2.06,1.42]);t.them(B(.42,.24,.42),'#b9a98a',[s*(NW-.2),.36,1.42])}t.them(B(NW*2+.3,.22,.2),go,[0,3.98,1.42]);
 const a=.6,d=sau/2+1.75,L=d/Math.cos(a),y0=NC-.02,yn=y0+Math.tan(a)*d,W0=NW*2+.8;H.them(oVuong(W0,L,6,5),'#fff',[0,y0+Math.tan(a)*d/2,1.75-d/2],[-Math.PI/2+a,0,0],1,{uv:tr.ngoi});H.them(oVuong(W0,L,6,5),'#d8c8c0',[0,y0+Math.tan(a)*d/2,1.75-d*1.5],[-Math.PI/2-a,0,0],1,{uv:tr.ngoi});
 // hàng ngói ống ở mép mái và trên nóc
 for(let i=0;i<25;i++){const X=-W0/2+.15+i*(W0-.3)/24;t.them(C(.12,.12,.5,8,true),i%2?'#b8603f':'#a5502f',[X,y0+.18,1.6],[Math.PI/2-a,0,0]);t.them(new T.CircleGeometry(.12,8),'#8a3c26',[X,y0+.03,1.82],[-.3,0,0])}for(let i=0;i<13;i++)t.them(C(.17,.17,.62,8),i%2?'#a5502f':'#94442a',[-W0/2+.3+i*(W0-.6)/12,yn+.02,1.75-d],[0,0,Math.PI/2+.05]);
 t.them(B(W0,.16,.1),go,[0,y0-.08,1.74]);
 // hồi nhà
 for(const s of[-1,1]){const f=new T.Shape;f.moveTo(0,0);f.lineTo(sau/2,Math.tan(a)*sau/2);f.lineTo(sau,0);t.them(new T.ShapeGeometry(f),tuong,[s*NW,NC+.95,0],[0,Math.PI/2,0]);t.them(B(.02,.98,sau),tuong,[s*NW,NC+.46,-sau/2])}
 return{y0,W0}}

// ================= dựng phố
let phoG=null,bienM=null,bienX=null,tenCu='';
const CO={}; // mỗi miền: nhóm, đồ chuyển động, đồ của nhà mình
function dungPho(v){const bac=v==='bac',g=new T.Group,r=rng(bac?71:43),to=new To,tr={},ve=(k,w,h,f)=>tr[k]=to.ve(k,w,h,(x,a,b)=>f(x,a,b,r,bac));chatLieu();
 for(const[k,w,h]of[['ngoi',256,256],['chop',150,240],['kinh',150,200],['lancan',300,110],['bat',256,64],['tan',220,220],['hoagiay',220,220],['chum',260,260],['co',192,128],['trong',240,384]])ve(k,w,h,HINH[k]);
 ve('canh',112,300,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);for(const[y,b]of[[.05,.4],[.5,.44]]){x.fillStyle='#bdbdb8';x.fillRect(16,h*y,w-32,h*b);x.fillStyle='#ececE6';x.fillRect(24,h*y+8,w-48,h*b-16)}});
 for(const k of['hang','mut','vai','nuoc'])ve('ke-'+k,360,240,HINH.ke(k));
 const B0=bac?[['b1','Bánh Mứt Hàng Đường','#8a1d14','#ffe3a1','#e2b04a','mứt sen, mứt gừng, trà ướp sen'],['b2','Phở Gà Phố Cổ','#23483c','#ffe9b8','#e2b04a'],['b3','Vải Lụa Hà Đông','#3b2a5c','#ffe3c0','#d9a441'],['b4','Trà Đá Vỉa Hè','#f3e3b4','#8a1d14','#8a1d14'],['b5','Chè Sen Bà Tư','#2f5f4e','#fff0c8','#e2b04a']]:[['b1','Tạp Hoá Cô Ba','#1f6fa8','#fff3c0','#ffd45a','bánh, mứt, nước ngọt, bao lì xì'],['b2','Cà Phê Vợt','#5a2f1a','#ffe3a1','#e2b04a'],['b3','Áo Dài Kim Chi','#b72a5c','#fff0dc','#ffd98a'],['b4','Hủ Tiếu Gõ','#f6d34a','#a5281c','#a5281c'],['b5','Tiệm Vàng Kim Phát','#a5281c','#ffe27a','#ffe27a']];
 for(const[k,...q]of B0)ve(k,460,115,HINH.bien(...q));ve('bang',620,120,HINH.bang('Chúc mừng năm mới'));const D1=['Xuân','sang','nhà','ấm'],D2=['Tết','đến','lòng','vui'],CA=[...D1,...D2];ve('l1',72,320,HINH.lien(D1,CA));ve('l2',72,320,HINH.lien(D2,CA));['Phúc','Lộc','Thọ','An'].forEach((t,i)=>ve('d'+i,110,110,HINH.chuDo(t)));
 ve('giao',330,110,(x,w,h)=>{x.fillStyle=bac?'#1f5f9a':'#1f6f54';x.fillRect(0,0,w,h);x.strokeStyle='#fff';x.lineWidth=5;x.strokeRect(7,7,w-14,h-14);x.fillStyle='#fff';chu(x,bac?'Ngõ Hàng Hoa':'Hẻm 27 Mai Vàng',w/2,h/2+3,46,w-40)});
 const suong=bac?'#c3ccc9':'#cfe4e2',K={T0:new Khoi(suong),N:new Khoi(suong),C0:new Khoi(suong),D:new Khoi,tr,co:[],sang:[],sangHong:[]},{T0:t,N,C0:H,D}=K,NC_=NC;
 // màu tường: phố cổ vàng nắng, hẻm miền Nam nhiều màu
 const m=bac?{a:'#e2ab58',b:'#cfc4a4',c:'#d99a5c',d:'#b9c0a0',e:'#e6b96a',f:'#cf8f6a'}:{a:'#f3a48c',b:'#f6d47c',c:'#8fc4de',d:'#f4b9c4',e:'#c6dc94',f:'#f0e2c0'};
 // ---- mặt đất
 const dat=new Khoi(suong);dat.them(P(70,26),bac?'#8b8a8c':'#a39a92',[0,0,16.2],[-Math.PI/2,0,0],1,{ao:0});for(let i=0;i<9;i++)dat.them(P(1.7,.17),'#efe8d4',[-16+i*4,.012,9.3],[-Math.PI/2,0,0],1,{ao:0});dat.them(P(3.1,34),bac?'#9a8f84':'#b8a999',[4.8,.02,-13.8],[-Math.PI/2,0,0],1,{ao:0});
 const duong=nhe(tex(nhuaDuong(),{rep:[1,1]}));dat.xong(std({vertexColors:true,map:duong,roughness:bac?.62:.94,envMapIntensity:bac?.75:.4}),g,false);
 // vỉa hè lát gạch, bó vỉa
 const he=std({map:nhe(tex(TX.gachtau(),{rep:[1,1]})),color:bac?'#d6cbbd':'#ffe9d2',roughness:.85}),vh=(x0,x1,z0,z1)=>{const q=mesh(P(x1-x0,z1-z0),he,[(x0+x1)/2,.1,(z0+z1)/2],{to:g,c:0}),u=q.geometry.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)*(x1-x0))/3.2,(u.getY(i)*(z1-z0))/3.2);q.rotation.x=-Math.PI/2;t.them(B(x1-x0,.16,.2),'#cfc8ba',[(x0+x1)/2,.05,z1+.08])};vh(-30,3.3,-1,3.6);vh(6.3,30,-1,3.6);
 for(const x of[3.3,6.3])t.them(B(.18,.16,4.6),'#cfc8ba',[x,.05,1.4]);
 // ---- dãy nhà hai bên
 nhaMinh(K,bac,r);
 const ngoi=bac?'ngoi':'bon';
 nhaOng(K,{r,x0:-7.1,x1:-3.3,tang:bac?[3.7,3.1]:[3.6,3,3],mau:m.a,cua:bac?'#4d8066':'#fff',ke:bac?'mut':'hang',bien:'b1',bat:bac?'#8f3a2a':'#e2553c',bc:[1],phoi:bac?0:2,kinh:!bac,mai:ngoi,co:-1});
 nhaOng(K,{r,x0:-11.3,x1:-7.2,tang:bac?[3.6,3,2.9]:[3.6,3.1,3,2.9],mau:m.b,cua:bac?'#7a4a2e':'#e58a5a',ke:'vai',bien:'b3',bat:bac?'#4a6a5a':'#3d86b5',bc:[2],kinh:1,mai:bac?'ngoi':'cay'});
 nhaOng(K,{r,x0:-15.6,x1:-11.4,tang:bac?[3.8,3.2]:[3.6,3,3],mau:m.c,cua:bac?'#4d8066':'#f6f0e0',ke:'nuoc',bien:'b5',bat:'#c99a3a',bc:[1],mai:ngoi,co:1});
 nhaOng(K,{r,x0:-20.4,x1:-15.7,tang:[3.6,3.1,3],mau:m.d,cua:'#6a8f8a',ke:'hang',bat:'#7a8f5a',bc:[1,2],mai:bac?'ngoi':'bon'});
 nhaOng(K,{r,x0:6.4,x1:10.4,tang:bac?[3.6,3.1,2.8]:[3.6,3,3],mau:m.e,cua:bac?'#4d8066':'#4f9a9a',ke:'nuoc',bien:bac?'b2':'b2',bat:bac?'#3f6f5c':'#3f8f7a',bc:[1],phoi:2,kinh:!bac,mai:ngoi,co:-1});
 nhaOng(K,{r,x0:10.5,x1:14.8,tang:bac?[3.7,3.2]:[3.6,3.1,3,2.9],mau:m.f,cua:'#8a5a3a',ke:'mut',bien:bac?'b5':'b5',bat:'#c9503c',bc:[1,2],mai:bac?'ngoi':'cay',co:1});
 nhaOng(K,{r,x0:14.9,x1:19.6,tang:[3.6,3,3],mau:m.a,cua:'#5a8a9a',ke:'hang',bat:'#5a7f9a',bc:[2],mai:ngoi});
 // hông nhà và nhà trong hẻm, xa dần
 hong(K,3.2,1,0,-6.4,NC_,'','#fff3d8',bac?'#4d8066':'#2f7f86',r);hong(K,6.4,-1,0,-9,9,'','#f7ecd2',bac?'#6a4a34':'#4f9a9a',r);
 for(const[x0,x1,z,h,c,q]of[[-2.6,3.1,-9.4,[3.4,3.1,2.9],m.d,'ngoi'],[6.6,11,-10.4,[3.4,3],m.c,ngoi],[-2,3.3,-17,[3.4,3,3,2.6],m.e,'bon'],[6.2,11,-18,[3.4,3,3],m.b,'ngoi'],[-9,-3,-14,[3.4,3,3,3,2.4],m.f,'bon'],[1.6,9,-27,[3.6,3,3,2.8],m.a,ngoi],[-16,-9.5,-15,[3.4,3,3,3.4],m.e,'ngoi'],[11.5,18,-14,[3.4,3,3,3.2],m.d,'bon']])nhaOng(K,{r,x0,x1,z,tang:h,mau:c,cua:'#6a8a80',ke:'hang',bat:r()<.6?'#b5583c':0,bc:[1],kinh:r()<.5,mai:q,sau:5});
 // ---- cây lớn
 if(bac){cayTo(K,[-6.3,.1,2.7],r,6.4,2.3,46,['#8db45c','#74a04e','#a8b85a','#c9944a']);cayTo(K,[5,0,-23],r,6,3,34,['#8fa06a','#a0ab72']);cayTo(K,[11.6,.1,2.7],r,6.8,2.4,40,['#8db45c','#74a04e','#a8b85a'])}
 else{dua(K,[-3,0,-7.4],r,9.6);dua(K,[.5,0,-7.8],r,8.3);dua(K,[6.9,0,-24],r,11);cayTo(K,[-6.6,.1,2.7],r,6.2,2.2,44,['#7fc04a','#9ad05a','#62a03c']);cayTo(K,[11.6,.1,2.7],r,6.4,2.3,36,['#7fc04a','#9ad05a','#62a03c']);
  // giàn hoa giấy trùm góc mái nhà mình
  for(let i=0;i<46;i++){const k=i/46,X=2.5+Math.sin(i*2.4)*.75+.3*k,Y=1.5+k*3.6+(r()-.5)*.5;H.them(P(1.05,1.05),'#fff',[X+.35,Y,.55+1.35*mem(.5,.9,k)+(r()-.5)*.4],[(r()-.5)*.8,(r()-.5)*1.6,r()*6],1,{uv:tr.hoagiay,tam:[X-.4,Y-.6,-.6],ao:0})}t.them(ONG([[3.05,.1,.5],[2.95,1.6,.42],[3,3,.6],[2.8,4.5,1.7]],.06,10,6),'#7a5a40')}
 // ---- cột điện, loa phường, dây điện chằng chịt
 t.them(C(.13,.18,10.2,9),'#a7a49c',[6.75,5.1,3]);for(const y of[8.7,9.3]){t.them(B(1.7,.1,.1),'#7d7a74',[6.75,y,3]);for(const x of[-.7,-.25,.25,.7])N.them(C(.05,.07,.16,7),'#e8e4d8',[6.75+x,y+.12,3])}N.them(B(.5,.66,.34),'#8c9092',[6.75,5.6,3.2]);for(const s of[-1,1])N.them(new T.CylinderGeometry(.06,.24,.42,12,1,true),'#c9c6ba',[6.75+s*.3,7,3.2],[1.35,0,s*.7]);
 H.them(P(1.5,.5),'#fff',[6.75,3.5,3.2],[0,0,0],1,{uv:tr.giao,ao:0});N.them(B(1.56,.56,.05),'#d8d8d2',[6.75,3.5,3.16]);
 for(let i=0;i<5;i++){const y=9.5-i*.16,q=(r()-.5)*.4;day(N,[-22,y+.5,2.6+q],[6.75+(r()-.5)*1.3,y,3],.5+r()*.4,.017,'#4a4644');day(N,[6.75+(r()-.5)*1.3,y,3],[24,y+.4,2.6+q],.5+r()*.4,.017,'#4a4644')}for(let i=0;i<3;i++)day(N,[6.75,8.3+i*.2,3],[4.6+i*.4,8.2,-16],.8,.02,'#4a4644');N.them(vong(.34,.05,5,16),'#3a3634',[6.75,7.5,3.2]);
 // ---- băng rôn, lồng đèn giăng ngang phố
 H.them(P(3.2,.62),'#fff',[4.86,6.35,.9],[0,0,0],1,{uv:tr.bang,ao:0});for(const y of[6.04,6.67])day(N,[3,y,.88],[6.7,y,.88],.01,.014,'#6d5442');
 const treo=(a,b,c,n,s=.62)=>day(N,a,b,c,.014,'#6b4a34',n,(p,i)=>lonDen(D,N,[p[0],p[1]-.34*s,p[2]],s,(bac?['#e23a22','#e23a22','#f0a62a']:['#e23a22','#f2b92e','#ef6a9a','#3fae9a'])[i%(bac?3:4)]));
 treo([-9.5,7.6,4.6],[6.6,7.9,4.4],1,9,.8);treo([6.6,7.9,4.4],[16,7.4,4.6],.8,6,.8);treo([3.3,5.1,-3],[6.4,5.4,-3],.35,4,.6);treo([3.3,5.4,-8],[6.6,5.4,-8],.35,4,.6);
 // cờ nhỏ tam giác giăng chéo
 day(N,[-3.4,6.7,1.2],[3.4,6.5,1],.5,.012,'#6b4a34',14,(p,i)=>t.them(new T.ConeGeometry(.17,.34,3),['#d8301c','#f2c02e','#e8688f','#3f9a86'][i%4],[p[0],p[1]-.2,p[2]],[Math.PI,0,0],[1,1,.12],{ao:0}));
 // đèn đôi trước hiên nhà mình
 for(const s of[-1,1])lonDen(D,N,[s*1.75,3.42,1.36],.78);
 // trong ngõ: chậu cây dọc chân tường, xe dựng, bà con đứng nói chuyện, đồ phơi ngang ngõ
 for(let i=0;i<9;i++){const z=-1.2-i*1.5,s=i%2,x=s?6.05:3.62;if(i%3===2)quatCay(t,[x,.05,z],r,.7);else{chauDat(t,[x,.05,z],.24,i%2?'#b5603a':'#4f7f8a');for(let q=0;q<5;q++)H.them(P(.95,.95),i%4===1?'#fff':['#86a85a','#a3bb68'][q%2],[x+(r()-.5)*.3,.85+r()*.55,z+(r()-.5)*.3],[(r()-.5)*.6,r()*3,0],1,{uv:i%4===1?tr.hoagiay:tr.tan,tam:[x,.4,z-.4]})}}
 N.o([3.85,.03,-3.4],1.45,1,()=>bac?xeDap(N,'#3f5f8a'):xeMay(null,N,'#e9e4d6'));dan(t,[4.5,.03,-4.4],.5,.96,{ao:bac?'#6a7a4a':'#e8688f',quan:'#2a2a34',bui:1,toc:'#cfcac0',tay:[.3,1]});dan(t,[5.3,.03,-4.2],-.7,.98,{ao:'#c98a2e',quan:'#33303a',tay:[.9,.3]});
 for(const[y,z]of[[6.6,-5],[7.4,-11]]){day(N,[3.3,y,z],[6.4,y+.2,z],.12,.012,'#6b4a34',6,(p,i)=>t.them(P(.36,.52),['#e8d9b8','#c4574a','#6f9fb5','#f2c86a','#f4efe4','#8fae7a'][i%6],[p[0],p[1]-.27,p[2]],[0,(r()-.5)*.4,0],1,{ao:0}))}
 // chậu vạn thọ hai bên thềm có sẵn từ đầu
 for(const s of[-1,1])hoaChau(t,[s*1.72,.26,1.35],r,bac?['#f4c430','#f7dc6a']:['#f6a81a','#ee7a1a'],.8);
 // xe máy của nhà dựng trước cửa sổ
 for(const[x,z,ry,c]of[[-2.75,2.5,.35,bac?'#2f5a8c':'#c4382a'],[9.4,2.9,2.7,'#3f8c78'],[-9.6,2.9,.4,'#d9a02c']])N.o([x,.1,z],ry,1,()=>xeMay(null,N,c));
 (bac?sapBac:sapNam)(K,r);
 // cánh hoa rụng trên đường
 for(let i=0;i<150;i++)t.them(new T.CircleGeometry(.055+r()*.03,5),bac?['#f6a3bb','#fbd0dc','#e8688f'][i%3]:['#ffce3a','#f6b51c','#ffe07a'][i%3],[-9+r()*18,(r()<.3?.115:.02)+.004*r(),r()<.3?r()*3:4+r()*9],[-Math.PI/2+(r()-.5)*.4,0,r()*6],[1,.7,1],{ao:0});
 const mt=nhe(tex(to.cv));mt.anisotropy=4;const mc=std({vertexColors:true,map:mt,alphaTest:.45,side:T.DoubleSide,roughness:.82,emissive:'#fff',emissiveMap:mt,emissiveIntensity:.1});mc.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vColor;')}; // phần tự sáng cũng theo màu tô, không thì lá và cửa bạc trắng

 // ---- cờ đỏ sao vàng bay trước mỗi nhà
 const F=new Khoi,ghim=[];for(const[x,y,z]of K.co){t.them(C(.03,.03,2.4,5),'#e8dcc0',[x,y+.5,z+.55],[.62,0,0],1,{ao:0});F.them(P(1.35,.9,9,1),'#fff',[x+.69,y+1.0,z+1.28],[0,0,0],1,{uv:tr.co,ao:0})}for(let i=0;i<F.p.length;i+=3)ghim.push(K.co[Math.floor(i/3/20)][0]);
 const co=F.xong(mc,g,false),co0=Float32Array.from(F.p);
 const L=[t.xong(M.tho,g),N.xong(M.nhan,g),H.xong(mc,g),D.xong(M.den,g,false)];
 // tối thì cửa sổ các nhà lên đèn
 const E=new Khoi;K.sang.forEach(([x,y,z,w,h],i)=>{if(i%4!==2)E.them(P(w,h),['#ffcf7a','#ffb858','#ffe0a0'][i%3],[x,y,z],[0,0,0],1,{ao:0})});K.sangHong.forEach(([x,y,z,s],i)=>{if(i%3)E.them(P(.84,1.24),'#ffc46a',[x,y,z],[0,s*Math.PI/2,0],1,{ao:0})});const den=E.xong(M.cua,g,false);den.visible=false;
 const dem=troi(bac),sk=mesh(P(130,74),new T.MeshBasicMaterial({map:dem[0],toneMapped:false}),[2,19,-46],{to:g,c:0,r:0});
 const q={g,bac,co,co0,ghim,den,sk,troi:dem,mc,tr,di:[],r};noiNguoi(q,bac,r);nhaRieng(q,bac,r);return CO[v]=q}

// trời: ngày và lúc lên đèn
function troi(bac){const f=(A,may,am)=>tex((()=>{const[c,x]=TX.cv(1024,640),g=x.createLinearGradient(0,0,0,640),r=rng(bac?9:14);A.forEach((m,i)=>g.addColorStop(i/(A.length-1),m));x.fillStyle=g;x.fillRect(0,0,1024,640);for(let i=0;i<(bac?16:11);i++){const X=r()*1024,Y=60+r()*360,s=40+r()*70;for(let k=0;k<9;k++){const a=X+(k-4)*s*.42,b=Y-Math.sin(k/8*Math.PI)*s*.34+(r()-.5)*14,R=s*(.34+.3*Math.sin(k/8*Math.PI)),e=x.createRadialGradient(a,b,0,a,b,R);e.addColorStop(0,`rgba(${may},${am})`);e.addColorStop(.6,`rgba(${may},${am*.6})`);e.addColorStop(1,`rgba(${may},0)`);x.fillStyle=e;x.fillRect(a-R,b-R,2*R,2*R)}}return c})());
 return bac?[f(['#93a9b4','#b3c2c6','#ced6d3','#dfe0d6'],'236,240,238',.5),f(['#26304a','#4b5476','#8f83a0','#d9a58c'],'150,140,170',.28)]:[f(['#4fa9cf','#86cadb','#c4e6e2','#fbedcb'],'255,255,250',.62),f(['#3b3767','#77508a','#cf6f7c','#ffb673'],'255,176,150',.3)]}

// ---- hàng quán miền Bắc: đào quất, ông đồ cho chữ, nồi bánh chưng, gánh hàng hoa
function sapBac({T0:t,N,C0:H,D,tr},r){
 // ông đồ ngồi chiếu, sau lưng treo chữ
 t.them(B(2.7,.04,1.7),'#b83a2a',[-4.5,.13,2.3]);t.them(B(2.5,.045,1.5),'#d9b25a',[-4.5,.132,2.3]);ban(t,[-4.4,.12,2.75],1.5,.6,.42,'#8a1d14','#6d3a20');H.them(P(.5,.44),'#fff',[-4.65,.6,2.75],[-Math.PI/2,0,.1],1,{uv:tr.d0,ao:0});H.them(P(.5,.44),'#fff',[-4.1,.6,2.72],[-Math.PI/2,0,-.12],1,{uv:tr.d2,ao:0});N.them(C(.09,.1,.08,10),'#1c1a22',[-3.82,.6,2.8]);
 t.o([-4.45,.54,2.1],0,.94,()=>nguoi(t,{ao:'#23212b',quan:'#efeae0',toc:'#d8d4ca',khan:1,ngoi:1,tay:[.35,.9]}));
 for(const x of[-5.9,-3.45])t.them(C(.035,.04,2.7,6),'#a9b455',[x,1.4,1.2]);t.them(C(.025,.025,2.6,5),'#a9b455',[-4.68,2.62,1.2],[0,0,Math.PI/2]);for(let i=0;i<4;i++)H.them(P(.5,.5),'#fff',[-5.55+i*.58,2.18-(i%2)*.1,1.22],[0,0,0],1,{uv:tr['d'+i],ao:0});
 dan(t,[-3.35,.1,3.3],-1.9,.82,{ao:'#e85d86',quan:'#fff2e8',dai:1,dai2:1});
 // hàng đào bên góc ngõ
 for(const[x,z,h]of[[7.7,3.1,2.7],[8.7,2.6,3],[7.2,4.5,2.2],[8.6,4.4,2.5]]){t.them(tien([[.001,0],[.3,0],[.42,.42],[.46,.5],[.001,.46]],11),'#7a5a44',[x,.02,z]);cayHoa(t,H,tr.chum,[x,.2,z],r,h,24,'#fff')}
 dan(t,[6.6,.02,4.7],-.5,1,{ao:'#5a6b4a',quan:'#2e2c30',non:1,tay:[.3,1.2]});
 // quất xếp hàng trước tiệm mứt và gần mép đường
 for(const[x,z,s]of[[-6.6,3,1],[-7.7,3.1,.86],[2.95,3.05,.84],[-5.6,9.9,.95],[-4.5,10.4,1],[-3.3,10.1,.9]])quatCay(t,[x,.1,z],r,s);
 // nồi bánh chưng đỏ lửa, bàn xếp bánh mới vớt
 cum([t,N,D],[-4.1,0,7.2],0,1,()=>{ N.them(C(.5,.5,.86,18),v=>new T.Color(v.y>.36?'#a9acac':'#8b8e90'),[0,.62,0]);for(const a of[0,2.1,4.2])t.them(B(.3,.24,.26),'#7a4a36',[Math.cos(a)*.5,.1,Math.sin(a)*.5],[0,-a,0]);D.them(ICO(.3,1),'#ff9a2a',[0,.12,.25],[0,0,0],[1.2,.55,.8],{ao:0});for(let i=0;i<4;i++)t.them(C(.06,.07,1,6),'#5b3a28',[(i-1.5)*.16,.08,.6],[Math.PI/2-.1,(i-1.5)*.2,0]);
 ban(t,[1.55,0,.3],1.7,.8,.5,'#7a8f4a');for(let i=0;i<9;i++){const x=.95+(i%4)*.38,y=.65+(i/4|0)*.2;t.them(B(.33,.19,.33),'#5f8a3e',[x+(i>3?.18:0),y,.3]);t.them(B(.34,.196,.035),'#e8dca8',[x+(i>3?.18:0),y,.3]);t.them(B(.035,.196,.34),'#e8dca8',[x+(i>3?.18:0),y,.3])}
 t.o([.75,.36,-.6],.3,.94,()=>nguoi(t,{ao:'#8a4a5c',quan:'#2a2830',toc:'#cfcac0',bui:1,ngoi:1,tay:[.5,.7]}));});
 // xe đạp chở cành đào
 N.o([2.9,0,5.9],.2,1.05,()=>xeDap(N));for(let i=0;i<5;i++)cayHoa(t,H,tr.chum,[2.25+i*.12,.72,6+(i-2)*.12],r,1.5+r()*.4,7);
 dan(t,[3.75,0,5.4],-.3,1,{ao:'#4a6a86',quan:'#33303a',tay:[.2,.9]});
 // gánh hoa
 t.o([-6.6,0,5.3],.3,1,()=>{nguoi(t,{ao:'#7a4a34',quan:'#1f1d22',non:1,tay:[1.1,.35]});t.them(ONG([[-1.25,1.28,0],[0,1.5,0],[1.25,1.28,0]],.03,8,5),'#c99a5a');for(const s of[-1,1]){for(const a of[-.2,.2])t.them(C(.008,.008,.92,3),'#d8c090',[s*1.22+a,.84,0],[0,0,s*a*.6]);t.them(tien([[.001,0],[.34,0],[.44,.2],[.41,.2],[.001,.1]],14),'#b98a4a',[s*1.22,.3,0]);for(let i=0;i<13;i++){const a=i*2.4,R=.1*Math.sqrt(i);t.them(ICO(.1,0),s>0?['#f7f0ea','#f5b8c8','#e8688f'][i%3]:['#f4c430','#fff0b0','#e8842a'][i%3],[s*1.22+Math.cos(a)*R,.62-R*.3,Math.sin(a)*R])}t.them(ICO(.3,1),'#5b8a44',[s*1.22,.45,0],[0,0,0],[1.1,.5,1.1])}});
 for(let i=0;i<8;i++)hoaChau(t,[3.6+(i%4)*.74,0,9.6+(i/4|0)*.72],r,[['#f4c430','#f7dc6a'],['#e8688f','#f7b8c8'],['#f7f2ea','#fbe6a8']][i%3],.95)}

// ---- hàng quán miền Nam: mai vàng, dưa hấu, vạn thọ, cà phê vợt, sạp bao lì xì
function sapNam({T0:t,N,C0:H,D,tr},r){
 // sạp dưa hấu
 t.them(B(3,.05,2),'#3f86b8',[-4.8,.13,2.55]);for(let i=0;i<8;i++)duaHau(t,[-6.0+(i%4)*.72,.44,2.95-(i/4|0)*.62],1,i);for(let i=0;i<3;i++)duaHau(t,[-5.62+i*.72,.92,2.65],1,i*2);duaHau(t,[-4.9,1.38,2.62],1.02,1);for(let i=0;i<3;i++)duaHau(t,[-3.65+(i%2)*.1,.42,3.2-i*.6],.9,i);
 du(t,[-5,.1,2],1.75,['#e2452f','#fbf0d8'],3);H.them(P(.44,.44),'#fff',[-4.9,1.4,2.96],[0,0,Math.PI/4],1,{uv:tr.d0,ao:0});t.o([-3.6,.1,2.1],.5,.98,()=>nguoi(t,{ao:'#8a5a9a',quan:'#8a5a9a',non:1,tay:[.4,1.1]}));
 // hàng mai vàng ở góc hẻm
 for(const[x,z,h]of[[7.7,3.1,2.6],[8.8,2.7,2.9],[7.2,4.6,2.2],[8.5,4.6,2.4]]){t.them(tien([[.001,0],[.34,0],[.46,.4],[.52,.44],[.48,.5],[.001,.44]],12),'#b5603a',[x,.02,z]);cayHoa(t,H,tr.chum,[x,.2,z],r,h,24,'#ffe2a0')}
 dan(t,[6.5,.02,4.8],-.5,1,{ao:'#3f7f9a',quan:'#3a3630',toc:'#2a1a14',tay:[.3,1.2]});
 // sạp bao lì xì, đồ trang trí đỏ rực
 ban(t,[-6.1,0,5.7],2,.9,.72,'#c4291c');for(const x of[-7.05,-5.15])t.them(C(.03,.03,2.6,5),'#d8d4c8',[x,1.3,5.4]);for(const y of[2.5,1.95])t.them(C(.02,.02,1.95,5),'#d8d4c8',[-6.1,y,5.4],[0,0,Math.PI/2]);for(let i=0;i<7;i++){H.them(P(.27,.27),'#fff',[-6.9+i*.27,1.72,5.42],[0,0,i%2?Math.PI/4:0],1,{uv:tr['d'+i%4],ao:0});if(i%2)lonDen(D,N,[-6.9+i*.27,2.24,5.4],.42,['#e23a22','#f2b92e'][i%4===1?0:1])}for(let i=0;i<14;i++)t.them(B(.2,.02,.28),['#d8301c','#f2b92e','#e8486a'][i%3],[-6.9+(i%7)*.27,.79+(i%2)*.02,5.55+(i/7|0)*.34],[0,(r()-.5)*.5,0]);
 dan(t,[-6.1,0,4.8],0,.98,{ao:'#f2b21c',quan:'#fff6ea',dai:1,dai2:1,tay:[.3,.6]});
 // cà phê cóc: bàn ghế nhựa
 ban(t,[10.4,.1,3],.7,.7,.62,0,'#e2452f');for(const[x,z]of[[9.75,3.1],[11,3.2]])ghe(t,[x,.1,z],'#3f86b8');
 // xe hủ tiếu gõ
 cum([t,N,H,D],[-3.7,0,7.1],.16,1,()=>{t.them(B(2.2,.7,.95),'#d9e2e0',[0,.95,0]);H.them(P(2.1,.52),'#fff',[0,.95,.49],[0,0,0],1,{uv:tr.b4,ao:0});for(const x of[-.85,.85])N.them(vong(.3,.05,5,18),'#2a282c',[x,.32,.36]);for(const x of[-1,1])t.them(C(.03,.03,1.5,5),'#c9ccd0',[x,2,-.3]);t.them(B(2.4,.08,1.3),'#e2452f',[0,2.76,-.05]);N.them(C(.34,.34,.44,16),'#c3c8ca',[-.5,1.5,0]);N.them(C(.26,.26,.36,16),'#c3c8ca',[.25,1.48,.05]);for(let i=0;i<4;i++)N.them(tien([[.001,0],[.08,0],[.16,.12],[.15,.12],[.001,.03]],10),'#fbf6ea',[.72+(i%2)*.02,1.32+i*.05,.2]);D.them(S(.1,8,6),'#ffd27a',[0,2.5,.1],[0,0,0],1,{ao:0})});
 t.o([-2.15,0,6.6],-.5,1,()=>nguoi(t,{ao:'#e8e0cc',quan:'#4a5a6a',toc:'#2a1a14',tay:[.9,.4]}));
 // chợ hoa sát mép đường
 for(let i=0;i<13;i++)hoaChau(t,[-5.4+(i%5)*.8+(i>4?.3:0)+(i>9?.3:0),0,9.9+(i/5|0)*.66],r,[['#f6a81a','#ee7a1a'],['#f8d43a','#fbe88a'],['#e8486a','#f79ab0'],['#f6a81a','#f8d43a']][i%4],1);for(let i=0;i<8;i++)hoaChau(t,[3.5+(i%4)*.78,0,9.6+(i/4|0)*.72],r,[['#f8d43a','#fbe88a'],['#ee7a1a','#f6a81a'],['#b84a9a','#e09ac8']][i%3],1);
 for(const[x,z,s]of[[2.95,3.05,.84],[-7.6,3.1,.9]])quatCay(t,[x,.1,z],r,s);
 // xe ba gác chở mai
 cum([t,N],[5,0,6.9],Math.PI-.3,1,()=>{t.them(B(1.9,.1,1.15),'#2f7f86',[-.5,.62,0]);for(const s of[-1,1]){t.them(B(1.9,.24,.05),'#3f9a9a',[-.5,.78,s*.56]);N.them(vong(.34,.06,5,18),'#26242a',[-.6,.36,s*.66])}N.them(vong(.34,.06,5,18),'#26242a',[1.1,.36,0]);t.them(C(.03,.03,1.3,5),'#2f7f86',[.75,.8,0],[0,0,1.1]);t.them(C(.025,.025,.8,5),'#b9bcc0',[.95,1.16,0],[Math.PI/2,0,0])});for(const[x,z]of[[5.0,6.75],[5.75,7.1],[5.5,6.6]]){chauDat(t,[x,.68,z],.24,'#b5603a');cayHoa(t,H,tr.chum,[x,.78,z],r,1.7,13,'#ffe2a0')}}

// ---- người đi lại trên phố: mỗi người một lưới nhỏ, chạy qua chạy lại chậm rãi
const loangT=()=>{const[c,x]=TX.cv(64),g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'rgba(28,12,6,.62)');g.addColorStop(1,'rgba(28,12,6,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return tex(c)};
function noiNguoi(q,bac,r){const di=(f,o)=>{const K=new Khoi;f(K);const m=K.xong(M.tho,q.g,false);m.position.set(o.x,o.y||0,o.z);m.rotation.y=o.ry??(o.v>0?Math.PI/2:-Math.PI/2);q.di.push({m,x0:-13,x1:15,r:.5,...o,p:r()*6})};
 // mẹ con đi chợ Tết về
 di(K=>{nguoi(K,bac?{ao:'#c2365f',vien:'#f2a6bd',quan:'#f6f0e4',dai:1,dai2:1,tay:[.5,.35]}:{ao:'#e8a01c',vien:'#f8d874',quan:'#f6f0e4',dai:1,dai2:1,tay:[.5,.35]});K.them(B(.34,.36,.2),'#d8301c',[-.52,.55,.05]);for(let i=0;i<4;i++)K.them(ICO(.09,0),['#f3921d','#6fa040','#f4c430'][i%3],[-.52+(i-1.5)*.08,.76,.05])},{x:-1.4,z:4.6,v:.42});
 di(K=>{K.o([0,0,0],0,.7,()=>nguoi(K,{ao:'#c4291c',vien:'#f0c25a',quan:'#f0e2b4',dai:1,no:1,be:.7,tay:[.4,2.5]}));K.them(C(.006,.006,1.3,3),'#fff',[.34,1.85,0]);for(const[a,b,c]of[[0,2.6,'#e8486a'],[-.2,2.42,'#f2c02e'],[.2,2.4,'#3f9ac0']])K.them(S(.19,10,8),v=>new T.Color(c).multiplyScalar(.9+v.y),[.34+a,b,0],[0,0,0],[1,1.18,1],{ao:0})},{x:-2.4,z:4.75,v:.42,nhun:1.7});
 di(K=>nguoi(K,{ao:bac?'#4d5f7a':'#f0f0ea',quan:'#33303a',tay:[.2,.5]}),{x:3.2,z:5.6,v:-.5});
 di(K=>{nguoi(K,{ao:bac?'#5a3b63':'#8a4a6a',quan:'#1d1a1c',toc:'#d9d3c8',bui:1,tay:[.6,.3]});K.them(C(.02,.02,1,5),'#7a4a2a',[-.62,.5,.1])},{x:9,z:4.9,v:-.26,nhun:.6});
 di(K=>K.o([0,0,0],0,.66,()=>nguoi(K,{ao:'#2f7d6b',quan:'#c4291c',be:.7,tay:[1.9,1.9]})),{x:4.4,y:.02,z:.2,v:0,ry:-.3,nhay:1});
 // xe máy chở cây về nhà ăn Tết
 const xe=(mau,mu,ao,z,v,x,cho)=>{const K=new Khoi;K.o([0,0,0],0,1.12,()=>{xeMay(null,K,mau);K.o([-.12,.98,0],Math.PI/2,.86,()=>nguoi(K,{ao,quan:'#33303a',mu,ngoi:1,tay:[.5,.5]}));if(cho==='quat')quatCay(K,[-.86,.86,0],r,.74);else if(cho==='hop'){K.them(B(.5,.42,.46),'#d8301c',[-.86,1.1,0]);K.them(B(.52,.44,.08),'#f2c02e',[-.86,1.1,0]);K.them(B(.42,.3,.4),'#e8dcc0',[-.86,1.46,0]);K.them(B(.08,.31,.42),'#d8301c',[-.86,1.46,0])}});const m=K.xong(M.nhan,q.g,false);m.position.set(x,0,z);m.rotation.y=v>0?0:Math.PI;q.di.push({m,x0:-17,x1:19,v,x,z,r:1,xe:1,p:0})};
 xe(bac?'#c4382a':'#3f8fc0','#f2c02e',bac?'#3f5a6e':'#e8e0cc',7.4,1.9,-8,'quat');xe('#e9e4d6','#d8301c',bac?'#8a3a4a':'#5a8a5a',8.1,-1.5,12,'hop');
 const I=q.bong=new T.InstancedMesh(P(1,1),new T.MeshBasicMaterial({map:M.loang??=loangT(),transparent:true,depthWrite:false}),q.di.length);I.frustumCulled=false;I.raycast=()=>{};q.g.add(I);
 // cánh hoa bay trong gió
 const n=LOW?34:54,H=q.canh=new T.InstancedMesh(new T.CircleGeometry(.075,5),std({color:bac?'#f9a9c0':'#ffcf3e',emissive:bac?'#a02a50':'#a86000',emissiveIntensity:.35,side:T.DoubleSide,roughness:.8}),n);H.frustumCulled=false;H.raycast=()=>{};q.g.add(H);q.cp=[...Array(n)].map(()=>[-9+r()*20,r()*9,-1+r()*11,r()*6,.5+r()*.6]);
 if(bac)q.g.add(TET.mua(16,11,LOW?170:260,[1,0,5]));
 // khói nồi bánh chưng hay xe hủ tiếu
 const kt=(()=>{const[c,x]=TX.cv(64),g=x.createRadialGradient(32,32,1,32,32,31);g.addColorStop(0,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return tex(c)})();q.khoi=[...Array(5)].map((_,i)=>{const s=new T.Sprite(new T.SpriteMaterial({map:kt,transparent:true,depthWrite:false,opacity:0}));s.raycast=()=>{};q.g.add(s);return s})}

// ---- đồ Tết của riêng nhà mình, hiện dần theo việc đã làm
function nhaRieng(q,bac,r){const nhom=(k,f,bong=true)=>{const g=new T.Group,K=new Khoi,H=new Khoi,D=new Khoi;f(K,H,D);if(K.i.length)K.xong(M.tho,g,bong);if(H.i.length)H.xong(q.mc,g,bong);if(D.i.length)D.xong(M.den,g,false);g.visible=false;q.g.add(g);q.nha[k]=g};q.nha={};const tr=q.tr;
 nhom('lien',(K,H)=>{for(const[s,u]of[[-1,tr.l1],[1,tr.l2]]){H.them(P(.42,1.87),'#fff',[s*(NW-.2),2.3,1.6],[0,0,0],1,{uv:u,ao:0});K.them(C(.03,.03,.54,6),'#e2b04a',[s*(NW-.2),3.26,1.6],[0,0,Math.PI/2]);K.them(C(.03,.03,.54,6),'#e2b04a',[s*(NW-.2),1.34,1.6],[0,0,Math.PI/2])}},false);
 nhom('neu',K=>{const x=-2.95,z=2.95;K.them(ONG([[x,.1,z],[x+.05,3.6,z],[x+.12,6.6,z],[x+.5,8.2,z+.1],[x+1.3,8.7,z+.2]],.07,26,7),'#a9b455');for(let i=1;i<9;i++)K.them(vong(.08,.018,4,10),'#7c8a38',[x+.012*i,.1+i*.8,z],[Math.PI/2,0,0]);for(let i=0;i<14;i++){const a=i*1.3,k=(i%7)/7;K.them(S(.32,7,5),i%2?'#6f9440':'#86ab4e',[x+.4+k*.9+Math.cos(a)*.2,8.1+k*.6,z+.15+Math.sin(a)*.24],[0,-a,-.4],[1,.07,.22],{ao:0})}K.them(C(.012,.012,.9,4),'#c4291c',[x+1.3,8.2,z+.2]);K.them(vong(.27,.025,5,20),'#c79a5a',[x+1.3,7.7,z+.2],[1.3,0,0]);for(let i=0;i<5;i++){const a=i*TAU/5;K.them(B(.12,.3,.012),i%2?'#e2b04a':'#d8301c',[x+1.3+Math.cos(a)*.26,7.42,z+.2+Math.sin(a)*.26],[0,a,0])}K.them(P(.44,1.7),'#d3261d',[x+.36,5.5,z+.06])});
 nhom('cay',(K,H)=>{for(const s of[-1,1]){K.them(tien([[.001,0],[.26,0],[.42,.42],[.47,.46],[.44,.54],[.001,.46]],14),bac?'#e8e4d8':'#b5603a',[s*1.72,.1,2.75]);cayHoa(K,H,tr.chum,[s*1.72,.3,2.75],r,1.9,18)}});
 nhom('den',(K,H,D)=>{day(K,[-NW-.3,NC+.02,1.86],[NW+.3,NC+.02,1.86],.12,.014,'#6b4a34',17,(p,i)=>D.them(S(.075,8,6),['#ffd27a','#ff9a5a','#fff0b8'][i%3],[p[0],p[1]-.08,p[2]],[0,0,0],1,{ao:0}))},false);
 nhom('me',K=>dan(K,[-.62,.26,1.15],.12,.94,bac?{ao:'#6a4a7c',quan:'#1d1a1c',bui:1,tay:[.3,2.4]}:{ao:'#8a558c',quan:'#1d1a1c',bui:1,tay:[.3,2.4]}));
 nhom('ong',K=>{dan(K,[.62,.26,1.1],-.12,.96,{ao:'#7a2230',vien:'#d9a441',quan:'#f0ece0',toc:'#e8e2d6',khan:1,dai:1,tay:[.3,.35]});dan(K,[.12,.26,1.35],0,.62,{ao:'#c4291c',vien:'#f0c25a',quan:'#f0e2b4',dai:1,no:1,be:.7,tay:[2.3,2.3]})})}

// ================= xóm giềng quanh phòng khách: sân, chậu cây, nhà hàng xóm. Không đổ bóng để nắng vẫn vào nhà như cũ
const XOM={};
function dungXom(v){const q=CO[v]||dungPho(v),bac=v==='bac',tr=q.tr,r=rng(bac?23:37),g=new T.Group,t=new Khoi,N=new Khoi,H=new Khoi,K=[t,N,H],X0=3.6;
 const dat=new Khoi;dat.them(P(56,22),bac?'#a99c8c':'#b8a68c',[0,-.12,-6.4],[-Math.PI/2,0,0],1,{ao:0});for(const s of[-1,1]){dat.them(P(1.15,9.4),'#6f5138',[s*(X0+.62),-.1,.1],[-Math.PI/2,0,0],1,{ao:0});t.them(B(.12,.16,9.4),'#b5674a',[s*(X0+1.22),-.04,.1],[0,0,0],1,{ao:0})}dat.xong(M.tho,g,false,false);
 const bui=(x,z,k,hg)=>{for(let i=0;i<6;i++)H.them(P(.85*k,.85*k),hg?'#fff':['#7fb04c','#98c45c','#6a9a40'][i%3],[x+(r()-.5)*.5*k,.3*k+r()*.5*k,z+(r()-.5)*.6*k],[-.5+(r()-.5)*.9,r()*3,0],1,{uv:hg?tr.hoagiay:tr.tan,tam:[x,-.3,z],ao:0})};
 // luống cây sát hai bên tường nhà
 for(const s of[-1,1])for(let i=0;i<8;i++){const z=-4+i*1.18,x=s*(X0+.62)+(r()-.5)*.2,k=(i*3+(s>0?1:0))%8;
  if(k===0||k===5)quatCay(t,[x,-.08,z],r,.62);else if(k===2||k===6)hoaChau(t,[x,-.08,z],r,bac?['#f4c430','#f7dc6a']:['#f6a81a','#ee7a1a'],.95);else if(k===3){t.them(tien([[.001,0],[.3,0],[.44,.34],[.42,.62],[.3,.72],[.33,.78],[.27,.78],[.24,.7],[.001,.6]],14),bac?'#7a5a44':'#9a5236',[x,-.08,z]);t.them(new T.CircleGeometry(.27,14),'#5f8f98',[x,.62,z],[-Math.PI/2,0,0],1,{ao:0})}else bui(x,z,1,k===7)}
 // hàng xóm: nhà trệt mái ngói, mái quay ra mọi phía cho đỡ đều
 const nha=(x,z,w,sau,cao,ry,mau,cua)=>cum(K,[x,-.12,z],ry,1,()=>{const a=.5,d=sau/2+.4,L=d/Math.cos(a);t.them(B(w,cao,sau,4),mau,[0,cao/2,0]);for(const u of[-1,1])H.them(oVuong(w+.6,L,Math.max(2,Math.round(w/1.4)),3),'#fff',[0,cao+Math.tan(a)*d/2-.1,u*d/2],[u>0?-Math.PI/2+a:-Math.PI/2-a,0,0],1,{uv:tr.ngoi});t.them(C(.13,.13,w+.7,8),'#8d4128',[0,cao+Math.tan(a)*d-.08,0],[0,0,Math.PI/2]);for(const u of[-1,1]){const f=new T.Shape;f.moveTo(-sau/2,0);f.lineTo(0,Math.tan(a)*sau/2);f.lineTo(sau/2,0);t.them(new T.ShapeGeometry(f),mau,[u*w/2,cao,0],[0,Math.PI/2,0])}for(let i=0,n=Math.floor(w/2);i<n;i++){const X=(i-(n-1)/2)*(w/n);t.them(B(1.15,1.45,.1),'#f4ead2',[X,cao*.56,sau/2+.02]);H.them(P(.95,1.25),cua,[X,cao*.56,sau/2+.09],[0,0,0],1,{uv:tr.chop})}}),
 m=bac?['#e2ab58','#cfc4a4','#d99a5c','#e6b96a']:['#f3a48c','#f6d47c','#8fc4de','#c6dc94'],c=bac?'#4d8066':'#4f9a9a';
 nha(-8.6,-1.2,8,5,2.9,Math.PI/2,m[0],c);nha(8.8,.4,9,5,2.7,-Math.PI/2,m[1],c);nha(-4.6,-11.2,6.6,4.4,3.3,0,m[2],c);nha(3.2,-11.6,7.4,4.6,3,0,m[3],c);nha(11.4,-10.8,6.6,4.4,3.5,0,m[0],c);nha(-12.4,-11,7,4.4,3.1,0,m[1],c);nha(-15.5,1,8,5,3.2,Math.PI/2,m[3],c);nha(15.8,1.4,8,5,3,-Math.PI/2,m[2],c);
 // tán cây nhô sau mái, dây cờ và lồng đèn ngang ngõ sau
 for(const[x,h,R]of[[-.8,4.6,1.5],[7.4,4.9,1.7],[-8.7,4.7,1.6]])cayTo({T0:t,C0:H,tr},[x,-.1,-9.6],r,h,R,22,bac?['#8db45c','#74a04e','#a8b85a']:['#7fc04a','#9ad05a','#62a03c']);
 day(N,[-6,5.3,-8.6],[7,5.1,-8.6],.5,.014,'#6b4a34',11,(p,i)=>i%2?t.them(tien([[.001,-.3],[.15,-.3],[.33,-.16],[.38,0],[.33,.16],[.15,.3],[.001,.3]],10),['#e23a22','#f2b92e',bac?'#e23a22':'#ef6a9a'][i%3],[p[0],p[1]-.24,p[2]],[0,0,0],.72,{ao:0}):t.them(new T.ConeGeometry(.17,.34,3),['#d8301c','#f2c02e','#e8688f','#3f9a86'][(i/2|0)%4],[p[0],p[1]-.2,p[2]],[Math.PI,0,0],[1,1,.12],{ao:0}));
 // cổng và lối ra ngõ phía trước, xe của nhà
 cum(K,[5.6,-.1,6.6],2.5,1,()=>bac?xeDap(N,'#3f5f8a'):xeMay(null,N,'#c4382a'));for(const[x,z]of[[-4.6,6],[4.4,5.4],[-5.4,7.2]])hoaChau(t,[x,-.1,z],r,bac?['#f4c430','#f7dc6a']:['#f6a81a','#ee7a1a'],1.1);
 t.xong(M.tho,g,false,false);N.xong(M.nhan,g,false,false);H.xong(q.mc,g,false,false);return XOM[v]=g}

// ---- biển tên nhà: sơn son chữ vàng, viết lại mỗi khi đổi tên
function vietTen(s){if(!bienM){const[c,x]=TX.cv(1024,240);bienX=x;bienM=std({map:tex(c),roughness:.5,emissive:'#fff',emissiveMap:null,emissiveIntensity:0});x.textAlign='center';x.textBaseline='middle'}if(s===tenCu)return;tenCu=s;const x=bienX,w=1024,h=240,g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#c5301f');g.addColorStop(.5,'#a8231a');g.addColorStop(1,'#841710');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#f2c96a';x.lineWidth=14;x.strokeRect(14,14,w-28,h-28);x.lineWidth=4;x.strokeRect(34,34,w-68,h-68);for(const X of[96,w-96])hoa(x,X,h/2,50,VUNG.bac);x.shadowColor='#4a0d08';x.shadowOffsetY=6;x.fillStyle='#ffe08a';chu(x,s,w/2,h/2+8,132,w-310);x.shadowColor='transparent';bienM.map.needsUpdate=true}
const bienTen=(w,to,p,rx=0)=>{const q=mesh(B(w,w*.234,.1),[0,0,0,0,bienM,0].map(m=>m||(M.khungBien??=std({color:'#e2b04a',roughness:.45,metalness:.3}))),p,{to});q.rotation.x=rx;return q};

const bo=new T.Object3D;
function chay(dt,t){const q=CO[VUNG.v];if(!phoG?.visible||!q?.g.visible)return;const p=q.co.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=q.co0[i*3],k=x-q.ghim[i]+.0;p.setZ(i,q.co0[i*3+2]+Math.sin(t*3.2-k*3.4+q.ghim[i])*.13*Math.max(0,k));p.setY(i,q.co0[i*3+1]-.1*k*k*.4+Math.sin(t*2.1-k*2)*.03*k)}p.needsUpdate=true;
 q.di.forEach((o,i)=>{const m=o.m;if(o.v){m.position.x+=o.v*dt;if(o.v>0&&m.position.x>o.x1)m.position.x=o.x0;if(o.v<0&&m.position.x<o.x0)m.position.x=o.x1}const f=(t*Math.abs(o.v||0)*7*(o.nhun||1)+o.p);if(o.xe)m.position.y=Math.sin(t*19+i)*.012;else if(o.nhay)m.position.y=(o.y||0)+Math.abs(Math.sin(t*4.2))*.24;else if(o.v){m.position.y=(o.y||0)+Math.abs(Math.sin(f))*.07;m.rotation.z=Math.sin(f)*.05}bo.position.set(m.position.x,.035,m.position.z);bo.rotation.set(-Math.PI/2,0,0);bo.scale.set(o.xe?2.7:1.15,o.xe?1.2:.95,1).multiplyScalar(m.visible?1:0);bo.updateMatrix();q.bong.setMatrixAt(i,bo.matrix)});q.bong.instanceMatrix.needsUpdate=true;
 q.cp.forEach((c,i)=>{c[1]-=dt*c[4]*.55;c[0]+=dt*(.35+.3*Math.sin(t+i));if(c[1]<.05){c[1]=9;c[0]=-9+(i*7.3%19)}bo.position.set(c[0],c[1],c[2]);bo.rotation.set(t*1.3+i,t*.9+i*2,i);bo.scale.set(1,.7,1);bo.updateMatrix();q.canh.setMatrixAt(i,bo.matrix)});q.canh.instanceMatrix.needsUpdate=true;
 q.khoi.forEach((s,i)=>{const k=(t*.22+i/5)%1;s.position.set((q.bac?-4.1:-4.2)+Math.sin(t*.7+i*2)*.18*k+k*.4,1.1+(q.bac?0:.7)+k*2.6,q.bac?7.2:7.1);s.scale.setScalar(.5+k*1.5);s.material.opacity=.55*Math.sin(Math.PI*k)});
 // nhà mình: biển tên đung đưa rất nhẹ để mời chạm
 phoG.userData.bien.scale.setScalar(1+.018*Math.sin(t*2.4))}

RM.L.pho=()=>{phoG=room('pho',400);vietTen('Nhà Mình');const b=phoG.userData.bien=bienTen(4,phoG,[0,NC+.95,1.62],-.16);b.castShadow=true;return phoG};
return{M,CO,NW,NC,
 // lúc bước vào nhà, người đang ở ngay lối đi thì tránh ra
 nhuong(){for(const o of CO[VUNG.v].di)if(Math.abs(o.m.position.x)<3&&o.m.position.z>1)o.m.visible=false},
 quanh(g,toi){const x=XOM[VUNG.v]||dungXom(VUNG.v);if(x.parent!==g)g.add(x);for(const k in XOM)XOM[k].visible=XOM[k]===x;CO[VUNG.v].mc.emissiveIntensity=toi?.3:.1},Khoi,To,HINH,chay,bienTen,vietTen,
 // o: {ten, toi, mon:{lien,neu,cay,den,me,ong}}
 dat(o){const g=RM.get('pho'),q=CO[VUNG.v]||dungPho(VUNG.v);if(!q.g.parent)g.add(q.g);for(const k in CO)CO[k].g.visible=CO[k]===q;tenCu=tenCu+(g.userData.v===VUNG.v?'':' ');g.userData.v=VUNG.v;vietTen(o.ten);for(const o of q.di)o.m.visible=true;for(const k in q.nha)q.nha[k].visible=!!o.mon?.[k];q.den.visible=!!o.toi;q.sk.material.map=q.troi[o.toi?1:0];M.den.emissiveIntensity=o.toi?1.15:.35;q.mc.emissiveIntensity=o.toi?.38:.1;bienM.emissiveMap=bienM.map;bienM.emissiveIntensity=o.toi?.45:.12;chay(0,0);return q}}})();
