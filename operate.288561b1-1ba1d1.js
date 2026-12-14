var $scramjetController;(()=>{var e={805(e,t,r){r.d(t,{C:()=>o});class o{methods;id;sendRaw;counter=0;promiseCallbacks=new Map;constructor(e,t,r){this.methods=e,this.id=t,this.sendRaw=r}recieve(e){if(null==e||"object"!=typeof e)return;let t=e[this.id];if(null==t||"object"!=typeof t)return;let r=t.$type;if("response"===r){let e=t.$token,r=t.$data,o=t.$error,s=this.promiseCallbacks.get(e);if(!s)return;this.promiseCallbacks.delete(e),void 0!==o?s.reject(Error(o)):s.resolve(r)}else if("request"===r){let e=t.$method,r=t.$args;this.methods[e](r).then(e=>{this.sendRaw({[this.id]:{$type:"response",$token:t.$token,$data:e?.[0]}},e?.[1])}).catch(e=>{console.error(e),this.sendRaw({[this.id]:{$type:"response",$token:t.$token,$error:e?.toString()||"Unknown error"}},[])})}}call(e,t,r=[]){let o=this.counter++;return new Promise((s,i)=>{this.promiseCallbacks.set(o,{resolve:s,reject:i}),this.sendRaw({[this.id]:{$type:"request",$method:e,$args:t,$token:o}},r)})}}}},t={};function r(o){var s=t[o];if(void 0!==s)return s.exports;var i=t[o]={exports:{}};return e[o](i,i.exports,r),i.exports}r.d=(e,t)=>{for(var o in t)r.o(t,o)&&!r.o(e,o)&&Object.defineProperty(e,o,{enumerable:!0,get:t[o]})},r.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),r.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})};var o={};(()=>{r.r(o),r.d(o,{route:()=>a,shouldRoute:()=>n});var e=r(805);let t={};addEventListener("message",e=>{if(e.data&&"object"==typeof e.data){if(e.data.$sw$setCookieDone&&"object"==typeof e.data.$sw$setCookieDone){let r=e.data.$sw$setCookieDone,o=t[r.id];o&&(o(),delete t[r.id])}if(e.data.$sw$initRemoteTransport&&"object"==typeof e.data.$sw$initRemoteTransport){let{port:t,prefix:r}=e.data.$sw$initRemoteTransport,o=i.find(e=>new URL(r).pathname.startsWith(e.prefix));if(!o)return void console.error("No relevant controller found for transport init");o.rpc.call("initRemoteTransport",t,[t])}}});class s{prefix;id;rpc;constructor(r,o,s){this.prefix=r,this.id=o,this.rpc=new e.C({sendSetCookie:async({cookies:e,options:r})=>{let o=await self.clients.matchAll(),s=[],i=[],n=r?.destination==="document"||r?.destination==="iframe";for(let a of o){let o=Math.random().toString(36).substring(2,10);s.push(o),a.postMessage({$controller$setCookie:{cookies:e,options:r,id:o}}),n||i.push(new Promise(e=>{t[o]=()=>e(o)}))}if(i.length>0){let r,n=!1,a=new Promise(i=>{r=setTimeout(()=>{if(!n){let r=s.filter(e=>void 0!==t[e]);console.error(`timed out waiting for set cookie response (deadlock?): cookies=${e.length} clients=${o.length} pending=${r.length}/${s.length} clientUrls=${o.map(e=>e.url).join(",")}`)}i()},1e3)});try{await Promise.race([a,Promise.any(i).then(()=>{n=!0}).catch(()=>{})])}finally{for(let e of(void 0!==r&&clearTimeout(r),s))delete t[e]}}}},"tabchannel-"+o,(e,t)=>{s.postMessage(e,t)}),s.onmessage=e=>{this.rpc.recieve(e.data)},s.onmessageerror=console.error,this.rpc.call("ready",void 0)}}let i=[];function n(e){let t=new URL(e.request.url);return void 0!==i.find(e=>t.pathname.startsWith(e.prefix))}async function a(e){try{let t=new URL(e.request.url),r=i.find(e=>t.pathname.startsWith(e.prefix)),o=await clients.get(e.clientId),s=[...e.request.headers],n=await r.rpc.call("request",{rawUrl:e.request.url,rawReferrer:e.request.referrer,destination:e.request.destination,mode:e.request.mode,referrer:e.request.referrer,method:e.request.method,body:e.request.body,cache:e.request.cache,forceCrossOriginIsolated:!1,initialHeaders:s,rawClientUrl:o?o.url:void 0,clientId:e.clientId||e.resultingClientId},e.request.body instanceof ReadableStream||e.request.body instanceof ArrayBuffer?[e.request.body]:void 0);return new Response(n.body,{status:n.status,statusText:n.statusText,headers:n.headers})}catch(e){return console.error("Service Worker error:",e),new Response("Internal Service Worker Error: "+e.message,{status:500})}}addEventListener("message",e=>{if(!e.data||"object"!=typeof e.data||!e.data.$controller$init||"object"!=typeof e.data.$controller$init)return;let t=e.data.$controller$init,r=i.findIndex(e=>e.id===t.id);-1!==r&&i.splice(r,1),i.push(new s(t.prefix,t.id,e.ports[0]))}),addEventListener("install",()=>{self.skipWaiting()}),addEventListener("activate",e=>{e.waitUntil(clients.claim())}),setTimeout(async()=>{for(let e of(console.log("service worker activated, notifying clients to revive"),await clients.matchAll()))e.postMessage({$controller$swrevive:{}})},100)})(),$scramjetController=o})();
//# sourceMappingURL=controller.sw.js.map

