const PREFIX='wg-aula:'+self.registration.scope+':';
const CACHE=PREFIX+'7aaad0a2e5860c73';
const FILES=['./','index.html','student.html','student.js','teacher.css','game.html','game-bridge.js','manifest.webmanifest','icon.svg'].map(path=>new URL(path,self.registration.scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='wily.cache-status')event.waitUntil(caches.open(CACHE).then(async cache=>{const found=await Promise.all(FILES.map(file=>cache.match(file)));event.ports[0]?.postMessage({version:2,ready:found.every(Boolean)});}));});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);url.search='';url.hash='';
 if(event.request.method!=='GET'||url.origin!==self.location.origin||!FILES.includes(url.href))return;
 event.respondWith(caches.open(CACHE).then(cache=>cache.match(url.href)).then(cached=>cached||fetch(event.request)));
});
