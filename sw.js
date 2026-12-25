// Tukar nombor versi setiap kali fail game dikemas kini
const V='lari-sifir-4',FAIL=['./','index.html','gaya.css','fonts.css','audio.js','lukis.js','game.js','manifest.webmanifest','ikon-192.png','ikon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FAIL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lari-sifir-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Internet dahulu supaya dapat versi terbaru, simpanan bila tiada internet
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).origin!=location.origin)return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(e.request,k)))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
