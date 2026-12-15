/**
 * @file Playground routes: one screen per component. The list feeds both the
 * route table for the shared router and the catalog's side nav, so a new
 * component is added in one place.
 */

import { showCatalog } from './catalog.js';
import { showButton } from '../screens/button.js';
import { showAvatar } from '../screens/avatar.js';
import { showCard } from '../screens/card.js';
import { showList } from '../screens/list.js';
import { showSwitch } from '../screens/switch.js';
import { showMenu } from '../screens/menu.js';
import { showIcons } from '../screens/icons.js';
import { showTextField } from '../screens/text-field.js';
import { showLoginForm } from '../screens/login-form.js';
import { showMessageComposer } from '../screens/message-composer.js';
import { showLoader } from '../screens/loader.js';
import { showIconButton } from '../screens/icon-button.js';
import { showAppBar } from '../screens/app-bar.js';
import { showNavBar } from '../screens/nav-bar.js';
import { showNoticeDay } from '../screens/notice-day.js';
import { showActionSheet } from '../screens/action-sheet.js';
import { showInstallFooter } from '../screens/install-footer.js';
import { showStatusLabel } from '../screens/status-label.js';
import { showStatusBadge } from '../screens/status-badge.js';
import { showClassMarker } from '../screens/class-marker.js';
import { showBoard } from '../screens/board.js';
import { showPathRow } from '../screens/path-row.js';
import { showLessonBlock } from '../screens/lesson-block.js';
import { showProgressBar } from '../screens/progress-bar.js';
import { showCallout } from '../screens/callout.js';
import { showAnswerOption } from '../screens/answer-option.js';
import { showExerciseBlock } from '../screens/exercise-block.js';
import { showIllustration } from '../screens/illustration.js';
import { showWorkedExample } from '../screens/worked-example.js';

/** @typedef {import('./catalog.js').CatalogScreen} CatalogScreen */
/** @typedef {import('../../js/router.js').Screen} Screen */

/**
 * Every component screen, in the order the nav lists them.
 * @type {CatalogScreen[]}
 */
const screens = [
  { route: '#/button', title: 'Button', show: showButton },
  { route: '#/avatar', title: 'Avatar', show: showAvatar },
  { route: '#/card', title: 'Card', show: showCard },
  { route: '#/list', title: 'List', show: showList },
  { route: '#/switch', title: 'Switch', show: showSwitch },
  { route: '#/menu', title: 'Menu', show: showMenu },
  { route: '#/icons', title: 'Icons', show: showIcons },
  { route: '#/text-field', title: 'Text field', show: showTextField },
  { route: '#/login-form', title: 'Login form', show: showLoginForm },
  {
    route: '#/message-composer',
    title: 'Message composer',
    show: showMessageComposer,
  },
  { route: '#/loader', title: 'Loader', show: showLoader },
  { route: '#/icon-button', title: 'Icon button', show: showIconButton },
  { route: '#/app-bar', title: 'App bar', show: showAppBar },
  { route: '#/nav-bar', title: 'Nav bar', show: showNavBar },
  { route: '#/notice-day', title: 'Notice day', show: showNoticeDay },
  { route: '#/action-sheet', title: 'Action sheet', show: showActionSheet },
  {
    route: '#/install-footer',
    title: 'Install footer',
    show: showInstallFooter,
  },
  { route: '#/status-label', title: 'Status label', show: showStatusLabel },
  { route: '#/status-badge', title: 'Status badge', show: showStatusBadge },
  { route: '#/class-marker', title: 'Class marker', show: showClassMarker },
  { route: '#/board', title: 'Board', show: showBoard },
  { route: '#/path-row', title: 'Path row', show: showPathRow },
  { route: '#/lesson-block', title: 'Lesson block', show: showLessonBlock },
  { route: '#/progress-bar', title: 'Progress bar', show: showProgressBar },
  { route: '#/callout', title: 'Callout', show: showCallout },
  { route: '#/answer-option', title: 'Answer option', show: showAnswerOption },
  {
    route: '#/exercise-block',
    title: 'Exercise block',
    show: showExerciseBlock,
  },
  { route: '#/illustration', title: 'Illustration', show: showIllustration },
  {
    route: '#/worked-example',
    title: 'Worked example',
    show: showWorkedExample,
  },
];

/**
 * The playground's route table: each route draws the catalog with its
 * component.
 * @type {Record<string, Screen>}
 */
export const routes = Object.fromEntries(
  screens.map((screen) => [
    screen.route,
    (app) => showCatalog(app, screens, screen),
  ]),
);

/**
 * Opens the first component when the route does not exist (e.g. `/playground/`
 * with no `#`).
 * @returns {Promise<string>} The route of the first component.
 */
export async function pickFirstScreen() {
  return screens[0].route;
}
