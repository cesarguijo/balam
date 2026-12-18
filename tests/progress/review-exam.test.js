import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_TOPICS,
  examNumbers,
  examScore,
  reviewScore,
  examValues,
  producedQuestion,
} from '../../public/progress/js/review-exam.js';
import { isOnLine } from '../../public/progress/js/geometry.js';
import { askedEnds } from '../../public/progress/js/mediatrix.js';
import {
  answerPractice,
  fillExamTemplate,
  startPractice,
} from '../../public/progress/js/practice.js';
import { CLASSES as UNIT_1 } from '../../public/js/lessons/grade-7/unit-1-exercises.js';
import { CLASSES as UNIT_2 } from '../../public/js/lessons/grade-7/unit-2-exercises.js';
import { CLASSES as UNIT_3 } from '../../public/js/lessons/grade-7/unit-3-exercises.js';
import { CLASSES as UNIT_4 } from '../../public/js/lessons/grade-7/unit-4-exercises.js';
import { CLASSES as UNIT_5 } from '../../public/js/lessons/grade-7/unit-5-exercises.js';
import { CLASSES_7 } from '../../public/js/lessons/grade-7/index.js';

const CLASSES = [...UNIT_1, ...UNIT_2, ...UNIT_3, ...UNIT_4];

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
      ['g7-c074', 0],
    ],
  );
  assert.deepEqual(
    CLASSES.map(
      ({ introPractice }) => introPractice.practiceTemplate.cases.length,
    ),
    [4, 11, 4, 9, 5, 8, 10],
  );
});

test('review exam: every topic has different options', () => {
  // Three, except the two groups of points of unit 4
  const count = (topic) => (topic === 'groupInLine' ? 2 : 3);
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    for (const topic of EXAM_TOPICS) {
      const options = examValues(topic, numbers).options.map(plain);
      assert.equal(new Set(options).size, count(topic), `${topic}: ${options}`);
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

test('review exam: unit 4, the whole segment from its half', () => {
  // O is the midpoint of PQ and PO = 6: PQ = 12, not 6 and not 3
  const numbers = { ...examNumbers(seeded(1)), half: 6 };
  const { values, options } = examValues('wholeFromHalf', numbers);
  assert.equal(values.half, 6);
  assert.deepEqual(options.map(plain), ['12 cm', '6 cm', '3 cm']);
});

test('review exam: unit 4, the half is always an even number', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const { half } = examNumbers(seeded(seed));
    assert.ok(half % 2 === 0 && half >= 4 && half <= 18, `half = ${half}`);
  }
});

test('review exam: unit 4, the missing part of a segment', () => {
  // B is between A and C, AB = 5 and AC = 12: BC = 7, not 17 and not 12
  const numbers = { ...examNumbers(seeded(1)), parts: [5, 12] };
  const { values, options } = examValues('missingPart', numbers);
  assert.deepEqual([values.part, values.whole], [5, 12]);
  assert.deepEqual(options.map(plain), ['7 cm', '17 cm', '12 cm']);
});

test('review exam: unit 4, the part is shorter than the whole', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const [part, whole] = examNumbers(seeded(seed)).parts;
    assert.ok(part >= 3 && whole - part >= 3, `${part}, ${whole}`);
  }
});

test('review exam: unit 4, which figure has no end and which has a midpoint', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    endless: ['P', 'Q'],
    withMiddle: ['R', 'S'],
  };
  const endless = examValues('endlessFigure', numbers);
  assert.deepEqual(endless.options.map(plain), [
    'Recta PQ',
    'Rayo PQ',
    'Segmento PQ',
  ]);
  const middle = examValues('figureWithMiddle', numbers);
  assert.deepEqual(middle.options.map(plain), [
    'Segmento RS',
    'Recta RS',
    'Rayo RS',
  ]);
});

test('review exam: unit 4, each figure is named with two different letters', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const { endless, withMiddle } = examNumbers(seeded(seed));
    for (const [first, second] of [endless, withMiddle]) {
      assert.match(first + second, /^[A-Z]{2}$/);
      assert.notEqual(first, second);
    }
  }
});

test('review exam: unit 4, lines through pairs of four points', () => {
  const numbers = examNumbers(seeded(1));
  const { options, illustration } = examValues('pairsCount', numbers);
  // 6 pairs; the mistakes: one per point (4), and AB and BA as two (12)
  assert.deepEqual(options.map(plain), ['6 rectas', '4 rectas', '12 rectas']);
  assert.equal(illustration.name, 'loose-points');
  assert.deepEqual(
    illustration.points.map(([name]) => name),
    ['A', 'B', 'C', 'D'],
  );
});

