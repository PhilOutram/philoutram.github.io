// Offline support: open once with a signal, then it works without one.
const CACHE='xbonus-20261225142016';
const PRECACHE=["./", "host/", "manifest.json", "icon.svg", "icon-192.png", "icon-180.png", "icon-512.png"];
const FONT_CSS='https://fonts.googleapis.com/css2?family=Lilita+One&family=Nunito:wght@400;700;800&display=swap';
self.addEventListener('install',e=>{
 e.waitUntil((async()=>{
  const c=await caches.open(CACHE);
  await c.addAll(PRECACHE);
  try{
   const r=await fetch(FONT_CSS,{mode:'cors'});
   if(r.ok){
    const css=await r.clone().text();await c.put(FONT_CSS,r);
    const urls=[...css.matchAll(/url\((https:[^)]+)\)/g)].map(m=>m[1]);
    await Promise.all(urls.map(u=>fetch(u,{mode:'cors'}).then(f=>f.ok&&c.put(u,f)).catch(()=>{})));
   }
  }catch(err){}
  self.skipWaiting();
 })());
});
self.addEventListener('activate',e=>{
 e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('xbonus-')&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
 })());
});
// Serve from the cache straight away, refresh it in the background when there is a signal.
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET')return;
 const u=new URL(req.url);
 const mine=u.origin===location.origin&&u.pathname.startsWith(new URL('./',location).pathname);
 const font=/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(!mine&&!font)return;
 e.respondWith((async()=>{
  const c=await caches.open(CACHE);
  const hit=await c.match(req,{ignoreSearch:mine});
  const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque'))c.put(req,r.clone());return r}).catch(()=>null);
  if(hit){e.waitUntil(net);return hit}
  const r=await net;return r||new Response('Offline and not saved yet',{status:503});
 })());
});
