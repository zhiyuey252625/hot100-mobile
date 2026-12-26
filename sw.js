'use strict';
const prefix = 'hot100-mobile:' + self.registration.scope + ':';
const cacheName = prefix + 'v10';
const files = ['./index.html','./style.css','./app.js','./problems.js','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
self.addEventListener('install', e => {
  const requests = files.map(file => new Request(file, {cache: 'reload'}));
  e.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const scope = self.registration.scope;
  if (e.request.method !== 'GET' || !url.href.startsWith(scope)) return;
  const assets = files.map(file => new URL(file, scope).href);
  const key = e.request.mode === 'navigate' && [scope, scope + 'index.html'].includes(url.origin + url.pathname)
    ? scope + 'index.html' : url.href;
  if (!assets.includes(key)) return;
  e.respondWith(caches.open(cacheName).then(async cache => (await cache.match(key)) || fetch(e.request)));
});
