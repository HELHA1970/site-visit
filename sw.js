const C='site-visit-v1',F=['./','jspdf.js','pdf-fonts.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('site-visit-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;
 const keep=r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(q,c)))}return r};
 if(q.mode==='navigate')e.respondWith(fetch(q).then(keep).catch(()=>caches.match(q).then(r=>r||caches.match('./'))));
 else e.respondWith(caches.match(q).then(r=>r||fetch(q).then(keep)))});
