const ATL_OFFLINE_LABELS={"en":["Download both guides in 10 languages","Preparing guides in this language…","Both guides in this language are ready offline.","Downloading all languages…","Both guides are ready offline in all 10 languages.","Could not save every file. Reconnect and try again.","Offline guides are unavailable in this browser.","You are offline.","Open the saved Pocket Guide","Open the saved Price Guide","Return online to open this page.","Pocket Guide","Price Guide"],"de":["Beide Reiseführer in 10 Sprachen herunterladen","Reiseführer in dieser Sprache werden vorbereitet…","Beide Reiseführer sind in dieser Sprache offline verfügbar.","Alle Sprachen werden heruntergeladen…","Beide Reiseführer sind in allen 10 Sprachen offline verfügbar.","Nicht alle Dateien konnten gespeichert werden. Verbinden und erneut versuchen.","Offline-Reiseführer sind in diesem Browser nicht verfügbar.","Sie sind offline.","Gespeicherten Sprachführer öffnen","Gespeicherten Preisführer öffnen","Stellen Sie eine Internetverbindung her, um diese Seite zu öffnen.","Sprachführer","Preisführer"],"ru":["Скачать оба путеводителя на 10 языках","Подготовка путеводителей на этом языке…","Оба путеводителя на этом языке доступны офлайн.","Загрузка всех языков…","Оба путеводителя доступны офлайн на всех 10 языках.","Не удалось сохранить все файлы. Подключитесь к интернету и повторите попытку.","В этом браузере офлайн-путеводители недоступны.","Вы не в сети.","Открыть сохранённый разговорник","Открыть сохранённый справочник цен","Подключитесь к интернету, чтобы открыть эту страницу.","Разговорник","Цены в Хургаде"],"fr":["Télécharger les deux guides en 10 langues","Préparation des guides dans cette langue…","Les deux guides dans cette langue sont disponibles hors ligne.","Téléchargement de toutes les langues…","Les deux guides sont disponibles hors ligne dans les 10 langues.","Certains fichiers n’ont pas été enregistrés. Reconnectez-vous et réessayez.","Les guides hors ligne ne sont pas disponibles dans ce navigateur.","Vous êtes hors ligne.","Ouvrir le guide de poche enregistré","Ouvrir le guide des prix enregistré","Reconnectez-vous pour ouvrir cette page.","Guide de poche","Guide des prix"],"pl":["Pobierz oba poradniki w 10 językach","Przygotowywanie poradników w tym języku…","Oba poradniki w tym języku są dostępne offline.","Pobieranie wszystkich języków…","Oba poradniki są dostępne offline we wszystkich 10 językach.","Nie udało się zapisać wszystkich plików. Połącz się z internetem i spróbuj ponownie.","Poradniki offline są niedostępne w tej przeglądarce.","Jesteś offline.","Otwórz zapisany przewodnik językowy","Otwórz zapisany przewodnik cenowy","Połącz się z internetem, aby otworzyć tę stronę.","Rozmówki","Ceny w Hurghadzie"],"it":["Scarica entrambe le guide in 10 lingue","Preparazione delle guide in questa lingua…","Entrambe le guide in questa lingua sono disponibili offline.","Download di tutte le lingue…","Entrambe le guide sono disponibili offline in tutte le 10 lingue.","Non è stato possibile salvare tutti i file. Riconnettiti e riprova.","Le guide offline non sono disponibili in questo browser.","Sei offline.","Apri il frasario salvato","Apri la guida prezzi salvata","Riconnettiti per aprire questa pagina.","Frasario","Guida prezzi"],"es":["Descargar ambas guías en 10 idiomas","Preparando las guías en este idioma…","Ambas guías en este idioma están disponibles sin conexión.","Descargando todos los idiomas…","Ambas guías están disponibles sin conexión en los 10 idiomas.","No se pudieron guardar todos los archivos. Conéctate y vuelve a intentarlo.","Las guías sin conexión no están disponibles en este navegador.","No tienes conexión.","Abrir la guía de bolsillo guardada","Abrir la guía de precios guardada","Conéctate a internet para abrir esta página.","Guía de bolsillo","Guía de precios"],"ar":["تحميل الدليلين بالعشر لغات","جاري تجهيز الدليلين بهذه اللغة…","الدليلان بهذه اللغة متاحان بدون إنترنت.","جاري تحميل جميع اللغات…","الدليلان متاحان بدون إنترنت بالعشر لغات.","تعذر حفظ بعض الملفات. اتصل بالإنترنت وحاول مرة أخرى.","الأدلة بدون إنترنت غير متاحة في هذا المتصفح.","أنت غير متصل بالإنترنت.","افتح دليل المحادثات المحفوظ","افتح دليل الأسعار المحفوظ","اتصل بالإنترنت لفتح هذه الصفحة.","دليل المحادثات","دليل الأسعار"],"cs":["Stáhnout oba průvodce v 10 jazycích","Připravuji průvodce v tomto jazyce…","Oba průvodci v tomto jazyce jsou dostupní offline.","Stahování všech jazyků…","Oba průvodci jsou dostupní offline ve všech 10 jazycích.","Některé soubory se nepodařilo uložit. Připojte se a zkuste to znovu.","Offline průvodci nejsou v tomto prohlížeči k dispozici.","Jste offline.","Otevřít uloženou konverzační příručku","Otevřít uložený průvodce cenami","Připojte se k internetu a otevřete tuto stránku.","Konverzace","Průvodce cenami"],"tr":["Her iki rehberi 10 dilde indir","Bu dildeki rehberler hazırlanıyor…","Her iki rehber bu dilde çevrimdışı kullanılabilir.","Tüm diller indiriliyor…","Her iki rehber 10 dilde çevrimdışı kullanılabilir.","Bazı dosyalar kaydedilemedi. Bağlanıp yeniden deneyin.","Çevrimdışı rehberler bu tarayıcıda kullanılamıyor.","Çevrimdışısınız.","Kaydedilen konuşma rehberini aç","Kaydedilen fiyat rehberini aç","Bu sayfayı açmak için internete bağlanın.","Konuşma rehberi","Fiyat rehberi"]};
/* Atlantis: offline guide packs, bounded runtime cache and language-aware fallback. */
"use strict";
const VERSION="atlantis-site-20261208-media-watermark-v1";
const CACHE=VERSION+"-guides", RUNTIME=VERSION+"-runtime";
const SCOPE=new URL(self.registration.scope);
const APPEARANCE_RELEASE="20270102-appearance-v2";
const LANGS=["en","de","ru","fr","pl","it","es","ar","cs","tr"];
const prefix=(l)=>l==="en"?"":l+"/";
const url=(p)=>new URL(p,SCOPE).href;
const guidePages=(l)=>[prefix(l)+"features/pocket-guide.html",prefix(l)+"hurghada-price-guide.html"];
const manifests=(l)=>[prefix(l)+"manifest.webmanifest",prefix(l)+"atlantis-price-guide.webmanifest"];
const CORE=["js/atlantis-watermark.js","assets/images/abu-dabbab-20261208/atlantis-watermark.webp","js/atlantis-language.js","js/atlantis-contact-links.js","js/atlantis-exchange-rates.js","css/atlantis-unified.css","js/atlantis-unified.js","js/atlantis-offline.js","assets/images/atlantis-logo-ui-144-v1.webp","assets/images/atlantis-logo-card-720-v1.webp","assets/images/atlantis-logo-icon-96-v1.png","features/atlantis-guide-icon.svg","pocket-guide-icon.svg","assets/pwa/pocket-192.png","assets/pwa/pocket-512.png","assets/pwa/price-192.png","assets/pwa/price-512.png","js/main.js"];
const ALL=[...CORE,...LANGS.flatMap(l=>[...guidePages(l),...manifests(l)])];
/* ATL_WALLET_OFFLINE_V2 */
const walletPages=l=>[prefix(l)+"features/travel-wallet.html",prefix(l)+"features/travel-wallet.webmanifest"];
const WALLET_SPECIFIC=["js/atlantis-wallet.js","js/atlantis-wallet-pwa.js","css/atlantis-wallet.css","assets/pwa/wallet-192.png","assets/pwa/wallet-512.png",...LANGS.flatMap(walletPages)];
const WALLET_ALL=["js/atlantis-language.js","js/atlantis-contact-links.js",...WALLET_SPECIFIC,"js/atlantis-exchange-rates.js","js/main.js","css/atlantis-unified.css","js/atlantis-unified.js","assets/images/atlantis-logo-ui-144-v1.webp","assets/images/atlantis-logo-icon-96-v1.png"];
const walletOnly=new Set(WALLET_SPECIFIC.map(url)),walletURLs=new Set(WALLET_ALL.map(url));
const walletMarker=url("__atlantis_wallet_offline_v2_ready__");
const essential=new Set([...ALL,...WALLET_ALL,"logo.png"].map(url));
const previous=k=>k==="atlantis-price-guide-v1"||(k.startsWith("atlantis-site-")&&k!==CACHE&&k!==RUNTIME);
const appearancePaths=["css/atlantis-unified.css","js/atlantis-unified.js","tours/nile-cruise-catalog.css","tours/nile-cruise-catalog.js","js/atlantis-contact-links.js","css/atlantis-legacy-public.css"];
const appearanceNames=new Set(appearancePaths.map(p=>new URL(p,SCOPE).pathname));
const appearanceVersioned=u=>appearanceNames.has(u.pathname)&&u.searchParams.get("v")===APPEARANCE_RELEASE;
const valid=u=>u.origin===SCOPE.origin&&u.pathname.startsWith(SCOPE.pathname)&&!u.pathname.includes("/atlantis-assistant/")&&!/\.(mp4|webm|mov|m4v)$/i.test(u.pathname);
const isOK=r=>r&&r.ok&&r.status===200&&r.type!=="opaque"&&!r.redirected;
function canonical(u){const r=new URL(u);r.hash="";r.search="";return r.href}
async function fetchTimed(input,ms,cacheMode="no-cache"){
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);
 try{return await fetch(input,{cache:cacheMode,signal:controller.signal})}finally{clearTimeout(timer)}
}
async function saveFiles(paths,refresh=false){
 const c=await caches.open(CACHE);let failed=0;
 for(let i=0;i<paths.length;i+=4){
   await Promise.all(paths.slice(i,i+4).map(async path=>{
     const key=url(path);
     try{
       const found=await c.match(key);
       if(found&&!refresh)return;
       const response=await fetchTimed(key,18000,"no-store");
       if(!isOK(response))throw Error(path);
       await c.put(key,response);
     }catch(_){if(!await c.match(key))failed++}
   }));
 }
 return failed;
}
async function ready(paths){const c=await caches.open(CACHE);return (await Promise.all(paths.map(p=>c.match(url(p))))).every(Boolean)}
self.addEventListener("install",e=>e.waitUntil((async()=>{
 // Only small shared resources. A failed file does not prevent worker installation.
 await saveFiles(CORE);
 // Refresh the new router and its shared loaders without invalidating saved offline guides/wallets.
 await saveFiles(["js/atlantis-watermark.js","js/atlantis-language.js","js/main.js",...appearancePaths.filter(p=>p!=="css/atlantis-legacy-public.css")],true);
 // Cache the exact appearance revisions separately, not under an older unversioned key.
 await saveFiles(appearancePaths.slice(0,4).map(p=>p+"?v="+APPEARANCE_RELEASE),true);
 await self.skipWaiting();
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 // Migrate already-downloaded guide pages and their dependencies, but never copy
 // a large old tour-media cache or the separate Assistant/model cache.
 for(const k of (await caches.keys()).filter(previous)){
   try{
     const old=await caches.open(k);
     for(const request of await old.keys()){
       const key=canonical(request.url);
       if(!essential.has(key)||walletOnly.has(key)||await c.match(key))continue;
       const saved=await old.match(request);
       if(saved&&isOK(saved))await c.put(key,saved);
     }
     await caches.delete(k);
   }catch(_){/* Keep the old cache if migration fails. */}
 }
 await self.clients.claim();
})()));
let queued=Promise.resolve();
const prepared=new Set();
self.addEventListener("message",e=>{
 if(e.data?.type!=="ATL_GUIDE_SAVE"||!e.ports?.[0])return;
 const port=e.ports[0],lang=LANGS.includes(e.data.lang)?e.data.lang:"en";
 const mode=e.data.mode==="all"?"all":"locale";
 const paths=mode==="all"?ALL:[...CORE,...guidePages(lang),...manifests(lang)];
 const job=async()=>{
   try{
     // Refresh explicitly downloaded packs. Automatic preparation fills only missing files.
     if(mode==="all"){
       await saveFiles(paths,true);
       if(await ready(ALL))for(const l of LANGS)prepared.add(l);
     }else{
       await saveFiles(CORE);
       await saveFiles([...guidePages(lang),...manifests(lang)],!prepared.has(lang));
       if(await ready(paths))prepared.add(lang);
     }
     port.postMessage({type:"ATL_GUIDE_RESULT",ok:await ready(paths),all:await ready(ALL)});
   }catch(_){port.postMessage({type:"ATL_GUIDE_RESULT",ok:false,all:false})}
 };
 queued=queued.catch(()=>{}).then(job);
 e.waitUntil(queued);
});
async function walletReady(){
 const c=await caches.open(CACHE);
 return Boolean(await c.match(walletMarker))&&await ready(WALLET_ALL);
}
self.addEventListener("message",e=>{
 if(!["ATL_WALLET_SAVE","ATL_WALLET_STATUS"].includes(e.data?.type)||!e.ports?.[0])return;
 const port=e.ports[0],job=async()=>{
  try{
   if(e.data.type==="ATL_WALLET_SAVE"){
    await saveFiles(WALLET_ALL,true);
    const c=await caches.open(CACHE);
    if(await ready(WALLET_ALL))await c.put(walletMarker,new Response("wallet-v2",{status:200}));
    else await c.delete(walletMarker);
   }
   port.postMessage({type:"ATL_WALLET_RESULT",ready:await walletReady()});
  }catch(_){port.postMessage({type:"ATL_WALLET_RESULT",ready:false})}
 };
 queued=queued.catch(()=>{}).then(job);e.waitUntil(queued);
});
async function cached(request,key){
 const permanent=await caches.open(CACHE);
 if(essential.has(key)){
   const hit=await permanent.match(key);if(hit)return hit;
   for(const k of (await caches.keys()).filter(previous)){
     const old=await caches.open(k),hit=await old.match(key,{ignoreSearch:true});if(hit)return hit;
   }
 }
 const runtime=await caches.open(RUNTIME);
 return await runtime.match(request)|| (request.mode==="navigate"?await runtime.match(key):undefined);
}
let trimQueue=Promise.resolve();
async function retain(request,key,response){
 if(!isOK(response))return;
 if(essential.has(key)&&!new URL(request.url).search){
   await (await caches.open(CACHE)).put(key,response.clone());return;
 }
 const u=new URL(request.url),dest=request.destination;
 // Never cache full-resolution media files automatically: only guide assets,
 // code, documents/manifest and small images (up to 1 MiB with known size).
 if(dest==="image"||/\.(png|jpe?g|webp|gif|avif)$/i.test(u.pathname)){
   const bytes=Number(response.headers.get("Content-Length"));
   if(!Number.isFinite(bytes)||bytes<=0||bytes>1048576)return;
 }
 const c=await caches.open(RUNTIME);
 await c.put(request,response.clone());
 trimQueue=trimQueue.catch(()=>{}).then(async()=>{
   const keys=await c.keys();for(let i=0;i<keys.length-90;i++)await c.delete(keys[i]);
 });
 await trimQueue;
}
function fallback(u){
 const p=u.pathname.slice(SCOPE.pathname.length),lang=LANGS.includes(p.split("/")[0])?p.split("/")[0]:"en";
 const labels=ATL_OFFLINE_LABELS[lang]||ATL_OFFLINE_LABELS.en;
 const html='<!doctype html><html lang="'+lang+'" dir="'+(lang==="ar"?"rtl":"ltr")+'"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Atlantis · '+labels[7]+'</title><style>body{margin:0;padding:30px 20px;background:#061c29;color:#f0ece2;font:16px/1.7 system-ui}main{max-width:600px;margin:10vh auto}a{display:block;background:#103746;color:#e1bc78;padding:14px;border-radius:10px;margin:10px 0}h1{font-size:30px}</style><main><strong>Atlantis Tours and Experiences</strong><h1>'+labels[7]+'</h1><p>'+labels[10]+'</p><a href="'+url(guidePages(lang)[0])+'">'+labels[8]+'</a><a href="'+url(guidePages(lang)[1])+'">'+labels[9]+'</a></main></html>';
 return new Response(html,{status:503,headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"no-store"}});
}
self.addEventListener("fetch",e=>{
 const r=e.request,u=new URL(r.url);
 if(r.method!=="GET"||!valid(u)||r.headers.has("Range"))return;
 // Hotel data is updated independently of the site shell. Revalidate even
 // for older hotel scripts, and never retain stale directory JSON offline.
 if(r.destination===""&&r.mode!=="navigate"&&u.pathname===new URL("data/atlantis-hotels.json",SCOPE).pathname){
   e.respondWith(fetch(r,{cache:"no-cache"}));return;
 }
 const isNav=r.mode==="navigate";
 const nileNav=isNav&&/^\/tours\/nile-[a-z0-9-]+-(?:en|ar|de|fr|es|it|pl|cs|ru|tr)\.html$/.test(u.pathname);
 const isCode=/\.(html|js|css|webmanifest)$/i.test(u.pathname);
 if(!isNav&&!isCode&&!["document","script","style","image","manifest","font"].includes(r.destination))return;
 const versioned=appearanceVersioned(u),key=versioned?r.url:canonical(r.url);
 e.respondWith((async()=>{
   // A versioned stylesheet/script may only fall back to that exact revision.
   // Preserve the existing unversioned offline snapshots for all other requests.
   const old=versioned?await (await caches.open(CACHE)).match(key):await cached(r,key);
   if(old&&walletURLs.has(key)&&self.navigator?.onLine===false)return old;
   try{
     const response=await fetchTimed(r,old?((appearanceNames.has(u.pathname)||nileNav)?13000:4500):18000,isNav||isCode?"no-store":"no-cache");
     if(response.status>=500&&old)return old;
     if(isOK(response)){
       try{
        if(versioned)await (await caches.open(CACHE)).put(key,response.clone());
        else await retain(r,key,response);
       }catch(_){/* quota must not block navigation */}
     }
     return response;
   }catch(_){
     if(old)return old;
     return isNav?fallback(u):Response.error();
   }
 })());
});
