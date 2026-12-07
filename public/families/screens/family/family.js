/**
 * @file Family layout: draws the frame shared by the family's sections
 * (notices, path, attendance) and lets each section fill its middle.
 */

import { icon } from '../../../js/icons.js';
import { getNoticeTabs } from './tabs.js';
import { t } from '../../../js/i18n/es.js';
import { BalamMenu } from '../../../components/menu/menu.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { avatar, getInitial } from '../../../components/avatar/avatar.js';
import { install, isInstalled } from '../../../js/install.js';
import { drawNavbar } from '../../../components/nav-bar/nav-bar.js';
import { familySession } from '../../js/family-session.js';
import { requireElement } from '../../../js/utils.js';
import { BalamPushBanner } from '../../../components/push-banner/push-banner.js';
import { refreshPushId } from '../../js/family-push.js';

/** @typedef {import('../../js/family-session.js').Family} Family */
/** @typedef {import('../../js/family-session.js').Child} Child */

/**
 * Shows that Chrome is installing Balam, until the family closes it with
 * the X. There is a single message because the web cannot know when the
 * install ends: on Android, `appinstalled` fires when it starts, while
 * Chrome keeps building the app.
 * @param {HTMLElement} app - Container where the family screen is drawn.
 */
function showInstallMessage(app) {
  const message = app.querySelector('.family__install-status');
  const text = app.querySelector('.family__install-text');
  if (!(message instanceof HTMLElement) || !(text instanceof HTMLElement)) {
    return;
  }
  message.hidden = false;
  // The text is written after showing the box: a `role="status"` region is
  // announced by screen readers only when its content changes.
  text.textContent = t('family.installing');
}

/**
 * Draws the family layout (header, child tabs and nav) and asks the section
 * to draw itself in the middle. The layout does not know which section it
 * is: the router passes it, so notices, the path and attendance share the
 * same frame.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {(container: HTMLElement, family: Family, child: Child) => void} section - Function that draws the section of the selected child inside the layout's `<main>`, e.g. `showNotices`.
 * @param {string | null} [childId] - The child to select, e.g. `'ana-123'`. By default, the first one.
 */
export async function showFamily(app, section, childId = null) {
  let family = await familySession.getSession();

  if (!family) {
    location.replace('#/login');
    return; // Don't draw
  }

  const tabs = getNoticeTabs(family.children);
  const selected = Math.max(
    family.children.findIndex((child) => child.id === childId),
    0, // not found: the first child
  );
  // With a single child there is nothing to choose: show just the name, not
  // a tab that does nothing when touched.
  const hasTabs = tabs.length > 1;
  let htmlTabs = ``;
  if (tabs.length === 1) {
    htmlTabs = /* HTML */ `
      <p class="family__tab family__tab_selected">
        ${avatar({ text: getInitial(tabs[0].label), order: 1 })}
        ${tabs[0].label}
      </p>
    `;
  } else {
    tabs.forEach((tab, index) => {
      const classSelected = index === selected ? 'family__tab_selected' : '';
      htmlTabs += /* HTML */ `
        <button
          class="family__tab ${classSelected}"
          role="tab"
          aria-selected="${index === selected}"
          data-child-index="${index}"
        >
          ${avatar({ text: getInitial(tab.label), order: index + 1 })}
          ${tab.label}
        </button>
      `;
    });
  }

  // Opened as the app, or installed from this browser: nothing to install.
  const installed =
    matchMedia('(display-mode: standalone)').matches || isInstalled();

  /** @type {import('../../../components/menu/menu.js').BalamMenuItem} */
  const installItem = {
    icon: 'device-mobile-down',
    text: t('family.menu.install'),
    action: async () => {
      const result = await install();
      // No browser dialog (iPhone, Firefox, or already used once): the
      // install screen has the manual steps for this phone.
      if (result === 'unavailable') {
        location.hash = '#/install';
        return;
      }
      if (result === 'accepted') {
        if (menu instanceof BalamMenu) {
          menu.items = menuItems.filter((item) => item !== installItem);
        }
        showInstallMessage(app);
      }
    },
  };

  /** @type {import('../../../components/menu/menu.js').BalamMenuItem[]} */
  const menuItems = [
    {
      icon: 'books',
      text: t('family.menu.books'),
      action: () => {
        console.log('clic on books');
      },
    },
    {
      icon: 'user-circle',
      text: t('family.menu.account'),
      action: () => {
        location.replace('#/account');
      },
    },
    ...(installed ? [] : [installItem]),
  ];

  const start = /* HTML */ `
    <div class="family__logo">
      <img class="family__logo" src="/img/icon-512.png" alt="" />
    </div>
    <h1>${t('family.title')}</h1>
  `;

  const end = /* HTML */ `
    <balam-menu class="family__menu" data-balam-menu></balam-menu>
  `;

  /**
   * @type {import('../../../components/nav-bar/nav-bar.js').NavItem[]}
   */
  const navItems = [
    {
      href: '#/path',
      icon: 'route',
      label: t('family.navbar.progress'),
    },
    {
      href: '#/notices',
      icon: 'bell',
      label: t('family.navbar.notices'),
    },
    {
      href: '#/attendance',
      icon: 'calendar-check',
      label: t('family.navbar.attendance'),
    },
  ];

  app.innerHTML = /* HTML */ `
    <div class="family">
      ${drawAppBar(start, end)}
      <balam-push-banner></balam-push-banner>
      <div class="family__install-status" hidden>
        <p class="family__install-text text-body" role="status"></p>
        <button
          class="family__install-close icon-button ripple"
          type="button"
          aria-label="${t('family.installClose')}"
          data-install-close
        >
          ${icon('x')}
        </button>
      </div>

      <div class="family__tabs" ${hasTabs ? 'role="tablist"' : ''}>
        ${htmlTabs}
      </div>

      <div class="family__tabpanel" ${hasTabs ? 'role="tabpanel"' : ''}>
        <main class="family__content"></main>
      </div>

      ${drawNavbar(navItems, location.hash.split('?')[0], true)}
    </div>
  `;

  requireElement(app, 'balam-push-banner', BalamPushBanner).family = family;
  // Not awaited: the screen does not wait for it, and without internet it
  // just tries again the next time Balam opens.
  refreshPushId(family).catch((error) =>
    console.warn('Push refresh failed:', error),
  );

  const menu = app.querySelector('[data-balam-menu]');
  if (!(menu instanceof BalamMenu)) {
    throw new Error('[data-balam-menu] not found in app');
  }
  menu.items = menuItems;

  const main = app.querySelector('main');
  if (!(main instanceof HTMLElement)) {
    throw new Error('main not found in app');
  }

  section(main, family, family.children[selected]);

  // A tab shows the same section for another child
  app.querySelectorAll('[data-child-index]').forEach((tab) => {
    tab.addEventListener('click', () => {
      app.querySelectorAll('[data-child-index]').forEach((other) => {
        other.classList.toggle('family__tab_selected', other === tab);
        other.setAttribute('aria-selected', String(other === tab));
      });
      const index = Number(tab.getAttribute('data-child-index'));
      section(main, family, family.children[index]);
    });
  });

  app.querySelector('[data-install-close]')?.addEventListener('click', () => {
    const message = app.querySelector('.family__install-status');
    if (message instanceof HTMLElement) message.hidden = true;
  });
}
