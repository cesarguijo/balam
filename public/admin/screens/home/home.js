/**
 * @file Balam Admin's home screen: the app name, the buttons that open the
 * other screens and the log-out button.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { adminSession } from '../../js/admin-session.js';

/**
 * Shows the admins' home screen inside the container.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onLoggedOut - Runs after logging out, e.g. to show the login.
 * @param {() => void} onEnroll - Runs when the admin wants to enroll a new family.
 * @param {() => void} onAddChild - Runs when the admin wants to add a child to a family that exists.
 * @param {() => void} onAccounts - Runs when the admin wants to see the usernames and passwords.
 * @param {() => void} onStudents - Runs when the admin wants to look for a student.
 * @param {() => void} onLink - Runs when the admin wants to make the account of a student who has none.
 * @param {() => void} onPhotos - Runs when the admin wants to back up or restore the photos.
 * @param {() => void} onAttendance - Runs when the admin wants the month's attendance report.
 * @param {() => void} onAges - Runs when the admin wants the age statistics.
 * @param {() => void} onGrades - Runs when the admin wants to type grades.
 * @param {() => void} onGradesReport - Runs when the admin wants the grades report.
 * @param {() => void} onPersonality - Runs when the admin wants to close a partial's personality grades.
 * @param {() => void} onHonorRoll - Runs when the admin wants the honor roll.
 * @param {() => void} onFailingList - Runs when the admin wants the failing list.
 */
export function showHome(
  app,
  onLoggedOut,
  onEnroll,
  onAddChild,
  onAccounts,
  onStudents,
  onLink,
  onPhotos,
  onAttendance,
  onAges,
  onGrades,
  onGradesReport,
  onPersonality,
  onHonorRoll,
  onFailingList,
) {
  app.innerHTML = /* HTML */ `
    <div class="admin-home">
      <h1 class="admin-home__title text-title">${t('admin.name')}</h1>
      <balam-button data-enroll text="${t('admin.home.enroll')}"></balam-button>
      <balam-button
        data-add-child
        text="${t('admin.home.add-child')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-link
        text="${t('admin.home.link')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-students
        text="${t('admin.home.students')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-accounts
        text="${t('admin.home.accounts')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-attendance
        text="${t('admin.home.attendance')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-ages
        text="${t('admin.home.ages')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-grades
        text="${t('admin.home.grades')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-grades-report
        text="${t('admin.home.grades-report')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-personality
        text="${t('admin.home.personality')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-honor-roll
        text="${t('admin.home.honor-roll')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-failing-list
        text="${t('admin.home.failing-list')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-photos
        text="${t('admin.home.photos')}"
        variant="secondary"
      ></balam-button>
      <balam-button
        data-logout
        text="${t('account.logout')}"
        variant="danger-secondary"
      ></balam-button>
    </div>
  `;

  const logoutButton = app.querySelector('[data-logout]');
  if (!(logoutButton instanceof BalamButton)) {
    throw new Error('[data-logout] not found in home');
  }

  app.querySelector('[data-enroll]')?.addEventListener('click', onEnroll);
  app.querySelector('[data-add-child]')?.addEventListener('click', onAddChild);
  app.querySelector('[data-accounts]')?.addEventListener('click', onAccounts);
  app.querySelector('[data-students]')?.addEventListener('click', onStudents);
  app.querySelector('[data-link]')?.addEventListener('click', onLink);
  app.querySelector('[data-photos]')?.addEventListener('click', onPhotos);
  app
    .querySelector('[data-attendance]')
    ?.addEventListener('click', onAttendance);
  app.querySelector('[data-ages]')?.addEventListener('click', onAges);
  app.querySelector('[data-grades]')?.addEventListener('click', onGrades);
  app
    .querySelector('[data-grades-report]')
    ?.addEventListener('click', onGradesReport);
  app
    .querySelector('[data-personality]')
    ?.addEventListener('click', onPersonality);
  app
    .querySelector('[data-honor-roll]')
    ?.addEventListener('click', onHonorRoll);
  app
    .querySelector('[data-failing-list]')
    ?.addEventListener('click', onFailingList);

  logoutButton.addEventListener('click', () => {
    adminSession.logOut().then(onLoggedOut);
  });
}
