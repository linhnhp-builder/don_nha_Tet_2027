// ================= chiều mùng Hai: bầu cua, đặt bằng kẹo
function dice(){
  const g=RM.get('chieu'),w=p=>p.clone().add(g.position),BW=4.8,BH=3.2,BZ=-1.35,ban=mesh(new T.PlaneGeometry(BW,BH),std({map:TET.banBau(),roughness:.8}),[0,.02,BZ],{to:g,c:0});ban.rotation.x=-Math.PI/2;
  const O2=i=>V(((i%3)-1)*BW/3,.03,BZ+((i/3|0)-.5)*BH/2),D0=V(0,.02,2.05),bo=new T.Group,up0=new T.Group;bo.position.copy(D0);g.add(bo);
  mesh(new T.LatheGeometry([[.001,.05],[.9,.05],[1.3,.16],[1.36,.17],[1.33,.13],[.94,.01],[.001,0]].map(p=>new T.Vector2(...p)).reverse(),50),O.su??=W.phy({color:'#eef0ea',roughness:.16,side:T.DoubleSide}),null,{to:bo});
  const t6=RM.mt('o6',()=>TX.outer(6));t6.wrapS=T.RepeatWrapping;mesh(new T.LatheGeometry([[.001,1.02],[.4,1.02],[.42,.94],[.8,.74],[1.04,.38],[1.1,.02],[1.05,.02],[.98,.36],[.76,.66],[.001,.9]].map(p=>new T.Vector2(...p)),50),W.phy({map:t6,roughness:.18,side:T.DoubleSide}),null,{to:up0});up0.position.y=.1;bo.add(up0);
  const xx=[0,1,2].map(i=>{const q=TET.xucXac();q.scale.setScalar(.8);bo.add(q);return q}),XP=[[-.38,.18],[.36,.24],[.02,-.36]],items=[],them=[];
  const HOME=i=>V(-.95+i*.95,.02,4.15);for(let i=0;i<3;i++){const o=TET.keo(i);o.position.copy(HOME(i));o.rotation.y=.5-i*.4;o.scale.setScalar(1.15);g.add(o);items.push({o,i,r:.5,hq:quat(0,.4,0),hs:1.25})}
  let st2='dat',van=1,nang=0,lac=null,mo=null,rs=[0,0,0],tong=0;
  // xoay để mặt i ngửa lên
  const N6=[V(1,0,0),V(-1,0,0),V(0,1,0),V(0,-1,0),V(0,0,1),V(0,0,-1)],ngua=(q,i,a)=>{q.quaternion.setFromAxisAngle(up,a).multiply(new T.Quaternion().setFromUnitVectors(N6[i],up))};
  const xep=()=>xx.forEach((q,i)=>{q.position.set(XP[i][0],.33,XP[i][1]);ngua(q,rs[i],i*1.3+van)});rs=[0,1,2];xep();up0.visible=true;
  const tren=()=>items.filter(i=>i.at!=null).length,HD=()=>say(tren()<3?'Đặt kẹo vào ô mình thích':'Giữ bát, lắc qua lắc lại');
  const dr=dragger({items,surf(p){const q=onY(p,.6);return V(cl(q.x-g.position.x,-2.5,2.5),.6,cl(q.z,-3,4.5))},
    snap(it,p){const q=onY(p,.03);if(!q)return null;const x=q.x-g.position.x,z=q.z-BZ;if(Math.abs(x)>BW/2+.1||Math.abs(z)>BH/2+.15)return null;const c=cl(Math.floor((x+BW/2)/(BW/3)),0,2),r=z<0?0:1,k=r*3+c,n=items.filter(o=>o!==it&&o.at===k).length,b=O2(k);return{id:k,p:b.clone().add(V(-.34+n*.36,0,.3-n*.16)),q:quat(0,.5-n*.5,0),s:1.1}},
    put(it){S.cham();S.go(72+it.i*2,.4);HD();if(tren()===3)ghost(w(D0.clone().add(V(-.8,.8,.6))),w(D0.clone().add(V(.8,.8,.6))),.6)},
    rest(it){it.busy=true;lerpPose(it.o,HOME(it.i),quat(0,.5-it.i*.4,0),1.15,.25,()=>it.busy=false)}});
  const trung=p=>{const q=scr(w(D0.clone().add(V(0,.5,0))));return Math.hypot(q.x-p.x,q.y-p.y)<unit(w(D0))*1.35};
  function ketQua(){st2='xem';const dem=[0,0,0,0,0,0];rs.forEach(i=>dem[i]++);say(rs.map(i=>TET.CON[i]).join(', ')+'!');S.su(74,.6);let duoc=0;
    items.forEach(it=>{const k=dem[it.at];if(k){duoc+=k;for(let j=0;j<k;j++){const o=TET.keo(it.i),p=it.o.position.clone();o.scale.setScalar(.01);o.position.copy(p);g.add(o);them.push(o);lerpPose(o,p.clone().add(V(.3+j*.12,.06+j*.26,-.12)),quat(0,j+1,0),1.05,.45,()=>{S.cham();spark(w(o.position),5)},1)}}});
    tong+=duoc;if(duoc){wait(.5,()=>{S.su(81,.6);buzz([12,40,12])})}
    wait(1.5,()=>say(duoc?`Trúng rồi, thêm ${duoc} viên kẹo`:v2('Trượt rồi, kẹo vẫn là của mình','Trật rồi, kẹo vẫn là của mình')));
    wait(3.2,()=>{them.splice(0).forEach(o=>lerpPose(o,V(2.1,.2,3.6),null,.3,.4,()=>g.remove(o),.8));if(van>=3){st2='het';finish();return}van++;items.forEach(it=>{it.at=null;it.busy=true;lerpPose(it.o,HOME(it.i),quat(0,.5-it.i*.4,0),1.15,.4,()=>it.busy=false,.5)});tw(.45,e=>{const k=1-ez(e);up0.position.set(3.6*k,.1+k*2.6,-.4*k);up0.rotation.x=0;up0.rotation.z=-.5*k},()=>{S.cham();st2='dat';nang=0;say(`Ván ${van} trên 3, đặt kẹo đi`)})})}
  look('bau',true);
  return{live:1,T:{w,items,O2,D0,HOME,get st(){return st2},get van(){return van},get rs(){return rs}},begin(){HD();ghost(w(HOME(1).add(V(0,.3,0))),w(O2(1).add(V(0,.3,0))),.8)},
    down(p){if(st2==='dat'){if(tren()&&trung(p)&&!items.some(i=>i.at==null&&i.busy)){ghost();lac={x:p.x,y:p.y};return}if(dr.down(p))ghost()}else if(st2==='mo'&&p.y>VH*.3){mo={y:p.y};ghost()}},
    move(p){if(lac){const u=unit(w(D0)),dx=(p.x-lac.x)/u,dy=(p.y-lac.y)/u;lac.x=p.x;lac.y=p.y;const d=Math.hypot(dx,dy);nang+=d;bo.userData.x=cl((bo.userData.x||0)+dx,-.9,.9);bo.userData.r=cl(dx*2,-.35,.35);if(d>.03){rub(d*.7,1700);if(Math.random()<d*2.2)S.goc(.22);if((nang*2|0)%2)buzz(4)}if(nang>1)say('');xx.forEach((q,i)=>q.rotation.set(Math.random()*6,Math.random()*6,0));return}
      if(mo){const k=cl((mo.y-p.y)/(VH*.16),0,1);up0.position.y=.1+k*1.4;up0.rotation.x=-.4*k;if(k>=1){mo=null;tw(.45,e=>{const k=ez(e);up0.position.set(3.6*k,1.5+k*1.2,-.4*k);up0.rotation.x=-.4*(1-k);up0.rotation.z=-.5*k});ketQua()}return}dr.move(p)},
    up(){if(lac){lac=null;bo.userData.x=0;bo.userData.r=0;rs=[0,1,2].map(()=>Math.random()*6|0);xep();if(nang>4.5){st2='mo';S.cham();say('Vuốt lên để mở bát');ghost(w(D0.clone().add(V(0,.4,.6))),w(D0.clone().add(V(0,2.4,-.6))),.3)}else HD();return}if(mo){mo=null;const y=up0.position.y,r=up0.rotation.x;tw(.15,e=>{up0.position.y=y+(.1-y)*e;up0.rotation.x=r*(1-e)});return}dr.up()},
    tick(dt,t){dr.tick(dt);const u=bo.userData,k=Math.min(1,dt*20);bo.position.x+=((u.x||0)-bo.position.x)*k;bo.position.y+=((lac?.35:.02)-bo.position.y)*k;bo.rotation.z+=(-(u.r||0)-bo.rotation.z)*k;xx.forEach(q=>q.visible=!lac);
      const sang=st2==='xem'?[...new Set(rs)].map(i=>({id:i,p:w(O2(i).add(V(0,.5,.15))),z:1.7})):dr.cur?[0,1,2,3,4,5].map(i=>({id:i,p:w(O2(i).add(V(0,.5,.2))),z:1.1})):null;showMarks(sang,st2==='xem'?undefined:dr.near?.id)},
    leave(){g.remove(ban,bo,...them);items.forEach(i=>i.o.parent?.remove(i.o))}}}
CHORE['bau-cua']=dice;
