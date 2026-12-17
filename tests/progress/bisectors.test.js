import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  answerFromLines,
  bisectorMistake,
  bisectorNumbers,
  isBisector,
  linesFromAnswer,
} from '../../public/progress/js/bisectors.js';
import { isOnLine } from '../../public/progress/js/geometry.js';
import {
  bisectorHint,
  fillBisectorsTemplate,
  isRightAnswer,
  tryAgain,
} from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

// F 1,4 — G 3,4 — H 5,4
const F = { x: 1, y: 4 };
const H = { x: 5, y: 4 };
const G = { x: 3, y: 4 };

test('a bisector is any line through the midpoint, slanted or not', () => {
  assert.equal(isBisector(F, H, [G, { x: 4, y: 5 }]), true);
  assert.equal(isBisector(F, H, [G, { x: 3, y: 1 }]), true);
  // Through G without touching it: two crossings on both sides of it
  assert.equal(
    isBisector(F, H, [
      { x: 2, y: 3 },
      { x: 4, y: 5 },
    ]),
    true,
  );
});

test('not a bisector: beside the midpoint, or through an end', () => {
  assert.equal(
    isBisector(F, H, [
      { x: 4, y: 4 },
      { x: 5, y: 5 },
    ]),
    false,
  );
  assert.equal(isBisector(F, H, [F, { x: 2, y: 5 }]), false);
});

test('the line of the segment is not a bisector: it covers it all', () => {
  assert.equal(isBisector(F, H, [F, H]), false);
  assert.equal(isBisector(F, H, [G, { x: 7, y: 4 }]), false);
});

test('mistakes: the line of the segment, a line off G, the same line twice', () => {
  const slanted = [G, { x: 4, y: 5 }];
  const upright = [G, { x: 3, y: 2 }];
  const other = [G, { x: 5, y: 3 }];
  assert.equal(bisectorMistake(F, H, [slanted, [F, H]], 1), 'segment-line');
  assert.equal(bisectorMistake(F, H, [[F, { x: 2, y: 5 }]], 1), 'misses');
  // The same line, drawn through other crossings
  const again = [
    { x: 2, y: 3 },
    { x: 5, y: 6 },
  ];
  assert.equal(bisectorMistake(F, H, [slanted, again, upright], 3), 'repeated');
  assert.equal(bisectorMistake(F, H, [slanted, upright, other], 3), 'right');
  assert.equal(bisectorMistake(F, H, [slanted], 1), 'right');
  // More than asked is fine, if all are bisectors
  assert.equal(bisectorMistake(F, H, [slanted, upright], 1), 'right');
});

test('the answer keeps every line, and reads back the same', () => {
  const lines = [
    [G, { x: 4, y: 5 }],
    [G, { x: 3, y: 2 }],
  ];
  assert.equal(answerFromLines(lines), '3,4,4,5;3,4,3,2');
  assert.deepEqual(linesFromAnswer('3,4,4,5;3,4,3,2'), lines);
});

/** Every combination the generator can give. */
function allNumbers() {
  const results = [];
  for (let seed = 0; seed < 500; seed += 1) {
    let state = seed + 1;
    results.push(
      bisectorNumbers((from, to) => {
        state = (state * 48271) % 2147483647;
        return from + (state % (to - from + 1));
      }),
    );
  }
  return results;
}

const inside = ({ x, y }) => x >= 1 && x <= 7 && y >= 1 && y <= 7;

test('numbers: they fit the board, G is the middle, the answer is right', () => {
  for (const { f, g, h, names, solved } of allNumbers()) {
    for (const point of [f, g, h, ...solved.flat()]) assert.ok(inside(point));
    assert.deepEqual(g, { x: (f.x + h.x) / 2, y: (f.y + h.y) / 2 });
    assert.equal(names.length, 3);
    // Never the letters of the task
    assert.notDeepEqual(names, ['F', 'G', 'H']);
    assert.equal(bisectorMistake(f, h, solved, 3), 'right');
  }
});

