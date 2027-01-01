// ================= nhạc xuân về quê: một bài tự soạn, chơi lặp lại làm nền
// Đàn tranh gảy và sáo trúc thay nhau dẫn. Nốt chỉ gồm fa sol la đô rê, hợp với các tiếng nốt khi làm việc.
// Ngoài phố và ở danh sách việc thì nghe rõ. Lúc làm việc nhỏ lại, chỉ còn đàn gảy. Giao thừa và phòng đàn có nhạc riêng nên im.
// Muốn đổi bài: sửa CAU_A, CAU_B. Mỗi dòng là một ô nhịp tám nấc: số là nốt, '-' là ngân tiếp, '.' là nghỉ. HOP_AM là hợp âm từng ô.
const CAU_A=`72 - 74 72 69 - 67 69|74 - - 72 69 - - .|74 - 77 74 72 - 69 72|67 - - 69 67 - - .
72 - 69 72 74 - 77 -|79 - 77 74 72 - 74 -|69 - 72 69 67 - 69 67|65 - - - - . . .`,
CAU_B=`77 - - 79 77 74 72 -|74 77 74 72 69 - - .|74 - - 77 74 72 69 -|67 69 72 69 67 - - .
77 - 79 - 81 - 79 77|74 - 77 74 72 - - .|69 - 72 - 67 69 67 -|65 - - - - - . .`,
HOP_AM={F:[41,53,60,65],D:[38,50,57,65],B:[46,53,58,62],C:[36,48,55,60],G:[43,50,58,62]},HOP_A='F D B C F G C F',HOP_B='D F B C D B C F';
const NHX=(()=>{const L=[],them=(b,k,m,d,v)=>L.push({b,k,m,d,v});let n=0;
 const nen=(c,v=1)=>{const[a,x,y,z]=HOP_AM[c];[[0,a,1],[2,y,.5],[3,z,.55],[4,x,.7],[6,y,.5],[7,z,.4]].forEach(([i,m,w])=>them(n+i,m<48?'tram':'nen',m,4,.5*w*v));them(n,'trong',0,1,.5*v);them(n+4,'trong',0,1,.3*v);them(n+2,'phach',0,1,.3*v);them(n+6,'phach',0,1,.42*v)},
 vuot=()=>[81,79,77,74,72,69,67,65,62,60].forEach((m,i)=>them(n+i*.17,'nen',m,3,.16+.02*i)),
 doan=(c,hop,ai)=>{const o=c.split(/[|\n]/),h=hop.split(' ');vuot();o.forEach((q,i)=>{nen(h[i]);const t=q.trim().split(' ');t.forEach((x,j)=>{if(x==='-'||x==='.')return;let d=1;while(t[j+d]==='-')d++;for(const[k,v]of ai)them(n+j,k,+x-(k==='be'?12:0),d,v*(j%4?.84:1))});n+=8})};
 for(const c of'FC'){nen(c,.8);n+=8}doan(CAU_A,HOP_A,[['tranh',.8]]);doan(CAU_A,HOP_A,[['sao',.8],['be',.25]]);doan(CAU_B,HOP_B,[['tranh',.75]]);doan(CAU_B,HOP_B,[['sao',.75],['be',.3]]);for(const c of'BCFF'){nen(c,.8);n+=8}
 return{L:L.sort((a,b)=>a.b-b.b),dai:n}})();
// tiếng dây gảy: tính sẵn một lần cho mỗi nốt rồi phát lại, nhẹ máy hơn nhiều so với ghép sóng
const DAY_GAY={};function dayGay(c,m){const K=m+'/'+c.sampleRate;if(DAY_GAY[K])return DAY_GAY[K];const r=c.sampleRate,f=hz(m),s=m<50?.5:.3,n=r*(m<50?2.2:2)|0,b=c.createBuffer(1,n,r),y=b.getChannelData(0),P=r/f-s,l=Math.floor(P),a=P-l,g=Math.pow(.001,1/(f*(m<50?2.6:m<66?2.9:2.3)));let lp=0,d0=0;
 for(let i=0;i<n;i++){let x=0;if(i<=l){lp+=((Math.random()*2-1)-lp)*(m<50?.22:.5);x=lp}const u=i>l?(1-a)*y[i-l]+a*(y[i-l-1]||0):0;y[i]=x+g*((1-s)*u+s*d0);d0=u}
 let tb=0,mx=0;for(let i=0;i<n;i++)tb+=y[i]/n;for(let i=0;i<n;i++){y[i]=(y[i]-tb)*Math.min(1,i/40)*Math.min(1,(n-i)/2400);mx=Math.max(mx,Math.abs(y[i]))}for(let i=0;i<n;i++)y[i]/=mx||1;return DAY_GAY[K]=b}
