import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  FRACTION_AS_DIVISION,
  SIMPLIFY_FRACTION,
} from '../../public/js/lessons/warm-ups.js';
import { movePoint } from '../../public/progress/js/number-line.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-1-lesson-1.js';
import {
  answerPractice,
  fillAbsoluteTemplate,
  fillCompareTemplate,
  fillDivisionTemplate,
  fillFractionTemplate,
  fillArrowTemplate,
  fillIntegerTemplate,
  fillPickTemplate,
  fillRationalTemplate,
  fillSetTemplate,
  fillSimplifyTemplate,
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
    assert.equal(
      question.prompt,
      'Expresa 25 minutos <span class="practice__key">antes</span> de ahora.',
    );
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
      'Expresa 25 minutos <span class="practice__key">antes</span> de ahora.',
      'Expresa 40 minutos <span class="practice__key">después</span> de ahora.',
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
      [
        'Expresa 40 minutos <span class="practice__key">después</span> de ahora.',
      ],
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
        'Expresa 40 minutos <span class="practice__key">después</span> de ahora.',
        'Expresa 15 minutos <span class="practice__key">antes</span> de ahora.',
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

  test('hasPractice is true for an exercise with only a warm-up, like class 75', () => {
    assert.equal(hasPractice({ warmUp: { practiceTemplate: TIME } }), true);
  });
});

/**
 * One set of numbers for each type, like the app picks them.
 * @param {string} type
 */
function sampleNumbers(type) {
  if (type === 'division') return { divisor: 3, quotient: 4 };
  if (type === 'compare') return { first: 5, second: 15 };
  if (type === 'fraction' || type === 'rational') return { top: 3, bottom: 4 };
  if (type === 'simplify') return { smallTop: 2, smallBottom: 5, factor: 3 };
  return 5;
}

test('every question of the lesson has its answer among the options', () => {
  for (const { exercises } of CLASSES) {
    for (const { question } of startPractice(exercises, sampleNumbers)) {
      if (question.input) continue; // no options to choose
      assert.ok(question.options.includes(question.answer), question.prompt);
    }
  }
});

test('every exercise of the lesson asks its questions from templates, not written ones', () => {
  const written = CLASSES.flatMap((lesson) => lesson.exercises)
    .filter((exercise) => exercise.practice && !exercise.practiceTemplate)
    .map((exercise) => exercise.number);
  assert.deepEqual(written, []);
});

describe('sign template with a unit', () => {
  const METERS = {
    type: 'sign',
    template: 'Expresa {n} m {phrase} el nivel del mar.',
    unit: 'm',
    cases: [
      { phrase: 'bajo', sign: '-', solution: '{n} m bajo: <b>-{n} m</b>.' },
    ],
  };

  test('adds the unit to the answer and the options', () => {
    const question = fillSignTemplate(METERS, 15, 0);
    assert.equal(question.answer, '-15 m');
    assert.deepEqual(question.options, ['+15 m', '-15 m', '15 m']);
  });

  test('puts the number and the unit in the solution', () => {
    assert.equal(
      fillSignTemplate(METERS, 15, 0).solution,
      '15 m bajo: <b>-15 m</b>.',
    );
  });
});

describe('pick template', () => {
  const SUB = {
    type: 'pick',
    template: 'Un submarino está en {value}. ¿Está sobre o bajo?',
    unit: 'm',
    cases: [
      {
        sign: '-',
        answer: 'Bajo',
        other: 'Sobre',
        ifRight: 'Bien.',
        solution: 'El signo de {value} es negativo.',
      },
    ],
  };

  test('shows the value with its sign and unit', () => {
    assert.equal(
      fillPickTemplate(SUB, 200, 0).prompt,
      'Un submarino está en -200 m. ¿Está sobre o bajo?',
    );
  });

  test('offers the answer and the other word, in some order', () => {
    const question = fillPickTemplate(SUB, 200, 0);
    assert.equal(question.answer, 'Bajo');
    assert.deepEqual([...question.options].sort(), ['Bajo', 'Sobre']);
  });

  test('the solution has the value too', () => {
    assert.equal(
      fillPickTemplate(SUB, 200, 0).solution,
      'El signo de -200 m es negativo.',
    );
  });
});

