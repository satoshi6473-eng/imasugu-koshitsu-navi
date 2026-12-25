// アプリ本体と同梱の店舗データをキャッシュ（ネットワーク優先）。地図タイルはキャッシュしない
const C='kn-v11',SHELL=['./','./index.html','./data/stores.json','./manifest.webmanifest','./icon-192.png','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js','https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
  const shell=SHELL.some(s=>u.href===new URL(s,self.registration.scope).href)||e.request.mode==='navigate';
  if(!shell)return;
  // ネットワーク優先（最新版）→失敗時キャッシュ
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
