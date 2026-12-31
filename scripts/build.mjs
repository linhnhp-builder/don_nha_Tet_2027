// Gộp tất cả thành một file dist/index.html, mở là chơi.
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),rd=f=>fs.readFileSync(path.join(root,f),'utf8');
const VI='U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',LA='U+0000-00FF,U+0131,U+2000-206F';
const font=(name,pkg,w)=>[['vietnamese',VI],['latin',LA]].map(([s,u])=>`@font-face{font-family:${name};font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(path.join(root,`node_modules/@fontsource/${pkg}/files/${pkg}-${s}-${w}-normal.woff2`)).toString('base64')}) format('woff2');unicode-range:${u}}`).join('');
const fonts=[600,700,800].map(w=>font('Phudu','phudu',w)).join('')+font("'Be Vietnam Pro'",'be-vietnam-pro',500);
const chores=fs.readdirSync(path.join(root,'src/chores')).sort().map(d=>`src/chores/${d}/index.js`);
for(const m of rd('content/days.js').matchAll(/viec:'([^']+)'/g))if(!chores.includes(`src/chores/${m[1]}/index.js`))throw Error(`content/days.js gọi việc "${m[1]}" nhưng không có thư mục src/chores/${m[1]}`);
const game=['content/days.js','src/engine/core.js','src/living-room/index.js',...chores,'src/engine/sparks.js','src/evening/dan.js','src/evening/giao-thua.js','src/engine/menu.js','src/engine/boot.js'].map(rd).join('\n');
const put={FONTS:fonts,TEX:rd('src/art/textures.js'),WORLD:rd('src/art/kitchen-piano.js'),ROOMS:rd('src/art/rooms.js'),GAME:game};
let html=rd('src/page.html').replace('<script src="three.min.js"></script>',()=>`<script>${rd('node_modules/three/build/three.min.js')}</script>`);
for(const[k,v]of Object.entries(put)){if(k!=='FONTS'&&/<\/script|<!--/.test(v))throw Error(k+' chứa thẻ làm hỏng trang');html=html.replace(`/*${k}*/`,()=>v)}
fs.mkdirSync(path.join(root,'dist'),{recursive:true});fs.writeFileSync(path.join(root,'dist/index.html'),html);console.log('dist/index.html',Math.round(Buffer.byteLength(html)/1000)+' KB,',chores.length,'việc');
