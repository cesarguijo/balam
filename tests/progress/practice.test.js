import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { FRACTION_AS_DIVISION } from '../../public/js/lessons/warm-ups.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-1.js';
import {
  answerPractice,
  fillDivisionTemplate,
  fillSignTemplate,
  fillTemplate,
  firstRoundDone,
  hasPractice,
  startPractice,
} from '../../public/progress/js/practice.js';

/** @typedef {import('../../public/progress/js/practice.js').SignTemplate} SignTemplate */

/** @type {SignTemplate} */
const TIME = {
  type: 'sign',
  template: 'Expresa {n} minutos {phrase} de ahora.',
  cases: [
    { phrase: 'antes', sign: '-' },
    { phrase: 'después', sign: '+' },
  ],
};

/**
 * Gives these numbers one by one, instead of random ones.
 * @param {...number} list
 */
function numbers(...list) {
  return () => list.shift() ?? 0;
}

describe('fillSignTemplate', () => {
  test('fills the blanks of a template with the number and the case', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.equal(question.prompt, 'Expresa 25 minutos antes de ahora.');
  });

  test('gives the number with the sign of the case as the answer', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.equal(question.answer, '-25');
  });

  test('offers +n, -n and n when the answer is negative', () => {
    const question = fillSignTemplate(TIME, 25, 0);
    assert.deepEqual(question.options, ['+25', '-25', '25']);
  });

  test('offers only +n and -n when the answer is positive', () => {
    const question = fillSignTemplate(TIME, 40, 1);
    assert.equal(question.answer, '+40');
    assert.deepEqual(question.options, ['+40', '-40']);
  });
});

describe('fillTemplate', () => {
  test('uses the function of the template type', () => {
    assert.deepEqual(fillTemplate(TIME, 25, 0), fillSignTemplate(TIME, 25, 0));
  });

  test('says which type it does not know', () => {
    const unknown = { ...TIME, type: 'fractions' };
    assert.throws(
      () => fillTemplate(/** @type {any} */ (unknown), 25, 0),
      /fractions/,
    );
  });
});

test('starts with one question for each case', () => {
  const practice = startPractice([{ practiceTemplate: TIME }], numbers(25, 40));
  assert.deepEqual(
    practice.map((item) => item.question.prompt),
    [
      'Expresa 25 minutos antes de ahora.',
      'Expresa 40 minutos después de ahora.',
    ],
  );
});

describe('answerPractice', () => {
  test('a right answer moves on to the next question', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const next = answerPractice(practice, '-25', () => 15);
    assert.deepEqual(
      next.map((item) => item.question.prompt),
      ['Expresa 40 minutos después de ahora.'],
    );
  });

  test('a wrong answer comes back at the end with another number', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const next = answerPractice(practice, '+25', () => 15);
    assert.deepEqual(
      next.map((item) => item.question.prompt),
      [
        'Expresa 40 minutos después de ahora.',
        'Expresa 15 minutos antes de ahora.',
      ],
    );
  });

  test('does not change the practice it receives after a mistake', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    answerPractice(practice, '+25', () => 15);
    assert.equal(practice.length, 2);
  });

  test('a mistake on a retry stays until it is corrected', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const afterMistake = answerPractice(practice, '+25', () => 15);
    // Now: [40 después, 15 antes (retry)]
    const onlyRetry = answerPractice(afterMistake, '+40', () => 30);
    // Now: [15 antes (retry)]
    const next = answerPractice(onlyRetry, '+15', () => 30);
    assert.deepEqual(next, onlyRetry);
  });
});

test('a question keeps the feedback of its case, with the number', () => {
  /** @type {SignTemplate} */
  const template = {
    type: 'sign',
    template: 'Expresa {n} minutos {phrase} de ahora.',
    cases: [
      {
        phrase: 'antes',
        sign: '-',
        ifRight: '¡Correcto!',
        solution: '{n} minutos antes se escribe -{n}.',
      },
    ],
  };
  const question = fillSignTemplate(template, 25, 0);
  assert.equal(question.ifRight, '¡Correcto!');
  assert.equal(question.solution, '25 minutos antes se escribe -25.');
});

describe('firstRoundDone', () => {
  test('is 0 when the practice starts', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    assert.equal(firstRoundDone(practice, 2), 0);
  });

  test('counts a right answer', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const next = answerPractice(practice, '-25', () => 15);
    assert.equal(firstRoundDone(next, 2), 1);
  });

  test('counts a wrong answer too: its retry does not add a question', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const next = answerPractice(practice, '+25', () => 15);
    // Now: [40 después, 15 antes (retry)]
    assert.equal(firstRoundDone(next, 2), 1);
  });

  test('is the total when only retries are left', () => {
    const practice = startPractice(
      [{ practiceTemplate: TIME }],
      numbers(25, 40),
    );
    const afterMistake = answerPractice(practice, '+25', () => 15);
    const onlyRetry = answerPractice(afterMistake, '+40', () => 30);
    assert.equal(firstRoundDone(onlyRetry, 2), 2);
  });
});

