/**
 * @file The compass board for the perpendicular bisector of two points (class
 * 79, ADR 0168 and ADR 0169). Same compass as `<balam-board compass>`; only
 * the construction changes. Three figures:
 * - `triangle` (exercise 3.3): the pupil taps a side; one arc from each end,
 *   and a line through the two crossings.
 * - `point` (exercise 3.2): the pupil puts the needle on P; one arc from P cuts
 *   the line m twice (A and B); then one short arc from A and one from B below
 *   m, and a line through P and their crossing: the perpendicular from P.
 *   With `distance` (class 80, exercise 5) a last tap marks O, where that line
 *   cuts m: PO is the distance. P may be below m.
 * - `three` (exercise 3.4, ADR 0170): three points. Twice: tap two points to
 *   join them, two short arcs from each end and the line through the
 *   crossings. Then a tap where the two lines cross: the point O.
 */

import { BalamBoard } from './board.js';
import { t } from '../../js/i18n/es.js';
import { pointNear, rayAcrossBoard } from '../../progress/js/geometry.js';
import {
  compassHingeSide,
  hingeTurn,
  newCompass,
  pencilTip,
  setOpening,
  smallestCrossOpening,
} from '../../progress/js/compass.js';
import {
  circleCrossings,
  circumcentre,
  crossingArc,
  cutBiggestOpening,
  distanceToLine,
  farCrossing,
  farSideArc,
  footOn,
  lineCrossings,
  mediatrixArc,
  pointArc,
  pointArcMinimum,
  pointBiggestOpening,
  threeBiggestOpening,
} from '../../progress/js/mediatrix.js';

const svgNamespace = 'http://www.w3.org/2000/svg';
const sidePlaces = /** @type {[number, number][]} */ ([
  [0, 1],
  [1, 2],
  [2, 0],
]);

/** Makes an SVG element with its attributes and classes. */
function svgElement(tag, attributes, ...classes) {
  const element = document.createElementNS(svgNamespace, tag);
  for (const [name, value] of Object.entries(attributes)) {
    element.setAttribute(name, String(value));
  }
  element.classList.add(...classes);
  return element;
}

const middleOf = (a, b) => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });
const isAt = (a, b) => Math.hypot(a.x - b.x, a.y - b.y) < 1;

/**
 * The compass state also keeps `side` (places of its two ends in the
 * triangle), `firstCross` (the crossing tapped first) and `rayThrough` (set
 * when the line is drawn), so «Deshacer» takes them back too.
 *
 * With three points it also keeps `picked` (the first point of a segment),
 * `bisectors` (those drawn) and `found` (O was tapped); `rayThrough` is
 * set only when the whole construction is over.
 *
 * In the point figure the first arc of `arcs` is the one from P; the arcs
 * from the cuts are the rest (`arcsFromEnds`). With `distance` it also keeps
 * `perpendicular` (the two points of the line, before O is tapped) and
 * `tapped` ('foot' is O, 'cut' is A or B); `rayThrough` is that last tap.
 */
class MediatrixBoard extends BalamBoard {
  /** Whether the figure is the point P and the line m (exercise 3.2). */
  get pointMode() {
    return this.angle.kind === 'point';
  }

  /** Whether the figure is three points (exercise 3.4). */
  get threeMode() {
    return this.angle.kind === 'three';
  }

  /** Where the perpendicular from P cuts m: the point O. */
  foot() {
    return footOn(this.angle.point, ...this.angle.line);
  }

  /** The bisectors already drawn (three points). */
  get bisectors() {
    return this.compass.bisectors ?? [];
  }

  /** Point figure, before the arc from P: the needle goes to P first. */
  pointPhase() {
    return this.pointMode && this.compass.arcs.length === 0;
  }

  /** The arcs drawn from the ends (the first one, from P, is not counted). */
  arcsFromEnds() {
    return this.pointMode ? this.compass.arcs.slice(1) : this.compass.arcs;
  }

  /** Distance from P to the line m, in px. */
  pointDistance() {
    const [a, b] = this.angle.line;
    return distanceToLine(this.angle.point, a, b);
  }

