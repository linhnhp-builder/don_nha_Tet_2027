// ================= sân nhà dùng chung: lá trên cây, thau lửa
// lá mọc theo nhánh của cây hoa. Trả về lưới lá và danh sách từng lá, gốc toạ độ là gốc cây.
function laCay(tree,n,h){
  const s=new T.Shape,b=VUNG.bac;s.moveTo(0,0);s.quadraticCurveTo(b?.17:.3,.42,0,1);s.quadraticCurveTo(b?-.17:-.3,.42,0,0);
  const q=new T.ShapeGeometry(s,5),p=q.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,Math.abs(p.getX(i))*.5-.22*p.getY(i)**2);q.computeVertexNormals();
  const im=new T.InstancedMesh(q,std({color:'#fff',roughness:.6,side:T.DoubleSide}),n),r=TX.rng(77),tips=tree.userData.tips,L=[],C0=['#4f8a3a','#5f9a42','#3f7a34','#7aa648'].map(c=>new T.Color(c));
  for(let i=0;i<n;i++){const t=tips[r()*tips.length|0],k=h*(b?.135:.11)*(.75+r()*.5);L.push({p:V(t.x+(r()-.5)*.1,t.y+(r()-.5)*.08,t.z+(r()-.5)*.1),r:[(r()-.5)*1.6+.5,r()*TAU,(r()-.5)*1.8],k,on:1,v:null});im.setColorAt(i,C0[r()*4|0])}
  im.castShadow=im.receiveShadow=true;im.frustumCulled=false;const o=new T.Object3D;
  const dat=(i,k=1)=>{const a=L[i];o.position.copy(a.p);o.rotation.set(...a.r);o.scale.setScalar(Math.max(.0001,a.k*k));o.updateMatrix();im.setMatrixAt(i,o.matrix);im.instanceMatrix.needsUpdate=true};L.forEach((_,i)=>dat(i));return{im,L,dat}}
// quạt nan
function quatNan(){const g=new T.Group,m=std({map:O.dan1??=W.tex(TX.weave('#d8b06a','#a87a34'),{rep:[4,4]}),roughness:.9,side:T.DoubleSide}),q=mesh(new T.CircleGeometry(.62,30,-.35,Math.PI+.7),m,[0,.2,0],{to:g});mesh(new T.TorusGeometry(.62,.03,6,36,Math.PI+.7),std({color:'#b5321c',roughness:.8}),[0,.2,0],{to:g}).rotation.z=-.35;mesh(new T.CylinderGeometry(.045,.05,1.1,10),std({color:'#8a6027',roughness:.8}),[0,-.35,0],{to:g});return RM.fuse(g)}
// đốt giấy cúng: kéo từng tờ vào thau, lửa yếu thì quạt
function dotLua({to,loi,quatSau=[],xong}){
  const g=TET.san({neu:true}),w=p=>p.clone().add(g.position),lo=TET.lo(),P0=V(0,0,1.7),items=[],qn=quatNan();let chay=0,stage=0,nang=0,on=false,lx=null,bay=[],end=false;
  lo.position.copy(P0);lo.scale.setScalar(1.12);g.add(lo,qn);qn.visible=false;
  to.forEach((t,i)=>{const o=TET.toGiay(t.k,.98,1.2),x=(i-(to.length-1)/2)*Math.min(1.25,3.5/to.length);o.position.set(x,.62,4.25+Math.abs(x)*-.12);o.rotation.set(-.5,-x*.12,-x*.05);g.add(o);items.push({o,k:t.k,bay:t.bay,r:.5,hq:quat(-.2,0,0),hs:1,p0:o.position.clone(),q0:o.quaternion.clone()})});
  const tam=V(0,1.5,1.7);
  const dr=dragger({items,surf(p){const q=onZ(p,2.5);return V(cl(q.x-g.position.x,-2.4,2.4),cl(q.y,.6,5),2.5)},
    snap(it,p){const q=scr(w(tam));return Math.hypot(q.x-p.x,q.y-p.y)<unit(w(tam))*1.35+14?{id:'lo',p:V(0,1.5,1.9),q:quat(-.5,0,.12),s:.86}:null},
    rest(it){it.busy=true;lerpPose(it.o,it.p0,it.q0,1,.25,()=>it.busy=false)},
    put(it){it.lock=true;chay++;S.lua(1);buzz(14);ghost();say('');lo.userData.dich=1;
      tw(1.5,e=>{it.o.userData.chay(e);it.o.position.y=1.5-.75*e*e;it.o.rotation.z=.12+e*.5},()=>g.remove(it.o));
      for(let i=0;i<16;i++)wait(.2+Math.random()*1.2,()=>spark(w(V((Math.random()-.5)*.9,1.1,1.8))));
      if(it.bay){const b=TET.bongBay(it.bay);g.add(b);bay.push(b);wait(.55,()=>{S.chuong();tw(3,e=>{const k=out(e);b.position.set(Math.sin(e*5)*.5+(it.bay==='co'?-.2:.2),1.7+k*3.7,1.5-e*1.6);b.scale.setScalar(1.3+k*1);b.material.opacity=Math.sin(Math.PI*Math.pow(e,.6))})})}
      const con=items.some(q=>!q.lock);
      wait(1.7,()=>{lo.userData.dich=con?.5:.75;if(con&&quatSau.includes(chay)){stage=1;nang=0;lo.userData.dich=.13;items.forEach(q=>q.busy=true);qn.visible=true;qn.position.set(1.7,1.2,3.1);say('Lửa sắp tắt, phe phẩy quạt');ghost(w(V(-1.4,1.3,3)),w(V(1.4,1.3,3)),.4)}else if(!con&&!end){end=true;look('khoi');wait(xong||1.3,()=>finish())}else say(loi)})}});
  look('lo',true);
  return{live:1,T:{w,items,tam,lo,get stage(){return stage}},begin(){say(loi);ghost(w(items[0].p0),w(V(0,1.6,2)),.8)},
    down(p){on=true;lx=null;ghost();if(!stage)dr.down(p)},
    move(p){if(!on)return;if(!stage)return dr.move(p);const q=onZ(p,3.1);if(!q)return;const x=q.x-g.position.x;if(lx!==null){const d=Math.abs(x-lx);nang+=d;rub(d*.5,700);qn.userData.x=x;qn.userData.vx=(x-lx)*3;lo.userData.dich=.13+Math.min(.8,nang*.075);if(nang>9.5){stage=0;qn.visible=false;lo.userData.dich=.8;S.lua(1.2);buzz(18);items.forEach(q=>q.busy=false);say(loi)}}lx=x},
    up(){on=false;lx=null;if(!stage)dr.up()},
    tick(dt,t){dr.tick(dt);if(qn.visible){const u=qn.userData;qn.position.x+=((u.x??1.5)-qn.position.x)*Math.min(1,dt*18);u.vx=(u.vx||0)*Math.exp(-dt*6);qn.rotation.z=-cl(u.vx,-1,1)*.8;qn.rotation.y=Math.sin(t*3)*.12}showMarks(dr.cur?[{id:'lo',p:w(tam),z:2}]:null,dr.near?.id)},
    leave(){lo.userData.go();g.remove(lo,qn,...bay);items.forEach(i=>i.o.parent?.remove(i.o))}}}
