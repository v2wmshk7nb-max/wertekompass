const CACHE='wertekompass-feedback-core-v1';
const CORE=['./','./index.html','./manifest.webmanifest'];

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url);

  // content.json: network first, so central updates arrive immediately.
  if(url.pathname.endsWith('/content.json') || url.pathname.endsWith('content.json')){
    event.respondWith(
      fetch(event.request)
        .then(response=>{
          const copy=response.clone();
          caches.open(CACHE).then(c=>c.put('./content.json',copy));
          return response;
        })
        .catch(()=>caches.match('./content.json'))
    );
    return;
  }

  // App shell: cache first with network fallback.
  if(event.request.method==='GET'){
    event.respondWith(
      caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
        const copy=response.clone();
        caches.open(CACHE).then(c=>c.put(event.request,copy));
        return response;
      }))
    );
  }
});
