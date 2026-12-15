import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  dotDelay,
  sharingBar,
  sharingDrawing,
} from '../../public/components/sharing-bar/sharing-bar.js';

// The bag of 10: 3 children; 3 each leaves 1 over; 4 each leaves 2 short
const bar = {
  x: 3,
  a: 4,
  b: 3,
  s: 1,
  f: 2,
  shortFirst: false,
  focus: 'none',
  people: 'niños',
  dots: true,
};
// A dot with the outline has one more class: it still counts
const count = (html, name) =>
  html.split(
    new RegExp(`class="sharing-bar__dot${name}(?: sharing-bar__dot--focus)?"`),
  ).length - 1;

test('dots, count over: one case; the bag keeps the leftovers, no extra box', () => {
  const html = sharingBar({ ...bar, focus: 'over', things: 'lápices' });
  assert.match(html, /Bolsa de lápices/);
  assert.equal(html.split('sharing-bar__case"').length - 1, 1);
  // 9 dots leave the bag and arrive in 3 containers; 1 stays, with the outline
  assert.equal(count(html, ' sharing-bar__dot--leaving'), 9);
  assert.equal(count(html, ' sharing-bar__dot--arriving'), 9);
  assert.match(html, /sharing-bar__left sharing-bar__left--focus/);
  assert.doesNotMatch(html, /extra/);
});

test('dots, count short: the bag ends empty and the empty dots have the outline', () => {
  const html = sharingBar({ ...bar, focus: 'short', things: 'lápices' });
  assert.doesNotMatch(html, /sharing-bar__left/);
  assert.equal(count(html, ' sharing-bar__dot--leaving'), 10);
  assert.equal(count(html, ' sharing-bar__dot--empty'), 2);
  // Every empty dot has the outline, and the container does not squeeze them
  assert.equal(html.split('dot--empty sharing-bar__dot--focus').length - 1, 2);
  assert.doesNotMatch(html, /sharing-bar__missing/);
});

