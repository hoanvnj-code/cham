// Đổi số bản mỗi lần cập nhật
const BAN='cham-4',GOC=['./','index.html','app.css','bai.js','app.js','tuan-1.js','tuan-2.js','tuan-3.js','tuan-4.js','tuan-5.js','tuan-6.js','tuan-7.js','tuan-8.js','manifest.webmanifest','icon-192.png'],
ANH='mo-nguc cong tay-len tay-xuong vai-len vai-xuong mui-cai mui-ut tap buoc-1 buoc-2 buoc-3 nghe cay ban ao voi nguoi duong an-nhin an-ngui an-nhai an-gap an-dat an-chan an-ong an-mam an-may an-chieu lam-viet lam-cua lam-ngoi lam-nhieu lam-ban noi-chia noi-tra noi-nghe noi-tho noi-thu nha-chan nha-ve nha-ro nha-cuoi nha-tay ngu-cua ngu-sang ngu-viet ngu-ra ngu-thu het-cay i-tho i-ngoi i-di i-an i-lam i-noi i-nha i-ngu'.split(' ').map(x=>'img/'+x+'.webp');
self.addEventListener('install',e=>{e.waitUntil(caches.open(BAN).then(c=>c.addAll(GOC.concat(ANH).map(u=>new Request(u,{cache:'no-cache'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cham-')&&x!=BAN).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
  const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname),nha=u.origin==location.origin&&u.pathname.startsWith('/cham/');if(!nha&&!font)return;
  const kho=caches.open(BAN),luu=x=>{if(x.ok||x.type=='opaque'){const y=x.clone();kho.then(c=>c.put(r,y))}return x},tim=()=>kho.then(c=>c.match(r,{ignoreSearch:true}));
  e.respondWith(font||u.pathname.includes('/img/')?tim().then(m=>m||fetch(r).then(luu)):fetch(r,{cache:'no-cache'}).then(luu).catch(()=>tim().then(m=>m||kho.then(c=>c.match('./')))))});
