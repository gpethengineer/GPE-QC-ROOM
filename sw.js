/* Service worker: เปิดแอปทันทีจาก cache (ออฟไลน์ได้) แล้วอัปเดตเงียบๆ เบื้องหลัง — __VER__ ถูกเปลี่ยนทุกครั้งที่ build */
const V='gpeqc-20261215210735',CORE=['./','index.html','config.js','manifest.webmanifest','lib/pdf-lib.min.js','lib/qrcode.js','img/logo.png','img/icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{const had=(await caches.keys()).some(k=>k.startsWith('gpeqc-')&&k!==V);
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('gpeqc-')&&k!==V).map(k=>caches.delete(k)));await self.clients.claim();
 if(had)(await self.clients.matchAll()).forEach(c=>c.postMessage({updated:1}))})())});
self.addEventListener('message',e=>{const d=e.data||{};if(d.precache)e.waitUntil(caches.open(V).then(c=>Promise.all(d.precache.map(u=>c.match(u).then(h=>h||c.add(u).catch(()=>0))))))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
 if(/script\.google(usercontent)?\.com$/.test(u.host)||u.host.endsWith('googleusercontent.com'))return; // API ไม่ผ่าน cache
 const swr=async()=>{const c=await caches.open(V),hit=await c.match(q,{ignoreSearch:u.origin===location.origin});
  const net=fetch(q).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(q,r.clone());return r}).catch(()=>null);
  return hit||(await net)||new Response('offline',{status:503})};
 const cf=async()=>{const c=await caches.open(V),hit=await c.match(q);if(hit)return hit;const r=await fetch(q);if(r.ok)c.put(q,r.clone());return r};
 if(u.origin===location.origin&&/\/(img|lib)\//.test(u.pathname)){e.respondWith(cf());return}
 e.respondWith(swr())});
