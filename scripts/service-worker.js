const CACHE = "shawn-portfolio-__VERSION__";
const PRECACHE = __PRECACHE__;
const allowed = new Set(PRECACHE);

self.addEventListener("install", event => {
  // A failed download leaves the current worker and its cache intact.
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE)));
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("shawn-portfolio-") && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  const appNavigation = request.mode === "navigate" &&
    (url.pathname === "/" || /^\/(projects|case-studies)\/[^/.]+\/?$/.test(url.pathname));
  const key = appNavigation ? "/index.html" : url.pathname;
  if (!allowed.has(key)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return await cache.match(key) || fetch(request);
  })());
});
// Updates activate after existing portfolio tabs close.
