/**
 * @file Teachers' app entry point: starts the router with the teachers'
 * routes, and registers the service worker that lets it open without
 * internet (ADR 0036).
 */

import { startRouter } from '../js/router.js';
import { routes, pickTeacherDefault } from './js/router.js';
import { listenRipples } from '../components/ripple/ripple.js';
import { connect } from '../js/firebase/connection.js';
import '../components/update-banner/update-banner.js';
import { sendOutbox } from './js/teacher-progress.js';

// Here and not in a screen, so it runs once and works on any first screen
listenRipples();
connect('teachers');
startRouter(routes, pickTeacherDefault);

// Reviews saved without internet are sent when the app opens and when the
// internet comes back (ADR 0028)
const sendLater = () =>
  sendOutbox().catch((error) => console.warn('Outbox failed:', error));
sendLater();
window.addEventListener('online', sendLater);

// Registers the service worker, which keeps the app's files on the phone.
// Only if the browser supports it (very old ones do not).
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    // A module, so it can import the shared offline cache.
    .register('sw.js', { type: 'module' })
    .catch((error) => {
      console.error('Service worker registration failed:', error);
    });
}
