import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as polynomials from '../../public/progress/js/polynomials.js';
import {
  anotherExample,
  answerPractice,
  fillTemplate,
  startPractice,
} from '../../public/progress/js/practice.js';
import * as sums from '../../public/progress/js/polynomial-sums.js';
import * as products from '../../public/progress/js/polynomial-products.js';
import * as divisions from '../../public/progress/js/polynomial-divisions.js';
import * as combinations from '../../public/progress/js/polynomial-combinations.js';
import * as fractions from '../../public/progress/js/polynomial-fractions.js';
import { loadClasses } from '../../public/js/lessons/load-lessons.js';
import { LESSONS_8 } from '../../public/js/lessons/grade-8/index.js';

test('monomialDegree adds the exponents; a number alone has degree 0', () => {
  assert.equal(polynomials.monomialDegree({ x: 2 }), 2);
  assert.equal(polynomials.monomialDegree({ a: 1, b: 2 }), 3);
  assert.equal(polynomials.monomialDegree({}), 0);
});

test('polynomialDegree is the highest degree of its terms, not their sum', () => {
  assert.equal(polynomials.polynomialDegree([{ x: 2 }, { x: 1 }, {}]), 2);
  assert.equal(polynomials.polynomialDegree([{ a: 1 }, { a: 1, b: 2 }]), 3);
});

test('termCountName names a polynomial by how many terms it has', () => {
  assert.deepEqual([1, 2, 3, 4].map(polynomials.termCountName), [
    'monomial',
    'binomial',
    'trinomial',
    'polynomial',
  ]);
});

const numbers = { k: 6, letter: 'a', b: 4, c: 7, e: 3, p: 2 };
const all = {
  bonus: 120,
  pays: [250, 340],
  expense: 80,
  polynomials: numbers,
  polynomialProducts: products.polynomialProductNumbers((min) => min),
  polynomialDivisions: divisions.polynomialDivisionNumbers((min) => min),
  polynomialCombinations: combinations.polynomialCombinationNumbers(
    (min) => min,
  ),
  polynomialFractions: fractions.polynomialFractionNumbers((min) => min),
  polynomialSums: {
    a: 8,
    b: 5,
    c: 3,
    d: 2,
    like: sums.likeTermsProblems((min) => min),
    typed: { a: 7, b: 5, c: 3, d: 2, one: 'a', two: 'b' },
  },
};
// An exercise with no practice yet only has its homework
const exercises = LESSONS_8[0].classes
  .flatMap((lesson) => lesson.exercises)
  .filter((exercise) => exercise.practiceTemplate);
/** An exercise may have several practices (`part`): one template each. */
const templates = ({ practiceTemplate }) => [practiceTemplate].flat();
const askTemplate = (template) =>
  template.cases.map((_, index) => fillTemplate(template, all, index));
const ask = (exercise) => templates(exercise).flatMap(askTemplate);

test('grade 8 practice: the right answer of every question', () => {
  assert.deepEqual(
    exercises.map((exercise) =>
      ask(exercise).map(({ answer }) =>
        answer.replace(/<\/?i>/g, '').replaceAll('\u00a0', ' '),
      ),
    ),
    [
      ['read', 'binomio', 'monomio', '6x², −4x, 7', 'trinomio', 'binomio'],
      ['read', 'right', 'right', 'right', 'right'],
      ['read', '3', '3', '3', '1'],
      ['read', 'right', 'right'],
      ['read', 'right', 'right'],
      ['read', 'right', 'right', 'right'],
      ['read', 'right', 'right', 'right'],
      ['read', 'right', 'right', 'read', 'right', 'right', 'right'],
      // Exercise 1.9: divided by a number
      ['read', 'right', 'right', 'read', 'right', 'right', 'right'],
      // Exercise 1.10: two products, then reduce
      ['read', 'right', 'right', 'right', 'right', 'right'],
      // Exercise 1.11: polynomials over numbers
      // two practices: the pieces, then all together
      [
        ...['read', 'right', 'right', 'right'],
        ...['read', 'right', 'right', 'right', 'right'],
      ],
    ],
  );
});

test('grade 8 practice: three different options and no blank left', () => {
  for (const question of exercises.flatMap(ask)) {
    if (['read', 'steps'].includes(question.input)) continue;
    assert.equal(new Set(question.options).size, 3);
    assert.ok(question.options.includes(question.answer));
    assert.doesNotMatch(
      JSON.stringify(question),
      /\{[a-zA-Z]+\d?\}|undefined|NaN/,
    );
  }
});

test('grade 8 practice: an expression never breaks in two lines', () => {
  const { terms1, terms4, poly1 } = polynomials.polynomialValues(numbers);
  for (const text of [terms1, poly1]) assert.doesNotMatch(String(text), / /);
  assert.doesNotMatch(String(terms4).replace(/<math>.*<\/math>/, ''), / /);
});

// ADR 0174: teach first, then ask with less help each time
test('grade 8 practice: each exercise teaches before it asks', () => {
  // Each practice of an exercise starts with its own worked example
  for (const [first, ...rest] of exercises
    .flatMap(templates)
    .map(askTemplate)) {
    assert.equal(first.input, 'read');
    assert.equal(rest.at(-1).illustration, '');
  }
});

test('grade 8 practice: no hint before answering', () => {
  for (const question of exercises.flatMap(ask)) {
    assert.equal(question.hint, undefined);
  }
});

