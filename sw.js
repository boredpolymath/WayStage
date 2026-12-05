const CACHE_NAME = "waystage-__CACHE_VERSION__";
const SHELL = [
  "./", "./index.html", "./analytics.js", "./analytics.css", "./styles.css", "./app-data.js", "./install.js", "./manifest.webmanifest",
  "./waystage-icons/waystage-favicon.svg", "./waystage-icons/waystage-install-192.png", "./waystage-icons/waystage-install-512.png",
  "./waystage-icons/waystage-apple-touch-icon.png"
];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(SHELL)));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith("waystage-") && name !== CACHE_NAME).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});
// Updates wait until all old app tabs close, preserving their current code and drafts.
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) return;
  const shellUrls = SHELL.map(path => new URL(path, self.registration.scope).href);
  if (!shellUrls.includes(url.origin + url.pathname)) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(url.origin + url.pathname);
    return cached || fetch(event.request);
  })());
});
