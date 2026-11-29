/* WhatMedia — Android "Share to WhatMedia" (Web Share Target), loaded by the service worker.
 * The gallery POSTs the shared files to /app/share-target. They are kept for a moment in a
 * local cache (never sent anywhere), then the app opens and picks them up (?shared=1). */
const SHARED_CACHE = 'whatmedia-shared';
const MAX_FILES = 20;

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'POST' || url.pathname !== '/app/share-target') return;

  event.respondWith(
    (async () => {
      try {
        const form = await event.request.formData();
        const files = form.getAll('media').filter((f) => typeof f === 'object' && 'size' in f);
        const cache = await caches.open(SHARED_CACHE);
        for (const key of await cache.keys()) await cache.delete(key);
        await Promise.all(
          files.slice(0, MAX_FILES).map((f, i) =>
            cache.put(
              `/app/__shared/${i}`,
              new Response(f, {
                headers: {
                  'Content-Type': f.type || 'application/octet-stream',
                  'X-File-Name': encodeURIComponent(f.name || `media-${i + 1}`),
                },
              }),
            ),
          ),
        );
        return Response.redirect('/app/?shared=1', 303);
      } catch {
        return Response.redirect('/app/', 303);
      }
    })(),
  );
});
