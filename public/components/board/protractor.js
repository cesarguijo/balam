/**
 * @file The protractor of the geometry board (ADR 0165): a half circle with two
 * bands, each with its own marks and numbers, drawn with SVG. Only drawing
 * lives here; where it goes and how it turns come from `progress/js/angles.js`.
 *
 * It is drawn "flat": the baseline on the x axis, the 0 of the outer band on the
 * right and the 0 of the inner band on the left. The board then turns the whole
 * drawing around the vertex with a CSS transform, so it can glide into place.
 */

const svgNamespace = 'http://www.w3.org/2000/svg';

/** The biggest protractor, in px (ADR 0165: about 280 px wide at 320 px). */
const biggestRadius = 140;

/**
 * Height of the strip under the baseline, like the edge of a real protractor.
 * The 0 and 180 of both bands sit on the baseline, at the end of their band.
 */
export const stripHeight = 12;

/** Length of a mark every 5° and of a mark every 10°. */
const shortMark = 6;
const longMark = 10;

/**
 * Radius of the protractor for a board of this width: it never touches the
 * border of the board.
 * @param {number} boardWidth - Width of the board in px.
 * @returns {number} Radius in px.
 * @example
 * protractorRadius(272); // 128
 */
export function protractorRadius(boardWidth) {
  return Math.min(biggestRadius, boardWidth / 2 - 8);
}

/**
 * Where each part sits, as a distance from the vertex. The outer band goes from
 * the rim to `bandEdge`; the inner band from there to `hole`. The sides of the
 * angle stop at `hole`, so they never cross a number.
 * @param {number} radius - Radius of the protractor.
 * @returns {{ bandEdge: number, hole: number, outerNumbers: number, innerNumbers: number }}
 * @example
 * protractorRings(128); // { bandEdge: 88, hole: 50, outerNumbers: 103, innerNumbers: 74 }
 */
export function protractorRings(radius) {
  return {
    bandEdge: radius - 40,
    hole: radius - 78,
    outerNumbers: radius - 25,
    innerNumbers: radius - 54,
  };
}

/**
 * Draws the protractor inside `layer`, replacing what was there.
 * @param {SVGGElement} layer - The `<g>` that holds it.
 * @param {object} state
 * @param {{ x: number, y: number }} state.vertex - Where its centre goes.
 * @param {number} state.radius - From `protractorRadius`.
 * @param {number} state.turn - Degrees counterclockwise, from `protractorTurn`.
 * @param {'outer' | 'inner'} state.zeroOn - The band whose 0 lies on the given
 *   side (from `scaleToRead`): its 0 is ringed.
 * @param {boolean} [state.help] - True: only the band to read (`zeroOn`) shows
 *   numbers; the other keeps its marks. False: both show numbers.
 */
export function drawProtractor(
  layer,
  { vertex, radius, turn, zeroOn, help = false },
) {
  const rings = protractorRings(radius);
  const body = svgElement('g', {});
  // CSS transform, not the SVG attribute: only the CSS one can glide
  layer.style.transform = `translate(${vertex.x}px, ${vertex.y}px) rotate(${-turn}deg)`;

  const strip = svgElement('rect', {
    x: -radius,
    y: 0,
    width: 2 * radius,
    height: stripHeight,
  });
  strip.classList.add('board__protractor-strip');
  body.append(
    strip,
    band('outer', radius, rings.bandEdge),
    band('inner', rings.bandEdge, rings.hole),
  );

  const baseline = svgElement('line', {
    x1: -radius,
    y1: 0,
    x2: radius,
    y2: 0,
  });
  baseline.classList.add('board__protractor-baseline');
  body.append(baseline);

  for (const row of ['outer', 'inner']) {
    const isSoft = help && row !== zeroOn;
    // Marks: outer band at the rim, going in; inner band at the hole, going out
    for (let degrees = 0; degrees <= 180; degrees += 5) {
      const length = degrees % 10 === 0 ? longMark : shortMark;
      const start = row === 'outer' ? radius : rings.hole;
      const end = row === 'outer' ? radius - length : rings.hole + length;
      const from = spot(start, degrees);
      const to = spot(end, degrees);
      const mark = svgElement('line', {
        x1: from.x,
        y1: from.y,
        x2: to.x,
        y2: to.y,
      });
      mark.classList.add(
        'board__protractor-mark',
        `board__protractor-mark--${row}`,
      );
      if (isSoft) mark.classList.add('board__protractor-mark--soft');
      body.append(mark);
    }
    if (isSoft) continue;
    // A number every 10°. Outer band: 0 on the right. Inner band: 0 on the left
    for (let degrees = 0; degrees <= 180; degrees += 10) {
      const distance =
        row === 'outer' ? rings.outerNumbers : rings.innerNumbers;
      const value = row === 'outer' ? degrees : 180 - degrees;
      body.append(number(distance, degrees, value, row, turn, zeroOn));
    }
  }

  const centre = svgElement('circle', { cx: 0, cy: 0, r: 3 });
  centre.classList.add('board__protractor-centre');
  body.append(centre);
  layer.replaceChildren(body);
}