test('review exam: unit 4, the points fit in the drawing', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const { points } = examValues(
      'pairsCount',
      examNumbers(seeded(seed)),
    ).illustration;
    for (const [, x, y] of points) {
      assert.ok(x >= 10 && x <= 230, `x = ${x}`);
      assert.ok(y >= 20 && y <= 110, `y = ${y}`);
    }
  }
});

test('review exam: unit 4, lines through four points in one line', () => {
  const { options, illustration } = examValues(
    'lineCount',
    examNumbers(seeded(1)),
  );
  // One line; the mistakes: one per point (4), and one per pair (6)
  assert.deepEqual(options.map(plain), ['1 recta', '4 rectas', '6 rectas']);
  assert.equal(illustration.name, 'loose-points');
  assert.equal(illustration.points.length, 4);
});

test('review exam: unit 4, the segment that measures the same as AB', () => {
  // AB is 4 across. EF (slot 1) is the one that is 4 up: it is moved and turned
  const numbers = {
    ...examNumbers(seeded(1)),
    sameLength: {
      reference: { dx: 4, dy: 0 },
      options: [
        { dx: 5, dy: 0 },
        { dx: 0, dy: 4 },
        { dx: 0, dy: 3 },
      ],
      correct: 1,
    },
  };
  const { options, illustration } = examValues('sameLength', numbers);
  assert.deepEqual(options, ['EF', 'CD', 'GH']);
  assert.equal(illustration.name, 'grid-segments');
  assert.deepEqual(
    illustration.segments.map(({ name }) => name),
    ['AB', 'CD', 'EF', 'GH'],
  );
});

test('review exam: unit 4, the right segment always measures like AB', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const { reference, options, correct } = numbers.sameLength;
    const size = ({ dx, dy }) => Math.hypot(dx, dy);
    options.forEach((option, place) => {
      assert.equal(size(option) === size(reference), place === correct);
    });
  }
});

test('review exam: unit 4, name the figure of a ray on the board', () => {
  const numbers = examNumbers(seeded(1));
  const [first, second] = numbers.rays.rayName.ends;
  const { options, boardFigure } = examValues('rayFigure', numbers);
  // The mistakes: a segment (it would have an end) and a line
  assert.deepEqual(options.map(plain), [
    `Rayo ${first}${second}`,
    `Segmento ${first}${second}`,
    `Recta ${first}${second}`,
  ]);
  assert.deepEqual(
    boardFigure.points.map(({ name }) => name),
    [first, second],
  );
  assert.deepEqual(boardFigure.ray, [0, 1]);
});

test('review exam: a question can bring a board to look at', () => {
  const template = {
    type: 'exam',
    cases: [
      {
        topic: 'rayFigure',
        classId: 'g7-c071',
        name: 'Rayo',
        prompt: 'p',
        ask: 'a',
        ifRight: 'r',
        ifWrong: 'w',
      },
    ],
  };
  const numbers = examNumbers(seeded(2));
  const question = fillExamTemplate(template, numbers, 0);
  assert.deepEqual(
    question.boardFigure,
    examValues('rayFigure', numbers).boardFigure,
  );
  assert.equal(question.illustration, undefined);
});

test('review exam: a question with no board has none', () => {
  const template = {
    type: 'exam',
    cases: [
      {
        topic: 'missingPart',
        classId: 'g7-c070',
        name: 'Longitud',
        prompt: 'p',
        ask: 'a',
        ifRight: 'r',
        ifWrong: 'w',
      },
    ],
  };
  const question = fillExamTemplate(template, examNumbers(seeded(2)), 0);
  assert.equal(question.boardFigure, undefined);
});

test('review exam: unit 4, the shortest of three ways is the segment', () => {
  const numbers = examNumbers(seeded(1));
  const [first, second] = numbers.rays.shortest.ends;
  const { options, optionKinds, boardFigure } = examValues(
    'shortestWay',
    numbers,
  );
  // The mistake: the broken way only «looks» short
  assert.deepEqual(options.map(plain), [
    `El segmento ${first}${second}`,
    'El camino de arriba',
    'El camino de abajo',
  ]);
  assert.deepEqual(optionKinds, ['segment', 'above', 'below']);
  const lengths = boardFigure.paths.map(({ label }) => parseInt(label, 10));
  assert.equal(lengths[0], Math.min(...lengths));
  assert.equal(new Set(lengths).size, 3);
});

