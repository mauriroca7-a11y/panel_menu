// El enlace de siempre abre panel_menu.html. Primero pide la versión nueva; la copia solo se usa sin internet
const C='panel-menu-v2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const base=new URL(self.registration.scope);
  const inicio=e.request.mode==='navigate'&&(u.pathname===base.pathname||u.pathname===base.pathname+'index.html');
  const pedir=inicio?new Request(new URL('panel_menu.html',base),{cache:'no-cache'}):e.request;
  e.respondWith(fetch(pedir).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(pedir,x));}return r;}).catch(()=>caches.match(pedir,{ignoreSearch:true})));
});
