const V='rms-v13',CORE=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>
    fetch(new Request(u,{cache:'reload'})).then(r=>{if(r.ok)return c.put(u,r)}).catch(()=>{})
  ))));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin!==location.origin)return;

  // The page itself: always try the network first so a refresh gets the latest version.
  // If offline or slow, fall back to the saved copy.
  if(r.mode==='navigate'){
    const net=fetch(u.origin+u.pathname,{cache:'no-cache'}).then(res=>{
      if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('index.html',cp))}
      return res;
    });
    const wait=new Promise((_,no)=>setTimeout(no,4000));
    e.respondWith(Promise.race([net,wait]).catch(()=>caches.match('index.html').then(m=>m||caches.match('./')).then(m=>m||net)));
    return;
  }

  // Everything else: use the saved copy right away and refresh it in the background.
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>{
    const net=fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>m);
    return m||net;
  }));
});
