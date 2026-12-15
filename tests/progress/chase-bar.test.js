import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  chaseBar,
  chaseDrawing,
  chaseTurn,
} from '../../public/components/chase-bar/chase-bar.js';
import { catchUpGap } from '../../public/progress/js/catch-up.js';

// Ana leaves at 30 km/h; 2 hours later Luis at 50 km/h; he catches her in 3
const bar = {
  names: ['Ana', 'Luis'],
  v1: 30,
  v2: 50,
  h: 2,
  x: 3,
  d: 20,
  unit: 'km',
  speedUnit: 'km/h',
  times: 'horas',
  headTime: '2\u00a0horas',
  focus: 'none',
  toScale: true,
};
const boxes = (html) => [...html.matchAll(/--grow: (\d+)">(\d+)</g)];
const rows = (html) => html.split('chase-bar__row').slice(1);

test('to scale: every box is drawn, as wide as its speed', () => {
  const [first, second] = rows(chaseDrawing(bar));
  // Ana: 2 + 3 boxes of 30; Luis: 3 boxes of 50
  assert.deepEqual(
    boxes(first).map(([, grow, text]) => [grow, text]),
    Array(5).fill(['30', '30']),
  );
  assert.deepEqual(
    boxes(second).map(([, grow]) => grow),
    ['50', '50', '50'],
  );
});

test('to scale: both rows are the same distance, so they end at the same point', () => {
  const [first, second] = rows(chaseDrawing(bar));
  const width = (row) =>
    [...row.matchAll(/chase-bar__group[^"]*"\s*style="--grow: (\d+)"/g)]
      .map(([, grow]) => Number(grow))
      .reduce((a, b) => a + b, 0);
  assert.equal(width(first), 150);
  assert.equal(width(second), 150);
});

test('the head start has its brace; "x horas" only from stage 3', () => {
  const scaled = chaseDrawing(bar);
  assert.match(scaled, /2\u00a0horas antes/);
  assert.doesNotMatch(scaled, /x\u00a0horas/);
  const loose = chaseDrawing({ ...bar, toScale: false });
  assert.equal(loose.split('x\u00a0horas').length - 1, 2);
});

test('not to scale: two boxes, "…" and one in each x group; the head start in full', () => {
  const [first, second] = rows(chaseDrawing({ ...bar, toScale: false }));
  // Ana: 2 head boxes + 3 drawn of x; Luis: 3 drawn of x
  assert.equal(boxes(first).length, 5);
  assert.equal(boxes(second).length, 3);
  assert.equal(first.split('…').length - 1, 1);
  assert.equal(second.split('…').length - 1, 1);
  // A long head start (walking, 6 minutes) also gets "…"
  const [long] = rows(chaseDrawing({ ...bar, h: 6, toScale: false }));
  assert.equal(long.split('…').length - 1, 2);
});

test('the outline marks only what the question talks about', () => {
  const head = chaseDrawing({ ...bar, focus: 'head' });
  assert.equal(head.split('chase-bar__group--focus').length - 1, 1);
  const gap = chaseDrawing({ ...bar, focus: 'gap' });
  assert.equal(gap.split('chase-bar__box--focus').length - 1, 2);
  const x = chaseDrawing({ ...bar, focus: 'x', toScale: false });
  assert.equal(x.split('chase-bar__brace--focus').length - 1, 1);
  assert.equal(rows(x)[1].split('brace--focus').length - 1, 1);
  const both = chaseDrawing({ ...bar, focus: 'both' });
  assert.equal(both.split('chase-bar__row--focus').length - 1, 2);
  const none = chaseDrawing(bar);
  assert.doesNotMatch(none, /--focus/);
});

test('stage 2: the gap table goes from the head start to 0, with "−20" between rows', () => {
  const html = chaseBar({ ...bar, gap: catchUpGap({ head: 60, d: 20, x: 3 }) });
  assert.match(html, /Tiempo de Luis \(horas\)/);
  assert.match(html, /Ventaja de Ana \(km\)/);
  const cells = [...html.matchAll(/<tr><td>(\d+)<\/td><td>(\d+)/g)].map(
    ([, time, left]) => [time, left],
  );
  assert.deepEqual(cells, [
    ['0', '60'],
    ['1', '40'],
    ['2', '20'],
    ['3', '0'],
  ]);
  assert.equal(html.split('(−20)').length - 1, 3);
  assert.match(html, /chase-bar__play/);
  assert.doesNotMatch(chaseBar(bar), /<table/);
});

test('animation: the head start goes alone, then one box in each row per hour', () => {
  assert.deepEqual(
    [0, 1].map((i) => chaseTurn(2, i, true)),
    [0, 1],
  );
  assert.deepEqual(
    [0, 1, 2].map((i) => chaseTurn(2, i, false)),
    [2, 3, 4],
  );
});

test('each name has its speed with unit, and never the hours of its row', () => {
  const html = chaseDrawing(bar);
  assert.match(html, /chase-bar__speed">30\u00a0km\/h/);
  assert.match(html, /chase-bar__speed">50\u00a0km\/h/);
  // "5 horas" or "3 horas" would give x away
  assert.doesNotMatch(html, /\d\u00a0horas(?! antes)/);
});

test('the words of the two rails are only in the stages to scale', () => {
  const scaled = chaseDrawing(bar);
  assert.match(scaled, /Salida/);
  assert.match(scaled, /Mismo punto de llegada/);
  assert.equal(scaled.split('chase-bar__rail').length - 1, 1);
  const loose = chaseDrawing({ ...bar, toScale: false });
  assert.doesNotMatch(loose, /Salida|Mismo punto/);
  assert.equal(loose.split('chase-bar__rail').length - 1, 1);
});
