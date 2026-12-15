import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  compareBar,
  compareDrawing,
} from '../../public/components/compare-bar/compare-bar.js';
import { comparisonWidths } from '../../public/progress/js/comparison.js';

// The short ribbon is 45 cm, the long one 55, together 100
const bar = {
  names: ['cinta amarilla', 'cinta verde'],
  x: 45,
  d: 10,
  total: 100,
  unit: 'cm',
  focus: 'none',
  toScale: false,
  cut: false,
};
// The rows, without the `rows` wrapper
const rowsOf = (html) =>
  html.split(/<span\s+class="compare-bar__row(?=[ "])/).slice(1);
const widths = (html) =>
  [...html.matchAll(/--width: ([\d.]+)/g)].map(([, width]) => Number(width));

test('two rows from the same edge: the long one is the short one plus the piece', () => {
  const html = compareDrawing(bar);
  const [short, long] = rowsOf(html);
  assert.match(short, /cinta amarilla/);
  assert.match(long, /cinta verde/);
  assert.doesNotMatch(short, /compare-bar__extra/);
  assert.match(long, /compare-bar__extra[^>]*>\+10</);
});

test('one scale for the three rows: a ribbon is as wide in each one', () => {
  const html = compareDrawing({
    ...bar,
    toScale: true,
    widths: comparisonWidths(bar),
  });
  const [short, long, joined] = rowsOf(html);
  const first = (row) => widths(row)[0];
  // 45 of 100: the short bar is the same in its row and in the joined row
  assert.ok(Math.abs(first(short) - 45.05) < 0.1, String(first(short)));
  const [shortRibbon] = [...joined.matchAll(/ribbon[^>]*--width: ([\d.]+)/g)];
  assert.ok(Math.abs(Number(shortRibbon[1]) - first(short)) < 1e-9);
  // long row: the short bar and the piece (10 of 100) side by side
  const [bar2, piece] = widths(long);
  assert.ok(Math.abs(bar2 - first(short)) < 1e-9);
  assert.ok(Math.abs(piece - 9.9) < 0.1, String(piece));
  // not to scale: 3 parts and 2 parts of 8
  assert.deepEqual(
    widths(rowsOf(compareDrawing(bar))[1]).map((w) => Math.round(w * 10) / 10),
    [37.5, 25],
  );
});

test('"juntas": both ribbons side by side, the short one a share of the row', () => {
  // 45 and 55 of 100: the short ribbon is 45 % of the row, the long one 55 %
  const html = compareDrawing({
    ...bar,
    toScale: true,
    widths: comparisonWidths(bar),
  });
  const [short, long] = [
    ...html.matchAll(/compare-bar__ribbon[^>]*--width: ([\d.]+)/g),
  ].map(([, width]) => Number(width));
  assert.ok(Math.abs(short - 45.05) < 0.1, String(short));
  assert.ok(Math.abs(short + long - 100) < 1e-9);
  // Without a total (the notebook example) there is no joined row
  assert.doesNotMatch(compareDrawing({ ...bar, total: undefined }), /ribbon/);
});

test('the letters are only in the stages that are not to scale', () => {
  assert.match(compareDrawing(bar), /compare-bar__bar[^>]*>x</);
  const scaled = compareDrawing({
    ...bar,
    toScale: true,
    widths: comparisonWidths(bar),
  });
  assert.doesNotMatch(scaled, /compare-bar__bar[^>]*>x</);
});

test('the cut state marks only the extra piece', () => {
  assert.doesNotMatch(compareDrawing(bar), /extra--cut/);
  assert.match(compareDrawing({ ...bar, cut: true }), /extra--cut/);
});

test('the outline goes to the row the question talks about', () => {
  const focused = (focus) =>
    (compareDrawing({ ...bar, focus }).match(/row--focus/g) ?? []).length;
  assert.equal(focused('none'), 0);
  assert.equal(focused('short'), 1);
  assert.equal(focused('long'), 1);
  assert.equal(focused('both'), 2);
  // The joined row ("juntas") is the third one
  assert.equal(focused('together'), 1);
  assert.match(
    rowsOf(compareDrawing({ ...bar, focus: 'together' }))[2],
    /^[^>]*--focus/,
  );
  assert.match(rowsOf(compareDrawing({ ...bar, focus: 'long' }))[1], /--focus/);
});

test('the brace says what both make together; money says "Juntos"', () => {
  assert.match(compareDrawing(bar), /Juntas: 100\u00a0cm/);
  assert.match(
    compareDrawing({ ...bar, unit: 'lempiras' }),
    /Juntos: 100\u00a0lempiras/,
  );
  assert.doesNotMatch(
    compareDrawing({ ...bar, total: undefined }),
    /compare-bar__brace/,
  );
});

test('the card wraps the drawing, which the screen reader skips', () => {
  const html = compareBar(bar);
  assert.match(html, /compare-bar__stage/);
  assert.match(html, /aria-hidden="true"/);
});

test('a ribbon is painted as its name says; prices have no color', () => {
  const [short, long] = rowsOf(
    compareDrawing({ ...bar, colors: ['yellow', 'green'] }),
  );
  assert.match(short, /^[^>]*row--yellow/);
  assert.match(long, /^[^>]*row--green/);
  assert.doesNotMatch(compareDrawing(bar), /row--(yellow|green)/);
});

test('a label replaces the x: the trial number goes inside the short parts', () => {
  const html = compareDrawing({ ...bar, label: '13' });
  // short row, short part of the long row, and both ribbons of the joined row
  assert.equal([...html.matchAll(/compare-bar__bar[^>]*>13</g)].length, 4);
  assert.doesNotMatch(html, /compare-bar__bar[^>]*>x</);
});

test('cut: the piece is cut in the joined row too, so two equal ribbons are left', () => {
  const html = compareDrawing({ ...bar, cut: true });
  assert.equal([...html.matchAll(/extra--cut/g)].length, 2);
});

test('a total of "?" asks the question in the brace', () => {
  assert.match(compareDrawing({ ...bar, total: '?' }), /Juntas: \?</);
});
