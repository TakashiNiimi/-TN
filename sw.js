/* Takken Coach cache v852. Cache Storage only; learning history is untouched. */
const CACHE_NAME = 'takken-v852';
const CORE = ['./', './index.html', './app-v851.js', './questions.js'];
const OPTIONAL = ['./explanations-v8.js', './explanations-audited85.js', './explanation_h29_q26_verified.js', './explanation_2019_2026_integrated.js'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    await Promise.all(OPTIONAL.map(path => cache.add(path).catch(() => {})));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const stored = await cache.keys();
    if (stored.length < CORE.length) return;
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('takken-v') && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || !['http:', 'https:'].includes(url.protocol)) return;
  event.respondWith((async () => {
    try {
      const response = await fetch(request);
      if (response.ok && response.type === 'basic') {
        const cache = await caches.open(CACHE_NAME);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      const cached = await caches.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') {
        const fallback = await caches.match('./index.html');
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});
