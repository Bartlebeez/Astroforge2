// AstroForge v1.8: cache only local app shell. RAW decoder requires network.
const CACHE = 'astroforge-shell-v1.8';
const ASSETS = ['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./full-res-fits.html','./canon-full-res.html'];
self.addEventListener('install', event => { event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting())); });
self.addEventListener('activate', event => { event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('astroforge-shell-') && key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch', event => { const url=new URL(event.request.url); if(event.request.method!=='GET'||url.origin!==self.location.origin) return; if(event.request.mode==='navigate'){event.respondWith(fetch(event.request).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}return response;}).catch(()=>caches.match('./index.html')));return;} event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request))); });
