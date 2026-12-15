/**
 * @file Money bar component (ADR 0144): the drawing of a money problem. A bar
 * with the total on top, and under it equal boxes for the equal things and one
 * box for the known price. Not to scale. Style-only: HTML and CSS, no drawing
 * code.
 */

/**
 * @typedef {object} MoneyBar
 * @property {number} count - How many equal boxes.
 * @property {string} label - What the equal boxes say ("?" or "x").
 * @property {'none' | 'one' | 'all'} focus - Which equal boxes have the outline.
 * @property {number} known - The price of the other thing.
 * @property {number} total - What was paid in all.
 * @property {boolean} knownFirst - The known box goes before the equal ones.
 * @property {string} groupName - Under the equal boxes, e.g. "lápices".
 * @property {string} knownName - Under the known box, e.g. "cuaderno".
 */

/**
 * @param {MoneyBar} bar - What to draw.
 * @returns {string} HTML.
 * @example
 * moneyBar({ count: 3, label: 'x', focus: 'all', known: 15, total: 45,
 *   knownFirst: false, groupName: 'lápices', knownName: 'cuaderno' });
 */
export function moneyBar({
  count,
  label,
  focus,
  known,
  total,
  knownFirst,
  groupName,
  knownName,
}) {
  const equal = Array.from({ length: count }, (_, i) => {
    const outlined = focus === 'all' || (focus === 'one' && i === 0);
    return `<span class="money-bar__box${outlined ? ' money-bar__box--focus' : ''}">${label}</span>`;
  }).join('');
  // Each group: its boxes, and under them the name of what they are
  const group = `
    <span class="money-bar__group" style="--count: ${count}">
      <span class="money-bar__row">${equal}</span>
      <span class="money-bar__name">${groupName}</span>
    </span>`;
  const other = `
    <span class="money-bar__group money-bar__group--known">
      <span class="money-bar__row">
        <span class="money-bar__box money-bar__box--known">${known}</span>
      </span>
      <span class="money-bar__name">${knownName}</span>
    </span>`;
  return /* HTML */ `
    <figure class="money-bar" aria-hidden="true">
      <span class="money-bar__total">${total}&nbsp;lempiras</span>
      <span class="money-bar__groups">
        ${knownFirst ? other + group : group + other}
      </span>
    </figure>
  `;
}
