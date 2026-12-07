/**
 * @file Balam entry point: starts the router, registers the service worker,
 * keeps the install prompt to use it later and listens for the ripples of
 * every screen.
 */

import { startRouter } from '../js/router.js';
import { routes, pickFamilyDefault } from './js/router.js';
import '../js/install.js';
import { listenRipples } from '../components/ripple/ripple.js';
import { prepareSound } from '../js/sound.js';
import { connect } from '../js/firebase/connection.js';
import '../components/update-banner/update-banner.js';

// Here and not in a screen, so it runs once and works on any first screen
listenRipples();
// Browsers allow sound only after a tap. `true`: before the screen's own code
document.addEventListener('click', prepareSound, true);
// Before the router: its first screen already asks the adapters for the
// session, and they need the connection (ADR 0012).
connect('families');
startRouter(routes, pickFamilyDefault);

// Registers the service worker, which will let the app work offline.
// Only if the browser supports it (very old ones do not).
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    // A module, so it can import the push title and the text catalog.
    .register('sw.js', { type: 'module' })
    .then((registration) => {
      console.log('Service worker registered at:', registration.scope);
    })
    .catch((error) => {
      console.error('Service worker registration failed:', error);
    });
}