  /**
   * The two ends of the bisector. Triangle: the side the pupil chose. Point:
   * the cuts of the arc from P with m, once it is drawn.
   * @returns {{ x: number, y: number, name: string }[]} Empty until then.
   */
  ends() {
    if (this.pointMode) {
      const [first] = this.compass.arcs;
      if (!first) return [];
      const [a, b] = this.angle.line;
      return lineCrossings(first.centre, first.opening, a, b).map(
        (point, place) => ({ ...point, name: 'AB'[place] }),
      );
    }
    const { side } = this.compass;
    return side ? side.map((place) => this.angle.triangle[place]) : [];
  }

  /** Whether an arc from this end is drawn. */
  hasArc(end) {
    const drawn = this.arcsFromEnds().filter((arc) => isAt(arc.centre, end));
    // With three points each end has two short arcs
    return drawn.length >= (this.threeMode ? 2 : 1);
  }

  /** The end under the needle and the other one, if it is on an end. */
  needleEnds() {
    const ends = this.ends();
    const place = ends.findIndex((end) => isAt(end, this.compass.needle));
    return place < 0 ? null : [ends[place], ends[1 - place]];
  }

  compassSpots() {
    return this.pointPhase() ? [this.angle.point] : this.ends();
  }

  /** On P, the pencil points at the line m; on an end, at the other end. */
  needleOn(spot) {
    if (this.pointPhase()) {
      const [a, b] = this.angle.line;
      const foot = footOn(spot, a, b);
      const direction = Math.atan2(foot.y - spot.y, foot.x - spot.x);
      return { ...this.compass, needle: spot, direction };
    }
    const other = this.ends().find((end) => !isAt(end, spot));
    const direction = Math.atan2(other.y - spot.y, other.x - spot.x);
    // The second segment may be shorter than the first one
    const opening = this.threeMode
      ? Math.min(this.compass.opening, this.biggestOpening())
      : this.compass.opening;
    return { ...this.compass, needle: spot, direction, opening };
  }

  canDraw() {
    if (this.pointPhase()) {
      return (
        isAt(this.compass.needle, this.angle.point) &&
        this.compass.opening >= pointArcMinimum(this.pointDistance())
      );
    }
    const ends = this.needleEnds();
    return ends !== null && !this.hasArc(ends[0]);
  }

  nextArc() {
    if (this.pointPhase()) {
      const [a, b] = this.angle.line;
      const foot = footOn(this.compass.needle, a, b);
      return pointArc(this.compass.needle, foot, this.compass.opening);
    }
    const [centre, other] = this.needleEnds();
    if (this.pointMode) {
      const { point } = this.angle;
      return farSideArc(centre, other, point, this.compass.opening);
    }
    if (this.threeMode) {
      const drawn = this.compass.arcs.filter((arc) => isAt(arc.centre, centre));
      const turn = drawn.length === 0 ? -1 : 1;
      return crossingArc(centre, other, this.compass.opening, turn);
    }
    return mediatrixArc(centre, other, this.compass.opening);
  }

  /** With three points, one «Trazar arco» draws the two short arcs. */
  async drawArc() {
    const before = this.compass.arcs.length;
    await super.drawArc();
    if (!this.threeMode || this.compass.arcs.length === before) return;
    if (this.needleEnds() && !this.hasArc(this.needleEnds()[0])) {
      await super.drawArc();
      // One «Deshacer» takes both arcs away
      this.compassHistory.pop();
    }
  }

  arcsAreDone() {
    return this.arcsFromEnds().length >= (this.threeMode ? 4 : 2);
  }

  restingMode() {
    if (this.pointPhase()) {
      return isAt(this.compass.needle, this.angle.point) ? 'open' : 'move';
    }
    const ends = this.needleEnds();
    return ends && !this.hasArc(ends[0]) ? 'open' : 'move';
  }

