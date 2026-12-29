const C='musicmania-v19',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','bg.jpg','logo.png'];
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))));
});
// remove old copies of the app files (songs and playlists are stored elsewhere)
self.addEventListener('activate',e=>e.waitUntil(caches.keys()
  .then(k=>Promise.all(k.filter(n=>n!==C&&/^(musicmania|shelf)-/.test(n)).map(n=>caches.delete(n))))
  .then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>e.respondWith(caches.open(C)
  .then(c=>c.match(e.request,{ignoreSearch:true}))
  .then(r=>r||fetch(e.request))));
