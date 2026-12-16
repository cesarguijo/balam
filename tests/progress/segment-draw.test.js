import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  figureHint,
  fillTemplate,
  isRightAnswer,
} from '../../public/progress/js/practice.js';
import {
  drawingFromBoard,
  figureFromDrawing,
  figureStage,
  letterMarks,
  pointsToKeep,
  stageMistake,
} from '../../public/progress/js/segment-steps.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

// Exercise 2.2 of class 71 (ADR 0151): first the pupil only draws the figure

const exercise = CLASSES[0].exercises.find(({ number }) => number === 2);
const numbers = { whole: 12, known: 5, points: ['P', 'Q', 'R'] };
const question = fillTemplate(exercise.practiceTemplate, numbers, 0);

/** A drawing as the board sends it: in squares, the segment by its points. */
function answerOf(points, segments = [[0, 1]]) {
  return JSON.stringify({ points, segments });
}

const right = answerOf([
  { name: 'P', x: 1, y: 2 },
  { name: 'R', x: 7, y: 2 },
  { name: 'Q', x: 4, y: 2 },
]);

test('the drawing comes before the guided steps, on the board', () => {
  assert.equal(question.input, 'board');
  assert.equal(question.boardPlay.goal, 'figure');
  assert.deepEqual(question.boardPlay.letters, ['P', 'Q', 'R']);
  assert.equal(question.mustBeRight, true);
  assert.match(question.prompt, /PR/);
  assert.match(question.prompt, /Q/);
  // The guided steps are the next case
  const steps = fillTemplate(exercise.practiceTemplate, numbers, 1);
  assert.equal(steps.input, 'steps');
});

test('every mistake has its own text, with the letters drawn', () => {
  const kinds = ['slanted', 'short', 'point-off', 'letters-swapped'];
  assert.deepEqual(Object.keys(question.ifMistake).sort(), kinds.sort());
  for (const text of Object.values(question.ifMistake)) {
    assert.doesNotMatch(text, /[{}]/);
  }
});

test('a right drawing is a right answer, a slanted one is not', () => {
  assert.equal(isRightAnswer(question, right), true);
  const slanted = answerOf([
    { name: 'P', x: 1, y: 2 },
    { name: 'R', x: 7, y: 3 },
    { name: 'Q', x: 4, y: 2 },
  ]);
  assert.equal(isRightAnswer(question, slanted), false);
});

test('the hint is the text of the mistake made', () => {
  const swapped = answerOf([
    { name: 'Q', x: 1, y: 2 },
    { name: 'R', x: 7, y: 2 },
    { name: 'P', x: 4, y: 2 },
  ]);
  assert.equal(
    figureHint(question, swapped),
    question.ifMistake['letters-swapped'],
  );
});

test('letterMarks: only the points of the figure get a mark', () => {
  // Q at an end and P in the middle: both wrong; R is a right end
  const drawing = {
    points: [
      { name: 'Q', x: 1, y: 2 },
      { name: 'R', x: 7, y: 2 },
      { name: 'P', x: 4, y: 2 },
      { name: null, x: 4, y: 0 },
    ],
    segments: [[0, 1]],
  };
  assert.deepEqual(letterMarks(drawing, ['P', 'Q', 'R']), {
    0: 'wrong',
    1: 'right',
    2: 'wrong',
  });
});

test('letterMarks: the ends may go either way', () => {
  const drawing = JSON.parse(right);
  drawing.points[0].name = 'R';
  drawing.points[1].name = 'P';
  assert.deepEqual(letterMarks(drawing, ['P', 'Q', 'R']), {
    0: 'right',
    1: 'right',
    2: 'right',
  });
});

test('drawingFromBoard: px to squares, each segment by its points', () => {
  const a = { name: 'P', x: 32, y: 64 };
  const b = { name: null, x: 224, y: 64 };
  const lines = [{ kind: 'segment', points: [b, a] }];
  assert.deepEqual(drawingFromBoard([a, b], lines, 32), {
    points: [
      { name: 'P', x: 1, y: 2 },
      { name: null, x: 7, y: 2 },
    ],
    segments: [[1, 0]],
  });
});

/** A drawing without names: points as [x, y], one segment or none. */
function sketch(points, segments = [[0, 1]]) {
  return { points: points.map(([x, y]) => ({ name: null, x, y })), segments };
}

test('figureStage: segment, then point, then letters', () => {
  assert.equal(figureStage(sketch([], [])), 'segment');
  const flat = [
    [1, 2],
    [7, 2],
  ];
  assert.equal(figureStage(sketch(flat)), 'point');
  assert.equal(figureStage(sketch([...flat, [4, 2]])), 'letters');
});

test('figureStage: a slanted or too short segment stays in step 1', () => {
  const slanted = sketch([
    [1, 2],
    [7, 3],
  ]);
  assert.equal(figureStage(slanted), 'segment');
  assert.equal(stageMistake(slanted), 'slanted');
  // One square long: no crossing between its ends for the point
  const short = sketch([
    [1, 2],
    [2, 2],
  ]);
  assert.equal(figureStage(short), 'segment');
  assert.equal(stageMistake(short), 'short');
});

test('stageMistake: nothing to say until something is wrong', () => {
  assert.equal(stageMistake(sketch([], [])), null);
  const flat = [
    [1, 2],
    [7, 2],
  ];
  assert.equal(stageMistake(sketch(flat)), null);
  assert.equal(stageMistake(sketch([...flat, [4, 0]])), 'point-off');
});

test('pointsToKeep: a new segment or point replaces the one before', () => {
  const two = sketch(
    [
      [1, 2],
      [7, 3],
      [1, 4],
      [7, 4],
    ],
    [
      [0, 1],
      [2, 3],
    ],
  );
  assert.deepEqual(pointsToKeep(two, 'segment'), [2, 3]);
  const moved = sketch([
    [1, 2],
    [7, 2],
    [4, 0],
    [4, 2],
  ]);
  assert.deepEqual(pointsToKeep(moved, 'point'), [0, 1, 3]);
});

// The whole problem (ADR 0151): the pupil's own drawing becomes the figure

/** A right drawing with each letter at its column. */
function drawn(columns) {
  return {
    points: Object.entries(columns).map(([name, x]) => ({ name, x, y: 2 })),
    segments: [[0, 2]],
  };
}

const letters = ['P', 'Q', 'R'];

test('the figure keeps the order and the place of the point', () => {
  assert.deepEqual(figureFromDrawing(drawn({ P: 0, Q: 6, R: 10 }), letters), {
    points: ['P', 'Q', 'R'],
    parts: ['unknown', 'known'],
    middle: 0.6,
  });
});

test('a segment named from right to left stays that way', () => {
  assert.deepEqual(figureFromDrawing(drawn({ P: 10, Q: 6, R: 0 }), letters), {
    points: ['R', 'Q', 'P'],
    parts: ['known', 'unknown'],
    middle: 0.6,
  });
});

test('a point next to an end moves in, so its length can be tapped', () => {
  const near = (column) =>
    figureFromDrawing(drawn({ P: 0, Q: column, R: 10 }), letters).middle;
  assert.equal(near(1), 0.3);
  assert.equal(near(9), 0.7);
});
