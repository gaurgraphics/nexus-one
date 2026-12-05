self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'NEXUS ONE',body:e.data?e.data.text():''}}
 e.waitUntil(self.registration.showNotification(d.title||'NEXUS ONE',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||'./#/notifications'}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL(e.notification.data.url,self.registration.scope).href;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus' in c){c.navigate(u);return c.focus()}}return clients.openWindow(u)}))});
