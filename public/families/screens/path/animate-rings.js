/**
 * @file Fills slowly what advanced in the rings of the path since the family
 * last saw them: after refreshing, or after "Ya lo hizo". The star moves to
 * the next class only when the ring is full.
 */

import { newArcs } from '../../js/ring-fill.js';

/** How long one arc takes to fill. */
const FILL_MS = 1000;

/**
 * What each child's path showed, while the app stays open: how full each
 * ring was and which class had the star.
 */
const seen = new Map();

/**
 * Finds the rings of the path: one per class and the one of the points.
 * @param {HTMLElement} container
 * @returns {[string, Element][]} Each ring with its name, e.g. "3" or "points".
 */
function findRings(container) {
  const classes = [...container.querySelectorAll('balam-path-node')].flatMap(
    (node) => {
      const ring = node.querySelector('.progress-ring');
      return ring ? [[node.getAttribute('number') ?? '', ring]] : [];
    },
  );
  const points = container.querySelector('.grades__points .progress-ring');
  return points ? [...classes, ['points', points]] : classes;
}

/**
 * Draws a class again with another state, for a moment.
 * @param {Element} node - A `<balam-path-node>`.
 * @param {string} state - e.g. 'current'.
 * @returns {() => void} Puts the real one back.
 */
function pretend(node, state) {
  const copy = /** @type {Element} */ (node.cloneNode(false));
  copy.setAttribute('state', state);
  node.replaceWith(copy);
  return () => copy.replaceWith(node);
}

/**
 * Leaves the star where it was, if it moved to another class.
 * @param {HTMLElement} container
 * @param {string | undefined} before - Number of the class that had it.
 * @param {string | undefined} now - Number of the class that has it.
 * @returns {(() => void) | null} Moves the star to its new class.
 */
function holdStar(container, before, now) {
  const find = (number) =>
    container.querySelector(`balam-path-node[number="${number}"]`);
  const old = before ? find(before) : null;
  const next = now ? find(now) : null;
  if (!old || before === now) return null;

  const releases = [pretend(old, 'current')];
  if (next) releases.push(pretend(next, 'pending'));
  return () => {
    releases.forEach((release) => release());
    // A little jump says where the star went
    next
      ?.querySelector('.path-node__button')
      ?.animate([{ scale: 0.8 }, { scale: 1.15 }, { scale: 1 }], 400);
  };
}

/**
 * Animates the rings that advanced, one arc after another, and remembers how
 * full they are now. The first time there is nothing to compare with.
 * @param {HTMLElement} container - Where the path is drawn.
 * @param {string} childId
 */
export function animateRings(container, childId) {
  const before = seen.get(childId);
  const now = new Map();
  const current = container
    .querySelector('balam-path-node[state="current"]')
    ?.getAttribute('number');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const moveStar = still
    ? null
    : holdStar(container, before?.current, current ?? undefined);
  let turn = 0;
  let starTime = 0; // when the ring under the star is full

  for (const [name, ring] of findRings(container)) {
    const arcs = [...ring.querySelectorAll('.progress-ring__done')];
    const lengths = arcs.map((arc) =>
      parseFloat(arc.getAttribute('stroke-dasharray') ?? '0'),
    );
    now.set(
      name,
      lengths.reduce((sum, length) => sum + length, 0),
    );
    if (still || !before?.rings.has(name)) continue;

    for (const { index, from, to } of newArcs(
      before.rings.get(name),
      lengths,
    )) {
      const delay = 300 + turn * FILL_MS;
      arcs[index].animate(
        [
          // An empty arc with round ends would show a dot: hide it
          { strokeDasharray: `${from} ${100 - from}`, opacity: from ? 1 : 0 },
          { opacity: 1, offset: 0.1 },
          { strokeDasharray: `${to} ${100 - to}`, opacity: 1 },
        ],
        {
          duration: FILL_MS,
          delay,
          easing: 'ease-in-out',
          fill: 'backwards', // stays empty while it waits its turn
        },
      );
      if (name === before.current) starTime = delay + FILL_MS;
      turn += 1;
    }
  }
  if (moveStar) setTimeout(moveStar, starTime + 300);
  seen.set(childId, { rings: now, current: current ?? undefined });
}
