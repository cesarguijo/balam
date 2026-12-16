import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fillMidpointChoiceTemplate } from '../../public/progress/js/practice.js';
import { CLASSES } from '../../public/js/lessons/grade-7/unit-4-lesson-2.js';

const template = CLASSES[1].exercises[1].practiceTemplate;

// B  1  C    ?    D  1  E    5    F       (BF = 12, D is the midpoint)
const example = {
  letters: ['B', 'C', 'D', 'E', 'F'],
  at: [0, 1, 6, 7, 12],
  middle: 2,
  hidden: 1,
  checked: 3,
};

/** The screen of a case, by the steps it has, e.g. 'half' or 'check'. */
function screen(name, numbers = example) {
  const index = template.cases.findIndex(
    (one) => (one.steps ?? [one.step]).join() === name,
  );
  assert.ok(index >= 0, `no case ${name}`);
  return fillMidpointChoiceTemplate(template, numbers, index);
}

const places = [
  ['B', 0],
  ['C', 1],
  ['D', 6],
  ['E', 7],
  ['F', 12],
];

test('five screens: three steps alone, «is it?» and the whole problem', () => {
  const names = template.cases.map((one) => (one.steps ?? [one.step]).join());
  assert.deepEqual(names, [
    'half',
    'side-sum,side',
    'other',
    'check',
    'point,half,side,other,reason',
  ]);
});

test('half: a box for BF ÷ 2, under the figure with «?» and the whole', () => {
  const { guidedSteps } = screen('half');
  assert.deepEqual(guidedSteps.illustration, {
    name: 'segment-parts',
    places,
    hidden: 1,
    whole: true,
  });
  const [half] = guidedSteps.steps;
  assert.equal(half.input, 'number');
  assert.deepEqual(half.line.equation, ['BF', '÷', 2, '=', 'result']);
  assert.equal(guidedSteps.isWhole, false);
});

test('side: build DF with its parts, then its number', () => {
  const [sum, side] = screen('side-sum,side').guidedSteps.steps;
  assert.equal(sum.input, 'tiles');
  assert.deepEqual(sum.keys, [
    ['DF', 'DE', 'EF'],
    ['+', '='],
  ]);
  assert.deepEqual(side.line.equation, ['DF', '=', 'result']);
});

test('other: BD = BF − DF, with DF already on the figure', () => {
  const { guidedSteps } = screen('other');
  assert.deepEqual(guidedSteps.illustration.braces, [[2, 4]]);
  assert.deepEqual(guidedSteps.steps[0].line.written, [
    'BD',
    '=',
    'BF',
    '−',
    'DF',
  ]);
});

test('check: E is 1 away, so the halves are not equal', () => {
  const question = screen('check');
  assert.equal(question.answer, question.options[2]);
  assert.deepEqual(question.illustration.braces, [
    [0, 3],
    [3, 4],
  ]);
  assert.equal(question.changesOnMistake, true);
});

test('check: asked about the midpoint, it needs both things', () => {
  const question = screen('check', { ...example, checked: 2 });
  assert.equal(question.answer, question.options[0]);
  assert.match(question.answer, /BD\u00a0=\u00a0DF/);
});

test('whole: the point and why are the answer, kept at level 3', () => {
  const { guidedSteps } = screen('point,half,side,other,reason');
  const answer = guidedSteps.steps.filter((step) => step.isAnswer);
  assert.deepEqual(
    answer.map((step) => step.step),
    ['point', 'reason'],
  );
  assert.equal(guidedSteps.isWhole, true);
  assert.deepEqual(
    guidedSteps.steps[0].options.map((option) => option.key),
    ['C', 'D', 'E'],
  );
});

test('whole: each wrong point says why', () => {
  const [point] = screen('point,half,side,other,reason').guidedSteps.steps;
  // E: from F, EF = 5, not 6; C: CD has no number in between
  assert.match(point.ifMistake.E, /EF\u00a0=\u00a05/);
  assert.match(point.ifMistake.C, /CD/);
});

test('right: the green card has the same tick mark on both halves', () => {
  const question = screen('half');
  assert.equal(question.answeredIllustration.halved, 2);
});

test('every text is filled and its expressions never break', () => {
  for (let index = 0; index < template.cases.length; index += 1) {
    const question = fillMidpointChoiceTemplate(template, example, index);
    const texts = JSON.stringify(question);
    assert.doesNotMatch(texts, /[{}]\w/, `case ${index}`);
    assert.doesNotMatch(texts, /\w [=+−÷] \w/, `case ${index}`);
  }
});
