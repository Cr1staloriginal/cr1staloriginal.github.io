const CACHE='cr1stalik-portfolio-v4-1';
const SHELL=['./','./index.html','./blog.html','./roadmap.html','./updates.html','./fluffy.html','./paw-art-studio.html','./phoenix-rp.html','./songid.html','./404.html','./offline.html','./style.css','./script.js','./blog.css','./blog.js','./case-study.css','./case-study.js','./roadmap.css','./updates.css','./updates.js','./favicon.svg','./avatar.png','./icon-192.svg','./icon-512.svg','./manifest.webmanifest','./data/site-data.json','./data/changelog.json','./data/achievements.json','./data/blog.json'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;if(req.method!=='GET')return;
 const url=new URL(req.url);if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){event.respondWith(fetch(req).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone()));return response;}).catch(async()=>await caches.match(req)||await caches.match('./offline.html')));return;}
 event.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(req,response.clone()));return response;})));
});