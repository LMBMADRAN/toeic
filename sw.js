// Page: network first (4 s), then the saved copy. Audio: saved copy first, since a published audio file never changes.
const C='toeic-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','icon.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('.ics'))return;
 const put=x=>{if(x.ok&&x.status===200){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x};
 if(u.pathname.endsWith('.mp3')){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(put)));return}
 const saved=()=>caches.match(r).then(h=>h||(r.mode==='navigate'?caches.match('./'):undefined));
 const net=fetch(r).then(put);
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>saved().then(h=>h||net)));
});
