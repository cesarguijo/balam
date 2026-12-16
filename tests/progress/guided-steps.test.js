import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  currentLevel,
  goalReached,
  isDrag,
  nextLevel,
  numbersLeft,
  piecesLeft,
  placeLabel,
  writeLabel,
  solutionOpen,
  solvedAlone,
  stepResult,
  stepsForLevel,
} from '../../public/progress/js/guided-steps.js';

test('a step right on the first try is alone', () => {
  assert.equal(stepResult({ attempts: 1, shown: false }), 'alone');
});

test('a step right after the error feedback is fixed', () => {
  assert.equal(stepResult({ attempts: 2, shown: false }), 'fixed');
});

test('a step whose solution was shown is shown', () => {
  assert.equal(stepResult({ attempts: 3, shown: true }), 'shown');
});

test('a problem with every step alone is solved alone', () => {
  const results = ['alone', 'alone', 'alone', 'alone', 'alone'];
  assert.equal(solvedAlone(results), true);
});

test('one hinted step means the problem was not solved alone', () => {
  const results = ['alone', 'alone', 'hinted', 'alone', 'alone'];
  assert.equal(solvedAlone(results), false);
});

test('fixing a slip after the feedback still counts as solved alone', () => {
  const results = ['alone', 'fixed', 'alone', 'alone', 'alone'];
  assert.equal(solvedAlone(results), true);
});

test('a problem solved alone moves up one level', () => {
  const results = ['alone', 'alone', 'alone', 'alone', 'alone'];
  assert.equal(nextLevel(1, results), 2);
});

test('a problem with hints but no solution shown keeps the level', () => {
  const results = ['alone', 'hinted', 'alone', 'alone', 'alone'];
  assert.equal(nextLevel(2, results), 2);
});

test('a problem with a solved step shown moves down one level', () => {
  const results = ['alone', 'alone', 'shown', 'alone', 'alone'];
  assert.equal(nextLevel(2, results), 1);
});

test('level 3 is the top: solved alone there stays at 3', () => {
  const results = ['alone', 'alone', 'alone', 'alone', 'alone'];
  assert.equal(nextLevel(3, results), 3);
});

test('level 1 is the bottom: a solved step shown there stays at 1', () => {
  const results = ['shown', 'alone', 'alone', 'alone', 'alone'];
  assert.equal(nextLevel(1, results), 1);
});

const allAlone = ['alone', 'alone', 'alone', 'alone', 'alone'];

test('two problems in a row solved alone at level 3 reach the goal', () => {
  const tries = [
    { level: 3, results: allAlone },
    { level: 3, results: allAlone },
  ];
  assert.equal(goalReached(tries), true);
});

test('a hint in the last problem means the goal is not reached', () => {
  const tries = [
    { level: 3, results: allAlone },
    { level: 3, results: ['alone', 'hinted', 'alone', 'alone', 'alone'] },
  ];
  assert.equal(goalReached(tries), false);
});

test('solved alone below level 3 does not reach the goal', () => {
  const tries = [
    { level: 2, results: allAlone },
    { level: 2, results: allAlone },
  ];
  assert.equal(goalReached(tries), false);
});

test('one problem is not enough to reach the goal', () => {
  assert.equal(goalReached([{ level: 3, results: allAlone }]), false);
});

test('no problems tried yet means the goal is not reached', () => {
  assert.equal(goalReached([]), false);
});

test('the two problems must be in a row', () => {
  const tries = [
    { level: 3, results: allAlone },
    { level: 3, results: ['alone', 'alone', 'alone', 'shown', 'alone'] },
    { level: 3, results: allAlone },
  ];
  assert.equal(goalReached(tries), false);
});

test('older problems with help do not matter once the last two are alone', () => {
  const tries = [
    { level: 3, results: ['hinted', 'alone', 'alone', 'alone', 'alone'] },
    { level: 3, results: allAlone },
    { level: 3, results: ['alone', 'fixed', 'alone', 'alone', 'alone'] },
  ];
  assert.equal(goalReached(tries), true);
});