const ORBIT_ASSET_CACHE = "orbit-embedded-assets-v1";
const ORBIT_BACKEND_URL = "https://srdf.onrender.com";
const ORBIT_ROUTES = new Map([
  ["/", "index.html"], ["/index.html", "index.html"],
  ["/games.html", "games.html"], ["/movies.html", "movies.html"],
  ["/admin-login.html", "admin-login.html"], ["/admin.html", "admin.html"]
]);

async function unpackOrbitArchive() {
  const cache = await caches.open(ORBIT_ASSET_CACHE);
  const response = await fetch(new URL("./frame-good-data.svg", self.registration.scope), {cache:"no-store"});
  if (!response.ok) throw new Error(`Could not load frame-good-data.svg (${response.status})`);
  const svg = await response.text();
  const match = svg.match(/<pre id="orbit-payload"[^>]*>([\s\S]*?)<\/pre>/);
  if (!match) throw new Error("Embedded Orbit asset archive was not found");
  const binary = Uint8Array.from(atob(match[1].trim()), c=>c.charCodeAt(0));
  const stream = new Blob([binary]).stream().pipeThrough(new DecompressionStream("gzip"));
  const manifest = JSON.parse(await new Response(stream).text());
  for (const [path, encoded] of Object.entries(manifest)) {
    const bytes = Uint8Array.from(atob(encoded), c=>c.charCodeAt(0));
    await cache.put(new URL(`_orbit_assets/${path}`, self.registration.scope),
      new Response(bytes,{headers:{"Content-Type":orbitMime(path),"Cache-Control":"public,max-age=31536000,immutable"}}));
  }
}
function orbitMime(path) {
  const ext=path.split(".").pop().toLowerCase();
  return ({html:"text/html; charset=utf-8",js:"text/javascript; charset=utf-8",
    mjs:"text/javascript; charset=utf-8",css:"text/css; charset=utf-8",
    json:"application/json; charset=utf-8",wasm:"application/wasm",svg:"image/svg+xml",
    png:"image/png",jpg:"image/jpeg",jpeg:"image/jpeg",webp:"image/webp",
    ico:"image/x-icon",ttf:"font/ttf",woff:"font/woff",woff2:"font/woff2"})[ext]||"application/octet-stream";
}
function orbitHtml(route) {
  const base=new URL("_orbit_assets/",self.registration.scope).href;
  const scripts={"index.html":"js/pages/index.js","games.html":"js/pages/games.js",
    "movies.html":"js/pages/movies.js","admin-login.html":"js/pages/admin-login.js",
    "admin.html":"js/pages/admin.js"};
  const runtime=(route==="admin.html"||route==="admin-login.html")?"":
    `<script>window.ORBIT_ASSET_BASE=${JSON.stringify(base)};window.ORBIT_BACKEND_URL=${JSON.stringify(ORBIT_BACKEND_URL)};</script><script src="${base}js/cdn-runtime.js"></script>`;
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#0a0b10"><title>Orbit</title>${runtime}<script src="${base}${scripts[route]}"></script></head><body></body></html>`;
}
self.addEventListener("install",event=>event.waitUntil((async()=>{
  await unpackOrbitArchive(); await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
  for(const key of await caches.keys())if(key.startsWith("orbit-embedded-assets-")&&key!==ORBIT_ASSET_CACHE)await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch",event=>{
  if(self.$scramjetController?.shouldRoute(event)){event.respondWith(self.$scramjetController.route(event));return;}
  const req=event.request,url=new URL(req.url);
  if(url.origin!==self.location.origin||req.method!=="GET")return;
  if(req.mode==="navigate"){
    // Resolve routes relative to the repository directory on jsDelivr.
    // The CDN URL contains /gh/owner/repo@branch/, not the origin root.
    const scopePath=new URL(self.registration.scope).pathname;
    const relativePath=url.pathname.startsWith(scopePath)
      ? url.pathname.slice(scopePath.length) : url.pathname.replace(/^\\//,"");
    const route=ORBIT_ROUTES.get(relativePath ? "/"+relativePath : "/");
    if(route){event.respondWith(Promise.resolve(new Response(orbitHtml(route),{headers:{
      "Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store",
      "Cross-Origin-Opener-Policy":"same-origin","Cross-Origin-Embedder-Policy":"credentialless"
    }})));}
    return;
  }
  const prefix=new URL("_orbit_assets/",self.registration.scope).pathname;
  if(url.pathname.startsWith(prefix))event.respondWith(caches.open(ORBIT_ASSET_CACHE).then(c=>c.match(req).then(r=>r||fetch(req))));
});
