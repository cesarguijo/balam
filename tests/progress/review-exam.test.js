import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_TOPICS,
  examNumbers,
  examScore,
  reviewScore,
  examValues,
} from '../../public/progress/js/review-exam.js';
import {
  answerPractice,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES as UNIT_1 } from '../../public/js/lessons/grade-7/unit-1-exercises.js';
import { CLASSES as UNIT_2 } from '../../public/js/lessons/grade-7/unit-2-exercises.js';
import { CLASSES as UNIT_3 } from '../../public/js/lessons/grade-7/unit-3-exercises.js';

const CLASSES = [...UNIT_1, ...UNIT_2, ...UNIT_3];

/** Always the same numbers for the same seed, so a failure can be repeated. */
function seeded(seed) {
  let state = seed;
  return (from, to) => {
    state = (state * 48271) % 2147483647;
    return from + (state % (to - from + 1));
  };
}

const plain = (text) =>
  String(text)
    .replaceAll('\u00a0', ' ')
    .replace(/<mfrac><mn>(\d+)<\/mn><mn>(\d+)<\/mn><\/mfrac>/g, '$1/$2')
    .replace(/<[^>]+>/g, '');

const startExam = (lessonClass, seed) =>
  startPractice([lessonClass.introPractice], () => examNumbers(seeded(seed)));

test('review exam: two classes with no notebook work', () => {
  assert.deepEqual(
    CLASSES.map(({ id, exercises }) => [id, exercises.length]),
    [
      ['g7-c028', 0],
      ['g7-c029', 0],
      ['g7-c050', 0],
      ['g7-c051', 0],
      ['g7-c068', 0],
      ['g7-c069', 0],
    ],
  );
  assert.deepEqual(
    CLASSES.map(
      ({ introPractice }) => introPractice.practiceTemplate.cases.length,
    ),
    [4, 11, 4, 9, 5, 8],
  );
});

test('review exam: every topic has three different options', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    for (const topic of EXAM_TOPICS) {
      const options = examValues(topic, numbers).options.map(plain);
      assert.equal(new Set(options).size, 3, `${topic}: ${options}`);
    }
  }
});

test('review exam: no blank is left and the answer is an option', () => {
  for (const lessonClass of CLASSES) {
    for (let seed = 1; seed <= 100; seed += 1) {
      for (const { question } of startExam(lessonClass, seed)) {
        assert.ok(question.options.includes(question.answer));
        assert.doesNotMatch(JSON.stringify(question), /\{[a-zA-Z]+\}/);
        assert.ok(question.isExam);
        assert.ok(!question.hint);
      }
    }
  }
});

test('review exam: the answers are right', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    parentheses: [7, 4],
    plain: [3, 8],
    multiply: [4, 6],
    divide: [5, 7],
    power: 4,
    order: [2, 3, 5],
    car: [3, 4, 80],
  };
  const answer = (topic) => plain(examValues(topic, numbers).options[0]);
  assert.equal(answer('parentheses'), '+11');
  assert.equal(answer('plain'), '−5');
  assert.equal(answer('multiply'), '+24');
  assert.equal(answer('divide'), '−7');
  assert.equal(answer('power'), '−16');
  assert.equal(answer('order'), '17');
  assert.equal(answer('car'), '−80 km');
});

test('review exam: a mistake goes on to the next question', () => {
  const exam = startExam(CLASSES[0], 3);
  const { question } = exam[0];
  const wrong = question.options.find((option) => option !== question.answer);
  const after = answerPractice(exam, wrong, () => examNumbers(seeded(4)));
  assert.deepEqual(after, exam.slice(1));
});

test('review exam: each question says which class to review', () => {
  for (const lessonClass of CLASSES) {
    for (const { question } of startExam(lessonClass, 5)) {
      assert.match(question.review.classId, /^g7-c0\d\d$/);
      assert.ok(question.review.name);
    }
  }
});

