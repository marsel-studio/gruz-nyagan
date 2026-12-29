/* Only a public, contact-free offline screen and its artwork are retained.
 * Order submissions, status lookups, map tiles, forms and HTML from the
 * network are never cached here. No background submission or replay. */
'use strict';
const ROOT = self.registration.scope;
const OWN = 'gruz-preview-pwa@' + ROOT + ':';
const CACHE = OWN + 'offline-preview-v9';
const url = path => new URL(path, ROOT).href;
const CACHEABLE = new Set([
  'offline.html', 'offline.css', 'offline.js', 'manifest.webmanifest',
  'icons/icon-192.png', 'icons/icon-512.png', 'icons/maskable-512.png',
  'icons/touch-180.png'
].map(url));
const HOME = new Set([ROOT, url('index.html')]);
// Public release aliases only. CacheStorage keys stay unversioned, never
// arbitrary queries. Old workers do not recognise the new revision URL.
const BRAND = new Set([
  'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'icons/maskable-512.png', 'icons/touch-180.png'
].map(url));
const REVISED = new Map(Array.from(BRAND, key => [key + '?v=9', key]));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    if (!new URL(ROOT).pathname.endsWith('/test/')) throw new Error('test scope only');
    const cache = await caches.open(CACHE);
    await cache.addAll(Array.from(CACHEABLE, asset => new Request(asset,
      { cache: 'reload', credentials: 'omit', redirect: 'error' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(OWN) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization')) return;
  // Some browser versions retain the fragment in the navigation Request URL.
  // Ignore it for scope matching only; never inspect its contents or cache the page.
  const navigationURL = new URL(request.url);
  navigationURL.hash = '';
  if (request.mode === 'navigate' && HOME.has(navigationURL.href)) {
    event.respondWith((async () => {
      try { return await fetch(request, { cache: 'no-store' }); }
      catch (_) {
        const cache = await caches.open(CACHE);
        return (await cache.match(url('offline.html'))) || Response.error();
      }
    })());
    return;
  }
  const canonical = REVISED.get(request.url) || request.url;
  if (CACHEABLE.has(canonical)) {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      // Branding and manifest are refreshed online even if the update check
      // is pending. The URL revision also prevents old HTTP cache reuse.
      // No response is written at runtime: install owns a public-only cache.
      if (BRAND.has(canonical)) {
        try { return await fetch(request, { cache: 'no-cache' }); }
        catch (_) { return (await cache.match(canonical)) || Response.error(); }
      }
      return (await cache.match(canonical)) || fetch(request);
    })());
  }
});
