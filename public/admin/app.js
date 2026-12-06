/**
 * @file Balam Admin's entry point (ADR 0038): shows the login or the home
 * screen, and registers the service worker that lets it open without
 * internet. There are only a few screens, so there is no router yet.
 */

import { listenRipples } from '../components/ripple/ripple.js';
import { connect } from '../js/firebase/connection.js';
import '../components/update-banner/update-banner.js';
import { adminSession } from './js/admin-session.js';
import { showLogin } from './screens/login/login.js';
import { showHome } from './screens/home/home.js';
import { showEnroll } from './screens/enroll/enroll.js';
import { showAccounts } from './screens/accounts/accounts.js';
import { showStudents } from './screens/students/students.js';
import { showAddChild } from './screens/add-child/add-child.js';
import { showLinkFamily } from './screens/link-family/link-family.js';
import { showPhotosBackup } from './screens/photos/photos.js';
import { showAttendanceReport } from './screens/attendance-report/attendance-report.js';
import { showAgeReport } from './screens/age-report/age-report.js';
import { showGrades } from './screens/grades/grades.js';
import { showGradesReport } from './screens/grades-report/grades-report.js';
import { showHonorRoll } from './screens/honor-roll/honor-roll.js';
import { showFailingList } from './screens/failing-list/failing-list.js';
import { showPersonality } from './screens/personality/personality.js';

const app = document.querySelector('#app');
if (!(app instanceof HTMLElement)) throw new Error('#app not found');

listenRipples();
connect('admin');

/** Draws the login; after logging in, the home screen. */
function goToLogin() {
  showLogin(app, goToHome);
}

/** Draws the home screen; after logging out, the login. */
function goToHome() {
  showHome(app, {
    onLoggedOut: goToLogin,
    onEnroll: goToEnroll,
    onAddChild: goToAddChild,
    onAccounts: goToAccounts,
    onStudents: goToStudents,
    onLink: goToLinkFamily,
    onPhotos: goToPhotos,
    onAttendance: goToAttendance,
    onAges: goToAges,
    onGrades: goToGrades,
    onGradesReport: goToGradesReport,
    onPersonality: goToPersonality,
    onHonorRoll: goToHonorRoll,
    onFailingList: goToFailingList,
  });
}

/** Draws the failing list; going back shows the home screen. */
function goToFailingList() {
  showFailingList(app, goToHome);
}

/** Draws the honor roll; going back shows the home screen. */
function goToHonorRoll() {
  showHonorRoll(app, goToHome);
}

/** Draws the personality grades; going back shows the home screen. */
function goToPersonality() {
  showPersonality(app, goToHome);
}

/** Draws the grades screen; going back shows the home screen. */
function goToGrades() {
  showGrades(app, goToHome);
}

/** Draws the grades report; going back shows the home screen. */
function goToGradesReport() {
  showGradesReport(app, goToHome);
}

/** Draws the age statistics; going back shows the home screen. */
function goToAges() {
  showAgeReport(app, goToHome);
}

/** Draws the month's attendance report; going back shows the home screen. */
function goToAttendance() {
  showAttendanceReport(app, goToHome);
}

/** Draws the photo backup; going back shows the home screen. */
function goToPhotos() {
  showPhotosBackup(app, goToHome);
}

/** Draws the "link a family" screen; going back shows the home screen. */
function goToLinkFamily() {
  showLinkFamily(app, goToHome);
}

/** Draws the student search; going back shows the home screen. */
function goToStudents() {
  showStudents(app, goToHome);
}

/** Draws the accounts list; going back shows the home screen. */
function goToAccounts() {
  showAccounts(app, goToHome);
}

/** Draws the "add a child" screen; going back shows the home screen. */
function goToAddChild() {
  showAddChild(app, goToHome);
}

/** Draws the "new family" screen; going back shows the home screen. */
function goToEnroll() {
  showEnroll(app, goToHome);
}

// The session is read from the phone, so this works without internet
adminSession.getSession().then((admin) => {
  if (admin === null) goToLogin();
  else goToHome();
});

// Registers the service worker, which keeps the app's files on the device.
if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('sw.js', { type: 'module' })
    .catch((error) => {
      console.error('Service worker registration failed:', error);
    });
}