test('review exam: the practice score is out of 50', () => {
  assert.equal(examScore(0, 11), 50);
  assert.equal(examScore(11, 11), 0);
  assert.equal(examScore(1, 4), 38);
  assert.equal(examScore(2, 11), 41);
});

test('review exam: the answers of unit 2 are right', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    less: 7,
    product: [4, 3],
    value: [3, 8, 2],
    table: [2, 4],
    like: [1, 8, 3],
    minus: [3, 5, 1],
    vertical: [3, 5, 6, 8],
    times: [5, 2],
    over: [3, 5],
    opened: [5, 3],
    split: [2, 10, 7],
    groups: [6, 7, 3, 5],
  };
  const answer = (topic) => plain(examValues(topic, numbers).options[0]);
  assert.equal(answer('words'), 'x − 7');
  assert.equal(answer('convention'), '3(x + 4)');
  assert.equal(answer('value'), '+14');
  assert.equal(answer('table'), '−7');
  assert.equal(answer('coefficient'), '−1');
  assert.equal(answer('like'), '−9x + 4');
  assert.equal(answer('minus'), '−2x + 1');
  assert.equal(answer('vertical'), '−3x − 13');
  assert.equal(answer('times'), '10a');
  assert.equal(answer('over'), '3/5x');
  assert.equal(answer('opened'), '−5a + 15');
  assert.equal(answer('split'), '−10x − 7');
  assert.equal(answer('groups'), '3x − 57');
});

test('review exam: the answers of unit 3 are right', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    checkSolution: [3, 4, 2],
    moveNumber: [3, 8],
    negativeFactor: [4, 6],
    twoSteps: [3, 5, 2],
    moveTerms: [3, 4, 3],
    brackets: [3, 2, 5, 2],
    decimals: [7, 7, 3],
    sameBottom: [7, 2, 2],
    fractionBars: [2, 4, 2],
    shirts: [4, 2, 75, 35],
    ages: [26, 8],
    catchUp: [5, 3, 3],
    rectangle: [3, 6],
  };
  const answer = (topic) => plain(examValues(topic, numbers).options[0]);
  assert.equal(answer('checkSolution'), '3x + 2 = 14');
  assert.equal(answer('moveNumber'), 'x = −11');
  assert.equal(answer('negativeFactor'), 'x = −6');
  assert.equal(answer('twoSteps'), 'x = −5');
  assert.equal(answer('moveTerms'), 'x = 4');
  assert.equal(answer('brackets'), 'x = 2');
  assert.equal(answer('decimals'), 'x = 7');
  assert.equal(answer('sameBottom'), 'x = 14');
  assert.equal(answer('fractionBars'), 'x = 10');
  assert.equal(answer('shirts'), '35 lempiras');
  assert.equal(answer('ages'), '26 años');
  assert.equal(answer('catchUp'), '15 minutos');
  assert.equal(answer('rectangle'), '6 cm');
});

test('review exam: the equations of unit 3 have the solution they say', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    brackets: [3, 2, 5, 2],
    moveTerms: [3, 4, 3],
  };
  // 3(2x + 5) = 5x + 17 and x + 3 = 3x − 5, with the numbers of the book
  assert.equal(
    plain(examValues('brackets', numbers).values.expression),
    '3(2x + 5) = 5x + 17',
  );
  assert.equal(
    plain(examValues('moveTerms', numbers).values.expression),
    'x + 3 = 3x − 5',
  );
});

test('review exam: the score adds up every exam of the unit', () => {
  const results = {
    'g7-c028': { mistakes: 1, total: 4 },
    'g7-c029': { mistakes: 2, total: 11 },
    'g7-c050': { mistakes: 4, total: 4 },
  };
  assert.equal(reviewScore(results, ['g7-c028', 'g7-c029']), 40);
  assert.equal(reviewScore(results, ['g7-c029']), 41);
  assert.equal(reviewScore({}, ['g7-c028']), null);
});
