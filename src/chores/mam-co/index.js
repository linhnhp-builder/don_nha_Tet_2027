// ================= mùng Hai: bày mâm cỗ Bắc, dọn mâm cơm Nam
function feast(){
  const g=RM.get('chieu'),w=p=>p.clone().add(g.position),mam=TET.mam(),M0=V(0,.02,-1.05),items=[],khoi=[];let xong=false,sm=0,dua=null;mam.position.copy(M0);g.add(mam);
  const CHO=[V(0,.09,0),...[0,1,2,3,4,5].map(i=>V(Math.sin(i*TAU/6)*1.52,.09,Math.cos(i*TAU/6)*1.52))].map(v=>v.add(M0)),slot=Array(7).fill(null),NONG=['mang','gac','nem','kho','qua','lap'];
  TET.MAM[VUNG.v].forEach((k,i)=>{const o=TET.mon(k),t=i<4,x=t?-1.74+i*1.16:-1.2+(i-4)*1.2,z=t?2.55:3.8;o.position.set(x,.02,z);o.scale.setScalar(.82);o.rotation.y=i;g.add(o);items.push({o,k,m:TET.MON[k],r:.66,hq:quat(.12,i,0),hs:1.06,p0:o.position.clone(),q0:o.quaternion.clone()})});
  const dr=dragger({items,surf(p){const q=onY(p,.95);return V(cl(q.x-g.position.x,-2.5,2.5),.95,cl(q.z,-3.6,4.4))},
    grab(it){ghost();say(`${it.m.n}: ${it.m.y}`)},off(it){slot[it.from]=null},on(it,s){slot[s.id]=it},
    snap(it,p){let b=null,bd=1e9;CHO.forEach((c,i)=>{if(slot[i])return;const q=scr(w(c)),d=Math.hypot(q.x-p.x,q.y-p.y);if(d<bd){bd=d;b=i}});return b!==null&&bd<unit(w(CHO[b]))*.95+12?{id:b,p:CHO[b],q:it.q0,s:1}:null},
    put(it){S.cham();S.su(65+items.indexOf(it)*2,.35);buzz(12);if(slot.every(Boolean)&&!xong){xong=true;don()}},
    rest(it){it.busy=true;lerpPose(it.o,it.p0,it.q0,.82,.28,()=>it.busy=false)}});
  function don(){say('');look('mamgan');dua=new T.Group;const m=std({color:'#6b2a16',roughness:.4});for(let i=0;i<4;i++){const p=new T.Group,a=i*TAU/4+.78;p.position.set(M0.x+Math.sin(a)*2.86,.05,M0.z+Math.cos(a)*2.86);p.rotation.y=a;for(const s of[-.05,.05]){const q=mesh(new T.CylinderGeometry(.022,.034,1.5,8),m,[s,.03,0],{to:p});q.rotation.z=Math.PI/2;q.position.set(0,.03,s)}dua.add(p)}g.add(dua);dua.position.y=1.4;tw(.5,e=>dua.position.y=1.4*(1-ez(e)),()=>S.go(74,.5));wait(1.2,()=>finish())}
  look('mam',true);
  return{live:1,T:{w,items,CHO},begin(){say(v2('Kéo từng món vào mâm','Kéo từng món vô mâm'));ghost(w(items[0].p0.clone().add(V(0,.4,0))),w(CHO[0].clone().add(V(0,.4,0))),.8)},
    down(p){dr.down(p)},move(p){dr.move(p)},up(){dr.up()},
    tick(dt){dr.tick(dt);sm+=dt;if(sm>.16){sm=0;const N=items.filter(i=>i.at!=null&&NONG.includes(i.k)),it=N[Math.random()*N.length|0];if(it){const q=new T.Sprite(new T.SpriteMaterial({map:TET.khoiT(),transparent:true,depthWrite:false,opacity:0}));q.position.copy(w(it.o.position)).add(V((Math.random()-.5)*.4,.45,(Math.random()-.5)*.3));q.userData.t=0;scene.add(q);khoi.push(q)}}
      for(let i=khoi.length-1;i>=0;i--){const q=khoi[i],u=q.userData;u.t+=dt;q.position.y+=dt*.5;q.position.x+=Math.sin(u.t*3+i)*dt*.1;q.scale.setScalar(.25+u.t*.4);q.material.opacity=.34*Math.sin(Math.PI*Math.min(1,u.t/1.8));if(u.t>1.8){scene.remove(q);q.material.dispose();khoi.splice(i,1)}}
      showMarks(dr.cur?CHO.map((c,i)=>slot[i]?null:{id:i,p:w(c),z:1.1}):null,dr.near?.id)},
    leave(){g.remove(mam);if(dua)g.remove(dua);items.forEach(i=>i.o.parent?.remove(i.o));khoi.forEach(q=>scene.remove(q))}}}
CHORE['mam-co']=feast;
