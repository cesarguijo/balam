/**
 * @file Balam service worker: the go-between for the app and the network.
 * It keeps the app's files on the phone so it opens without internet (ADR
 * 0036), and shows the urgent notices (ADR 0016). It is registered as a
 * module (app.js), so it can use `import`.
 */

import { pushTitle } from '/js/push-title.js';
import { isCacheable, savedThenFresh } from '/js/offline-cache.js';

/** Cache of this app; the teachers' app has its own (ADR 0012). */
const CACHE_NAME = 'balam-families';

/**
 * Saves the start page when installing. The installed app opens on
 * `index.html` (manifest), which the browser may never have asked for.
 */
self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(['./', './index.html'])),
  );
});

self.addEventListener('activate', function () {
  // console.log('[Service Worker] Activating Service Worker...', event);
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

/**
 * A push arrived from FCM: shows the urgent notice as a notification, even
 * when Balam is closed. The Cloud Function sends only data (title, body and
 * groups), so this file needs no Firebase code. The title starts with the
 * group, e.g. "Séptimo 1 · Horario de salida" (ADR 0016).
 */
self.addEventListener('push', function (event) {
  const { title, body, groupIds, toAll } = event.data.json().data;
  // A push sent before the groups were added has no groupIds: no label then.
  const groups = groupIds ? groupIds.split(',') : [];
  event.waitUntil(
    self.registration.showNotification(
      pushTitle(title, groups, toAll === 'true'),
      {
        body,
        icon: '/img/icon-512.png',
      },
    ),
  );
});

/**
 * The family tapped the notification: opens Balam on the notices. If Balam
 * is already open, it brings that window to the front instead of opening
 * another one.
 */
self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(function (windows) {
      const open = windows[0];
      if (open) {
        open.navigate('/families/#/notices');
        return open.focus();
      }
      return self.clients.openWindow('/families/#/notices');
    }),
  );
});