test('grade 8 practice: "Continuar" leaves the step that teaches', () => {
  const practice = startPractice([exercises[0]], () => all);
  assert.equal(answerPractice(practice, 'read', () => all).length, 5);
});

test('grade 8 practice: every letter is curved, so x never looks like ×', () => {
  const seen = JSON.stringify(exercises.flatMap(ask)).replace(
    /<i>[a-z]+<\/i>|<math>.*?<\/math>|"name":"[\w-]+"/g,
    '',
  );
  assert.doesNotMatch(seen, /\d(x|y|ab|a|b|m)(?![a-z])/);
});

test('grade 8 practice: any numbers give three different options', () => {
  for (const pick of [(min) => min, (min, max) => max]) {
    const values = {
      ...all,
      polynomialSums: sums.polynomialSumNumbers(pick),
      polynomialProducts: products.polynomialProductNumbers(pick),
      polynomialDivisions: divisions.polynomialDivisionNumbers(pick),
      polynomialCombinations: combinations.polynomialCombinationNumbers(pick),
      polynomialFractions: fractions.polynomialFractionNumbers(pick),
    };
    for (const practiceTemplate of exercises.slice(3).flatMap(templates))
      for (const [index] of practiceTemplate.cases.entries()) {
        const question = fillTemplate(practiceTemplate, values, index);
        if (['read', 'steps'].includes(question.input)) continue;
        assert.equal(new Set(question.options).size, 3, question.prompt);
      }
  }
});

test('grade 8 practice: no sum breaks in two lines', () => {
  const seen = JSON.stringify(exercises.slice(3).flatMap(ask));
  assert.doesNotMatch(seen, /(<\/i>|\d\)?) [+−=] (\d|<i>|[(−])/);
});

// Both grades fill their blanks from one list, so a shared name would win
test('grade 8 blanks never replace the ones of a 7th grade practice', async () => {
  const names = Object.keys({
    ...polynomials.polynomialValues(numbers),
    ...sums.polynomialSumValues(all.polynomialSums),
    ...products.polynomialProductValues(all.polynomialProducts),
    ...divisions.polynomialDivisionValues(all.polynomialDivisions),
    ...combinations.polynomialCombinationValues(all.polynomialCombinations),
    ...fractions.polynomialFractionValues(all.polynomialFractions),
  });
  const templates = JSON.stringify(await loadClasses([7]));
  assert.deepEqual(
    names.filter((name) => templates.includes(`{${name}}`)),
    [],
  );
});

test('grade 8 notebook: every letter of an expression is curved', () => {
  const lines = JSON.stringify(
    exercises.slice(3).map((one) => one.notebookExample),
  );
  for (const [, math] of lines.matchAll(/practice__math[^>]*>(.*?)<\/span>/g))
    // A fraction is MathML: its tags are not letters, and a letter in it is
    // an <mi class="letter">, curved and coloured like <i>
    assert.doesNotMatch(
      math.replace(
        /<i>[a-z]+<\/i>|<mi class=\\"letter\\">[a-z]<\/mi>|<\/?m[a-z]*>/g,
        '',
      ),
      /[a-z]/,
      math,
    );
});

test('grade 8 practice 1.4: group and write, then only write', () => {
  const [group, alone] = ask(exercises[3]).slice(-2);
  const names = ({ guidedSteps }) => guidedSteps.steps.map(({ step }) => step);
  assert.deepEqual(names(group), ['group', 'write']);
  assert.deepEqual(names(alone), ['write']);
  assert.doesNotMatch(JSON.stringify([group, alone]), /\{[a-zA-Z]+\d?\}/);
});

test('grade 8 practice 1.5: remove parentheses, group and write', () => {
  const [steps, alone] = ask(exercises[4]).slice(-2);
  const names = ({ guidedSteps }) => guidedSteps.steps.map(({ step }) => step);
  assert.deepEqual(names(steps), ['open', 'group', 'write']);
  assert.deepEqual(names(alone), ['write']);
  assert.doesNotMatch(
    JSON.stringify([steps, alone]),
    /\{[a-zA-Z]+\d?\}|undefined/,
  );
});

// The fixed numbers above would hide a name that the generator gets wrong
test('grade 8 practice: the generated numbers leave nothing undefined', () => {
  for (const pick of [(min) => min, (min, max) => max]) {
    const values = {
      ...all,
      polynomials: polynomials.polynomialNumbers(pick),
      polynomialSums: sums.polynomialSumNumbers(pick),
      polynomialProducts: products.polynomialProductNumbers(pick),
      polynomialDivisions: divisions.polynomialDivisionNumbers(pick),
      polynomialCombinations: combinations.polynomialCombinationNumbers(pick),
      polynomialFractions: fractions.polynomialFractionNumbers(pick),
    };
    for (const practiceTemplate of exercises.flatMap(templates))
      for (const [index] of practiceTemplate.cases.entries()) {
        const question = fillTemplate(practiceTemplate, values, index);
        assert.doesNotMatch(JSON.stringify(question), /undefined|NaN/);
      }
  }
});

test('anotherExample: the same step with other numbers', () => {
  const practice = startPractice([exercises[0]], () => all);
  const other = { ...all, polynomials: { ...numbers, letter: 'm' } };
  const changed = anotherExample(practice, () => other);
  assert.equal(changed.length, practice.length);
  assert.equal(changed[0].question.input, 'read');
  assert.notDeepEqual(
    changed[0].question.illustration,
    practice[0].question.illustration,
  );
});
