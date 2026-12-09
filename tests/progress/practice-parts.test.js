import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  practiceParts,
  startPractice,
} from '../../public/progress/js/practice.js';

// Three templates in two parts: 1 and 2 are asked first, 3 comes later
const template = (part) => ({
  type: 'division',
  ...(part && { part }),
  cases: [{ prompt: 'p', ifRight: 'r', solution: 's' }],
});
const exercise = {
  practiceTemplate: [template(1), template(2), template(2)],
};
const numbers = () => ({ divisor: 2, quotient: 3 });

describe('practiceParts', () => {
  test('an exercise without parts has one', () => {
    assert.equal(practiceParts({ practiceTemplate: template() }), 1);
    assert.equal(
      practiceParts({ practiceTemplate: [template(), template()] }),
      1,
    );
    assert.equal(practiceParts({}), 1);
  });

  test('has as many as the highest part of its templates', () => {
    assert.equal(practiceParts(exercise), 2);
  });
});

describe('startPractice by part', () => {
  test('asks only the templates of that part', () => {
    assert.equal(startPractice([exercise], numbers, 1).length, 1);
    assert.equal(startPractice([exercise], numbers, 2).length, 2);
  });

  test('without a part, asks the first one', () => {
    assert.equal(startPractice([exercise], numbers).length, 1);
  });

  test('a template with no part belongs to the first', () => {
    const plain = { practiceTemplate: [template(), template()] };
    assert.equal(startPractice([plain], numbers).length, 2);
  });

  test('the warm-up is asked only in the first part', () => {
    const warmUp = {
      isWarmUp: true,
      practice: [
        { prompt: 'w', options: ['a', 'b'], answer: 'a', ifRight: 'r' },
      ],
    };
    const withWarmUp = { ...exercise, warmUp };
    assert.equal(startPractice([withWarmUp], numbers, 1).length, 2);
    assert.equal(startPractice([withWarmUp], numbers, 2).length, 2);
    assert.equal(startPractice([withWarmUp], numbers, 1)[0].exercise, warmUp);
    assert.notEqual(
      startPractice([withWarmUp], numbers, 2)[0].exercise,
      warmUp,
    );
  });
});
