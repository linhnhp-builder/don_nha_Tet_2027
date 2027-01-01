// Gộp tất cả thành một file dist/index.html, mở là chơi.
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';import{createHash}from'node:crypto';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const VI='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',LA='U+0000-00FF,U+0131,U+2000-206F';
const font=(name,pkg,w)=>[['vietnamese',VI],['latin',LA]].map(([s,u])=>`@font-face{font-family:${name};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root,`node_modules/@fontsource/${pkg}/files/${pkg}-${s}-${w}-normal.woff2`)).toString('base64')}) format('woff2');unicode-range:${u}}`).join('');
const fonts=[600,700,800].map(w=>font('Phudu','phudu',w)).join('')+font("'Be Vietnam Pro'",'be-vietnam-pro',500);
// mỗi việc một thư mục. Việc nhiều phần thì có thêm file khác bên cạnh index.js, nạp trước index.js
const viec=fs.readdirSync(path.join(root,'src/chores')).sort(),chores=viec.map(d=>`src/chores/${d}/index.js`),maViec=viec.flatMap(d=>[...fs.readdirSync(path.join(root,'src/chores',d)).filter(f=>f.endsWith('.js')&&f!=='index.js').sort(),'index.js'].map(f=>`src/chores/${d}/${f}`));
for(const m of rd('content/days.js').matchAll(/viec:'([^']+)'/g))if(!chores.includes(`src/chores/${m[1]}/index.js`))throw Error(`content/days.js gọi việc "${m[1]}" nhưng không có thư mục src/chores/${m[1]}`);
const game=['content/days.js','src/engine/core.js','src/engine/muot.js','src/engine/thoai.js','src/engine/nhac.js','src/living-room/index.js','src/living-room/do-tet.js','src/san/index.js',...maViec,'src/engine/sparks.js','src/evening/dan.js','src/evening/giao-thua.js','src/engine/menu.js','src/engine/pho.js','src/engine/nguoi-choi.js','src/engine/boot.js'].map(rd).join('\n');
const THE={};for(const m of['bac','nam']){THE[m]={};const d=`content/the/${m}`;if(fs.existsSync(path.join(root,d)))for(const f of fs.readdirSync(path.join(root,d)).sort())THE[m][f.replace('.jpg','')]='data:image/jpeg;base64,'+fs.readFileSync(path.join(root,d,f)).toString('base64')}
const one=process.argv.includes('--mot-file'),NHAC_PHO=one?'data:audio/mpeg;base64,'+fs.readFileSync(path.join(root,'src/web/nhac-pho.mp3')).toString('base64'):'nhac-pho.mp3';
const put={FONTS:fonts,TEX:rd('src/art/textures.js'),WORLD:rd('src/art/kitchen-piano.js'),ROOMS:['src/art/cay.js','src/art/rooms.js'].map(rd).join('\n'),TET:['src/art/tet.js','src/art/pho.js'].map(rd).join('\n'),GAME:'const NHAC_PHO='+JSON.stringify(NHAC_PHO)+';\nconst THE='+JSON.stringify(THE)+';\n'+game};
let html=rd('src/page.html').replace('<script src="three.min.js"></script>',()=>`<script>${rd('node_modules/three/build/three.min.js')}</script>`);
for(const[k,v]of Object.entries(put)){if(k!=='FONTS'&&/<\/script|<!--/.test(v))throw Error(k+' chứa thẻ làm hỏng trang');html=html.replace(`/*${k}*/`,()=>v)}
// --mot-file: bản một file, không kèm biểu tượng và chơi khi mất mạng
const out=path.join(root,one?'dist-mot-file':'dist');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out,{recursive:true});
html=html.replace('<!--WEB-->\n',one?'':'<link rel="manifest" href="manifest.webmanifest"><link rel="icon" type="image/png" href="icon-192.png"><link rel="apple-touch-icon" href="icon-180.png">\n');fs.writeFileSync(path.join(out,'index.html'),html);
if(!one)for(const f of fs.readdirSync(path.join(root,'src/web')))fs.writeFileSync(path.join(out,f),f==='sw.js'?rd('src/web/sw.js').replace('PHIENBAN',createHash('sha1').update(html).digest('hex').slice(0,10)):fs.readFileSync(path.join(root,'src/web',f)));
console.log(path.relative(root,out)+'/index.html',Math.round(Buffer.byteLength(html)/1000)+' KB,',chores.length,'việc');
