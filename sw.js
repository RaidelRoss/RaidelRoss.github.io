// Increment this release ID when updating portfolio assets.
const family='ross-portfolio-'+new URL(self.registration.scope).pathname+'-';
const cacheName=family+'v10.0.0';
const base=self.registration.scope;
const shell=['index.html','favicon-16.png','favicon-32.png','favicon-64.png','apple-touch-icon.png','home.css','motion.css','language.js','seo.js','proyectos.js','videos.js','interfaz.js','motion.js','media/space-grotesk.woff2','media/clips/rolling-adventure.webp'];
self.addEventListener('install',event=>{
  event.waitUntil((async()=>{
    const store=await caches.open(cacheName);
    const cache=self.registration.active?'no-cache':'force-cache';
    await store.addAll(shell.map(file=>new Request(new URL(file,base),{cache})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate',event=>{
  event.waitUntil((async()=>{
    const keys=await caches.keys();
    await Promise.all(keys.filter(k=>k.startsWith(family)&&k!==cacheName).map(k=>caches.delete(k)));
    await self.clients.claim();
  })());
});
function partial(data,range){
  return data.arrayBuffer().then(buffer=>{
    const parts=/^bytes=(\d*)-(\d*)$/.exec(range);
    if(!parts)return new Response(buffer,{headers:data.headers});
    const size=buffer.byteLength;
    const start=parts[1]?Number(parts[1]):Math.max(0,size-Number(parts[2]));
    const end=parts[1]&&parts[2]?Math.min(size-1,Number(parts[2])):size-1;
    if(start>end||start>=size)return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    return new Response(buffer.slice(start,end+1),{status:206,headers:{
      'Accept-Ranges':'bytes','Content-Type':'video/mp4',
      'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size
    }});
  });
}
const inFlight=new Map();
async function asset(url,store){
  const found=await store.match(url);
  if(found)return found;
  if(!inFlight.has(url)){
    const loading=fetch(url).then(async response=>{
      if(response.status===200)await store.put(url,response.clone()).catch(()=>{});
      return response;
    }).finally(()=>inFlight.delete(url));
    inFlight.set(url,loading);
  }
  return (await inFlight.get(url)).clone();
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||!req.url.startsWith(base))return;
  const rel=req.url.slice(base.length).split('?')[0]||'index.html';
  // Leave full-length playback, seeking and HTTP caching to the browser.
  // The byte slicing below is deliberately limited to small preview clips.
  if(rel.startsWith('media/full/') || (rel.endsWith('.mp4') && !rel.startsWith('media/clips/')))return;
  const media=rel.startsWith('media/')&&/\.(?:png|jpg|webp|mp4|woff2)$/i.test(rel);
  if(!media&&!shell.includes(rel))return;
  event.respondWith((async()=>{
    const store=await caches.open(cacheName);
    if(media){
      const response=await asset(req.url,store);
      const range=req.headers.get('Range');
      return range&&response.ok&&rel.endsWith('.mp4')?partial(response,range):response;
    }
    const key=new URL(rel,base).href;
    try {
      const response=await fetch(req,{cache:'no-cache'});
      if(response.ok)await store.put(key,response.clone()).catch(()=>{});
      return response;
    } catch {return (await store.match(key))||Response.error()}
  })());
});
