/**
 * @file Path line component: the dashed line that joins the classes of the
 * winding path.
 */

/** @typedef {{ x: number, y: number }} Point */

/**
 * Gives the smooth curve that goes through every point (Catmull-Rom): at
 * each point it heads from the one before to the one after. Pure, so it is
 * tested in Node.
 * @param {Point[]} points - In order, e.g. [{ x: 0, y: 0 }, { x: 10, y: 50 }].
 * @returns {string} The `d` of an SVG path; empty with fewer than two points.
 */
export function curveThrough(points) {
  if (points.length < 2) return '';
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i += 1) {
    const from = points[i];
    const to = points[i + 1];
    // At the ends there is no neighbor: the point itself
    const before = points[i - 1] ?? from;
    const after = points[i + 2] ?? to;
    const c1 = `${from.x + (to.x - before.x) / 6} ${from.y + (to.y - before.y) / 6}`;
    const c2 = `${to.x - (after.x - from.x) / 6} ${to.y - (after.y - from.y) / 6}`;
    d += ` C ${c1}, ${c2}, ${to.x} ${to.y}`;
  }
  return d;
}

/**
 * Draws the line behind the classes. It measures them, so they must already
 * be on the screen.
 * @param {Element} container - What holds the classes, e.g. the lesson's list.
 * @param {string} selector - What the line joins, e.g. `.path-node__button`.
 */
export function drawPathLine(container, selector) {
  const box = container.getBoundingClientRect();
  const points = [...container.querySelectorAll(selector)].map((element) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return {
      // From the middle, so the line stays in place when the screen turns
      x: left + width / 2 - (box.left + box.width / 2),
      y: top + height / 2 - box.top,
    };
  });
  container.insertAdjacentHTML(
    'afterbegin',
    `<svg class="path-line" aria-hidden="true"><path d="${curveThrough(points)}" /></svg>`,
  );
}