  biggestOpening() {
    if (this.pointPhase()) {
      return pointBiggestOpening(this.pointDistance(), this.size.width);
    }
    if (this.pointMode) {
      const [a, b] = this.ends();
      return cutBiggestOpening(a, b, this.size.height);
    }
    if (this.threeMode) {
      const [a, b] = this.ends();
      // Before a segment is chosen the slider is not used yet
      return b
        ? threeBiggestOpening(a, b)
        : Math.round(this.size.width * 0.6);
    }
    const [a, b] = this.angle.triangle.filter((_, place) =>
      this.angle.asked.includes(place),
    );
    return Math.round(Math.hypot(b.x - a.x, b.y - a.y) * 0.95);
  }

  crossMinimum() {
    if (this.pointPhase()) return pointArcMinimum(this.pointDistance());
    const ends = this.ends();
    return ends.length
      ? smallestCrossOpening(ends[0], ends[1], this.biggestOpening())
      : 0;
  }

  openingIsTooSmall() {
    if (this.pointPhase()) {
      // Only at P: the warning says the arc does not reach the line yet
      if (!isAt(this.compass.needle, this.angle.point)) return false;
      return this.compass.opening < this.crossMinimum() - 0.5;
    }
    if (!this.needleEnds() || this.arcsAreDone()) return false;
    // Half a px of margin: the slider gives whole numbers
    return this.compass.opening < this.crossMinimum() - 0.5;
  }

  /** The legs have no sides of an angle to avoid: the hinge stays up. */
  restingHingeTurn(needle = this.compass.needle, pencil = undefined) {
    const { opening, direction } = this.compass;
    const foot = pencil ?? pencilTip(needle, opening, direction);
    const length = Math.max(opening * 0.75, 75);
    if (this.pointMode) return hingeTurn(needle, foot, length, 'above');
    const side = compassHingeSide(
      needle,
      foot,
      length,
      this.angle.triangle[0],
      [this.angle.triangle[1], this.angle.triangle[2]],
    );
    return hingeTurn(needle, foot, length, side);
  }

  /** Where the arcs drawn so far cross: two points once both are there. */
  crossings() {
    const arcs = this.arcsFromEnds();
    if (!this.arcsAreDone()) return [];
    // With three points, the arcs of the second end start at the third one
    return circleCrossings(arcs[0], arcs[this.threeMode ? 2 : 1]);
  }

  /**
   * The two points the line goes through: the two crossings, or in the point
   * figure P and the crossing below m.
   */
  targets() {
    const crossings = this.crossings();
    if (!this.pointMode) return crossings;
    // The one across m from P; P is already on the perpendicular
    const { point } = this.angle;
    return crossings.length ? [point, farCrossing(point, crossings)] : [];
  }

  /** Triangle: the side is tapped first; then the needle; at the end, the crossings. */
  async touchCompass(finger, isDemo = false) {
    if (this.busy || (this.hasAttribute('demo') && !isDemo)) return;
    if (this.threeMode && !this.compass.side) {
      this.touchPoints(finger);
      return;
    }
    if (!this.pointMode && !this.compass.side) {
      const { triangle } = this.angle;
      const side = sidePlaces.find(([a, b]) =>
        pointNear(
          [middleOf(triangle[a], triangle[b])],
          finger,
          this.touchRadius,
        ),
      );
      if (side) this.changeCompass({ ...this.compass, side });
      return;
    }
    if (this.compass.perpendicular) {
      this.touchFoot(finger);
      return;
    }
    if (this.arcsAreDone()) {
      const crossing = pointNear(this.targets(), finger, this.touchRadius);
      const { firstCross, rayThrough } = this.compass;
      if (!crossing || rayThrough) return;
      if (!firstCross) {
        this.changeCompass({ ...this.compass, firstCross: crossing });
      } else if (!isAt(crossing, firstCross)) {
        if (this.threeMode) {
          this.keepBisector(firstCross, crossing);
          return;
        }
        if (this.angle.distance && this.hasEqualArcs()) {
          const perpendicular = [firstCross, crossing];
          this.changeCompass({ ...this.compass, perpendicular });
          return;
        }
        this.changeCompass({ ...this.compass, rayThrough: crossing });
      }
      return;
    }
    await super.touchCompass(finger, isDemo);
  }

  /** Whether both arcs from the cuts have the same opening. */
  hasEqualArcs() {
    const [first, second] = this.arcsFromEnds();
    return Math.abs(first.opening - second.opening) < 1;
  }

