import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { exerciseBlock } from '../public/components/exercise-block/exercise-block.js';
import { CLASSES } from '../public/js/lessons/grade-7/unit-5-lesson-1.js';

const base = { number: 1, prompt: 'Resuelva.', items: [] };

describe('exerciseBlock: the in-class note', () => {
  test('an exercise for the classroom says so', () => {
    const html = exerciseBlock({ ...base, inClass: true });
    assert.match(html, /exercise-block__note/);
    assert.match(html, /aula/);
  });

  test('an ordinary exercise has no note', () => {
    assert.doesNotMatch(exerciseBlock(base), /exercise-block__note/);
  });
});

describe('class 75, exercise 1.1: the three angles of the book', () => {
  const [exercise] = CLASSES[0].exercises;

  test('a), b) and c) are x = 30°, y = 135° and z = 90°, each with its figure', () => {
    assert.deepEqual(exercise.answers, ['30°', '135°', '90°']);
    assert.equal(exercise.itemIllustrations.length, 3);
    assert.deepEqual(
      exercise.itemIllustrations.map((figure) => figure.degrees),
      [30, 135, 90],
    );
    assert.deepEqual(
      exercise.itemIllustrations.map((figure) => figure.label),
      ['x', 'y', 'z'],
    );
  });

  test('it is done in the classroom, with the protractor', () => {
    assert.equal(exercise.inClass, true);
  });
});
