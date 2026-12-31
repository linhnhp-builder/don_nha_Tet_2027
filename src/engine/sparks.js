// tia sáng nhỏ: dùng khi đánh bóng, đánh đàn, pháo hoa
const bits=[];function spark(p,n=1){for(let i=0;i<n;i++){const q=spr(.1+Math.random()*.16,1);q.position.copy(p);q.userData.v=V((Math.random()-.5)*1.4,1.2+Math.random()*2,(Math.random()-.5)*.9);scene.add(q);bits.push(q)}}
function bitTick(dt){for(let i=bits.length-1;i>=0;i--){const q=bits[i];q.userData.v.y-=dt*(q.userData.g||3);q.position.addScaledVector(q.userData.v,dt);q.material.opacity-=dt*(q.userData.f||1.3);if(q.material.opacity<=0){scene.remove(q);q.material.dispose();bits.splice(i,1)}}}
