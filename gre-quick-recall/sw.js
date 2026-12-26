// Only current-build program assets are cached. Learning data stays in IndexedDB.
const CACHE='gre-community-shell-f1ae38874147df8a-allreview';
const ASSETS=["assets/precision-counts-v1.css","assets/precision-v1.css","assets/match-compare-v1.css","assets/match-meanings-v1.css","assets/merge-collections-v1.css","assets/quick-lookup-v1.css","assets/lookup-notes-v1.css","assets/lookup-clear-v1.css","assets/classroom-v2.js","assets/math-notes-v1.css","assets/shared-lessons-v3.js","assets/lesson-26-30-v1.js","assets/lesson-21-25-v1.js","assets/lesson-16-20-v1.js","assets/lesson-11-15-v1.js","assets/lesson-06-10-v1.js","assets/lesson-01-05-v1.js","assets/lesson-ui-v1.js","assets/bb3600-CWh1zfKL.js","assets/index-f1ae388741.js","assets/index-zI75uUD9.css","assets/sql-wasm-C1U8OeUW.wasm"]; // Replaced with the current build's asset URLs after build.
const allowed=new Set((ASSETS||[]).map(path=>new URL(path,self.registration.scope).pathname));
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>{e.waitUntil((async()=>{try{for(const key of await caches.keys())if(key.startsWith('gre-community-shell-')&&key!==CACHE)await caches.delete(key);}catch{/* Storage may be unavailable; do not touch learning records. */}await self.clients.claim();})());});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==self.location.origin||!allowed.has(u.pathname))return;
 const key=u.origin+u.pathname;
 e.respondWith((async()=>{
  let cache;try{cache=await caches.open(CACHE);const old=await cache.match(key);if(old)return old;}catch{}
  const response=await fetch(e.request);
  if(response.ok&&cache)try{await cache.put(key,response.clone());}catch{/* A full disk must not turn a successful download into an error. */}
  return response;
 })());
});
