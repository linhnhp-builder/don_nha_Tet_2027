// ================= 23 tháng Chạp: Bắc thả cá chép, Nam hoá bộ cò bay, ngựa chạy
function tha(){
  const g=RM.get('ao'),w=p=>p.clone().add(g.position),thau=new T.Group,C0=V(0,.27,4.35),items=[],song=[];let xong=0,end=false;
  thau.position.copy(C0);g.add(thau);mesh(new T.LatheGeometry([[.001,.05],[1.02,.05],[1.12,.1],[1.42,.62],[1.5,.66],[1.5,.61],[1.2,.05],[1.06,0],[.001,0]].map(p=>new T.Vector2(...p)),60),W.mat.alu,null,{to:thau});
  const nc=mesh(new T.CircleGeometry(1.36,44),W.phy({color:'#a9cfc6',roughness:.06,transparent:true,opacity:.6}),[0,.52,0],{to:thau,c:0});nc.rotation.x=-Math.PI/2;
  const ring=(x,z,k=1)=>{const m=new T.MeshBasicMaterial({color:'#f2fbf8',transparent:true,opacity:.7,depthWrite:false}),q=mesh(new T.RingGeometry(.8,1,48),m,[x,.04,z],{to:g,c:0,r:0});q.rotation.x=-Math.PI/2;song.push(q);tw(1.3,e=>{q.scale.setScalar((.2+out(e)*1.5)*k);m.opacity=.6*(1-e)},()=>{g.remove(q);m.dispose();q.geometry.dispose()})};
  const giot=(x,z)=>{for(let i=0;i<16;i++){const q=spr(.09+Math.random()*.1,1);q.material.color.set('#dff3f2');q.position.copy(w(V(x,.1,z)));q.userData.v=V((Math.random()-.5)*2.4,1.6+Math.random()*2.2,(Math.random()-.5)*2);q.userData.g=7;scene.add(q);bits.push(q)}};
  for(let i=0;i<3;i++){const o=TET.ca(i);o.scale.setScalar(.86);g.add(o);items.push({o,i,r:.62,hq:quat(.1,.4,.25),hs:1.05,a:i*TAU/3,st:'thau'})}
  const dr=dragger({items,surf(p){const q=onY(p,1.25);return V(cl(q.x-g.position.x,-2.7,2.7),1.25,cl(q.z,-5,4.6))},
    grab(it){it.st='tay';S.nuoc(.35);say('')},
    snap(it,p){const q=onY(p,.1);if(!q||q.z>1.75)return null;return{id:it.i,p:V(cl(q.x-g.position.x,-2.4,2.4),.02,cl(q.z,-4.6,1.4)),q:quat(.35,0,0),s:.95}},
    put(it){it.lock=true;it.st='boi';it.h=Math.random()*TAU;it.t=0;const p=it.o.position;S.nuoc(.9);giot(p.x,p.z);ring(p.x,p.z);wait(.2,()=>ring(p.x,p.z,1.3));buzz([10,30,14]);if(++xong===3)wait(2.4,bay)},
    rest(it){it.busy=true;lerpPose(it.o,V(C0.x,.8,C0.z),quat(0,0,0),.86,.3,()=>{it.busy=false;it.st='thau';S.nuoc(.3)})}});
  function bay(){end=true;look('troi');items.forEach((it,i)=>wait(i*.45,()=>{it.st='bay';const o=it.o,p0=o.position.clone(),q0=o.quaternion.clone();S.nuoc(.6);giot(p0.x,p0.z);ring(p0.x,p0.z,1.4);tw(2.6,e=>{const k=e*e*.4+e*.6;o.position.set(p0.x*(1-k)+Math.sin(e*7+i*2)*.7,.1+k*9.2,p0.z*(1-k)-k*5.5);o.quaternion.slerpQuaternions(q0,quat(1.15,Math.sin(e*7+i*2)*.5,0),Math.min(1,e*4));o.scale.setScalar(.95+k*.35);if(Math.random()<.75)spark(w(o.position.clone().add(V(0,-.4,.2))));},()=>{o.visible=false})}));S.chuong();wait(3.1,()=>finish())}
  look('ao',true);
  return{live:1,T:{w,items,C0},begin(){say('Kéo từng con cá ra ao');ghost(w(V(0,.9,4.3)),w(V(0,.4,-.6)),.7)},
    down(p){if(dr.down(p))ghost()},move(p){dr.move(p)},up(){dr.up()},
    tick(dt,t){dr.tick(dt);const n=O.aoNuoc.material.normalMap;n.offset.set(t*.012,t*.018);
      items.forEach((it,i)=>{const o=it.o;o.userData.quay(t+i,it.st==='tay'?2.2:it.st==='bay'?1.6:.8);
        if(it.st==='thau'&&!it.busy){it.a+=dt*.75;o.position.set(C0.x+Math.cos(it.a)*.72,C0.y+.42+Math.sin(t*2+i)*.02,C0.z+Math.sin(it.a)*.72);o.rotation.set(0,-it.a+Math.PI,0)}
        if(it.st==='boi'){it.t+=dt;const p=o.position;let d=Math.sin(it.t*.8+i*2)*.9;const xa=Math.abs(p.x)>2||p.z<-4||p.z>.9;if(xa){const goc=Math.atan2(-(0-p.x),-(-1.5-p.z));let e=goc-it.h;e=Math.atan2(Math.sin(e),Math.cos(e));d=e*2.6}it.h+=d*dt;const v=.95+.35*Math.sin(it.t*2);p.x-=Math.sin(it.h)*v*dt;p.z-=Math.cos(it.h)*v*dt;p.y+=(-.04-p.y)*dt*3;o.quaternion.slerp(quat(0,it.h,0),Math.min(1,dt*7));if(Math.random()<dt*.7)ring(p.x,p.z,.45)}});
      showMarks(dr.cur?[{id:'x',p:w(V(-1.3,.2,-1)),z:1.3},{id:'y',p:w(V(1.2,.2,-.6)),z:1.3},{id:'z',p:w(V(0,.2,-2.4)),z:1.3}]:null)},
    leave(){g.remove(thau,...song);items.forEach(i=>g.remove(i.o))}}}
CHORE['ong-tao']=()=>VUNG.bac?tha():dotLua({to:[{k:'co',bay:'co'},{k:'ngua',bay:'ngua'}],loi:'Kéo cò bay, ngựa chạy vô thau lửa',quatSau:[1],xong:2.4});