  /**
   * The last tap of the distance: O, or a cut, which gives a slanted segment.
   * @param {{ x: number, y: number }} finger
   */
  touchFoot(finger) {
    if (this.compass.rayThrough) return;
    const foot = this.foot();
    const spot = pointNear(
      [foot, ...this.ends()],
      finger,
      this.touchRadius,
    );
    if (!spot) return;
    const tapped = spot === foot ? 'foot' : 'cut';
    this.changeCompass({ ...this.compass, tapped, rayThrough: spot });
  }

  /** The segments still to join, as places of the points. */
  freeSides() {
    return sidePlaces.filter(
      (side) =>
        !this.bisectors.some((line) => side.every((i) => line.side.includes(i))),
    );
  }

  /** The segment the help asks for: AB first, then BC. */
  suggestedSide() {
    const free = this.freeSides();
    const has = ([a, b]) => free.some((s) => s.includes(a) && s.includes(b));
    const [first, second] = [
      [0, 1],
      [1, 2],
    ];
    return has(first) ? first : has(second) ? second : free[0];
  }

  /** The point O of this figure. */
  centre() {
    const [a, b, c] = this.angle.triangle;
    return circumcentre(a, b, c);
  }

  /**
   * Three points, with no segment chosen: two taps join two points; once both
   * bisectors are drawn, one tap says where O is.
   * @param {{ x: number, y: number }} finger
   */
  touchPoints(finger) {
    if (this.compass.rayThrough) return;
    if (this.bisectors.length === 2) {
      const centre = this.centre();
      if (pointNear([centre], finger, this.touchRadius)) {
        this.changeCompass({
          ...this.compass,
          found: true,
          rayThrough: centre,
        });
      }
      return;
    }
    const { triangle } = this.angle;
    const point = pointNear(triangle, finger, this.touchRadius);
    if (!point) return;
    const place = triangle.indexOf(point);
    const { picked } = this.compass;
    if (picked === undefined || picked === place) {
      this.changeCompass({ ...this.compass, picked: place });
      return;
    }
    const side = this.freeSides().find(
      (one) => one.includes(picked) && one.includes(place),
    );
    // A segment with its bisector already drawn starts over from this point
    this.changeCompass(
      side
        ? { ...this.compass, side, picked: undefined }
        : { ...this.compass, picked: place },
    );
  }

  /**
   * One bisector is done: its arcs are erased to make room for the next one.
   * With different openings it is not a bisector, so the try ends there.
   */
  keepBisector(from, to) {
    const openings = [this.compass.arcs[0], this.compass.arcs[2]].map(
      (arc) => arc.opening,
    );
    const line = { side: this.compass.side, from, to, openings };
    const isEqual = Math.abs(openings[0] - openings[1]) < 1;
    this.changeCompass({
      ...this.compass,
      bisectors: [...this.bisectors, line],
      arcs: [],
      side: undefined,
      firstCross: undefined,
      rayThrough: isEqual ? undefined : to,
    });
  }

  /** A change without animation, kept for «Deshacer». */
  changeCompass(compass) {
    this.compassHistory.push(this.compass);
    this.compass = compass;
    this.compassMode = this.restingMode();
    this.drawCompassBoard();
    this.dispatchEvent(new CustomEvent('board-change'));
  }

