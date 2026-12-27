const CACHE='vardiya-oiler-v3-20261227-1';
const CORE=['./','./index.html','./style.css','./app.js','./manifest.json','./icon.svg','./icon-192.png','./icon-512.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
// Ağ varsa güncel dosya, yoksa önceden indirilen uygulama. Yalnızca kendi kapsamındaki dosyalar.
self.addEventListener('fetch',event=>{const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r);if(response.ok)await cache.put(r,response.clone());else{const old=await cache.match(r);if(old)return old}return response}catch(e){return await cache.match(r)|| (r.mode==='navigate'?await cache.match('./index.html'):null)||Response.error()}})())});
