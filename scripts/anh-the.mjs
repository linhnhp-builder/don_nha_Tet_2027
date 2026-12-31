// Chụp ảnh thẻ cho từng việc, hai miền, vào content/the. Chạy: npm run build && node scripts/anh-the.mjs && npm run build
import fs from'node:fs';import{open}from'../tests/lib.mjs';
// khung cắt 360x270 trong màn 400x700: số là mép trên, việc nào không ghi thì 250
const Y={'tuot-la':190,'rua-chen':330,'don-ban':230,'ke-nha':230,'ban-tho':170,'giao-thua':200,'trong-cay':190,'mam-co':420,'goi-banh':430,'ong-tao':430,'don-giuong':80,'hoa-vang':240,'li-xi':230,'bau-cua':230};
for(const mien of['bac','nam']){fs.mkdirSync('content/the/'+mien,{recursive:true});const p=await open({w:400,h:700,dpr:1,low:0,save:{mien,done:{},song:[],dan:{},room:{}}});
 await p.addStyleTag({content:'#foot,#back,#snd,#hint,#veil,#mung{display:none!important}'});
 for(const id of await p.evaluate(()=>G.DAY.map(d=>d.id))){await p.evaluate(id=>G.vao(G.idx(id)),id);await p.step(id==='giao-thua'?4:2.6);await p.evaluate(()=>G.draw());await p.screenshot({path:`content/the/${mien}/${id}.jpg`,type:'jpeg',quality:74,clip:{x:20,y:Y[id]??250,width:360,height:270}})}
 console.log(mien,p.errs.length,'lỗi');await p.b.close()}