  async playCompassStep() {
    if (this.busy || this.compass.rayThrough) return;
    if (this.pointPhase()) {
      if (!isAt(this.compass.needle, this.angle.point)) {
        this.compassMode = 'move';
        await this.touchCompass(this.angle.point, true);
        return;
      }
      this.compass = setOpening(
        this.compass,
        this.biggestOpening() * 0.9,
        this.biggestOpening(),
      );
      await this.drawArc();
      return;
    }
    if (this.compass.perpendicular) {
      await this.touchCompass(this.foot(), true);
      return;
    }
    if (this.threeMode && !this.compass.side) {
      const places =
        this.bisectors.length === 2
          ? [this.centre()]
          : this.suggestedSide().map((place) => this.angle.triangle[place]);
      for (const place of places) await this.touchCompass(place, true);
      return;
    }
    if (!this.pointMode && !this.compass.side) {
      const [a, b] = this.angle.asked.map(
        (place) => this.angle.triangle[place],
      );
      await this.touchCompass(middleOf(a, b), true);
      return;
    }
    if (this.arcsAreDone()) {
      const [top, bottom] = this.targets();
      if (this.threeMode) {
        this.keepBisector(top, bottom);
        return;
      }
      const line = this.angle.distance
        ? { perpendicular: [top, bottom] }
        : { rayThrough: bottom };
      this.changeCompass({ ...this.compass, firstCross: top, ...line });
      return;
    }
    const end = this.ends().find((one) => !this.hasArc(one));
    if (!isAt(end, this.compass.needle)) {
      this.compassMode = 'move';
      await this.touchCompass(end, true);
      return;
    }
    if (this.arcsFromEnds().length === 0) {
      this.compass = setOpening(
        this.compass,
        // On the point figure, small: the crossing stays close to m
        this.pointMode
          ? this.crossMinimum()
          : Math.max(this.biggestOpening() * 0.9, this.crossMinimum()),
        this.biggestOpening(),
      );
    }
    await this.drawArc();
  }

  clearCompass() {
    if (this.busy) return;
    const { needle, opening, direction } = this.compass;
    this.changeCompass(newCompass(needle, opening, direction));
  }

  /**
   * Nothing is drawn from the vertex here (see `drawnConstruction`). The point
   * figure gives P, the line through the crossings and the openings instead.
   */
  get drawnConstruction() {
    const { rayThrough, arcs, side, firstCross } = this.compass ?? {};
    if (!rayThrough) return undefined;
    if (this.threeMode) {
      return {
        openings: this.bisectors.map((line) => line.openings),
        found: this.compass.found === true,
      };
    }
    if (this.pointMode) {
      const { perpendicular, tapped } = this.compass;
      return {
        tapped,
        point: this.angle.point,
        through: perpendicular ?? [firstCross, rayThrough],
        openings: this.arcsFromEnds().map((arc) => arc.opening),
      };
    }
    return {
      asked: this.angle.asked,
      ends: side,
      openings: arcs.map((arc) => arc.opening),
    };
  }

  /** The figure: the triangle with its letters, or the point P and the line m. */
  drawAngle() {
    const layer = this.querySelector('.board__angle');
    layer.replaceChildren();
    if (this.pointMode) {
      this.drawPointFigure(layer);
      this.showStatus();
      return;
    }
    const { triangle } = this.angle;
    const centre = {
      x: (triangle[0].x + triangle[1].x + triangle[2].x) / 3,
      y: (triangle[0].y + triangle[1].y + triangle[2].y) / 3,
    };
    // Three points come loose: the pupil traces the segments
    for (const [a, b] of this.threeMode ? [] : sidePlaces) {
      layer.append(
        svgElement(
          'line',
          {
            x1: triangle[a].x,
            y1: triangle[a].y,
            x2: triangle[b].x,
            y2: triangle[b].y,
          },
          'board__line',
        ),
      );
    }
    for (const point of triangle) {
      this.drawPoint({ x: point.x, y: point.y }, '.board__angle');
      const dx = point.x - centre.x;
      const dy = point.y - centre.y;
      const away = (this.pointRadius * 3.5) / Math.hypot(dx, dy);
      const name = svgElement(
        'text',
        {
          x: point.x + dx * away,
          y: point.y + dy * away,
          'text-anchor': 'middle',
          'dominant-baseline': 'middle',
        },
        'board__letter',
      );
      name.textContent = point.name;
      layer.append(name);
    }
    this.showStatus();
  }