describe('compare template', () => {
  const COMPARE = {
    type: 'compare',
    template: '{left} ___ {right}',
    cases: [
      { left: { sign: '-' }, right: { sign: '+' } },
      { left: { sign: '-' }, right: { sign: '-' } },
      { left: { sign: '-', abs: true }, right: { sign: '-', abs: true } },
    ],
  };

  test('writes a negative before a positive, and says <', () => {
    const question = fillCompareTemplate(COMPARE, { first: 5, second: 3 }, 0);
    assert.equal(question.prompt, '-5 ___ +3');
    assert.equal(question.answer, '<');
  });

  test('between two negatives, the smaller size is the bigger number', () => {
    const question = fillCompareTemplate(COMPARE, { first: 3, second: 7 }, 1);
    assert.equal(question.prompt, '-3 ___ -7');
    assert.equal(question.answer, '>');
  });

  test('every comparison of the lesson can give both signs', () => {
    const templates = CLASSES.flatMap(({ exercises }) => exercises)
      .map(({ practiceTemplate }) => /** @type {any} */ (practiceTemplate))
      .filter((template) => template?.type === 'compare');
    assert.equal(templates.length, 2);
    for (const template of templates) {
      template.cases.forEach((_, caseIndex) => {
        const answers = [
          { first: 5, second: 15 },
          { first: 15, second: 5 },
          { first: 5, second: 15, swap: true },
        ].map(
          (numbers) => fillCompareTemplate(template, numbers, caseIndex).answer,
        );
        assert.deepEqual([...new Set(answers)].sort(), ['<', '>']);
      });
    }
  });

  test('the signs are always in the same place', () => {
    for (const first of [5, 6, 15]) {
      const { options } = fillCompareTemplate(COMPARE, { first, second: 3 }, 0);
      assert.deepEqual(options, ['<', '>']);
    }
  });

  test('compares absolute values, which are sizes', () => {
    const question = fillCompareTemplate(COMPARE, { first: 6, second: 1 }, 2);
    assert.equal(question.prompt, '|-6| ___ |-1|');
    assert.equal(question.answer, '>');
  });

  test('offers < and > only', () => {
    const question = fillCompareTemplate(COMPARE, { first: 5, second: 3 }, 0);
    assert.deepEqual([...question.options].sort(), ['<', '>']);
  });

  test('refuses two equal values, because no sign would be right', () => {
    assert.throws(() =>
      fillCompareTemplate(COMPARE, { first: 5, second: 5 }, 1),
    );
  });
});

describe('absolute template', () => {
  const ABS = {
    type: 'absolute',
    template: 'Encuentra |{value}|.',
    cases: [{ sign: '-' }, { sign: '+' }],
  };

  test('asks the distance to zero', () => {
    const question = fillAbsoluteTemplate(ABS, 12, 0);
    assert.equal(question.prompt, 'Encuentra |-12|.');
    assert.equal(question.answer, '12');
    assert.ok(question.options.includes('-12'));
  });

  test('a positive value is its own distance', () => {
    assert.equal(fillAbsoluteTemplate(ABS, 4, 1).prompt, 'Encuentra |+4|.');
  });
});

describe('integer template', () => {
  const INTEGER = {
    type: 'integer',
    template: '¿Cuál de estos números {ask}?',
    cases: [
      { ask: 'es entero', sign: '-', kind: 'integer' },
      { ask: 'NO es entero', sign: '-', kind: 'decimal' },
    ],
  };

  /** The numbers the practice screen sends: 5, 10, 15… 55. */
  const APP_NUMBERS = Array.from({ length: 11 }, (_, i) => 5 * (i + 1));
  const askAll = (caseIndex) =>
    APP_NUMBERS.map((number) =>
      fillIntegerTemplate(INTEGER, number, caseIndex),
    );
  const decimalOf = (question) =>
    question.options.find((option) => option.includes('.'));
  const integerOf = (question) =>
    question.options.find((option) => !option.includes('.'));

  test('asks for the integer, which has no decimals', () => {
    const question = fillIntegerTemplate(INTEGER, 5, 0);
    assert.equal(question.prompt, '¿Cuál de estos números es entero?');
    assert.equal(question.answer, integerOf(question));
    assert.equal(question.options.length, 2);
  });

  test('asks for the one that is not an integer', () => {
    const question = fillIntegerTemplate(INTEGER, 10, 1);
    assert.equal(question.prompt, '¿Cuál de estos números NO es entero?');
    assert.equal(question.answer, decimalOf(question));
    assert.equal(question.options.length, 2);
  });

  test('the decimals have different digits, not only .5', () => {
    const decimals = askAll(0).map(decimalOf);
    const endings = new Set(decimals.map((decimal) => decimal.split('.')[1]));
    assert.equal(new Set(decimals).size, APP_NUMBERS.length);
    assert.ok(endings.size >= 5);
    assert.ok(decimals.some((decimal) => decimal.startsWith('-0.')));
  });

  test('zero appears, without a sign', () => {
    const integers = askAll(0).map(integerOf);
    assert.ok(integers.includes('0'));
    assert.ok(!integers.includes('-0'));
  });

  test('positive numbers are written without a sign', () => {
    const positive = {
      ...INTEGER,
      cases: [{ ask: 'es entero', sign: '+', kind: 'integer' }],
    };
    const question = fillIntegerTemplate(positive, 5, 0);
    assert.ok(question.options.every((option) => !/^[+-]/.test(option)));
  });

  test('the right answer is not always in the same place', () => {
    const places = askAll(0).map(({ options, answer }) =>
      options.indexOf(answer),
    );
    assert.deepEqual(new Set(places), new Set([0, 1]));
  });
});

