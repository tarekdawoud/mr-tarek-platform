/* لوحة مستر طارق - service worker */
var CACHE='hasti-admin-v1';
var SHELL=['./','./index.html','./manifest.json','../icons/icon-192.png','../icons/icon-512.png','../scan/jsQR.min.js'];

self.addEventListener('install',function(e){
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(SHELL).catch(function(){}) }));
});

self.addEventListener('activate',function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.map(function(k){ if(k!==CACHE) return caches.delete(k) }));
  }).then(function(){ return self.clients.claim() }));
});

self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET') return;
  var url=new URL(req.url);
  // لا نتدخل في طلبات Apps Script أو خدمة الـQR أو جوجل
  if(url.hostname.indexOf('script.google.com')>=0||url.hostname.indexOf('qrserver.com')>=0||url.hostname.indexOf('google')>=0) return;
  if(url.origin!==location.origin) return;
  e.respondWith(
    fetch(req).then(function(res){
      var copy=res.clone();
      caches.open(CACHE).then(function(c){ c.put(req,copy).catch(function(){}) });
      return res;
    }).catch(function(){
      return caches.match(req).then(function(r){ return r||caches.match('./index.html') });
    })
  );
});