test('dots: every container is a dots wide and numbered 1, 2, 3', () => {
  const html = sharingBar({ ...bar, focus: 'both', things: 'lápices' });
  const slots = html.match(
    /<span class="sharing-bar__slots">.*?<\/span>\s*<span class="sharing-bar__number">/gs,
  );
  assert.equal(slots.length, 6);
  for (const one of slots) {
    assert.equal(one.split('class="sharing-bar__dot').length - 1, bar.a);
  }
  assert.deepEqual(
    [...html.matchAll(/sharing-bar__number">(\d)/g)].map(([, n]) => n),
    ['1', '2', '3', '1', '2', '3'],
  );
});

test('dots: a dot leaves the bag and arrives in its container on the same turn', () => {
  const html = sharingBar({ ...bar, focus: 'over', things: 'lápices' });
  const turns = (kind) =>
    [...html.matchAll(new RegExp(`dot--${kind}" style="--i: (\\d+)`, 'g'))]
      .map(([, n]) => Number(n))
      .sort((p, q) => p - q);
  assert.deepEqual(turns('leaving'), turns('arriving'));
  assert.deepEqual(turns('arriving'), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
});

test('dots: it starts still, and the button plays the sharing', () => {
  const before = sharingBar({
    ...bar,
    focus: 'over',
    things: 'lápices',
    start: true,
  });
  assert.match(before, /sharing-bar--start/);
  assert.doesNotMatch(before, /sharing-bar--animate/);
  assert.match(before, /Ver animación/);
  // Once answered: the final drawing, and the button is still there
  const after = sharingBar({ ...bar, focus: 'over', things: 'lápices' });
  assert.doesNotMatch(after, /sharing-bar--start/);
  assert.match(after, /Ver animación/);
});

// The flight of a dot: each one takes off a little after the one before, and
// the last one lands exactly when the sharing ends
test('flight: the first dot leaves at once and the last one lands at the end', () => {
  assert.equal(dotDelay(0, 10, 3000, 500), 0);
  assert.equal(dotDelay(9, 10, 3000, 500) + 500, 3000);
});

test('flight: the dots leave in order and a dot is never late', () => {
  const delays = [0, 1, 2, 3, 4].map((turn) => dotDelay(turn, 5, 3000, 500));
  assert.deepEqual(delays, [0, 625, 1250, 1875, 2500]);
  assert.equal(dotDelay(0, 1, 3000, 500), 0); // a single dot: no division by 0
});

test('boxes (stage 3 on): the same card and the same "Ver animación" button', () => {
  const html = sharingBar({ ...bar, dots: false, focus: 'label' });
  assert.match(html, /class="sharing-bar__stage"/);
  assert.match(html, /sharing-bar__play/);
  assert.match(html, /Ver animación/);
  // Still the boxes with the number, not dots
  assert.match(html, /sharing-bar__box/);
  assert.doesNotMatch(html, /sharing-bar__dot"/);
});

test('boxes with dots: the last child of the short row has its empty dots inside its box', () => {
  const html = sharingBar({
    ...bar,
    dots: false,
    boxDots: true,
    focus: 'label',
  });
  // Over row: 3 boxes of b and the leftover; short row: 3 boxes of a, the
  // last one with a − f filled dots and f empty ones
  assert.equal(count(html, ''), 3 * 3 + 1 + 2 * 4 + (4 - 2));
  assert.equal(count(html, ' sharing-bar__dot--empty'), 2);
  // No line of the bag and no separate dashed piece
  assert.doesNotMatch(
    html,
    /sharing-bar__inside|box--missing|sharing-bar__outside/,
  );
  // The empty dots are in the box of the last child, after its filled dots
  assert.match(
    html,
    /dot"><\/span><span class="sharing-bar__dot"><\/span><span class="sharing-bar__dot sharing-bar__dot--empty"><\/span><span class="sharing-bar__dot sharing-bar__dot--empty"><\/span><\/span><\/span>/,
  );
});

test('boxes with dots: the leftover is outside the boxes, only in its row', () => {
  const html = sharingBar({
    ...bar,
    dots: false,
    boxDots: true,
    focus: 'label',
  });
  assert.equal(html.split('sharing-bar__box--outside').length - 1, 1);
  assert.equal(html.split('>sobran<').length - 1, 1);
  assert.doesNotMatch(html, />faltan</);
});

test('boxes with dots: "x niños" spans all the boxes, with the outline', () => {
  const html = sharingBar({
    ...bar,
    dots: false,
    boxDots: true,
    focus: 'label',
  });
  assert.match(
    html,
    /sharing-bar__bracket sharing-bar__bracket--focus[^>]*>x&nbsp;niños/,
  );
  assert.doesNotMatch(
    sharingBar({ ...bar, dots: false, boxDots: true, focus: 'none' }),
    /bracket--focus/,
  );
});

test('boxes with numbers: as before', () => {
  assert.match(
    sharingBar({ ...bar, dots: false, focus: 'label' }),
    /sharing-bar__box">3</,
  );
});

test('boxes with dots: the outline goes on the row the question talks about', () => {
  const rows = (focus) =>
    sharingBar({ ...bar, dots: false, boxDots: true, focus }).split(
      'sharing-bar__row--focus',
    ).length - 1;
  assert.equal(rows('over'), 1);
  assert.equal(rows('short'), 1);
  assert.equal(rows('both'), 2);
  assert.equal(rows('label'), 0);
  // The short row is the one with the empty dots
  const short = sharingBar({
    ...bar,
    dots: false,
    boxDots: true,
    focus: 'short',
  });
  assert.ok(short.indexOf('row--focus') < short.indexOf('dot--empty'));
  const over = sharingBar({
    ...bar,
    dots: false,
    boxDots: true,
    focus: 'over',
    shortFirst: true,
  });
  assert.ok(over.indexOf('row--focus') > over.indexOf('dot--empty'));
});

// The drawing alone (no card, no button), for the notebook: it goes inside a
// <p>, so it cannot be a <figure>
test('drawing: only the figure, made of spans so it fits inside a paragraph', () => {
  const html = sharingDrawing({ ...bar, dots: false, boxDots: true });
  assert.doesNotMatch(
    html,
    /sharing-bar__stage|sharing-bar__play|<figure|<div/,
  );
  assert.match(html, /^\s*<span\s+class="sharing-bar/);
});

test('drawing with 2 children (trying a number): two boxes, no "…", no brace', () => {
  const html = sharingDrawing({
    x: 2,
    a: 9,
    b: 6,
    s: 7,
    f: 2,
    shortFirst: false,
    focus: 'none',
    people: 'amigos',
    dots: false,
    boxDots: true,
    label: false,
    dotColumns: 3,
  });
  assert.equal(html.split('sharing-bar__box"').length - 1, 4); // 2 + 2 boxes
  assert.doesNotMatch(html, /…|sharing-bar__bracket/);
  // 6 + 6 + 7 left over; 9 + 7 filled and 2 empty
  assert.equal(count(html, ''), 6 + 6 + 7 + 9 + 7);
  assert.equal(count(html, ' sharing-bar__dot--empty'), 2);
  assert.match(html, /--dot-columns: 3/);
});

test('drawing with many children: the brace says x niños, and no "…" is lost', () => {
  const html = sharingDrawing({ ...bar, x: 4, dots: false, boxDots: true });
  assert.match(html, /…/);
  assert.match(html, /sharing-bar__bracket/);
});
