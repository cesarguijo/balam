// @ts-nocheck — VS Code mistakes self for window; it will be solved when the offline mode is built.
/**
 * @file Balam service worker: the go-between for the app and the network.
 * For now its handlers are empty; they will hold the offline cache.
 */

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
 * when Balam is closed. The Cloud Function sends only data (title and body),
 * so this file needs no Firebase code.
 */
self.addEventListener('push', function (event) {
  const { title, body } = event.data.json().data;
  event.waitUntil(
    self.registration.showNotification(title, {
      body,
      icon: '/img/icon-512.png',
    }),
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
