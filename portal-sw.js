self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate' && new URL(e.request.url).pathname==='/portal.html')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BuYa</title><body style="background:#0b1423;color:white;padding:10%;font:18px system-ui"><h1>BuYa</h1>İnternet bağlantısı gerekli. Bağlantınızı kontrol edin.<p><a style="color:#ecc783" href="portal.html">Tekrar dene</a></p>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})