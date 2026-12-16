// دومنة أور: keeps the last version on the phone so the game opens without internet. It only looks after domino.html, never the store page.
const BOX='ur-domino-1',PAGE='domino.html',MORE=['domino-icon.png','domino-app.json'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(BOX).then(c=>c.add(PAGE).then(()=>Promise.allSettled(MORE.map(f=>c.add(f))))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('ur-domino-')&&n!=BOX).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!='GET'||u.origin!=location.origin||!/\/domino(-icon\.png|-app\.json|\.html)$/.test(u.pathname))return;
 const key=q.mode=='navigate'?PAGE:q;
 e.respondWith((async()=>{const c=await caches.open(BOX),old=await c.match(key,{ignoreSearch:true}),net=fetch(q).then(r=>{if(r.ok)c.put(key,r.clone());return r});
  if(!old)return net;net.catch(()=>{});return Promise.race([net.catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),3500))])})())});