  /** The line m across the board, its name away from P, and P with its name. */
  drawPointFigure(layer) {
    const [a, b] = this.angle.line;
    const start = rayAcrossBoard(b, a, this.size).end;
    const end = rayAcrossBoard(a, b, this.size).end;
    layer.append(
      svgElement(
        'line',
        { x1: start.x, y1: start.y, x2: end.x, y2: end.y },
        'board__line',
      ),
    );
    // The end of m farther from P, so the letter stays clear of A and B
    const far = this.angle.point.x > this.size.width / 2 + 1 ? a : b;
    const name = svgElement(
      'text',
      { x: far.x, y: far.y - this.pointRadius * 3, 'text-anchor': 'middle' },
      'board__letter',
    );
    name.textContent = 'm';
    layer.append(name);
    const { point } = this.angle;
    this.drawPoint({ x: point.x, y: point.y }, '.board__angle');
    const label = svgElement(
      'text',
      {
        x: point.x + this.pointRadius * 3,
        // Away from m: above P, or below it in case b of class 80
        y: point.y + this.pointRadius * (point.y > this.foot().y ? 4 : -2),
        'text-anchor': 'start',
      },
      'board__letter',
    );
    label.textContent = point.name;
    layer.append(label);
  }

  /** The chosen side, darker, and the crossings to tap. */
  drawCuts() {
    for (const { side } of this.bisectors) this.drawSide(side);
    const ends = this.ends();
    if (ends.length === 0) return;
    if (this.pointMode) {
      // A dark side would look like a second line over m: only A and B
      this.drawCutPoints(ends);
    } else {
      this.querySelector('.board__arcs').append(
        svgElement(
          'line',
          { x1: ends[0].x, y1: ends[0].y, x2: ends[1].x, y2: ends[1].y },
          'board__line',
          'board__line--chosen',
        ),
      );
    }
    // P is already drawn: in the point figure only the new crossing
    for (const point of this.targets()) {
      if (this.pointMode && point === this.angle.point) continue;
      this.drawPoint({ ...point }, '.board__arcs');
    }
  }

  /** The points A and B where the arc from P cuts m, with their names. */
  drawCutPoints(ends) {
    for (const { x, y, name } of ends) {
      this.drawPoint({ x, y }, '.board__arcs');
      const label = svgElement(
        'text',
        { x, y: y + this.labelDrop(), 'text-anchor': 'middle' },
        'board__letter',
      );
      label.textContent = name;
      this.querySelector('.board__arcs').append(label);
    }
  }

  /** The line through the two crossings, with the marks if it is right. */
  drawBisector() {
    if (this.threeMode) {
      this.drawThree();
      return;
    }
    const { rayThrough, firstCross, perpendicular } = this.compass;
    if (perpendicular) {
      this.drawDistance();
      return;
    }
    if (!rayThrough) return;
    this.drawLineThrough(firstCross, rayThrough);
    const [first, second] = this.arcsFromEnds();
    if (Math.abs(first.opening - second.opening) < 1) this.drawMarks();
  }

  /**
   * The perpendicular with its right angle and, after the last tap, the
   * segment from P. With O it also shows the longer ways, PA and PB, dashed.
   */
  drawDistance() {
    const { perpendicular, rayThrough, tapped } = this.compass;
    this.drawLineThrough(...perpendicular);
    this.drawMarks(this.ends(), false);
    if (!rayThrough) return;
    const { point } = this.angle;
    const layer = this.querySelector('.board__arcs');
    const segment = (to, modifier) =>
      layer.append(
        svgElement(
          'line',
          { x1: point.x, y1: point.y, x2: to.x, y2: to.y },
          'board__line',
          modifier,
        ),
      );
    if (tapped === 'foot') {
      for (const end of this.ends()) segment(end, 'board__line--equal');
    }
    segment(rayThrough, 'board__line--distance');
    if (tapped !== 'foot') return;
    this.drawPoint({ ...rayThrough }, '.board__arcs');
    const name = svgElement(
      'text',
      {
        x: rayThrough.x + this.pointRadius * 4,
        y: rayThrough.y + this.labelDrop(),
        'text-anchor': 'middle',
      },
      'board__letter',
    );
    name.textContent = 'O';
    layer.append(name);
  }

  /** From a point of m to its letter: on the side of m away from P. */
  labelDrop() {
    const isBelow = this.angle.point.y > this.foot().y;
    return this.pointRadius * (isBelow ? -3 : 5);
  }

