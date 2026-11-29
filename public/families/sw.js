// @ts-nocheck — VS Code mistakes self for window; it will be solved when the offline mode is built.
/**
 * @file Balam service worker: the go-between for the app and the network.
 * For now its handlers are empty; they will hold the offline cache.
 * It is registered as a module (app.js), so it can use `import`.
 */

import { pushTitle } from '/js/push-title.js';

self.addEventListener('install', function () {
  //console.log('[Service Worker] Installing Service Worker...', event);
});

self.addEventListener('activate', function () {
  // console.log('[Service Worker] Activating Service Worker...', event);
  return self.clients.claim();
});

self.addEventListener('fetch', function () {
  //console.log('[Service Worker] Fetching resource...', event);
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
