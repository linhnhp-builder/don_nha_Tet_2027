// ================= mùng Một: xông đất, chúc Tết, lì xì
function luck(){
  const g=TET.san({neu:true}),w=p=>p.clone().add(g.position),khach=[],bao=[],items=[];let luot=0,st2='',p0=null,cui=0,cuiM=0,end=false,nhan=0;
  const khay=new T.Group;khay.position.set(0,.55,5.2);mesh(W.rbox(2.3,.1,.95,.05),std({color:'#a8261c',roughness:.35}),null,{to:khay});mesh(new T.CylinderGeometry(.42,.55,.56,24),std({color:'#6d1f1c',roughness:.5}),[0,-.32,0],{to:khay});g.add(khay);
  // mỗi lượt khách: ai, đứng đâu, nói gì
  const LUOT=[
    {ai:['co'],o:[[0,1.5]],loi:v2('Năm mới, chúc cả nhà an khang!','Năm mới, chúc gia đình dồi dào sức khoẻ!'),cho:1},
    {ai:['ong','ba'],o:[[-.85,1.5],[.85,1.5]],loi:v2('Ông bà mừng tuổi cháu, hay ăn chóng lớn nhé!','Ông bà lì xì con nè, năm mới ngoan nghen!'),cho:2},
    {ai:['gai','trai','ti'],o:[[-1.5,1.9],[0,1.7],[1.5,1.9]],loi:v2('Chúng cháu chúc cô chú năm mới vui vẻ ạ!','Tụi con chúc cô chú sống lâu trăm tuổi!'),tre:1}];
  function vao1(){const L=LUOT[luot];khach.length=0;L.ai.forEach((k,i)=>{const o=TET.nguoi(k),s=i-(L.ai.length-1)/2,x0=(s||(luot%2?1:-1))*1.2+Math.sign(s||(luot%2?1:-1))*4.6;o.position.set(x0,0,L.o[i][1]);g.add(o);const q={o,k,x0,z:L.o[i][1],x:L.o[i][0],di:1,xong:0,nhay:0,cui:0,ph:Math.random()*6};khach.push(q);tw(1.5+i*.15,e=>{const e2=e<.92?e/.92:1;o.position.x=x0+(q.x-x0)*e2;o.rotation.y=(1-ez(Math.max(0,(e-.8)/.2)))*Math.PI/2*Math.sign(q.x-x0||1)},()=>{q.di=0;S.cham();if(khach.every(k=>!k.di))chao()})})}
  const cuiChao=(q,d=.9)=>tw(d,e=>q.cui=Math.sin(Math.PI*e)*.55);
  function chao(){const L=LUOT[luot];khach.forEach((q,i)=>wait(i*.12,()=>cuiChao(q)));say(L.loi);S.su(72+luot*2,.4);
    if(L.tre){st2='cho';for(let i=0;i<3;i++){const o=TET.baoLiXi();o.position.set(-.85+i*.85,.78,5.25);o.rotation.set(-1,0,.08*(i-1));g.add(o);items.push({o,i,r:.5,hq:quat(-.25,0,0),hs:1.1,p0:o.position.clone(),q0:o.quaternion.clone()})}wait(2,()=>{if(st2==='cho'&&!nhan){say(v2('Kéo phong bao mừng tuổi cho từng bé','Kéo bao lì xì cho từng đứa'));ghost(w(items[0].p0),w(V(-1.5,1.3,2.2)),.6)}})}
    else wait(1.9,()=>{st2='vuot';say(v2('Vuốt xuống, khoanh tay chúc lại','Vuốt xuống, khoanh tay chúc lại'));ghost(w(V(0,3.2,2.4)),w(V(0,1,2.4)),.4)})}
  function chucLai(){st2='';ghost();say(['Chúc cô năm mới vạn sự như ý!',v2('Cháu chúc ông bà mạnh khoẻ, sống lâu!','Con chúc ông bà mạnh khoẻ, sống lâu!')][luot]);S.vai(.5);buzz(12);tw(1.1,e=>cuiM=Math.sin(Math.PI*e));const L=LUOT[luot];
    khach.forEach((q,i)=>{wait(.8+i*.3,()=>{q.dua=1;tw(.4,e=>q.o.userData.dua(e));const b=TET.baoLiXi();b.scale.setScalar(.8);b.position.set(q.x,1.15*q.o.userData.h,q.z+.7);g.add(b);bao.push(b);wait(.5,()=>{S.giay();lerpPose(b,V(-.7+(nhan++)*.7,.72+nhan*.02,5.25),quat(-1.35,0,.2*(nhan-2)),.85,.7,()=>{S.su(79,.5);buzz(14);spark(w(b.position),8)},1.1)});wait(.9,()=>tw(.4,e=>q.o.userData.dua(1-e)))})});wait(2.6+L.ai.length*.3,()=>diVao())}
  function diVao(){say('');khach.forEach((q,i)=>{q.di=1;const x=q.o.position.x,z=q.o.position.z,s=Math.sign(x||(i%2?1:-1))||1;wait(i*.12,()=>tw(1.3,e=>{q.o.position.x=x*(1-e)*1+Math.sin(e*Math.PI)*.3*s;q.o.position.z=z+(-3.3-z)*e;q.o.rotation.y=Math.PI*ez(Math.min(1,e*3));q.o.position.y=e>.72?.22:0;q.o.scale.setScalar(q.o.userData.h*(e>.9?1-(e-.9)*4:1))},()=>g.remove(q.o)))});
    wait(1.8,()=>{luot++;if(luot<LUOT.length){if(LUOT[luot].tre){bao.forEach(b=>lerpPose(b,V(b.position.x,-.8,7.4),null,.5,.4,()=>g.remove(b)))}vao1()}else if(!end){end=true;finish()}})}
  const dr=dragger({items,surf(p){const q=onZ(p,2.9);return V(cl(q.x-g.position.x,-2.6,2.6),cl(q.y,.5,4.4),2.9)},
    snap(it,p){let b=null,bd=1e9;khach.forEach((q,i)=>{if(q.xong)return;const c=w(V(q.x,1.1*q.o.userData.h+.1,q.z+.4)),s=scr(c),d=Math.hypot(s.x-p.x,s.y-p.y);if(d<unit(c)*1+14&&d<bd){bd=d;b=i}});return b===null?null:{id:b,p:V(khach[b].x,1.02*khach[b].o.userData.h,khach[b].z+.62),q:quat(-.15,0,0),s:.7}},
    rest(it){it.busy=true;lerpPose(it.o,it.p0,it.q0,1,.25,()=>it.busy=false)},
    put(it){const q=khach[it.at];it.lock=true;q.xong=1;q.nhay=1;q.bao=it.o;nhan=9;ghost();S.su(76+it.at*3,.6);S.giay(.6);buzz([10,30,16]);for(let i=0;i<12;i++)spark(w(V(q.x+(Math.random()-.5)*.8,1.4,q.z+.5)));say([v2('Cháu cảm ơn ạ!','Dạ con cảm ơn!'),v2('Cháu xin ạ, chúc cô chú phát tài!','Con xin, chúc cô chú phát tài!'),'Bao đỏ quá trời!'][it.at]);wait(.1,()=>cuiChao(q,.7));
      if(khach.every(k=>k.xong)){st2='';wait(2,()=>{end=true;finish()})}}});
  look('nguoi',true);
  return{live:1,T:{w,items,khach,get st(){return st2},get luot(){return luot}},begin(){vao1()},
    down(p){if(st2==='vuot')p0=p;else if(st2==='cho'&&dr.down(p))ghost()},
    move(p){if(st2==='vuot'&&p0){if(p.y-p0.y>VH*.09){p0=null;chucLai()}}else dr.move(p)},up(){p0=null;dr.up()},
    tick(dt,t){dr.tick(dt);khach.forEach(q=>{const u=q.o.userData;if(q.di)q.o.position.y=Math.max(q.o.position.y>.2&&q.o.position.z<-1?.22:0,Math.abs(Math.sin(t*9+q.ph))*.1);else if(st2!==''||q.xong||true)q.o.position.y=0;if(q.nhay>0){q.nhay=Math.max(0,q.nhay-dt*.55);q.o.position.y=Math.abs(Math.sin(q.nhay*13))*.42*q.nhay;u.dua(1)}else if(st2==='cho'&&!q.xong)u.dua(.75+.12*Math.sin(t*4+q.ph));if(q.bao&&!q.bao.userData.bay&&items.some(i=>i.o===q.bao&&!i.busy))q.bao.position.set(q.x,1.02*u.h+q.o.position.y,q.z+.62);q.o.rotation.x=q.cui;u.dau.rotation.z=Math.sin(t*1.8+q.ph)*.05;u.dau.rotation.x=Math.sin(t*1.3+q.ph)*.04});
      const a=SHOT.nguoi;goalT.set(a[1][0],a[1][1]-cuiM*1.5,a[1][2]);goalP.set(a[0][0],a[0][1]-cuiM*.5,a[0][2]);
      showMarks(dr.cur?khach.map((q,i)=>q.xong?null:{id:i,p:w(V(q.x,1.15*q.o.userData.h,q.z+.5)),z:1.3}):null,dr.near?.id)},
    leave(){g.remove(khay,...bao);items.forEach(i=>i.o.parent?.remove(i.o));khach.forEach(q=>q.o.parent?.remove(q.o))}}}
CHORE['li-xi']=luck;
