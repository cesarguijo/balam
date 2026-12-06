/**
 * @file Offline cache for the service workers (ADR 0036): keeps a copy of the
 * app's files on the phone so the app opens without internet. Data from
 * Firestore is never saved here. It must stay usable from a service worker
 * (no `window` or `document`).
 */

/** Host of the CDN that serves the Firebase code (ADR 0001). */
const FIREBASE_CDN = 'www.gstatic.com';

/**
 * Says whether a request is an app file worth keeping on the phone: only
 * reads (GET) of our own files and of the Firebase code. Firestore, login
 * and anything that sends data always go to the network.
 * @param {string} method - HTTP method, e.g. `'GET'`.
 * @param {string} url - Full URL of the request.
 * @param {string} appOrigin - Origin of the app, e.g. `'https://balam.web.app'`.
 * @returns {boolean} `true` if the file should be saved.
 */
export function isCacheable(method, url, appOrigin) {
  if (method !== 'GET') return false;
  const { origin, hostname } = new URL(url);
  return origin === appOrigin || hostname === FIREBASE_CDN;
}

/**
 * Answers with the saved copy right away and asks the network for a fresh
 * one for next time ("stale while revalidate"). With no saved copy it waits
 * for the network. Without internet the saved copy is enough.
 * @param {FetchEvent} event - The request the page made.
 * @param {string} cacheName - Cache of this app, e.g. `'balam-teachers'`.
 * @returns {Promise<Response>} The saved copy or the network answer.
 */
export async function savedThenFresh(event, cacheName) {
  const cache = await caches.open(cacheName);
  const saved = await cache.match(event.request);
  const fresh = fetch(event.request).then(async (response) => {
    if (response.ok) await cache.put(event.request, response.clone());
    return response;
  });
  if (!saved) return fresh;
  // Keeps the service worker awake until the fresh copy is saved; a failed
  // request (no internet) is fine because the saved copy already answered.
  event.waitUntil(fresh.catch(() => {}));
  return saved;
}