describe('written questions', () => {
  /** A question whose answer is always "yes". */
  const ask = (prompt) => ({ prompt, options: ['yes', 'no'], answer: 'yes' });
  const written = { practice: [ask('q1'), ask('q2'), ask('q3')] };
  const prompts = (practice) => practice.map((item) => item.question.prompt);
  const noNumber = () => 0;

  test('asks the first two of each exercise, in order', () => {
    const other = { practice: [ask('r1'), ask('r2')] };
    const practice = startPractice([written, other], noNumber);
    assert.deepEqual(prompts(practice), ['q1', 'q2', 'r1', 'r2']);
  });

  test('a mistake comes back as the question not asked yet', () => {
    const practice = startPractice([written], noNumber);
    const next = answerPractice(practice, 'no', noNumber);
    assert.deepEqual(prompts(next), ['q2', 'q3']);
    assert.equal(next[1].isRetry, true);
  });

  test('without a third question, the same one comes back', () => {
    const practice = startPractice([{ practice: [ask('q1')] }], noNumber);
    assert.deepEqual(prompts(answerPractice(practice, 'no', noNumber)), ['q1']);
  });

  test('hasPractice is false when the app cannot ask it yet', () => {
    assert.equal(hasPractice(written), true);
    assert.equal(hasPractice({ practiceTemplate: TIME }), true);
    assert.equal(
      hasPractice({ practice: [{ prompt: 'x', answer: 2.5 }] }),
      false,
    );
    assert.equal(hasPractice({}), false);
  });
});

test('every question of the lesson has its answer among the options', () => {
  for (const { exercises } of CLASSES) {
    for (const { question } of startPractice(exercises, (type) =>
      type === 'division' ? { divisor: 3, quotient: 4 } : 5,
    )) {
      assert.ok(question.options.includes(question.answer), question.prompt);
    }
  }
});

describe('division warm-up', () => {
  const template = /** @type {any} */ (FRACTION_AS_DIVISION.practiceTemplate);
  const twelve = { divisor: 3, quotient: 4 };

  test('asks for the missing factor, the division and the fraction', () => {
    const first = fillDivisionTemplate(template, twelve, 0);
    const second = fillDivisionTemplate(template, twelve, 1);
    assert.equal(first.prompt, '¿Qué número multiplicado por 3 da 12?');
    assert.equal(second.prompt, '¿Cuánto es 12 ÷ 3?');
    assert.equal(first.answer, '4');
    assert.equal(second.answer, '4');
    const third = fillDivisionTemplate(template, twelve, 2);
    assert.match(
      third.prompt,
      /<mn>12<\/mn><mn>3<\/mn>.* significa 12&nbsp;÷&nbsp;3/,
    );
    assert.equal(third.answer, '4');
  });

  test('the wrong options are a table slip and a subtraction', () => {
    const { options } = fillDivisionTemplate(template, twelve, 0);
    assert.deepEqual([...options].sort(), ['3', '4', '9']);
  });

  test('never repeats an option, with any numbers the app picks', () => {
    for (let divisor = 2; divisor <= 6; divisor += 1) {
      for (let quotient = 3; quotient <= 9; quotient += 1) {
        const numbers = { divisor, quotient };
        const { options, answer } = fillDivisionTemplate(template, numbers, 0);
        assert.equal(new Set(options).size, 3);
        assert.ok(options.includes(answer));
      }
    }
  });

  test('draws the rows and fills every blank', () => {
    const question = fillDivisionTemplate(template, twelve, 2);
    assert.deepEqual(question.solutionIllustration, {
      name: 'dot-array',
      rows: 3,
      columns: 4,
    });
    assert.doesNotMatch(
      JSON.stringify(question),
      /\{(divisor|quotient|dividend|fraction)\}/,
    );
  });

  test('goes before its exercise, all with the same numbers', () => {
    const exercise = {
      warmUp: FRACTION_AS_DIVISION,
      practice: [{ prompt: 'q1', options: ['a', 'b'], answer: 'a' }],
    };
    const list = [twelve, { divisor: 5, quotient: 6 }];
    const practice = startPractice([exercise], () => list.shift());
    const prompts = practice.map((item) => item.question.prompt);
    assert.equal(prompts[0], '¿Qué número multiplicado por 3 da 12?');
    assert.equal(prompts[1], '¿Cuánto es 12 ÷ 3?');
    assert.match(prompts[2], /12&nbsp;÷&nbsp;3/);
    assert.equal(prompts[3], 'q1');
  });

  test('a mistake comes back with other numbers', () => {
    const list = [twelve, { divisor: 5, quotient: 6 }];
    const next = () => list.shift();
    const practice = startPractice([{ warmUp: FRACTION_AS_DIVISION }], next);
    const after = answerPractice(practice, '9', next);
    assert.equal(
      after.at(-1)?.question.prompt,
      '¿Qué número multiplicado por 5 da 30?',
    );
  });
});
