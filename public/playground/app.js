/**
 * @file Playground entry point: a page for developers, apart from both apps
 * (it is not in their routers nor cached by their service workers). It has
 * its own routes, one screen per component, and needs no Firebase.
 */

import { startRouter } from '../js/router.js';
import { routes, pickFirstScreen } from './js/routes.js';
import { listenRipples } from '../components/ripple/ripple.js';
import '../js/install.js';

listenRipples();
startRouter(routes, pickFirstScreen);
