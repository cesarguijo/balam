/**
 * @typedef {object} NavItem
 * @property {string} href
 * @property {import("../../js/icons").IconName} icon
 * @property {string} label
 */

import { icon } from '../../js/icons.js';

/**
 * @param {NavItem[]} items
 * @param {string} [activeHref] - The item to mark, e.g. `#/groups`. By
 * default, the one whose address is the page's.
 * @param {boolean} [onlyIcons] - `true` to hide the labels; screen readers
 * still say them.
 * @returns {string}
 */
export function drawNavbar(
  items,
  activeHref = location.hash,
  onlyIcons = false,
) {
  const links = items.map((item) => {
    const isActive = item.href === activeHref;
    return /* HTML */ `
      <a
        class="nav-bar__item ${isActive ? 'nav-bar__item_active' : ''}"
        href="${item.href}"
        ${isActive ? 'aria-current="page"' : ''}
        ${onlyIcons ? `aria-label="${item.label}"` : ''}
      >
        <span class="nav-bar__icon">${icon(item.icon)}</span>
        ${onlyIcons ? '' : item.label}
      </a>
    `;
  });

  return `<nav class="nav-bar ${onlyIcons ? 'nav-bar_icons' : ''}">${links.join('')}</nav>`;
}
