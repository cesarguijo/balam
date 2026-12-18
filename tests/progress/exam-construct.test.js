import { test } from 'node:test';
import assert from 'node:assert/strict';
import { examNumbers } from '../../public/progress/js/review-exam.js';
import { fillExamTemplate } from '../../public/progress/js/practice.js';
import { askedEnds } from '../../public/progress/js/mediatrix.js';
import { CLASSES as UNIT_5 } from '../../public/js/lessons/grade-7/unit-5-exercises.js';

/** Always the same numbers for the same seed, so a failure can be repeated. */
function seeded(seed) {
  let state = seed;
  return (from, to) => {
    state = (state * 16807) % 2147483647;
    return from + (state % (to - from + 1));
  };
}

const exam82 = UNIT_5.find((one) => one.id === 'g7-c082').introPractice
  .practiceTemplate;

test('review exam: class 82 has the three constructions of the exam (ADR 0172)', () => {
  const topics = exam82.cases.map(({ topic }) => topic);
  assert.deepEqual(topics, ['mediatrix', 'bisectAngle', 'distance']);
  assert.deepEqual(
    exam82.cases.map(({ classId }) => classId),
    ['g7-c079', 'g7-c077', 'g7-c080'],
  );
});

test('review exam: a construction is one try on the compass board, with no figure', () => {
  for (let seed = 1; seed <= 30; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    exam82.cases.forEach((_, caseIndex) => {
      const question = fillExamTemplate(exam82, numbers, caseIndex);
      const [step] = question.guidedSteps.steps;
      assert.equal(question.guidedSteps.oneTry, true, `seed ${seed}`);
      assert.equal(step.input, 'bisect', `seed ${seed}`);
      assert.ok(question.guidedSteps.bisect, `seed ${seed}`);
      assert.equal(
        question.guidedSteps.illustration,
        undefined,
        `seed ${seed}`,
      );
      assert.equal(question.guidedSteps.board, undefined, `seed ${seed}`);
      assert.equal(typeof question.guidedSteps.check, 'function');
    });
  }
});

test('review exam: the board of each construction has its flags', () => {
  const numbers = examNumbers(seeded(3));
  const [mediatrix, bisect, distance] = exam82.cases.map(
    (_, i) => fillExamTemplate(exam82, numbers, i).guidedSteps.bisect,
  );
  assert.equal(mediatrix.triangle, true);
  assert.deepEqual(bisect.letters, ['P', 'Q', 'R']);
  assert.equal(distance.point, true);
  assert.equal(distance.distance, true);
});

test('review exam: class 82 texts have no blank left unfilled', () => {
  const numbers = examNumbers(seeded(5));
  exam82.cases.forEach((_, caseIndex) => {
    const question = fillExamTemplate(exam82, numbers, caseIndex);
    assert.doesNotMatch(question.prompt, /\{\w+\}/);
    assert.doesNotMatch(question.ifWrong, /\{\w+\}/);
  });
});

test('review exam: check takes the answer as the compass board gives it', () => {
  const numbers = examNumbers(seeded(4));
  const question = fillExamTemplate(exam82, numbers, 0);
  const asked = askedEnds(numbers.mediatrix.top);
  const drawn = { ends: asked, openings: [70, 70] };
  assert.equal(question.guidedSteps.check(drawn), 'right');
});

test('review exam: a typed answer is checked from its result', () => {
  const numbers = examNumbers(seeded(4));
  const exam81 = UNIT_5.find((one) => one.id === 'g7-c081').introPractice
    .practiceTemplate;
  const index = exam81.cases.findIndex(({ topic }) => topic === 'complement');
  const question = fillExamTemplate(exam81, numbers, index);
  const result = 90 - numbers.complement;
  assert.equal(question.guidedSteps.check({ result }), 'right');
});
