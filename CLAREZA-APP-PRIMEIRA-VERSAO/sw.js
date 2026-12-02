const CACHE='clareza-app-v2-push';const ASSETS=['./','./index.html','./reflexoes.json','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png'];self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)));self.skipWaiting()});self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))));self.clients.claim()});self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;event.respondWith(fetch(req).then(response=>{if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(req,copy))}return response}).catch(()=>caches.match(req)))})
// Notificações que chegam mesmo quando o aplicativo está fechado.
self.addEventListener('push',event=>{
 let data={};try{data=event.data?event.data.json():{}}catch{data={body:event.data?.text()||''}}
 event.waitUntil(self.registration.showNotification(data.title||'CLAREZA',{body:data.body||'Uma nova reflexão para o seu dia.',icon:'./icons/icon-192.png',badge:'./icons/icon-192.png',tag:'clareza-diaria',data:{url:data.url||'./'}}));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 const target=new URL(event.notification.data?.url||'./',self.registration.scope).href;
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(windows=>{for(const win of windows){if(win.url.startsWith(self.registration.scope)&&'focus' in win){win.navigate(target);return win.focus();}}return clients.openWindow(target)}));
});
