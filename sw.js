/* مِعيار: يحفظ نسخة من البرنامج على الجهاز ليعمل دون إنترنت، ويجلب أحدث نسخة عند توفر الاتصال */
// NEWS: فيديو تعريفي يملأ الشاشة، وبطاقة «استكملي من حيث توقفتِ» أقصر وتختفي بعد إنهاء التقرير.
const CACHE='miyar-2026.12.28-1540'
const ASSETS=['./','./index.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/maskable-512.png','./icons/apple-touch-icon.png']
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))})
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))})
self.addEventListener('fetch',e=>{const r=e.request;const u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/video/'))return
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(CACHE)
  try{const ctl=new AbortController(),t=setTimeout(()=>ctl.abort(),6000);const res=await fetch(r,{cache:'no-store',signal:ctl.signal});clearTimeout(t);if(res.ok)await c.put('./index.html',res.clone());return res}
  catch(_){return (await c.match('./index.html'))||(await c.match('./'))||Response.error()}})());return}
 if(r.cache==='reload'||r.cache==='no-store')return /* طلب التحديث يقرأ من الموقع مباشرة */
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)))})