describe('fraction template', () => {
  const FRACTION = {
    type: 'fraction',
    template: 'Escribe {decimal} como fracción.',
    cases: [{ sign: '+' }, { sign: '-' }],
  };
  const two = '<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>';

  test('writes a decimal as its simplest fraction', () => {
    const question = fillFractionTemplate(FRACTION, { top: 2, bottom: 5 }, 0);
    assert.equal(question.prompt, 'Escribe 0.4 como fracción.');
    assert.equal(question.answer, two);
  });

  test('the wrong options are the unsimplified fraction and the inverse', () => {
    const question = fillFractionTemplate(FRACTION, { top: 2, bottom: 5 }, 0);
    assert.ok(
      question.options.includes(
        '<math><mfrac><mn>4</mn><mn>10</mn></mfrac></math>',
      ),
    );
    assert.ok(
      question.options.includes(
        '<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math>',
      ),
    );
  });

  test('a negative decimal keeps the sign in the answer', () => {
    const question = fillFractionTemplate(FRACTION, { top: 1, bottom: 2 }, 1);
    assert.equal(question.prompt, 'Escribe -0.5 como fracción.');
    assert.ok(question.answer.startsWith('-'));
  });
});

describe('rational template', () => {
  const RATIONAL = {
    type: 'rational',
    template: '¿Qué es {fraction}?',
    cases: [{}],
  };

  test('a fraction that is an integer is also rational', () => {
    const question = fillRationalTemplate(RATIONAL, { top: 8, bottom: 4 }, 0);
    assert.equal(question.answer, 'Entero y racional');
  });

  test('a fraction that is not an integer is only rational', () => {
    const question = fillRationalTemplate(RATIONAL, { top: 3, bottom: 4 }, 0);
    assert.equal(question.answer, 'Racional, pero no entero');
    assert.ok(question.options.includes('Entero y racional'));
  });
});

describe('rational template with a kind', () => {
  const RATIONAL = {
    type: 'rational',
    template: '¿Qué es {fraction}?',
    cases: [{ kind: 'whole', sign: '-' }, { kind: 'fraction' }],
  };

  test('a whole case is always an integer, whatever the numbers', () => {
    for (const top of [1, 5, 7, 11]) {
      const question = fillRationalTemplate(RATIONAL, { top, bottom: 3 }, 0);
      assert.equal(question.answer, 'Entero y racional');
    }
  });

  test('a fraction case is never an integer, whatever the numbers', () => {
    for (const top of [3, 6, 8, 12]) {
      const question = fillRationalTemplate(RATIONAL, { top, bottom: 3 }, 1);
      assert.equal(question.answer, 'Racional, pero no entero');
    }
  });

  test('the minus stays with the number and the feedback says same number', () => {
    const question = fillRationalTemplate(RATIONAL, { top: 4, bottom: 4 }, 0);
    assert.match(question.prompt, /^¿Qué es -<math>/);
    assert.match(question.solution, /-4 ÷ 4 = -1/);
    assert.match(question.solution, /el mismo número/);
  });
});