  /** A segment the pupil traced. */
  drawSide([a, b]) {
    const { triangle } = this.angle;
    this.querySelector('.board__arcs').append(
      svgElement(
        'line',
        {
          x1: triangle[a].x,
          y1: triangle[a].y,
          x2: triangle[b].x,
          y2: triangle[b].y,
        },
        'board__line',
        'board__line--chosen',
      ),
    );
  }

  /** A line across the whole board. */
  drawLineThrough(from, to) {
    const end = rayAcrossBoard(from, to, this.size).end;
    const start = rayAcrossBoard(to, from, this.size).end;
    this.querySelector('.board__arcs').append(
      svgElement(
        'line',
        { x1: start.x, y1: start.y, x2: end.x, y2: end.y },
        'board__line',
        'board__line--bisector',
      ),
    );
  }

  /** The bisectors with their right angles and, at the end, O. */
  drawThree() {
    const { triangle } = this.angle;
    for (const { side, from, to, openings } of this.bisectors) {
      this.drawLineThrough(from, to);
      if (Math.abs(openings[0] - openings[1]) >= 1) continue;
      // No ticks on the halves: they would say AB and BC are equal
      const [a, b] = side.map((place) => triangle[place]);
      this.drawMarks([a, b], false);
    }
    if (!this.compass.found) return;
    const layer = this.querySelector('.board__arcs');
    const centre = this.centre();
    for (const point of triangle) {
      layer.append(
        svgElement(
          'line',
          { x1: centre.x, y1: centre.y, x2: point.x, y2: point.y },
          'board__line',
          'board__line--equal',
        ),
      );
      this.drawTick(centre, point);
    }
    this.drawPoint({ ...centre }, '.board__arcs');
    const name = svgElement(
      'text',
      {
        x: centre.x,
        y: centre.y + this.pointRadius * 5,
        'text-anchor': 'middle',
      },
      'board__letter',
    );
    name.textContent = 'O';
    layer.append(name);
  }

  /** A short mark across the middle of a segment: «same length». */
  drawTick(a, b) {
    const middle = middleOf(a, b);
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    const across = { x: -(b.y - a.y) / length, y: (b.x - a.x) / length };
    this.querySelector('.board__arcs').append(
      svgElement(
        'line',
        {
          x1: middle.x - across.x * 6,
          y1: middle.y - across.y * 6,
          x2: middle.x + across.x * 6,
          y2: middle.y + across.y * 6,
        },
        'board__right-angle',
      ),
    );
  }

  /** A right angle at the midpoint and, with `ticks`, one on each half. */
  drawMarks([a, b] = this.ends(), ticks = true) {
    const middle = middleOf(a, b);
    const length = Math.hypot(b.x - a.x, b.y - a.y);
    // One step along the side, and one perpendicular to it, upward
    const along = { x: (b.x - a.x) / length, y: (b.y - a.y) / length };
    const up =
      along.x >= 0 ? { x: along.y, y: -along.x } : { x: -along.y, y: along.x };
    const size = 12;
    const layer = this.querySelector('.board__arcs');
    layer.append(
      svgElement(
        'path',
        {
          d: `M ${middle.x + along.x * size} ${middle.y + along.y * size} l ${up.x * size} ${up.y * size} l ${-along.x * size} ${-along.y * size}`,
        },
        'board__right-angle',
      ),
    );
    if (!ticks) return;
    for (const end of [a, b]) this.drawTick(middle, end);
  }

