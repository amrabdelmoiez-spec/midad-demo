// Midad demo service worker: app shell + offline downloads
const SHELL='midad-shell-v1';
const FILES=['./','index.html','style.css','js/data.js','js/i18n.js','js/app.js','js/student.js','js/admin.js','img/mark.png','img/icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(SHELL).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('midad-shell')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET')return;
  const u=new URL(r.url); if(u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const dl=await caches.open('midad-offline'); const hit=await dl.match(r,{ignoreSearch:true});
    if(hit){ if(r.headers.get('range')){ const b=await hit.arrayBuffer(); const m=/bytes=(\d+)-(\d*)/.exec(r.headers.get('range'));
        const s=+m[1], en=m[2]?+m[2]:b.byteLength-1; return new Response(b.slice(s,en+1),{status:206,headers:{'Content-Type':hit.headers.get('Content-Type')||'application/octet-stream','Content-Range':`bytes ${s}-${en}/${b.byteLength}`,'Content-Length':en-s+1}}); }
      return hit; }
    try{ const res=await fetch(r); if(res.ok&&FILES.some(f=>u.pathname.endsWith(f.replace('./','')))){const c=await caches.open(SHELL);c.put(r,res.clone());} return res; }
    catch(err){ const c=await caches.open(SHELL); return (await c.match(r,{ignoreSearch:true}))||(await c.match('index.html'))||Response.error(); }
  })());
});
