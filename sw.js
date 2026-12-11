// Offline cache for Arian's Yazdi Cake. Bump VERSION after changing any file.
const VERSION='yazdi-cake-v1';
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./fonts/fraunces.woff2", "./fonts/instrument-400.woff2", "./fonts/instrument-500.woff2", "./fonts/instrument-600.woff2", "./fonts/instrument-700.woff2", "./fonts/lalezar-arabic.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>(k.startsWith('yazdi-cake-')||k==='sponge-v1'&&'yazdi-cake'==='sponge-cake')&&k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(VERSION).then(x=>x.put(e.request,c));return res}).catch(()=>caches.match('./index.html'))))});
