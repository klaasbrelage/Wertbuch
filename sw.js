// Räumt die alte Version auf, die früher direkt im Hauptordner lag.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{try{const k=await caches.keys();await Promise.all(k.filter(x=>x==='wertbuch-v1').map(x=>caches.delete(x)))}catch(x){}try{await self.registration.unregister()}catch(x){}const cl=await self.clients.matchAll({type:'window'});cl.forEach(c=>{try{c.navigate(c.url)}catch(x){}})})())});