test('review exam: each way keeps its colour when the options turn', () => {
  const template = {
    type: 'exam',
    cases: [
      {
        topic: 'shortestWay',
        classId: 'g7-c071',
        name: 'Distancia',
        prompt: 'p',
        ask: 'a',
        ifRight: 'r',
        ifWrong: 'w',
      },
    ],
  };
  for (let seed = 1; seed <= 30; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const question = fillExamTemplate(template, numbers, 0);
    const kindOfAnswer =
      question.optionKinds[question.options.indexOf(question.answer)];
    assert.equal(kindOfAnswer, 'segment', `seed ${seed}`);
    assert.equal(question.optionKinds.length, question.options.length);
  }
});

test('review exam: unit 4, which group of three is in line', () => {
  const numbers = {
    ...examNumbers(seeded(1)),
    sixPoints: {
      points: [{ name: 'P', x: 1, y: 1 }],
      trios: [
        ['P', 'Q', 'R'],
        ['S', 'T', 'U'],
      ],
      collinear: 1,
      line: [
        { x: 1, y: 1 },
        { x: 2, y: 3 },
      ],
    },
  };
  const { options, boardFigure } = examValues('groupInLine', numbers);
  // The right group first; the other one is the mistake
  assert.deepEqual(options.map(plain), ['S, T y U', 'P, Q y R']);
  assert.deepEqual(boardFigure.points, numbers.sixPoints.points);
  assert.deepEqual(boardFigure.check, numbers.sixPoints.line);
});

test('review exam: unit 4, the first option is the group that is in line', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const groups = numbers.sixPoints;
    const { options } = examValues('groupInLine', numbers);
    const names = plain(options[0]).split(/, | y /);
    const [a, b] = groups.line;
    const inLine = groups.points
      .filter(({ name }) => names.includes(name))
      .every((point) => isOnLine(a, b, point));
    assert.ok(inLine, `seed ${seed}: ${options[0]}`);
  }
});

test('review exam: unit 4 asks the ten topics of the plan, one each', () => {
  const [exam] = UNIT_4;
  const topics = exam.introPractice.practiceTemplate.cases.map(
    ({ topic }) => topic,
  );
  assert.deepEqual(topics, [
    'rayFigure',
    'endlessFigure',
    'figureWithMiddle',
    'shortestWay',
    'missingPart',
    'sameLength',
    'wholeFromHalf',
    'lineCount',
    'pairsCount',
    'groupInLine',
  ]);
});

test('review exam: unit 4 sends each mistake to a class of the unit', () => {
  const [exam] = UNIT_4;
  for (const { classId, name } of exam.introPractice.practiceTemplate.cases) {
    const reviewed = CLASSES_7.find(({ id }) => id === classId);
    assert.ok(reviewed, classId);
    assert.equal(name, reviewed.shortName);
  }
});

test('review exam: unit 4 is in the lessons, after class 73', () => {
  const ids = CLASSES_7.map(({ id }) => id);
  assert.equal(ids.indexOf('g7-c074'), ids.indexOf('g7-c073') + 1);
});

test('review exam: unit 4 questions say their numbers', () => {
  const [exam] = UNIT_4;
  const questions = startExam(exam, 7).map(({ question }) => question);
  const text = (index) =>
    plain(`${questions[index].prompt} ${questions[index].ask}`);
  assert.match(text(4), /AB = \d+ cm/);
  assert.match(text(4), /AC = \d+ cm/);
  assert.match(text(6), /PO = \d+ cm/);
});

test('review exam: unit 5 draws an angle that is not in the book task', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const question = producedQuestion('drawAngle', examNumbers(seeded(seed)));
    const { degrees } = question.values;
    assert.equal(question.kind, 'draw');
    assert.ok(![55, 135, 170].includes(degrees), `${degrees}`);
    assert.equal(question.check(degrees), 'right');
    assert.equal(
      question.check(180 - degrees),
      degrees === 90 ? 'right' : 'wrong-scale',
    );
  }
});

test('review exam: unit 5 asks the complement and catches 180', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const question = producedQuestion('complement', examNumbers(seeded(seed)));
    const { degrees } = question.values;
    assert.equal(question.kind, 'number');
    assert.equal(question.check(90 - degrees), 'right');
    assert.equal(question.check(180 - degrees), 'used-180');
  }
});

test('review exam: unit 5 asks the supplement and catches 90', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const question = producedQuestion('supplement', examNumbers(seeded(seed)));
    const { degrees } = question.values;
    assert.ok(degrees < 90, `${degrees}`);
    assert.equal(question.check(180 - degrees), 'right');
    assert.equal(question.check(90 - degrees), 'used-90');
    assert.equal(question.check(1), 'wrong');
  }
});

