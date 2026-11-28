const CACHE = 'atlantis-site-v20261129-10';
const scope = new URL(self.registration.scope);

const offline = [
  'index.html',
  'hurghada.html',
  'hurghada-price-guide.html',

  // Atlantis Pocket Guide — Languages
  'features/pocket-guide.html',
  'de/features/pocket-guide.html',
  'ru/features/pocket-guide.html',

  // Language homepages
  'de/index.html',
  'ru/index.html',

  // PWA resources
  'manifest.webmanifest',
  'atlantis-price-guide.webmanifest',
  'features/atlantis-guide-icon.svg',
  'pocket-guide-icon.svg',
  'logo.png'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);

    await Promise.allSettled(
      offline.map(async path => {
        const url = new URL(path, scope);

        const response = await fetch(url.href, {
          cache: 'no-store'
        });

        if (response.ok && response.status === 200) {
          await cache.put(url.href, response);
        }
      })
    );

    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();

    await Promise.all(
      keys
        .filter(key =>
          key === 'atlantis-price-guide-v1' ||
          (
            key.startsWith('atlantis-site-') &&
            key !== CACHE
          )
        )
        .map(key => caches.delete(key))
    );

    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);

  if (
    request.method !== 'GET' ||
    url.origin !== scope.origin ||
    !url.pathname.startsWith(scope.pathname) ||
    request.headers.has('Range') ||
    /\.(mp4|webm|mov)$/i.test(url.pathname) ||
    url.pathname.includes('/atlantis-assistant/') ||
    url.pathname.endsWith('/service-worker.js') ||
    request.headers.has('Authorization')
  ) {
    return;
  }

  const isNavigation = request.mode === 'navigate';

  const isPage =
    isNavigation ||
    /\.(html|js|css|webmanifest)$/i.test(url.pathname);

  const isAsset = [
    'document',
    'script',
    'style',
    'image',
    'manifest',
    'font'
  ].includes(request.destination);

  if (!isPage && !isAsset) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);

    try {
      const response = await fetch(request, {
        cache: isPage ? 'no-store' : 'no-cache'
      });

      if (
        response.ok &&
        response.status === 200 &&
        !response.redirected &&
        !/no-store|private/i.test(
          response.headers.get('Cache-Control') || ''
        )
      ) {
        try {
          await cache.put(request, response.clone());
        } catch (_) {}
      }

      if (response.status >= 500) {
        const cached = await cache.match(request);
        if (cached) return cached;
      }

      return response;

    } catch (_) {
      let cached = await cache.match(request);

      if (cached) return cached;

      if (isNavigation) {
        const cleanURL = new URL(request.url);

        cleanURL.search = '';
        cleanURL.hash = '';

        if (cleanURL.pathname.endsWith('/')) {
          cleanURL.pathname += 'index.html';
        }

        cached = await cache.match(cleanURL.href);

        if (cached) return cached;

        const relativePath = url.pathname.slice(
          scope.pathname.length
        );

        const lang = relativePath.startsWith('ru/')
          ? 'ru'
          : relativePath.startsWith('de/')
            ? 'de'
            : 'en';

        const messages = {
          en: 'Atlantis: Please reconnect to the internet.',
          de: 'Atlantis: Bitte stellen Sie die Internetverbindung wieder her.',
          ru: 'Atlantis: Пожалуйста, подключитесь к интернету.'
        };

        return new Response(messages[lang], {
          status: 503,
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Content-Language': lang,
            'Cache-Control': 'no-store'
          }
        });
      }

      return Response.error();
    }
  })());
});
