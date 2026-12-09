/**
 * @file Service worker of the teachers' app: keeps its files on the phone so
 * it opens without internet (ADR 0036). It is registered as a module
 * (app.js), so it can use `import`.
 */

import { isCacheable, savedThenFresh } from '/js/offline-cache.js';

/** Cache of this app; the families' app has its own (ADR 0012). */
const CACHE_NAME = 'balam-teachers';

/**
 * Saves the start page when installing. The installed app opens on
 * `index.html` (manifest), which the browser may never have asked for if
 * the teacher first visited `/teachers/`.
 */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(['./', './index.html'])),
  );
});

self.addEventListener('activate', function () {
  return self.clients.claim();
});

/** App files come from the phone; Firestore and login go to the network. */
self.addEventListener('fetch', function (event) {
  const { method, url } = event.request;
  if (!isCacheable(method, url, self.location.origin)) return;
  // The page asked to skip the caches, e.g. to read the newest version stamp
  if (event.request.cache === 'no-store') return;
  event.respondWith(savedThenFresh(event, CACHE_NAME));
});
