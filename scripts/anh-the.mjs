// Chụp ảnh thẻ cho từng việc, hai miền, vào content/the. Chạy: npm run build && node scripts/anh-the.mjs && npm run build
import fs from'node:fs';import{open}from'../tests/lib.mjs';
// khung cắt 360x270 trong màn 400x700: số là mép trên, việc nào không ghi thì 250
const Y={'tuot-la':190,'rua-chen':282,'don-ban':230,'ke-nha':230,'ban-tho':170,'giao-thua':200,'trong-cay':330,'mam-co':420,'goi-banh':430,'ong-tao':430,'don-giuong':170,'nau-an':190,'hoa-vang':240,'li-xi':230,'bau-cua':230};
await Promise.all(['bac','nam'].map(async mien=>{fs.mkdirSync('content/the/'+mien,{recursive:true});const p=await open({w:400,h:700,dpr:1,low:0,save:{mien,done:{},song:[],dan:{},room:{}}});
 await p.addStyleTag({content:'#foot,#back,#snd,#hint,#veil,#mung{display:none!important}'});
 // coi như các việc trước đó đã xong, để nhà trong ảnh có đủ đồ Tết của ngày đó; từ sau 26 Tết thì cây đã kê ở góc nhà
 for(const id of await p.evaluate(()=>G.DAY.map(d=>d.id))){await p.evaluate(id=>{const i=G.idx(id),s=G.sv();s.done=Object.fromEntries(G.DAY.slice(0,i).map(d=>[d.id,1]));s.room=i>G.idx('ke-nha')?{mai:[2.25,-3.75,0]}:{};G.vao(i)},id);await p.step(id==='giao-thua'?4:2.6);await p.evaluate(()=>G.draw());await p.screenshot({path:`content/the/${mien}/${id}.jpg`,type:'jpeg',quality:74,clip:{x:20,y:Y[id]??250,width:360,height:270}})}
 console.log(mien,p.errs.length,'lỗi');await p.b.close()}))
