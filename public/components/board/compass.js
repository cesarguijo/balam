/**
 * @file The compass of the geometry board (ADR 0165): two legs, a hinge, a
 * needle and a pencil, plus the arcs it draws. Only drawing lives here; the
 * taps and where the hinge goes come from `progress/js/compass.js`.
 */

import { pencilTip } from '../../progress/js/compass.js';

const svgNamespace = 'http://www.w3.org/2000/svg';

/** Makes an SVG element with its attributes. */
function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}

/** How far up the legs the brace sits: 0 is the needle and pencil, 1 the hinge. */
const braceHeight = 0.45;

/**
 * A leg: a thick line from a foot to the hinge.
 * @param {string} className - `needle` or `pencil`: each has its own color.
 */
function leg(className, foot, hinge) {
  const line = svgElement('line', {
    x1: foot.x,
    y1: foot.y,
    x2: hinge.x,
    y2: hinge.y,
  });
  line.classList.add('board__compass-leg', `board__compass-leg--${className}`);
  return line;
}

/**
 * Draws the compass inside `layer`, replacing what was there: the legs with
 * the brace between them, the head, the needle and, while the opening is
 * being chosen, a dotted line from the needle to the pencil.
 * @param {SVGGElement} layer
 * @param {object} state
 * @param {{ x: number, y: number }} state.needle - The foot on the centre.
 * @param {{ x: number, y: number }} state.pencil - The foot that draws.
 * @param {{ x: number, y: number }} state.hinge - From `compassHinge`.
 * @param {boolean} state.showOpening - The dotted line shows.
 */
export function drawCompass(layer, { needle, pencil, hinge, showOpening }) {
  layer.replaceChildren();
  if (showOpening) {
    const opening = svgElement('line', {
      x1: needle.x,
      y1: needle.y,
      x2: pencil.x,
      y2: pencil.y,
    });
    opening.classList.add('board__compass-opening');
    layer.append(opening);
  }
  // The same height on both legs: the brace is parallel to the opening
  const along = (foot) => ({
    x: foot.x + (hinge.x - foot.x) * braceHeight,
    y: foot.y + (hinge.y - foot.y) * braceHeight,
  });
  const [one, other] = [along(needle), along(pencil)];
  const brace = svgElement('line', {
    x1: one.x,
    y1: one.y,
    x2: other.x,
    y2: other.y,
  });
  brace.classList.add('board__compass-brace');
  const knob = svgElement('circle', { cx: hinge.x, cy: hinge.y });
  knob.classList.add('board__compass-hinge');
  const foot = svgElement('circle', { cx: needle.x, cy: needle.y });
  foot.classList.add('board__compass-needle');
  layer.append(
    leg('needle', needle, hinge),
    leg('pencil', pencil, hinge),
    brace,
    knob,
    foot,
  );
}

/**
 * Draws the arcs, each one only as far as the pencil turned.
 * @param {SVGGElement} layer
 * @param {{ centre: { x: number, y: number }, opening: number, from: number, to: number }[]} arcs
 * @param {{ centre: { x: number, y: number }, opening: number, from: number, to: number } | null} [ghost] -
 *   The arc that «Trazar arco» would draw, faint, while the opening is chosen.
 */
export function drawArcs(layer, arcs, ghost = null) {
  layer.replaceChildren();
  for (const arc of ghost ? [...arcs, ghost] : arcs) {
    const start = pencilTip(arc.centre, arc.opening, arc.from);
    const end = pencilTip(arc.centre, arc.opening, arc.to);
    const sweep = arc.to - arc.from;
    const long = Math.abs(sweep) > Math.PI ? 1 : 0;
    // Sweep flag 1: the angle grows, clockwise on the screen
    const path = svgElement('path', {
      d: `M ${start.x} ${start.y} A ${arc.opening} ${arc.opening} 0 ${long} ${sweep >= 0 ? 1 : 0} ${end.x} ${end.y}`,
    });
    path.classList.add('board__arc');
    if (arc === ghost) path.classList.add('board__arc--ghost');
    layer.append(path);
  }
}
