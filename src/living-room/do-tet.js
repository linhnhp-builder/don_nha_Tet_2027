// ================= đồ Tết trong phòng khách: mỗi món gắn với một việc đã xong trong sv.done
// ong-tao lịch bloc · don-ban liễn · don-giuong dép và túi của mẹ · ke-nha cây vào nhà, nở thêm · quet-nha hết bụi, ngả chiều
// lau-nha sàn bóng, lên đèn · ban-tho ánh đèn thờ, thêm dép · li-xi bao lì xì trên cây, trời sáng mùng Một
const LIEN=['Cung chúc tân xuân','Vạn sự như ý'],PK={};
function veLich(n,thang='Tháng Chạp'){const[c,x]=TX.cv(300,430);x.fillStyle='#b3261b';x.fillRect(0,0,300,430);x.strokeStyle='#e8b654';x.lineWidth=7;x.strokeRect(11,11,278,408);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f0c766';x.font='800 58px Phudu, sans-serif';x.fillText(thang,150,62,240);x.fillStyle='rgba(60,10,4,.4)';x.fillRect(42,116,224,286);for(let i=3;i>=0;i--){x.fillStyle=i?'#d9cdb0':'#f8f1de';x.fillRect(36+i*3,104+i*4,224,286)}x.fillStyle='#b3261b';x.fillRect(36,104,224,16);x.fillStyle='#1f4a3d';x.font='800 218px Phudu, sans-serif';x.fillText(n,148,262,204);return c}
function veLien(chu){const[c,x]=TX.cv(230,1100),r=TX.rng(chu.length*7+1);x.fillStyle='#bf2418';x.fillRect(0,0,230,1100);for(let i=0;i<900;i++){x.fillStyle=r()>.5?'rgba(255,196,96,.16)':'rgba(60,0,0,.12)';const s=1+r()*3;x.fillRect(r()*230,r()*1100,s,s)}x.strokeStyle='#eab74f';x.lineWidth=8;x.strokeRect(13,13,204,1074);x.lineWidth=2.5;x.strokeRect(26,26,178,1048);x.textAlign='center';x.textBaseline='middle';const L=chu.split(' '),h=1000/L.length;L.forEach((w,i)=>{let z=104;x.font=`800 ${z}px Phudu, sans-serif`;const m=x.measureText(w).width;if(m>158)x.font=`800 ${z*158/m}px Phudu, sans-serif`;const y=50+h*(i+.5);x.fillStyle='rgba(70,6,0,.55)';x.fillText(w,118,y+5);x.fillStyle='#ffd56b';x.fillText(w,115,y);if(i){x.fillStyle='#eab74f';x.save();x.translate(115,50+h*i);x.rotate(Math.PI/4);x.fillRect(-7,-7,14,14);x.restore()}});return c}
// dép: đế bầu và quai kẹp, một lưới cho đế một lưới cho quai, màu theo từng chiếc
const MAU_DEP={me:['#7d2f4c','#e58aa4'],khac:[['#4a3322','#8a5a34'],['#23507a','#e8dcc0'],['#d9901f','#c43a1f']]};
function dep(L){const g=new T.Group,s=new T.Shape;s.moveTo(-.085,-.25);s.bezierCurveTo(-.1,-.33,.1,-.33,.085,-.25);s.bezierCurveTo(.07,-.08,.13,.02,.125,.14);s.bezierCurveTo(.12,.31,-.1,.33,-.125,.16);s.bezierCurveTo(-.13,.04,-.07,-.08,-.085,-.25);const de=new T.ExtrudeGeometry(s,{depth:.045,bevelEnabled:true,bevelSize:.014,bevelThickness:.014,bevelSegments:2,curveSegments:8});de.rotateX(-Math.PI/2);const q=new T.TorusGeometry(.118,.03,6,14,Math.PI);q.scale(1,.86,2.5);q.translate(0,.05,-.09);const n=L.length*2,A=new T.InstancedMesh(de,std({color:'#fff',roughness:.75}),n),B=new T.InstancedMesh(q,std({color:'#fff',roughness:.5,side:T.DoubleSide}),n),o=new T.Object3D;L.forEach(([x,z,ry,m,k=1,lech=.05],i)=>{for(const e of[0,1]){const d=(e?.155:-.155)*k,a=ry+(e?-lech:lech*1.6);o.position.set(x+Math.cos(ry)*d,.012,z-Math.sin(ry)*d+(e?lech*.9:0));o.rotation.set(0,a,0);o.scale.setScalar(k);o.updateMatrix();for(const[I,c]of[[A,m[0]],[B,m[1]]]){I.setMatrixAt(i*2+e,o.matrix);I.setColorAt(i*2+e,new T.Color(c))}}});for(const I of[A,B]){I.castShadow=I.receiveShadow=true;I.frustumCulled=false;g.add(I)}return g}
// giỏ cói mẹ xách về, ló ra lá dong và bó hoa
function gioMe(){const g=new T.Group,W0=W.tex(TX.weave('#d1a05c','#8a5c28'),{rep:[6,3]}),m=std({map:W0,roughness:.95,side:T.DoubleSide}),q=mesh(new T.CylinderGeometry(.34,.26,.42,22,1,true),m,[0,.21,0],{to:g});q.scale.z=.62;const v=std({color:'#b5321c',roughness:.8}),mi=mesh(new T.TorusGeometry(.34,.022,6,26),v,[0,.42,0],{to:g});mi.rotation.x=Math.PI/2;mi.scale.y=.62;for(const z of[-.17,.17]){const h=mesh(new T.TorusGeometry(.17,.016,6,18,Math.PI),v,[0,.42,z],{to:g});h.scale.y=1.35;h.rotation.x=z*.9}const x=std({color:'#3f7a3a',roughness:.7,side:T.DoubleSide}),y=std({color:'#6fa04a',roughness:.7,side:T.DoubleSide});for(let i=0;i<9;i++){const a=i*2.4,l=mesh(new T.SphereGeometry(.1,8,6),i%2?x:y,[Math.cos(a)*.14,.47+.05*(i%3),Math.sin(a)*.08],{to:g});l.scale.set(.55,1.7,.16);l.rotation.set(Math.sin(a)*.5,a,-Math.cos(a)*.5)}const b=std({color:'#c9442c',roughness:.7});for(let i=0;i<3;i++)mesh(new T.SphereGeometry(.062,12,9),b,[-.12+i*.11,.44,.1-.03*(i%2)],{to:g});return RM.fuse(g)}
// bình đào và đèn bàn đứng sẵn trên nóc đàn, dời đàn thì đi theo
function nocDan(){const d=LV.o.dan,g=new T.Group;g.position.set(0,1.79,-.18);d.add(g);const v=new T.Group,t=W.tex(TX.outer(6));t.wrapS=T.RepeatWrapping;v.position.set(.72,0,0);v.scale.setScalar(.52);g.add(v);mesh(new T.LatheGeometry([[.001,0],[.2,0],[.34,.3],[.36,.5],[.2,.82],[.15,.95],[.21,1.04],[.18,1.02],[.12,.9],[.001,.8]].map(q=>new T.Vector2(...q)),20),W.phy({map:t,roughness:.18,side:T.DoubleSide}),null,{to:v});PK.binh=v;PK.doi();
 const l=new T.Group;l.position.set(-.78,0,0);g.add(l);const br=new T.Group;l.add(br);mesh(new T.CylinderGeometry(.13,.16,.05,18),W.mat.brass,[0,.025,0],{to:br});mesh(new T.CylinderGeometry(.022,.03,.34,8),W.mat.brass,[0,.2,0],{to:br});RM.fuse(br);const m=PK.chup=std({color:'#e9c07a',emissive:'#ff9a34',emissiveIntensity:0,roughness:.8,side:T.DoubleSide});mesh(new T.CylinderGeometry(.13,.25,.27,20,1,true),m,[0,.46,0],{to:l});const s=PK.quang=spr(1.5);s.position.set(0,.46,.1);l.add(s)}
// cành cắm bình theo miền: Bắc cành đào, Nam cành mai
PK.doi=()=>{const v=PK.binh;if(!v)return;if(PK.canh){v.remove(PK.canh);PK.canh.userData.bo()}const c=PK.canh=RM.cay(2.1,LOW?150:240,8,.06,{canhBinh:true});c.position.y=.9;v.add(c)};
function dungTet(g){if(PK.g)return;const n=PK.g=new T.Group;g.add(n);nocDan();
 const go=(w,h,p,c)=>{const q=new T.Group;q.position.set(...p);n.add(q);const t=c&&W.tex(c),m=mesh(new T.PlaneGeometry(w,h),std({map:t,roughness:.7}),[0,-h/2,.012],{to:q});return q};
 PK.lich=go(.7,1,[2.26,3.9,-4.37],veLich(23));PK.lichM=PK.lich.children[0].material;mesh(new T.CylinderGeometry(.03,.03,.05,10),W.mat.brass,[0,.03,0],{to:PK.lich}).rotation.x=Math.PI/2;
 PK.lien=LIEN.map((c,i)=>{const q=go(.47,2.25,[i?3.0:-3.02,3.55,-4.37],veLien(c)),k=mat3();for(const y of[0,-2.25]){const e=mesh(new T.CylinderGeometry(.034,.034,.56,10),k,[0,y,.02],{to:q});e.rotation.z=Math.PI/2}return q});
 // đồ ở cửa: ẩn khi đang quét, đang lau
 const c=PK.cua=new T.Group;c.position.y=-.1;n.add(c);PK.me=dep([[-1.3,5.02,.12,MAU_DEP.me]]);PK.gio=gioMe();PK.gio.position.set(1.2,0,4.98);PK.gio.rotation.y=-.3;c.add(PK.me,PK.gio);const K=MAU_DEP.khac;PK.them=dep([[-2.02,5.06,-.1,K[0],1.16],[1.83,4.95,.2,K[1],1,.1],[2.36,4.96,-.2,K[2],.68,.2]]);c.add(PK.them);
 PK.bui=mesh(new T.PlaneGeometry(RW,RD),std({map:W.tex(TX.dust(480,675,12,.5)),transparent:true,roughness:.95,envMapIntensity:.2,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),[0,.01,0],{to:n,c:0});PK.bui.rotation.x=-Math.PI/2;
 // vệt sáng đèn thờ hắt từ phòng bên phải vào sàn
 const[k,x]=TX.cv(256),v=x.createRadialGradient(256,64,4,256,64,63);v.addColorStop(0,'rgba(255,96,22,.95)');v.addColorStop(.45,'rgba(240,74,16,.5)');v.addColorStop(1,'rgba(220,60,10,0)');x.translate(-512,0);x.scale(3,2);x.fillStyle=v;x.fillRect(0,0,256,128);PK.tho=mesh(new T.PlaneGeometry(4.6,5),new T.MeshBasicMaterial({map:W.tex(k),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false}),[RW/2-2.3,.016,-.9],{to:n,c:0,r:0});PK.tho.rotation.x=-Math.PI/2}
const mat3=()=>PK.truc??=std({color:'#5a2c16',roughness:.5});
// tờ lịch là ngày của việc xa nhất đã xong: 23 tháng Chạp cho tới mùng Bảy tháng Giêng
const ngayLich=bo=>{const d=DAY.filter(q=>daXong(q.id,bo)).pop()?.d||'23';return d[0]==='M'?[+d.slice(1),'Tháng Giêng']:[+d||29,'Tháng Chạp']};
const doLich=bo=>{const[n,th]=ngayLich(bo),m=PK.lichM;if(PK.so===n)return;PK.so=n;m.map.image=veLich(n,th);m.map.needsUpdate=true};
const sanBong=k=>{O.floorM.roughness=.34-.1*k;O.floorM.envMapIntensity=.5+.4*k},noHoa=k=>{LV.o.mai.userData.tree.userData.bloom(k);PK.canh.userData.bloom(k)},NO=[.34,.78,1];
// ánh đèn thờ, ban ngày thì nhạt đi một nửa: dùng lại đèn điểm có sẵn, không thêm đèn mới cho điện thoại
const sangTho=k=>{if(!RIG[rig].eve)k*=.5;PK.tho.material.opacity=.42*k;if(rig==='toi')return;orbL.color.set('#ff6a1e');orbL.distance=9;orbL.position.set(160+RW/2+1.3,2.8,-.9);orbL.intensity=PK.lua=9*k};
const denBan=k=>{if(!PK.g)return;PK.chup.emissiveIntensity=1.5*k;PK.quang.material.opacity=.5*k;PK.quang.visible=k>0};
// bo: coi như việc đó chưa xong, để diễn cảnh món mới hiện ra
const daXong=(id,bo)=>!!sv.done[id]&&id!==bo,coBui=bo=>!daXong('quet-nha',bo)&&!daXong('lau-nha',bo);
// đã qua mùng Một thì trời sáng lại, còn trước đó thì sáng, ngả chiều, lên đèn theo việc
const TU_MUNG_MOT=DAY.filter(d=>d.d[0]==='M').map(d=>d.id),denPhong=bo=>TU_MUNG_MOT.some(id=>daXong(id,bo))?'sang':daXong('lau-nha',bo)?'len-den':daXong('quet-nha',bo)?'nga-chieu':daXong('ke-nha',bo)?'sang':'nha';
const muaHoa=bo=>NO[daXong('ban-tho',bo)?2:daXong('ke-nha',bo)?1:0];
// cua: có bày đồ ở cửa và bụi sàn không. Đang quét, đang lau thì cất đi
function bayTet(cua,bo){PK.lich.visible=daXong('ong-tao',bo);doLich(bo);PK.lien.forEach(q=>{q.visible=daXong('don-ban',bo);q.scale.y=1});PK.cua.visible=cua;PK.me.visible=PK.gio.visible=daXong('don-giuong',bo);PK.them.visible=daXong('ban-tho',bo);const b=LV.o.mai.userData.bao;b.visible=daXong('li-xi',bo);for(const o of[PK.lich,PK.me,PK.gio,PK.them,b])o.scale.setScalar(1);PK.bui.visible=cua&&coBui(bo);PK.bui.material.opacity=1;noHoa(muaHoa(bo));sanBong(daXong('lau-nha',bo)?1:0);PK.tho.material.opacity=daXong('ban-tho',bo)?.42:0}
// ================= xong việc nào làm nhà đổi thì về ngắm phòng khách, món mới hiện ra ngay trước mắt
let viecMoi='';
const nayLen=e=>1+2.1*Math.pow(e-1,3)+1.1*Math.pow(e-1,2),hienRa=(o,tre,keu)=>{o.visible=true;o.scale.setScalar(.001);tw(.46,e=>o.scale.setScalar(Math.max(.001,nayLen(e))),null,tre);wait(tre+.16,()=>{keu?.();buzz(10);shadowDirty=2})};
// góc máy nhìn gần món mới. Việc nào có tên ở đây thì xong việc sẽ về ngắm nhà; null là nhìn cả phòng
const ganCay=()=>{const p=LV.o.mai.position;return[[160+p.x*.5,5.6,p.z+9.4],[160+p.x*.72,1.5,p.z],4.6,5.4]};
const XEM={'ong-tao':()=>[[161.9,4.8,3.4],[161.8,2.75,-4.3],3.3,4.4],'don-ban':()=>[[160,5.4,7],[160,2.1,-4.2],7,6.2],'don-giuong':()=>[[160,4.6,11.4],[160,.1,4.75],3.7,4.2],'ke-nha':ganCay,'quet-nha':null,'lau-nha':null,'ban-tho':()=>[[160,6.6,13.2],[160,.7,2.2],6.2,7.4],'li-xi':ganCay};
const coXem=id=>id in XEM;
function dien(id){const a=denPhong(id),b=rig=denPhong();doLich();
 if(id==='ong-tao')hienRa(PK.lich,0,()=>{S.giay();ping(.6)});
 if(id==='don-ban')PK.lien.forEach((q,i)=>{q.visible=true;q.scale.y=.02;tw(.7,e=>{q.scale.y=.02+.98*out(e)},null,i*.5);wait(i*.5,()=>{S.vai(.7);ping(.6);buzz(10)})});
 if(id==='don-giuong'){hienRa(PK.me,0,()=>{S.goc(.35);ping(.6)});hienRa(PK.gio,.6,()=>{S.vai(.5);ping(.6)})}
 if(id==='li-xi')hienRa(LV.o.mai.userData.bao,.2,()=>{S.giay();ping(.7)});
 if(id==='ke-nha'||id==='ban-tho'){const k0=muaHoa(id),k1=muaHoa();tw(1.7,e=>noHoa(k0+(k1-k0)*ez(e)));for(let i=0;i<3;i++)wait(.2+i*.5,()=>{ping(.5);const p=LV.o.mai.position;for(let j=0;j<4;j++)spark(V(160+p.x+(Math.random()-.5)*1.4,1.6+Math.random()*1.2,p.z+(Math.random()-.5)*1.2))})}
 if(id==='ban-tho'){hienRa(PK.them,.5,()=>S.goc(.4));S.chuong();tw(1.6,e=>sangTho(ez(e)))}
 if(coBui(id)&&!coBui()){tw(1.2,e=>PK.bui.material.opacity=1-e,()=>PK.bui.visible=false);S.choi(2,now(),1)}
 if(id==='lau-nha'){tw(1.6,e=>sanBong(ez(e)));wait(.8,()=>{S.cham();buzz(12);ping(.7)})}
 if(a!==b)tw(1.6,e=>datDen(tronDen(a,b,ez(e))))}
function ngam(){if(busy)return;fade(()=>{const m=viecMoi;viecMoi='';leave();living(true,m);light(denPhong(m));sangTho(daXong('ban-tho',m)?1:0);look('ngam',true);st='ngam';
  CH={live:1,tick(dt,t){const s=Math.sin(t*.9)*.012;LV.o.mai.userData.tree.rotation.z=s;PK.canh.rotation.z=-s*1.3;if(orbL.intensity>0&&!tws.length)orbL.intensity=PK.lua*(1+.07*Math.sin(t*9)+.05*Math.sin(t*14.3))},leave(){LV.o.mai.userData.tree.rotation.z=PK.canh.rotation.z=0}};
  if(XEM[m])wait(.5,()=>{SHOT.xem=XEM[m]();look('xem')});wait(1.1,()=>{say(tx(D.ve));dien(m)});wait(3.5,()=>look('ngam'));wait(4.1,moiTiep)})}