test('review exam: unit 5 asks the vertical angle and catches 180 minus', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const question = producedQuestion('verticalAngle', numbers);
    const { first } = question.values;
    assert.equal(question.check(first), 'right');
    assert.equal(question.check(180 - first), 'added-to-180');
  }
});

test('review exam: unit 5 completes the straight angle', () => {
  for (let seed = 1; seed <= 500; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const question = producedQuestion('straightAngle', numbers);
    const { first, second } = question.values;
    assert.equal(question.check(180 - first - second), 'right');
    // The typical slip: forgetting one of the two angles
    assert.equal(question.check(180 - first), 'wrong');
  }
});

test('review exam: unit 5 builds five one-try questions with no blanks', () => {
  const [exam] = UNIT_5;
  for (let seed = 1; seed <= 100; seed += 1) {
    const questions = startExam(exam, seed).map(({ question }) => question);
    assert.equal(questions.length, 5);
    for (const question of questions) {
      assert.ok(question.isExam);
      assert.equal(question.input, 'steps');
      assert.ok(question.guidedSteps.oneTry);
      assert.doesNotMatch(JSON.stringify(question), /\{[a-zA-Z]+\}/);
    }
  }
});

test('review exam: unit 5 is in the lessons and reviews real classes', () => {
  const [exam] = UNIT_5;
  assert.ok(CLASSES_7.some(({ id }) => id === exam.id));
  for (const { classId, name } of exam.introPractice.practiceTemplate.cases) {
    assert.equal(
      name,
      CLASSES_7.find(({ id }) => id === classId).shortName,
      classId,
    );
  }
});

test('review exam: unit 5 asks the perpendicular bisector of one side (construct)', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const numbers = examNumbers(seeded(seed));
    const question = producedQuestion('mediatrix', numbers);
    const { letters, top } = numbers.mediatrix;
    const [left, right] = askedEnds(top);
    const vertex = [0, 1, 2].find((place) => place !== left && place !== right);
    assert.equal(question.kind, 'construct');
    assert.equal(question.values.first, letters[left]);
    assert.equal(question.values.second, letters[right]);
    assert.equal(
      question.check({ ends: [left, right], openings: [70, 70] }),
      'right',
    );
    // The arcs of one end and the other with different openings
    assert.equal(
      question.check({ ends: [left, right], openings: [70, 40] }),
      'wrong-opening',
    );
    // The vertex above is one of the two ends: the side is not the asked one
    assert.equal(
      question.check({ ends: [vertex, left], openings: [70, 70] }),
      'wrong-side',
    );
  }
});

test('review exam: unit 5 asks the bisector of an angle (construct)', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const question = producedQuestion('bisectAngle', examNumbers(seeded(seed)));
    const { degrees } = question.values;
    assert.equal(question.kind, 'construct');
    assert.ok(degrees >= 40 && degrees <= 160, `${degrees}`);
    // The vertex at the origin; the two sides leave it half the angle each way
    const half = (degrees * Math.PI) / 360;
    const drawn = {
      vertex: { x: 0, y: 0 },
      sides: [
        { x: 100 * Math.cos(half), y: 100 * Math.sin(half) },
        { x: 100 * Math.cos(half), y: -100 * Math.sin(half) },
      ],
      opening: 60,
      through: { x: 100, y: 0 },
    };
    assert.equal(question.check(drawn), 'right');
    // A ray straight up is not the bisector
    assert.equal(question.check({ ...drawn, through: { x: 0, y: 100 } }), 'wrong');
    assert.equal(question.check(undefined), 'wrong');
  }
});

test('review exam: unit 5 asks the distance from a point to a line (construct)', () => {
  for (let seed = 1; seed <= 200; seed += 1) {
    const question = producedQuestion('distance', examNumbers(seeded(seed)));
    assert.equal(question.kind, 'construct');
    // P above a vertical line through it: the perpendicular from P is that line
    const drawn = {
      point: { x: 50, y: 40 },
      through: [
        { x: 50, y: 0 },
        { x: 50, y: 100 },
      ],
      openings: [60, 60],
      tapped: 'foot',
    };
    assert.equal(question.check(drawn), 'right');
    // The segment to the line, but to A or B and not to the foot: oblique
    assert.equal(question.check({ ...drawn, tapped: 'cut' }), 'oblique');
    assert.equal(question.check({ ...drawn, openings: [60, 30] }), 'wrong-opening');
    // A line that does not pass through P
    assert.equal(
      question.check({ ...drawn, through: [{ x: 0, y: 0 }, { x: 0, y: 100 }] }),
      'wrong',
    );
    assert.equal(question.check(undefined), 'wrong');
  }
});
