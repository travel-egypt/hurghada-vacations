/* Atlantis Tours and Experiences — network-first site cache.
   Price Guide and Pocket Guide: 10 languages.
   Atlantis Assistant maintains its own service worker and model cache. */
"use strict";
const CACHE = "atlantis-site-v20261129-companion-v2";
const scope = new URL(self.registration.scope);
const LANGS = ["en","de","ru","fr","pl","it","es","ar","cs","tr"];
const withLanguage = (lang,path) => (lang === "en" ? "" : lang + "/") + path;
const offline = [...new Set([
  "css/atlantis-unified.css",
  "js/atlantis-unified.js",
  "js/atlantis-companion-locales.js",
  "js/atlantis-companion.js",
  "index.html",
  "hurghada.html",
  "atlantis-price-guide.webmanifest",
  "features/atlantis-guide-icon.svg",
  "pocket-guide-icon.svg",
  "logo.png",
  ...LANGS.flatMap(lang => [
    withLanguage(lang,"hurghada-price-guide.html"),
    withLanguage(lang,"features/pocket-guide.html")
  ])
])];
const isLegacy = key => key === "atlantis-price-guide-v1" ||
  (key.startsWith("atlantis-site-") && key !== CACHE);
function allowedURL(url) {
  return url.origin === scope.origin &&
    url.pathname.startsWith(scope.pathname) &&
    !url.pathname.includes("/atlantis-assistant/") &&
    !/\.(mp4|webm|mov)$/i.test(url.pathname);
}

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Missing pages must not prevent the worker from installing.
    // Bounded batches keep the first visit lighter on mobile devices.
    for (let i = 0; i < offline.length; i += 6) {
      await Promise.allSettled(offline.slice(i,i+6).map(async path => {
        const url = new URL(path,scope);
        const response = await fetch(url.href,{cache:"no-store"});
        if (response.ok && response.status === 200) await cache.put(url.href,response);
      }));
    }
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Preserve already available offline files while preferring newly fetched files.
    // Never touch Assistant AI, library caches, or model storage.
    for (const key of (await caches.keys()).filter(isLegacy)) {
      try {
        const previous = await caches.open(key);
        const requests = await previous.keys();
        for (const request of requests) {
          if (!allowedURL(new URL(request.url))) continue;
          if (await cache.match(request)) continue;
          const saved = await previous.match(request);
          if (saved) await cache.put(request,saved);
        }
        await caches.delete(key);
      } catch (error) {
        // Leave the old cache intact if recovery is incomplete.
        console.warn("Atlantis: kept previous offline cache",error);
      }
    }
    await self.clients.claim();
  })());
});

async function findOffline(cache,request) {
  const options = request.mode === "navigate" ? {ignoreSearch:true} : {};
  const saved = await cache.match(request,options);
  if (saved) return saved;
  for (const key of (await caches.keys()).filter(isLegacy)) {
    const previous = await caches.open(key);
    const found = await previous.match(request,options);
    if (found) return found;
  }
  return null;
}

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || !allowedURL(url) || request.headers.has("Range")) return;

  const isPage = request.mode === "navigate" ||
    /\.(html|js|css|webmanifest)$/i.test(url.pathname);
  const isAsset = ["document","script","style","image","manifest","font"].includes(request.destination);
  if (!isPage && !isAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const response = await fetch(request,{cache:isPage?"no-store":"no-cache"});
      if (response.ok && response.status === 200) {
        try { await cache.put(request,response.clone()); } catch (_) {}
      }
      return response;
    } catch (_) {
      const saved = await findOffline(cache,request);
      if (saved) return saved;
      if (request.mode === "navigate") {
        return new Response("Atlantis: Please reconnect to the internet.",{
          status:503,
          headers:{"Content-Type":"text/plain; charset=utf-8"}
        });
      }
      return Response.error();
    }
  })());
});