test('numbers: the line ℓ to judge is slanted, and each kind is what it says', () => {
  const kinds = new Set();
  for (const { f, g, h, check } of allNumbers()) {
    const { kind, line } = check;
    kinds.add(kind);
    const [p, q] = line;
    assert.ok(inside(p) && inside(q));
    // Never upright on FH: the right one must not look like the only one
    assert.ok(p.x !== q.x && p.y !== q.y);
    assert.equal(isBisector(f, h, line), kind === 'yes');
    const touchesEnd = isOnLine(p, q, f) || isOnLine(p, q, h);
    assert.equal(touchesEnd, kind === 'end');
    if (kind === 'beside') assert.equal(isOnLine(p, q, g), false);
  }
  assert.equal(kinds.size, 3);
});

const template = CLASSES[1].exercises.find(
  ({ number }) => number === 5,
).practiceTemplate;
const caseOf = (step) => template.cases.findIndex((one) => one.step === step);
const numbers = {
  f: F,
  g: G,
  h: H,
  names: ['A', 'B', 'C'],
  solved: [
    [G, { x: 4, y: 5 }],
    [G, { x: 4, y: 3 }],
    [G, { x: 5, y: 5 }],
  ],
  check: { kind: 'yes', line: [G, { x: 4, y: 5 }] },
};

test('exercise 2.5 is in class 72, as in the guide', () => {
  assert.equal(CLASSES[1].id, 'g7-c072');
  assert.ok(template);
  assert.ok(!CLASSES[2].exercises.some(({ number }) => number === 5));
});

test('one: any line through the midpoint is right, and says why if not', () => {
  const question = fillBisectorsTemplate(template, numbers, caseOf('one'));
  assert.equal(question.boardPlay.goal, 'bisector');
  assert.equal(isRightAnswer(question, question.answer), true);
  assert.equal(isRightAnswer(question, '3,4,3,1'), true);
  assert.equal(isRightAnswer(question, '1,4,5,4'), false);
  assert.match(bisectorHint(question, '1,4,5,4'), /lo cubre/);
  assert.match(bisectorHint(question, '4,4,5,5'), /no pasa por B/);
  assert.equal(isRightAnswer(question, 'dont-know'), false);
});

test('three: three different lines through B', () => {
  const question = fillBisectorsTemplate(template, numbers, caseOf('three'));
  assert.equal(question.boardPlay.needed, 3);
  assert.equal(isRightAnswer(question, question.answer), true);
  const twice = '3,4,4,5;2,3,5,6;3,4,3,1';
  assert.equal(isRightAnswer(question, twice), false);
  assert.match(bisectorHint(question, twice), /la misma/);
});

test('which: a slanted ℓ, its option, and another ℓ after a mistake', () => {
  const at = (kind, line) =>
    fillBisectorsTemplate(
      template,
      { ...numbers, check: { kind, line } },
      caseOf('which'),
    );
  const yes = at('yes', [G, { x: 4, y: 5 }]);
  const end = at('end', [F, { x: 2, y: 5 }]);
  const beside = at('beside', [
    { x: 4, y: 4 },
    { x: 5, y: 5 },
  ]);
  assert.equal(yes.answer, 'Sí');
  assert.equal(end.answer, 'No: no pasa por B');
  assert.equal(beside.answer, end.answer);
  assert.match(yes.ifRight, /aunque esté inclinada/);
  assert.match(end.ifRight, /pasa por A, un extremo/);
  assert.deepEqual(yes.boardFigure.segment, [0, 2]);
  assert.equal(yes.changesOnMistake, true);
  const item = {
    question: yes,
    exercise: {},
    template,
    caseIndex: caseOf('which'),
  };
  const next = {
    ...numbers,
    check: { kind: 'end', line: [F, { x: 2, y: 5 }] },
  };
  const [first] = tryAgain([item], () => next);
  assert.equal(first.question.answer, end.answer);
});

test('homework 2.5: the book figure FH with G, and a key idea', () => {
  const exercise = CLASSES[1].exercises.find(({ number }) => number === 5);
  assert.deepEqual(exercise.illustration, {
    name: 'segment-letters',
    points: ['F', 'G', 'H'],
  });
  // A definition instead of a notebook example
  assert.equal(exercise.notebookExample, undefined);
  assert.match(exercise.keyIdea, /bisector/);
});
