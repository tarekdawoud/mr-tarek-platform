var C='parents-v1';
self.addEventListener('install',function(e){ self.skipWaiting() });
self.addEventListener('activate',function(e){ e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()})) });
self.addEventListener('fetch',function(e){
  var u=e.request.url;
  if(e.request.method!=='GET') return;
  if(u.indexOf('script.google.com')>=0) return;
  if(u.indexOf(location.origin)===0){
    e.respondWith(fetch(e.request).then(function(r){ try{var c=r.clone();caches.open(C).then(function(x){x.put(e.request,c)})}catch(_){} return r }).catch(function(){ return caches.match(e.request) }));
  }
});
