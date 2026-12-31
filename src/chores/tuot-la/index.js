// ================= rằm tháng Chạp: tuốt lá đào, lặt lá mai
function pluck(){
  const g=TET.san({neu:false}),w=p=>p.clone().add(g.position),k=new T.Group,H=3.3,n=LOW?190:230,tree=RM.cay(H,LOW?130:160,21,.095,{laNon:false}),pot=TET.chau(.62,.85);
  k.add(pot,tree);tree.position.y=.62;tree.userData.bloom(0);k.position.set(0,0,1.3);g.add(k);
  const{im,L,dat}=laCay(tree,n,H);tree.add(im);let left=n,on=false,last=null,end=false,da=0;
  const v3=V(0,0,0),man=()=>{tree.updateWorldMatrix(true,false);for(const a of L)if(a.on)a.s=scr(v3.copy(a.p).applyMatrix4(tree.matrixWorld))};
  function bung(i,dx,dy){const a=L[i];if(!a.on)return;a.on=0;left--;const m=Math.hypot(dx,dy)||1;a.v=V(dx/m*(1.2+Math.random()*1.4),.7+Math.random()*1.3-dy/m*.5,.5+Math.random()*1.2);a.w=[Math.random()*6-3,Math.random()*6-3,Math.random()*6-3];a.y=-tree.position.y+.03+Math.random()*.04;if(da++%3===0){S.xao(.9);buzz(5)}if(da%24===0)ping(.4)}
  function vuot(p){const e=lift(p,18);if(last){const dx=e.x-last.x,dy=e.y-last.y,m=dx*dx+dy*dy;if(m<9)return;rub(Math.sqrt(m)*.004,3200);const R=p.t?25:19;L.forEach((a,i)=>{if(!a.on||!a.s)return;const t=cl(((a.s.x-last.x)*dx+(a.s.y-last.y)*dy)/m,0,1),x=a.s.x-last.x-dx*t,y=a.s.y-last.y-dy*t;if(x*x+y*y<R*R)bung(i,dx,dy)});if(n-left>10)say(left<n*.35?'Còn sót mấy lá trên ngọn':'');if(left<=n*.04&&!end)het()}last=e}
  function het(){end=true;ghost();say('');L.forEach((a,i)=>a.on&&wait(Math.random()*.5,()=>bung(i,Math.random()-.5,.2)));wait(1.1,()=>{look('cayxa');tw(1.8,e=>tree.userData.bloom(.2*ez(e)),()=>finish());for(let i=0;i<18;i++)wait(Math.random()*1.6,()=>{const t=tree.userData.tips[Math.random()*tree.userData.tips.length|0];spark(w(t.clone().add(tree.position).add(k.position)))});S.su(77,.4)})}
  look('cay',true);
  return{live:1,T:{w,L,tree,get left(){return left},n,man},begin(){man();say(v2('Vuốt dọc cành để tuốt lá','Vuốt dọc nhánh để lặt lá'));ghost(w(V(-.7,1.6,2.2)),w(V(.8,3.4,2.2)),.7)},
    down(p){if(end)return;man();on=true;last=null;ghost();vuot(p)},move(p){if(on&&!end)vuot(p)},up(){on=false;last=null},
    tick(dt,t){let bay=false;L.forEach((a,i)=>{if(!a.v)return;bay=true;a.v.y-=3.4*dt;a.v.multiplyScalar(Math.exp(-dt*1.5));a.p.addScaledVector(a.v,dt);a.p.x+=Math.sin(t*5+i)*dt*.35;for(let j=0;j<3;j++)a.r[j]+=a.w[j]*dt;if(a.p.y<a.y){a.p.y=a.y;a.v=null;a.r=[-1.45+Math.random()*.2,0,Math.random()*TAU]}dat(i)});if(bay)shadowDirty=2;tree.rotation.y=Math.sin(t*.7)*.02},
    leave(){g.remove(k);im.dispose();tree.userData.bo()}}}
CHORE['tuot-la']=pluck;
