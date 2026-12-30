const root=self.registration.scope;
const prefix='dz25-'+root+'-';
const cacheName=prefix+'expedition-5';
const files=['index.html','manifest.webmanifest','icon.svg'].map(f=>new URL(f,root).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(cacheName);
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(prefix)&&name!==cacheName)await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  const url=new URL(event.request.url);url.search='';
  const key=url.href===root?files[0]:url.href;
  if(!files.includes(key))return;
  event.respondWith((async()=>{
    const cache=await caches.open(cacheName);
    try{
      const response=await fetch(event.request);
      if(response.ok&&!response.redirected)await cache.put(key,response.clone());
      return response;
    }catch(error){const saved=await cache.match(key);if(saved)return saved;throw error;}
  })());
});
