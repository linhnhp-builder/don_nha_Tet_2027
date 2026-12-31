// ================= phòng khách dùng chung: kê đồ, quét, lau, giao thừa
const IDS=Object.keys(RM.ITEMS),LV={o:{}},posOf=id=>sv.room[id]||RM.ITEMS[id].at,boxOf=(id,x,z,r)=>{const i=RM.ITEMS[id],w=r%2?i.d:i.w,d=r%2?i.w:i.d;return[x-w/2,x+w/2,z-d/2,z+d/2]};
// đổi miền thì dựng lại cây: đào hay mai
function doiCay(){if(LV.mien===VUNG.v)return;LV.mien=VUNG.v;const g=RM.R.nha;if(g&&LV.o.mai){g.remove(LV.o.mai);LV.o.mai.userData.tree.userData.bo();delete LV.o.mai}if(g&&LV.tt){g.remove(LV.tt);LV.tt=null}O.vase?.userData.doi?.();PK.doi?.()}
// bo: việc vừa xong, tạm coi như chưa, để món của nó hiện ra trước mắt
function living(rugOn,bo=''){doiCay();const g=RM.get('nha');if(!LV.tt)g.add(LV.tt=TET.trangTri());for(const id of IDS){if(!LV.o[id])g.add(LV.o[id]=RM.item(id));const o=LV.o[id],[x,z,r]=posOf(id);o.position.set(x,z>4.5?-.1:0,z);o.rotation.y=-r*Math.PI/2;o.visible=true}LV.o.tham.visible=rugOn;if(!LV.cuon){const c=LV.cuon=new T.Group,m=std({map:(O.rugT??=W.tex(TX.rug())),roughness:1}),q=mesh(new T.CylinderGeometry(.2,.2,2,20),m,[0,.2,0],{to:c});q.rotation.z=Math.PI/2;g.add(c)}LV.cuon.visible=!rugOn;dungTet(g);bayTet(rugOn,bo);PHO.quanh(g,denPhong(bo)==='len-den');return g}
const boxes=()=>IDS.filter(id=>!RM.ITEMS[id].flat).map(id=>boxOf(id,...posOf(id)));
