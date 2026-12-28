// Vỏ app: luôn lấy bản mới khi có mạng; mất mạng, hoặc mạng treo quá 4 giây, thì mở bản đã lưu.
const C='jerry-thu-tien-v23';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','config.js','manifest.json','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('jerry-thu-tien-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const moi=fetch(e.request).then(r=>{if(r.ok){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r}),
  luu=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html'):undefined));
 e.respondWith(new Promise((ok,hong)=>{const h=setTimeout(()=>luu().then(r=>r&&ok(r)),4000);
  moi.then(r=>{clearTimeout(h);ok(r)},x=>{clearTimeout(h);luu().then(r=>r?ok(r):hong(x))})}))});