describe('set template', () => {
  const SET = {
    type: 'set',
    template: '¿En qué caja va {value}?',
    cases: [
      {
        kind: 'natural',
        ifRight: '¡Bien! {value} va en {box}.',
        solution: '{value} va en <b>{box}</b>.',
      },
      {
        kind: 'integer',
        ifRight: 'Bien.',
        solution: '{value} va en <b>{box}</b>.',
      },
      {
        kind: 'rational',
        ifRight: 'Bien.',
        solution: '{value} va en <b>{box}</b>.',
      },
    ],
  };

  test('a natural number goes in Naturales', () => {
    const question = fillSetTemplate(SET, 15, 0);
    assert.equal(question.prompt, '¿En qué caja va 15?');
    assert.equal(question.answer, 'Naturales');
    assert.equal(question.ifRight, '¡Bien! 15 va en Naturales.');
  });

  test('a negative integer goes in Enteros', () => {
    assert.equal(fillSetTemplate(SET, 15, 1).answer, 'Enteros');
    assert.equal(fillSetTemplate(SET, 15, 1).prompt, '¿En qué caja va -15?');
  });

  test('a negative decimal goes in Racionales', () => {
    const question = fillSetTemplate(SET, 15, 2);
    assert.equal(question.prompt, '¿En qué caja va -15.5?');
    assert.equal(question.answer, 'Racionales');
  });

  test('draws the empty boxes, and the number in its box once answered', () => {
    const question = fillSetTemplate(SET, 15, 1);
    assert.deepEqual(question.illustration, { name: 'nested-sets' });
    assert.deepEqual(question.answeredIllustration, {
      name: 'nested-sets',
      value: '-15',
      kind: 'integer',
    });
  });

  test('always offers the three boxes', () => {
    assert.deepEqual([...fillSetTemplate(SET, 15, 0).options].sort(), [
      'Enteros',
      'Naturales',
      'Racionales',
    ]);
  });
});

describe('an exercise with several templates', () => {
  const prompts = (practice) => practice.map((item) => item.question.prompt);
  const SIGN = {
    type: 'sign',
    template: 'Expresa {n} {phrase}.',
    cases: [{ phrase: 'bajo', sign: '-' }],
  };
  const PICK = {
    type: 'pick',
    template: 'Está en {value}.',
    cases: [
      { sign: '+', answer: 'A', other: 'B' },
      { sign: '-', answer: 'B', other: 'A' },
    ],
  };

  test('asks every case of every template, in order', () => {
    const practice = startPractice(
      [{ practiceTemplate: [SIGN, PICK] }],
      numbers(25, 15, 20),
    );
    assert.deepEqual(prompts(practice), [
      'Expresa 25 <span class="practice__key">bajo</span>.',
      'Está en +15.',
      'Está en -20.',
    ]);
  });

  test('a mistake comes back from the template it came from', () => {
    const practice = startPractice(
      [{ practiceTemplate: [SIGN, PICK] }],
      numbers(25, 15, 20),
    );
    const next = answerPractice(practice, 'nunca', numbers(30, 45));
    assert.match(next.at(-1).question.prompt, /Expresa 30/);
  });
});

describe('simplify template', () => {
  const SIMPLIFY = {
    type: 'simplify',
    cases: [
      {
        ask: 'factor',
        prompt:
          'Simplifica {fraction}. ¿Entre qué número se dividen el {top} y el {bottom}?',
        ifRight: '{top} ÷ {factor} = {smallTop}.',
        solution:
          '{top} ÷ {factor} = {smallTop}, por eso el número es <b>{factor}</b>.',
      },
      {
        ask: 'simple',
        prompt: 'Simplifica {fraction}. ¿Cuál es la fracción más simple?',
        ifRight: 'Así, {fraction} = {simple}.',
        solution: '{fraction} queda <b>{simple}</b>.',
      },
    ],
  };
  const SIX_FIFTEENTHS = { smallTop: 2, smallBottom: 5, factor: 3 };

  test('asks for the number that divides top and bottom', () => {
    const question = fillSimplifyTemplate(SIMPLIFY, SIX_FIFTEENTHS, 0);
    assert.match(
      question.prompt,
      /¿Entre qué número se dividen el 6 y el 15\?/,
    );
    assert.equal(question.answer, '3');
  });

  test('the wrong numbers do not divide both top and bottom', () => {
    const question = fillSimplifyTemplate(SIMPLIFY, SIX_FIFTEENTHS, 0);
    assert.equal(new Set(question.options).size, 3);
    for (const wrong of question.options.filter((o) => o !== '3')) {
      assert.ok(!(6 % Number(wrong) === 0 && 15 % Number(wrong) === 0), wrong);
    }
  });

  test('asks for the simplest fraction, with the unsimplified one as a wrong option', () => {
    const question = fillSimplifyTemplate(SIMPLIFY, SIX_FIFTEENTHS, 1);
    assert.equal(
      question.answer,
      '<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>',
    );
    assert.ok(
      question.options.includes(
        '<math><mfrac><mn>6</mn><mn>15</mn></mfrac></math>',
      ),
    );
  });
});

