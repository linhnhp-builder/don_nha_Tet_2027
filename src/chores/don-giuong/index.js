// ================= 25: dọn cả phòng ngủ cho mẹ về, bốn bước, nghỉ giữa chừng thì lần sau làm tiếp
// mỗi bước trả về { begin, down, move, up, tick }, xong thì gọi qua()
const TEN_BUOC=['Mở cửa sổ','Gom đồ','Gầm giường','Dọn giường'];
// chấm tròn ở mép trên: đang ở bước mấy. Gọi không có gì thì ẩn
function ghiBuoc(i,L){const e=$('buoc');e.hidden=i===undefined;if(e.hidden)return;e.innerHTML=L.map((_,k)=>`<i class="${k<i?'ok':k===i?'nay':''}"></i>`).join('')+'<span></span>';e.lastChild.textContent=L[i];e.setAttribute('aria-label',`Bước ${i+1} trên ${L.length}: ${L[i]}`)}
function phongNgu(){
 const ID='don-giuong',g=RM.get('giuong'),w=p=>p.clone().add(g.position),cua=cuaSo(),nang=nangVao(),gio=gioDo(),hop=hopBanh(),anh=tamAnh(),P_GIO=V(2.8,0,3.6),P_TU=V(3.4,1.1,-2.72),P_ANH=V(3.15,1.62,-2.45),sach=[0,1];
 let b=cl(sv.buoc[ID]|0,0,3),cs=null,S0=null,bui=1,giuong=null;const them=[];
 g.add(cua.g,nang.g,gio,hop.g);gio.position.copy(P_GIO);hop.g.position.set(-.5,0,2.62);hop.g.rotation.y=.3;
 // phòng đóng cửa thì hơi dịu, mở cửa là sáng bừng
 const sangPhong=()=>{const k=(cua.k[0]+cua.k[1])/2;if(!S0)S0=[W.sun.intensity,W.hemi.intensity];W.sun.intensity=S0[0]*(.42+.58*k);W.hemi.intensity=S0[1]*(.74+.26*k);nang.sang(k,bui)};
 // đồ rơi vãi: áo quần vào giỏ, sách lên tủ
 const DO=[['ao','#e0603e','#ffe3b8',[.75,1.24,.75],.5],['ao','#f2b93c','#b3331e',[-2.85,.02,1.7],1.3],['quan','#3f7fa6','#d8eef2',[-1.75,.02,4.25],-.5],['sach',2,0,[.95,.1,4.35],.4],['sach',4,0,[-.95,1.3,1.5],-.6]].map(([k,c,d,p,r],i)=>{const o=new T.Group;if(k==='sach'){const q=RM.book(c);q.scale.setScalar(.72);q.rotation.z=Math.PI/2;q.position.y=.12;o.add(q)}else o.add(doVai(k,c,d,i+2));o.position.set(...p);o.rotation.y=r;g.add(o);return{o,k,i,r:.62,hq:quat(0,r,0),hs:1,p0:o.position.clone(),q0:o.quaternion.clone()}});
 const choDo=it=>{if(it.k==='sach'){const n=it.i===3?0:1;return{p:V(P_TU.x-.05,P_TU.y+.02+n*.3,P_TU.z-.1),q:quat(0,1.57+n*.25,0),s:.8}}const n=it.i;return{p:V(P_GIO.x+(n-1)*.16,.62+n*.17,P_GIO.z+(n-1)*.06),q:quat(.35-n*.3,n*1.9,.3-n*.25),s:.62}};
 const datDo=()=>DO.forEach(it=>{const c=choDo(it);it.o.position.copy(c.p);it.o.quaternion.copy(c.q);it.o.scale.setScalar(c.s);it.at='x'});
 const datAnh=()=>{anh.position.copy(P_ANH);anh.rotation.set(-.12,-.3,0);anh.scale.setScalar(.92);g.add(anh)},catHop=()=>{hop.g.position.set(-3.1,0,3.4);hop.nap.position.y=hop.H+.02};
 // những bước đã xong thì bày sẵn
 if(b>0){cua.mo(0,1);cua.mo(1,1)}if(b>1)datDo();if(b>2){catHop();datAnh()}
 const BUOC=[
 // ---- kéo hai cánh cửa chớp ra hai bên
 ()=>{let i=-1,x0=0,k0=0;return{begin(){say(v2('Kéo hai cánh cửa cho nắng vào','Kéo hai cánh cửa cho nắng vô'));chi()},
  down(p){const c=scr(w(V(0,4.95,-3.8)));i=p.x<c.x?0:1;if(cua.k[i]>=1)i=-1;else{x0=p.x;k0=cua.k[i];S.go(60,.5)}},
  move(p){if(i<0)return;const d=(i?p.x-x0:x0-p.x)/(unit(w(V(0,4.95,-3.8)))*1.9),k=cl(k0+d,0,1);if(Math.abs(k-cua.k[i])>.01)rub(Math.abs(k-cua.k[i])*2,520);cua.mo(i,Math.max(k,cua.k[i]*.0+k));sangPhong();if(k>.72)het()},
  up(){if(i>=0&&cua.k[i]>.3)het();else i=-1}};
  function het(){const j=i,a=cua.k[j];i=-1;S.goc(.5);buzz(12);ping(.7);ghost();tw(.35,e=>{cua.mo(j,a+(1-a)*out(e));sangPhong()},()=>{if(cua.k[0]>=1&&cua.k[1]>=1){say('');for(let n=0;n<8;n++)spark(w(V((Math.random()-.5)*3,4+Math.random()*2,-3.4)));qua()}else chi()})}
  function chi(){const s=cua.k[0]<1?-1:1;ghost(w(V(s*.35,4.9,-3.7)),w(V(s*2.3,4.9,-3.2)),.6)}},
 // ---- gom đồ
 ()=>{const con=()=>DO.find(i=>i.at==null),chi=()=>{const c=con();if(c)ghost(w(c.p0.clone().add(V(0,.3,0))),w(c.k==='sach'?P_TU.clone().add(V(0,.4,0)):P_GIO.clone().add(V(0,1.1,0))),1.6)},loi=()=>v2('Quần áo vào giỏ, sách lên tủ','Quần áo vô giỏ, sách lên tủ'),
  dich=it=>it.k==='sach'?P_TU.clone().add(V(0,.3,0)):P_GIO.clone().add(V(0,.8,0));
  const dr=dragger({items:DO,surf(p){const h=onY(p,2);return V(cl(h.x-120,-3.5,3.6),2,cl(h.z,-3,5.2))},grab(it){ghost();say(it.k==='sach'?'Sách để lên tủ đầu giường':v2('Cho vào giỏ giặt','Bỏ vô giỏ giặt'))},
   snap(it,p){const q=scr(w(dich(it)));return Math.hypot(q.x-p.x,q.y-p.y)<unit(w(dich(it)))*1.1+18?{id:'x',...choDo(it)}:null},
   put(it){it.lock=true;it.k==='sach'?S.go(65+it.i,.6):S.vai(.7);ping(.65);shadowDirty=2;const n=DO.filter(i=>i.at!=null).length;if(con())say(loi());else{say('');qua()}},
   rest(it){it.busy=true;const o=it.o.position;lerpPose(it.o,V(cl(o.x,-3.2,3.3),Math.abs(o.x)<2&&Math.abs(o.z)<2.8?1.28:.05,o.z),it.q0,1,.28,()=>{it.busy=false;S.vai(.4)})}});
  return{items:DO,begin(){say(loi());chi()},down:p=>dr.down(p),move:p=>dr.move(p),up:()=>dr.up(),tick(dt){dr.tick(dt);const c=dr.cur;showMarks(c?[{id:'x',p:w(dich(c)),z:1.9}]:null,dr.near?.id)}}},
 // ---- hộp bánh quy dưới gầm giường
 ()=>{let s='keo',p0=null,z0=0,it=null,dr=null;const X0=hop.g.position.x;
  const moHop=()=>{s='cho';look('hopban');say('Hộp bánh quy! Mở ra xem');wait(.7,()=>{s='nap';ghost(w(V(X0,.5,4.9)),w(V(X0,1.8,3.6)),.5)})};
  const batNap=()=>{s='cho';ghost();S.su(72,.5);S.goc(.4);buzz(16);say('');lerpPose(hop.nap,V(-1.5,.1,.5),quat(.1,.4,0),1,.55,()=>{say(v2('Ơ, toàn kim chỉ của mẹ…','Ủa, toàn kim chỉ của mẹ…'));S.cham();wait(1.9,()=>{g.add(anh);anh.position.set(X0+.1,.3,4.9);anh.rotation.set(-1.2,0,0);anh.scale.setScalar(.3);S.xong();for(let i=0;i<8;i++)spark(w(V(X0+(Math.random()-.5),.8,4.9)));lerpPose(anh,V(X0+.1,1.75,4.9),quat(-.55,0,0),1,.9,()=>{say('Có cả tấm ảnh Tết năm nào');wait(2.1,()=>{look('phongngu');say('Để lên tủ đầu giường nhé');s='anh';it={o:anh,r:.9,hq:quat(-.5,0,0),hs:1,p0:anh.position.clone(),q0:anh.quaternion.clone()};
   dr=dragger({items:[it],surf(p){const h=onY(p,2.3);return V(cl(h.x-120,-3.4,3.6),2.3,cl(h.z,-3,5.4))},snap(_,p){const q=scr(w(P_ANH));return Math.hypot(q.x-p.x,q.y-p.y)<unit(w(P_ANH))*1.3+18?{id:'tu',p:P_ANH,q:quat(-.12,-.3,0),s:.92}:null},grab(){ghost()},
    put(){it.lock=true;S.goc(.5);ping(.8);say('');const h0=hop.g.position.clone();lerpPose(hop.nap,V(0,hop.H+.02,0),quat(0,0,0),1,.4,()=>{S.su(67,.4);lerpPose(hop.g,V(-3.1,0,3.4),null,1,.5,qua,.5)})},rest(q){q.busy=true;lerpPose(q.o,q.p0,q.q0,1,.28,()=>q.busy=false)}});wait(.5,()=>{if(s==='anh'&&!it.lock)ghost(w(it.p0),w(P_ANH),.9)})})})})})};
  return{get s(){return s},get anh(){return it},begin(){say('Có gì dưới gầm giường kìa. Kéo ra xem');ghost(w(V(X0,.5,3.2)),w(V(X0,.4,5.2)),.5)},
   down(p){ghost();if(s==='keo'){const h=onY(p,.3);p0=h.z;z0=hop.g.position.z}else if(s==='nap'){p0=p}else if(s==='anh')dr.down(p)},
   move(p){if(s==='keo'&&p0!==null){const h=onY(p,.3),z=cl(z0+(h.z-p0)*1.1,2.62,4.9),d=z-hop.g.position.z;if(d>0){hop.g.position.z=z;rub(d*2,480);shadowDirty=2}if(z>4.5){p0=null;S.goc(.6);buzz(12);lerpPose(hop.g,V(X0,0,4.9),null,1,.2,moHop)}}else if(s==='nap'&&p0){const k=cl((p0.y-p.y)/(unit(w(V(X0,.5,4.9)))*.8),0,1);hop.nap.position.y=hop.H+.02+k*.3;hop.nap.rotation.x=-k*.3;if(k>=1){p0=null;batNap()}}else if(s==='anh')dr.move(p)},
   up(){if(s==='nap'&&p0){hop.nap.position.y>hop.H+.12?batNap():lerpPose(hop.nap,V(0,hop.H+.02,0),quat(0,0,0),1,.15);}p0=null;dr?.up()},
   tick(dt){dr?.tick(dt);showMarks(dr?.cur?[{id:'tu',p:w(P_ANH),z:1.9}]:null,dr?.near?.id)}}},
 // ---- trải chiếu, vuốt mền, gấp, đặt gối
 ()=>giuong=bed(()=>{delete sv.buoc[ID];ghiBuoc();look('phongngu');wait(.5,()=>finish())})];
 function vaoBuoc(dau){ghiBuoc(b,TEN_BUOC);cs=BUOC[b]();look(b===3?'giuong':'phongngu',dau);if(!dau)wait(b===3?.9:.35,()=>cs.begin())}
 // xong một bước: nhớ lại ngay, lỡ tắt máy thì lần sau vào thẳng bước kế
 function qua(){b++;sv.buoc[ID]=b;store.set();cs={begin(){}};S.xong();const k=b;if(k===2){const a=bui;tw(1,e=>{bui=a*(1-e*.7);sangPhong()})}wait(.75,()=>vaoBuoc())}
 vaoBuoc(true);
 return{live:1,T:{w,get b(){return b},get buoc(){return cs},cua,DO,hop,P_TU,P_GIO,P_ANH,get stage(){return giuong?.T.stage},get items(){return giuong?.T.items},get HOME(){return giuong?.T.HOME},get f(){return giuong?.T.f}},
  begin(){cs.begin()},down(p){cs.down?.(p)},move(p){cs.move?.(p)},up(p){cs.up?.(p)},tick(dt,t){if(!S0)sangPhong();nang.tick(t);cs.tick?.(dt,t)},
  leave(){giuong?.leave();g.remove(cua.g,nang.g,gio,hop.g,anh);DO.forEach(i=>g.remove(i.o));cua.bo();nang.bo();for(const q of[gio,hop.g,anh,...DO.map(i=>i.o)])q.traverse(o=>{if(!o.isMesh)return;o.geometry.dispose();if(q!==gio)for(const m of[o.material].flat())m.map?.dispose()})}}}
CHORE['don-giuong']=phongNgu;