  /** The pill, the halos and the locked slider. */
  showCompassStatus() {
    const { triangle, asked, help, keepsOpening } = this.angle;
    const { side, firstCross, rayThrough, needle } = this.compass;
    const ends = this.ends();
    const from = this.arcsFromEnds();
    const [a, b] = asked ? asked.map((place) => triangle[place].name) : [];
    const kept = keepsOpening && from.length === 1;
    const slider = this.querySelector('.board__opening-slider');
    if (slider) slider.disabled = kept;

    let state = 'idle';
    let iconName = 'hand-finger';
    let sentence;
    let places = [];
    let next = null;
    const [first, second, third] = this.threeMode
      ? triangle.map((point) => point.name)
      : [];
    const { found, picked } = this.compass;
    if (this.compass.perpendicular && !rayThrough) {
      sentence = t('board.distance-foot');
      places = [this.foot()];
      next = places[0];
    } else if (rayThrough) {
      state = 'done';
      iconName = 'circle-check';
      sentence = t(
        this.pointMode
          ? 'board.compass-perpendicular-drawn'
          : 'board.mediatrix-drawn',
      );
      const { tapped } = this.compass;
      if (tapped) {
        const end = this.ends().find((one) => isAt(one, rayThrough));
        sentence =
          tapped === 'foot'
            ? t('board.distance-drawn')
            : t('board.distance-segment').replace('{name}', end.name);
      }
      if (found) {
        sentence = t('board.circle-drawn')
          .replace('{a}', first)
          .replace('{b}', second)
          .replace('{c}', third);
      }
    } else if (this.threeMode && !side && this.bisectors.length === 2) {
      sentence = t('board.circle-point');
    } else if (this.threeMode && !side) {
      const suggested = this.suggestedSide();
      // After the first tap, the sentence follows the point the pupil chose
      const other = suggested.find((place) => place !== picked);
      const [i, j] = picked === undefined ? suggested : [picked, other];
      const key =
        picked === undefined ? 'board.circle-join' : 'board.circle-join-next';
      sentence = t(key)
        .replaceAll('{a}', triangle[i].name)
        .replaceAll('{b}', triangle[j].name);
      next = triangle[picked === undefined ? i : j];
      places = triangle;
    } else if (this.pointPhase()) {
      const { point } = this.angle;
      if (isAt(needle, point)) {
        sentence = t('board.point-arc');
      } else {
        sentence = t('board.point-place').replace('{name}', point.name);
        places = [point];
        next = point;
      }
    } else if (!side && !this.pointMode) {
      sentence = t('board.mediatrix-side').replace('{name}', `${a}${b}`);
      places = sidePlaces.map(([i, j]) => middleOf(triangle[i], triangle[j]));
    } else if (this.arcsAreDone()) {
      if (!this.pointMode) {
        sentence = t(
          firstCross ? 'board.mediatrix-other' : 'board.mediatrix-cross',
        );
      } else if (firstCross && !isAt(firstCross, this.angle.point)) {
        const { name } = this.angle.point;
        sentence = t('board.point-join').replace('{name}', name);
      } else {
        sentence = t('board.point-cross');
      }
      places = this.targets().filter(
        (point) => !firstCross || !isAt(point, firstCross),
      );
      next = places[0];
    } else {
      const end = ends.find((one) => !this.hasArc(one));
      const onIt = this.canDraw();
      if (kept && onIt) {
        sentence = t('board.mediatrix-same')
          .replace('{a}', ends[0].name)
          .replace('{b}', ends[1].name);
      } else if (onIt) {
        sentence = t('board.compass-set');
      } else if (from.length === 0) {
        sentence = t('board.compass-place').replace('{name}', end.name);
      } else {
        state = 'done';
        iconName = 'circle-check';
        sentence = t('board.compass-drawn').replace('{name}', end.name);
      }
      if (this.compassMode === 'move') {
        places = ends;
        next = end;
      }
    }
    if (!rayThrough && this.openingIsTooSmall()) {
      state = 'warn';
      iconName = 'arrows-maximize';
      sentence = t('board.compass-open-more');
    }
    if (this.hasAttribute('demo') && !rayThrough) {
      sentence = t('board.compass-watch');
    }
    // Without help (level 3) only the warning is left
    const silent = help === false && state !== 'warn';
    this.querySelector('.board__status').hidden = silent;
    if (!silent) this.say(state, iconName, sentence);
    const halos =
      help === false || this.busy
        ? []
        : places.map((point) => {
            const halo = this.markPlace(point, 'board__halo');
            if (next && isAt(point, next))
              halo.classList.add('board__halo--pulse');
            return halo;
          });
    // The first point of a segment stays lit, also without help
    if (picked !== undefined) {
      halos.push(this.markPlace(triangle[picked], 'board__halo'));
    }
    this.querySelector('.board__halos').replaceChildren(...halos);
  }
}

customElements.define('balam-mediatrix-board', MediatrixBoard);