test('after one mistake the solved step is still closed', () => {
  assert.equal(solutionOpen(0, false), false);
  assert.equal(solutionOpen(1, false), false);
});

test('the second mistake opens the solved step', () => {
  assert.equal(solutionOpen(2, false), true);
});

test('«No sé» opens the solved step at once', () => {
  assert.equal(solutionOpen(0, true), true);
});

test('a new pupil starts at level 1', () => {
  assert.equal(currentLevel([]), 1);
});

test('the level comes from the last problem tried', () => {
  assert.equal(currentLevel([{ level: 1, results: allAlone }]), 2);
  const shown = ['alone', 'shown', 'alone', 'alone', 'alone'];
  assert.equal(
    currentLevel([
      { level: 3, results: allAlone },
      { level: 3, results: shown },
    ]),
    2,
  );
});

test('a number tapped onto an empty place goes there', () => {
  const labels = { whole: null, known: null, unknown: null };
  assert.deepEqual(placeLabel(labels, 'whole', 9), {
    whole: 9,
    known: null,
    unknown: null,
  });
});

test('a number already on the figure moves: each number goes in one place', () => {
  const labels = { whole: 9, known: null, unknown: null };
  assert.deepEqual(placeLabel(labels, 'unknown', 9), {
    whole: null,
    known: null,
    unknown: 9,
  });
});

test('a place tapped with no number chosen is emptied', () => {
  const labels = { whole: 9, known: 2, unknown: null };
  assert.deepEqual(placeLabel(labels, 'known', null), {
    whole: 9,
    known: null,
    unknown: null,
  });
});

test('placing a number leaves the labels it got unchanged', () => {
  const labels = { whole: null, known: null, unknown: null };
  placeLabel(labels, 'whole', 9);
  assert.equal(labels.whole, null);
});

test('a finger that moves a little is still a tap', () => {
  assert.equal(isDrag(3, 4), false);
});

test('a finger that moves far enough, any way, drags', () => {
  assert.equal(isDrag(-6, 8), true);
});

test('before placing anything, every number waits to be placed', () => {
  const labels = { whole: null, known: null, unknown: null };
  assert.deepEqual(numbersLeft([9, 2], labels), [9, 2]);
});

test('a number on the figure is no longer among those to place', () => {
  const labels = { whole: null, known: null, unknown: 9 };
  assert.deepEqual(numbersLeft([9, 2], labels), [2]);
});

test('placeLabel and numbersLeft: letters on points work the same', () => {
  // Q was on point 0; dragged to point 2 it leaves point 0
  const names = placeLabel({ 0: 'Q', 1: null, 2: null }, '2', 'Q');
  assert.deepEqual(names, { 0: null, 1: null, 2: 'Q' });
  assert.deepEqual(numbersLeft(['P', 'Q', 'R'], names), ['P', 'R']);
});

test('levels 1 and 2 show every step; level 3 only the answer', () => {
  const steps = ['draw', 'relation', 'answer'];
  assert.deepEqual(stepsForLevel(steps, 1), steps);
  assert.deepEqual(stepsForLevel(steps, 2), steps);
  assert.deepEqual(stepsForLevel(steps, 3), ['answer']);
});

test('stepsForLevel: an answer in two steps keeps both at level 3', () => {
  const point = { step: 'point', isAnswer: true };
  const reason = { step: 'reason', isAnswer: true };
  const steps = [point, { step: 'half' }, { step: 'side' }, reason];
  assert.deepEqual(stepsForLevel(steps, 3), [point, reason]);
});

test('writeLabel: the number stays on the other place', () => {
  const labels = { known: 4, unknown: null };
  assert.deepEqual(writeLabel(labels, 'unknown', 4), { known: 4, unknown: 4 });
  assert.equal(labels.unknown, null);
});

test('piecesLeft: a placed piece leaves the row', () => {
  assert.deepEqual(piecesLeft(6, 2, { known: null, unknown: null }), [6, 6]);
  assert.deepEqual(piecesLeft(6, 2, { known: 6, unknown: null }), [6]);
  assert.deepEqual(piecesLeft(6, 2, { known: 6, whole: 6 }), []);
});