/**
 * One band: the half ring between two distances from the vertex.
 * @param {'outer' | 'inner'} row
 * @param {number} far - Distance of its far edge.
 * @param {number} near - Distance of its near edge.
 * @returns {SVGPathElement}
 */
function band(row, far, near) {
  const path = svgElement('path', {
    d:
      `M ${far} 0 A ${far} ${far} 0 0 0 ${-far} 0 L ${-near} 0 ` +
      `A ${near} ${near} 0 0 1 ${near} 0 Z`,
  });
  path.classList.add(
    'board__protractor-band',
    `board__protractor-band--${row}`,
  );
  return path;
}

/**
 * One number of a band, written along the radius so neighbours never touch.
 * It always reads from the side where the pupil looks: if the radius points
 * to the left of the screen, the number is turned over.
 * @param {number} distance - From the vertex.
 * @param {number} degrees - Where it sits, counterclockwise from the right.
 * @param {number} value - The number it shows.
 * @param {'outer' | 'inner'} row
 * @param {number} turn - Turn of the protractor, to know where it points on screen.
 * @param {'outer' | 'inner'} zeroOn - The band whose 0 is ringed.
 * @returns {SVGGElement}
 */
function number(distance, degrees, value, row, turn, zeroOn) {
  const spotOnBand = spot(distance, degrees);
  // The 0 and 180 sit on the baseline, upright. The side of the angle stops at
  // the hole, so it never reaches them
  const inStrip = degrees === 0 || degrees === 180;
  const x = spotOnBand.x;
  const y = inStrip ? 0 : spotOnBand.y;
  const pointsLeft = Math.cos(((degrees + turn) * Math.PI) / 180) < -0.001;
  const along = inStrip ? turn : -degrees + (pointsLeft ? 180 : 0);
  const group = svgElement('g', {});
  if (value === 0 && row === zeroOn) {
    const ring = svgElement('circle', { cx: x, cy: y, r: 10 });
    ring.classList.add(
      'board__protractor-zero',
      `board__protractor-zero--${row}`,
    );
    group.append(ring);
  }
  const text = svgElement('text', {
    x,
    y,
    transform: `rotate(${along} ${x} ${y})`,
  });
  text.classList.add(
    'board__protractor-number',
    `board__protractor-number--${row}`,
  );
  // On the baseline, the line is hidden behind the number
  if (inStrip) text.classList.add('board__protractor-number--on-line');
  text.textContent = String(value);
  group.append(text);
  return group;
}

/** The point at `distance` from the vertex, at `degrees` counterclockwise from the right. */
function spot(distance, degrees) {
  const radians = (degrees * Math.PI) / 180;
  return { x: distance * Math.cos(radians), y: -distance * Math.sin(radians) };
}

/** Makes an SVG element with its attributes. */
function svgElement(tag, attributes) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  return element;
}
