// Có mạng thì luôn lấy bản mới nhất, mất mạng thì dùng bản đã lưu.
const K='don-nha-PHIENBAN',F=['./','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png','nhac-pho.mp3'];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(K).then(c=>c.addAll(F)))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(L=>Promise.all(L.filter(k=>k.startsWith('don-nha-')&&k!==K).map(k=>caches.delete(k)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;e.respondWith(fetch(r).then(q=>{if(q.ok){const c=q.clone();e.waitUntil(caches.open(K).then(k=>k.put(r,c)))}return q}).catch(()=>caches.match(r,{ignoreSearch:true}).then(q=>q||caches.match('./'))))});
