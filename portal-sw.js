self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate' && new URL(e.request.url).pathname==='/portal.html')e.respondWith(fetch(e.request,{cache:'no-store'}).catch(()=>new Response('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BuYa</title><body style="background:#0b1423;color:white;padding:10%;font:18px system-ui"><h1>BuYa</h1>İnternet bağlantısı gerekli. Bağlantınızı kontrol edin.<p><a style="color:#ecc783" href="portal.html">Tekrar dene</a></p>',{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})))
})
const portal79=new URL('/portal.html',self.location.origin);
function safeNote79(data){
 const kind=['message','time','shift','test'].includes(data?.kind)?data.kind:'general';
 const id=/^[a-f0-9-]{36}$/i.test(data?.id||'')?data.id:'';
 return {kind,id};
}
async function portals79(){
 const pages=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 return pages.filter(c=>{
  const u=new URL(c.url);
  return u.origin===portal79.origin&&u.pathname===portal79.pathname;
 });
}
self.addEventListener('push',event=>{
 event.waitUntil((async()=>{
  let data;
  try{data=event.data.json()}catch{}
  const {kind,id}=safeNote79(data);
  const schedule=kind==='shift'&&typeof data?.window82==='string'&&/^(Yeni vardiya|Giriş fotoğrafı zamanı|Çıkış fotoğrafı zamanı|Vardiya iptal edildi) · \d{2}\.\d{2}\.\d{4} \d{2}:\d{2} – \d{2}\.\d{2}\.\d{4} \d{2}:\d{2} TR$/.test(data.window82)?data.window82:'';
  const body=schedule||(data?.lang85==='en'?(kind==='message'?'New message.':kind==='test'?'Notifications enabled.':'Operations update.'):data?.lang85==='tr'?(kind==='message'?'Yeni mesajınız var.':kind==='test'?'Telefon bildirimleri açık.':'Yeni operasyon bildirimi.'):null)||({message:'Yeni mesajınız var. / New message.',test:'BuYa telefon bildirimleri çalışıyor.',shift:'Yeni vardiya hatırlatması var.',time:'Gemi saati kaydedildi.'})[kind]||'Yeni bir bildiriminiz var. / New notification.';
  const shown=self.registration.showNotification('BuYa Inspection',{
   body,icon:'/portal-192.png',badge:'/portal-192.png',tag:'buya-'+(id||Date.now()),
   renotify:true,vibrate:[160,110,160],data:{kind,id}
  });
  const notify=portals79().then(tabs=>{
   const tab=tabs.find(t=>t.focused)||tabs.find(t=>t.visibilityState==='visible');
   tab?.postMessage({action:'push79',kind,id});
  }).catch(()=>{});
  await Promise.all([shown,notify]);
 })());
});
self.addEventListener('notificationclick',event=>{
 const {kind,id}=safeNote79(event.notification.data);
 event.notification.close();
 event.waitUntil((async()=>{
  const pages=await portals79();
  const page=pages.find(c=>c.focused)||pages[0];
  if(page){
   try{
    const focused=await page.focus();
    (focused||page).postMessage({action:'open79',kind,id});
    return;
   }catch{}
  }
  const url=new URL(portal79);
  url.searchParams.set('open79',kind);
  if(id)url.searchParams.set('note79',id);
  await self.clients.openWindow(url.href);
 })());
});
