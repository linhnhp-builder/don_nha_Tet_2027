import{chromium}from'playwright';
export async function open({w=390,h=700,dpr=1.5,low=1,save=null,off=0,pho=0}={}){const b=await chromium.launch({executablePath:process.env.CHROME||undefined,args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:dpr});p.setDefaultTimeout(90000);p.errs=[];p.on('pageerror',e=>{p.errs.push(e.message);console.log('ERR',e.stack.slice(0,500))});p.on('console',m=>{if(m.type()==='error')console.log('CON',m.text().slice(0,300))});
 await p.addInitScript(([low,save])=>{window.__MANUAL=true;window.__LOW=low;if(save)localStorage.setItem('don-nha',JSON.stringify(save))},[low,save]);
 await p.goto(new URL('../dist/index.html',import.meta.url).href);await p.waitForFunction(()=>window.G&&document.body.classList.contains('ready'),null,{polling:200});
 if(!pho)await p.evaluate(()=>G.vaoNha(1)); // các bài thử việc nhà bắt đầu từ trong nhà; pho:1 thì đứng lại ngoài phố
 p.W=w;p.H=h;p.step=(s,dt)=>p.evaluate(([s,dt])=>G.step(s,dt||1/60),[s,dt]);p.shot=async n=>{await p.evaluate(()=>G.draw());await p.waitForTimeout(30);await p.screenshot({path:n+'.png'})};
 p.ev=(t,x,y)=>p.evaluate(([t,x,y])=>{document.getElementById('c').dispatchEvent(new PointerEvent(t,{clientX:x,clientY:y,pointerId:1,pointerType:'touch',bubbles:true,cancelable:true}))},[t,x,y]);
 p.path=async(L,{per=1,st=.03}={})=>{for(let i=0;i<L.length;i+=per){await p.evaluate(([Q,st,first])=>{const c=document.getElementById('c');for(const[x,y]of Q){c.dispatchEvent(new PointerEvent(first?'pointerdown':'pointermove',{clientX:x,clientY:y,pointerId:1,pointerType:'touch',bubbles:true,cancelable:true}));first=0;G.step(st)}},[L.slice(i,i+per),st,i===0])}const e=L[L.length-1];await p.ev('pointerup',...e)};
 p.drag=(a,b,n=8)=>p.path([...Array(n+1)].map((_,i)=>[a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n]),{per:n+1,st:.04});
 p.st=()=>p.evaluate(()=>G.st);p.hint=()=>p.evaluate(()=>G.hint);p.b=b;return p}
