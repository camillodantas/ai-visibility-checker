/* AI Checker PWA — app shell cache; API nunca cacheada (resultado velho ≠ atual) */
const CACHE='ai-checker-v3-2026-12-18';
const SHELL=['/','/index.html','/checker.html','/dashboard.html','/sites.html','/reports.html','/eeat.html','/rescue.html','/methodology.html','/benchmark.html','/pricing.html','/compare.html','/monitoring.html','/api-docs.html','/trust.html','/settings.html','/login.html','/signup.html','/app.css','/brand.css','/app.js','/saas-core.js','/manifest.webmanifest','/offline.html','/assets/favicon.svg','/icons/icon-192.png','/icons/icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(SHELL.map(u=>c.add(u)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==location.origin)return;
 if(url.pathname.startsWith('/api/'))return; // rede sempre: score/IA ao vivo
 e.respondWith(
  fetch(e.request).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r})
  .catch(()=>caches.match(e.request).then(hit=>hit||(e.request.mode==='navigate'?caches.match('/offline.html'):Response.error()))));
});