// o: {c: bộ phát, ra: cổng ra}. Tách riêng để bài thử thu được cả bài ra file.
function notXuan(o,q,t,bt){const{c,ra}=o,G0=v=>{const g=c.createGain();g.gain.value=v;g.connect(ra);return g},cong=(t,a,v,d)=>{const g=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d);g.connect(ra);return g};
 if(q.k==='sao'){const d=Math.max(.16,q.d*bt*.94),f=hz(q.m),g=c.createGain(),v=.1*q.v;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.05);g.gain.linearRampToValueAtTime(v*.8,t+d*.7);g.gain.linearRampToValueAtTime(0,t+d+.07);g.connect(ra);const lf=c.createOscillator(),lg=c.createGain();lf.frequency.value=5.2;lg.gain.setValueAtTime(0,t);lg.gain.setValueAtTime(0,t+.18);lg.gain.linearRampToValueAtTime(f*.007,t+.5);lf.connect(lg);lf.start(t);lf.stop(t+d+.1);
  for(const[k,a]of[[1,1],[2,.2],[3,.07]]){const s=c.createOscillator(),e=c.createGain();e.gain.value=a;s.frequency.setValueAtTime(f*k*.972,t);s.frequency.exponentialRampToValueAtTime(f*k,t+.055);lg.connect(s.frequency);s.connect(e);e.connect(g);s.start(t);s.stop(t+d+.1)}return}
 if(q.k==='trong'){const s=c.createOscillator();s.frequency.setValueAtTime(128,t);s.frequency.exponentialRampToValueAtTime(64,t+.12);s.connect(cong(t,.004,.3*q.v,.26));s.start(t);s.stop(t+.35);return}
 if(q.k==='phach'){for(const[f,a]of[[1180,1],[1890,.4]]){const s=c.createOscillator();s.frequency.value=f;s.connect(cong(t,.001,.075*q.v*a,.06));s.start(t);s.stop(t+.12)}return}
 const s=c.createBufferSource(),f=c.createBiquadFilter();s.buffer=dayGay(c,q.m);f.type='lowpass';f.frequency.value=q.k==='tranh'?5200:q.k==='tram'?1100:2600;s.connect(f);f.connect(G0({tranh:.42,tram:.42,nen:.2,be:.24}[q.k]*q.v));
 if(q.k==='tranh'&&q.d>2){s.playbackRate.setValueAtTime(1,t+.22);for(let i=0;i<6;i++)s.playbackRate.linearRampToValueAtTime(1+(i%2?-.003:.006),t+.3+i*.09)}s.start(t)}
const nhipXuan=()=>VUNG.bac?.335:.3; // giây mỗi nấc: Bắc thong thả, Nam nhanh hơn một chút
// mức to nhỏ theo nơi đang đứng
const mucNhac=()=>document.hidden||mute?0:['pho','list','ngam'].includes(st)?1:st==='viec'||st==='xong'||['tay','boi','thau','bay'].includes(st)?.42:0;
const NEN_X={i:0,t:null,muc:0,ra:null};
function nhacTick(){if(!ac||ac.state!=='running')return;if(!NEN_X.ra){const g=NEN_X.ra=ac.createGain(),w=ac.createGain();g.gain.value=0;g.connect(dry);w.gain.value=.3;g.connect(w);w.connect(wet)}
 const m=mucNhac(),t0=ac.currentTime;if(m!==NEN_X.muc){NEN_X.ra.gain.setTargetAtTime(m,t0,m?.7:.25);NEN_X.muc=m;if(!m)NEN_X.t=null}if(!m)return;
 if(NEN_X.t===null){NEN_X.t=t0+.25;NEN_X.i=0}
 const bt=nhipXuan(),L=NHX.L;for(let k=0;k<60;k++){const q=L[NEN_X.i],t=NEN_X.t+q.b*bt;if(t>t0+.3)break;if(t>t0-.03&&!(m<1&&(q.k==='sao'||q.k==='be'||q.k==='trong')))notXuan({c:ac,ra:NEN_X.ra},{...q,v:q.v*(.92+Math.random()*.16)},Math.max(t0,t+Math.random()*.008),bt);if(++NEN_X.i>=L.length){NEN_X.i=0;NEN_X.t+=NHX.dai*bt}}}
// trình duyệt chỉ cho phát tiếng sau cú chạm đầu tiên
for(const n of['pointerup','keydown'])addEventListener(n,()=>{audio();if(ac&&ac.state!=='running'&&!document.hidden)ac.resume()});
