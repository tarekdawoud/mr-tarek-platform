var C="mtp-v4",U=["./","manifest.json","fonts.css","bank/","skills/","exams/"];
self.addEventListener("install",function(e){e.waitUntil(caches.open(C).then(function(c){return Promise.all(U.map(function(u){return c.add(u).catch(function(){})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
function offline(){return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>مفيش اتصال</title><p style="font-family:Cairo,system-ui,sans-serif;text-align:center;margin:60px 20px;line-height:2">مفيش اتصال بالإنترنت دلوقتي.<br>اتأكد من الشبكة وجرّب تحديث الصفحة — إجاباتك محفوظة.</p>',{status:200,headers:{"Content-Type":"text/html; charset=utf-8"}})}
self.addEventListener("fetch",function(e){var r=e.request;if(r.method!=="GET")return;var u=new URL(r.url);if(u.origin!==location.origin)return;
if(r.mode==="navigate"){
e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){if(res&&res.ok){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});}return res}).catch(function(){return caches.match(r).then(function(m){return m||offline()})}));
return;}
e.respondWith(fetch(r,{cache:"no-cache"}).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res}).catch(function(){return caches.match(r).then(function(m){return m||offline()})}))});
