// Đổi số bản mỗi lần cập nhật
const BAN='cham-1',GOC=['./','index.html','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(BAN).then(c=>c.addAll(GOC)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cham-')&&x!=BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);if(u.origin!=location.origin&&!font)return;
  const luu=x=>{if(x.ok||x.type=='opaque'){const y=x.clone();caches.open(BAN).then(c=>c.put(r,y))}return x};
  e.respondWith(font?caches.match(r).then(m=>m||fetch(r).then(luu)):fetch(r,{cache:'no-cache'}).then(luu).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./'))))});
