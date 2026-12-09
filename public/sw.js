const CACHE='bingo-musical-v2';
const BASE=new URL('./',self.location.href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([new URL('./',BASE).href,new URL('manifest.webmanifest',BASE).href,new URL('icons/bingo-musical-icon-192.png',BASE).href,new URL('icons/bingo-musical-icon-512.png',BASE).href]))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy));}return r;}).catch(()=>caches.match(new URL('./',BASE).href))));});
