/* Snowy Night Gifts: open offline, update by itself */
const V='snow-ebe8447333',F='snow-fonts',SHELL=['./','classic.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'reload'})))).then(()=>skipWaiting())));
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('snow-')&&x!==V&&x!==F).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
if(/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){e.respondWith(caches.open(F).then(async c=>{const h=await c.match(r);if(h)return h;const n=await fetch(r);c.put(r,n.clone());return n}));return}
if(u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
if(r.mode==='navigate'){const net=fetch(r).then(async n=>{if(n.ok&&!u.pathname.endsWith('classic.html'))(await caches.open(V)).put('./',n.clone());return n});e.waitUntil(net.catch(()=>{}));e.respondWith((async()=>{const old=async()=>await caches.match(u.pathname.endsWith('classic.html')?'classic.html':'./',{ignoreSearch:true});try{return await Promise.race([net,new Promise((_,x)=>setTimeout(x,4000))])}catch(x){return await old()||net}})());return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r)))});
/* 点系统通知：回到游戏并打开那段私信 */
addEventListener('notificationclick',e=>{e.notification.close();const id=e.notification.data&&e.notification.data.dm;if(!/^[a-z2-7]{10}$/.test(id||''))return;e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{const c=l.find(c=>new URL(c.url).pathname.startsWith(new URL('./',location).pathname));if(c){c.postMessage({dm:id});return c.focus()}return clients.openWindow('./?dm='+id)}))});
