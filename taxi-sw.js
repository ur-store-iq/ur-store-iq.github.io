/* أور ستور: يعرض إشعارات الرحلة على الجهاز، ويرجّعك للتطبيق من تضغط عليها */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.u)||'./taxi.html';e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(L=>{const w=L.find(c=>c.url.split('#')[0]===u)||L.find(c=>c.url.includes('taxi'));return w?w.focus():self.clients.openWindow(u)}))});