test('the simplify warm-up asks both questions, in order', () => {
  const practice = startPractice([{ warmUp: SIMPLIFY_FRACTION }], () => ({
    smallTop: 1,
    smallBottom: 2,
    factor: 2,
  }));
  assert.equal(practice.length, 2);
  assert.equal(practice[0].question.answer, '2');
});

test('the second exercise of class 5 starts with the simplify review', () => {
  const exercise = CLASSES[4].exercises.find((e) => e.number === 10);
  assert.equal(exercise.warmUp, SIMPLIFY_FRACTION);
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

describe('arrow template', () => {
  const ARROW = {
    type: 'arrow',
    template: '¿Qué número marca la flecha?',
    cases: [
      {
        sign: '-',
        ifRight: 'Bien, {value}.',
        solution: 'Está a {places}: marca {value}.',
      },
      {
        sign: '+',
        ifRight: 'Bien, {value}.',
        solution: 'Está a {places}: marca {value}.',
      },
    ],
  };

  test('puts the arrow on the number of the answer', () => {
    const question = fillArrowTemplate(ARROW, 2, 0);
    assert.equal(question.answer, '-2');
    assert.deepEqual(question.illustration, {
      name: 'number-line-arrows',
      from: -5,
      to: 5,
      arrows: [{ at: -2 }],
    });
    assert.equal(question.solution, 'Está a 2 lugares: marca -2.');
  });

  test('says "1 lugar" for one place', () => {
    assert.equal(
      fillArrowTemplate(ARROW, 1, 1).solution,
      'Está a 1 lugar: marca +1.',
    );
  });

  test('the wrong options are the opposite sign and the neighbor', () => {
    assert.deepEqual([...fillArrowTemplate(ARROW, 4, 0).options].sort(), [
      '+4',
      '-3',
      '-4',
    ]);
    assert.deepEqual([...fillArrowTemplate(ARROW, 1, 1).options].sort(), [
      '+1',
      '+2',
      '-1',
    ]);
  });
});

describe('number line questions (ADR 0064)', () => {
  const question = { prompt: 'p', input: 'number-line', answer: -1.5 };
  const exercise = { practice: [question] };

  test('are asked although they have no options', () => {
    assert.equal(hasPractice(exercise), true);
    assert.equal(startPractice([exercise], sampleNumbers).length, 1);
  });

  test('are checked with the number of the point', () => {
    const practice = startPractice([exercise], sampleNumbers);
    assert.deepEqual(answerPractice(practice, -1.5, sampleNumbers), []);
    assert.equal(answerPractice(practice, 1.5, sampleNumbers)[0].isRetry, true);
  });
});

describe('point template', () => {
  const template = CLASSES.flatMap(({ exercises }) => exercises).find(
    ({ number }) => number === 13,
  ).practiceTemplate;

  test('asks for a positive and a negative number', () => {
    const positive = fillTemplate(template, 3, 0);
    assert.equal(positive.prompt, 'Mueve el punto hasta +1.5.');
    assert.equal(positive.answer, 1.5);
    assert.equal(fillTemplate(template, 4, 1).answer, -2);
  });

  test('says where the number is', () => {
    const where = (halves, caseIndex) =>
      fillTemplate(template, halves, caseIndex).ifRight;
    assert.equal(where(3, 0), '¡Correcto! +1.5 está a la mitad entre +1 y +2.');
    assert.equal(where(3, 1), '¡Correcto! -1.5 está a la mitad entre -2 y -1.');
    assert.equal(where(1, 1), '¡Correcto! -0.5 está a la mitad entre -1 y 0.');
    assert.equal(where(2, 0), '¡Correcto! +1 está a 1 unidad del 0.');
    assert.equal(where(6, 1), '¡Correcto! -3 está a 3 unidades del 0.');
  });

  test('the point can reach every number the app picks', () => {
    for (let halves = 1; halves <= 6; halves += 1) {
      for (const caseIndex of [0, 1]) {
        const { answer, illustration } = fillTemplate(
          template,
          halves,
          caseIndex,
        );
        const line = /** @type {any} */ (illustration);
        assert.equal(movePoint(answer, 0, line), answer);
      }
    }
  });
});
