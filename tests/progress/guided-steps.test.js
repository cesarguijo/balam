import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  currentLevel,
  goalReached,
  hintsOpen,
  nextLevel,
  solvedAlone,
  stepResult,
} from '../../public/progress/js/guided-steps.js';

test('a step right on the first try, with no help, is alone', () => {
  assert.equal(stepResult({ attempts: 1, hints: 0, shown: false }), 'alone');
});

test('a step right after the error feedback, with no hint, is fixed', () => {
  assert.equal(stepResult({ attempts: 2, hints: 0, shown: false }), 'fixed');
});

test('a step that used a hint is hinted, even if it took several tries', () => {
  assert.equal(stepResult({ attempts: 2, hints: 1, shown: false }), 'hinted');
});

test('a step whose solution was shown is shown, even after hints', () => {
  assert.equal(stepResult({ attempts: 3, hints: 2, shown: true }), 'shown');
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

test('no hint is open before the first try on a step', () => {
  assert.equal(hintsOpen(0), 0);
});

test('each try opens one more hint', () => {
  assert.equal(hintsOpen(1), 1);
  assert.equal(hintsOpen(2), 2);
  assert.equal(hintsOpen(3), 3);
});

test('the solved step is the last hint: more tries open nothing new', () => {
  assert.equal(hintsOpen(7), 3);
});

test('a new pupil starts at level 1', () => {
  assert.equal(currentLevel([]), 1);
});

test('the level comes from the last problem tried', () => {
  assert.equal(currentLevel([{ level: 1, results: allAlone }]), 2);
  const shown = ['alone', 'shown', 'alone', 'alone', 'alone'];
  assert.equal(currentLevel([{ level: 3, results: allAlone }, { level: 3, results: shown }]), 2);
});
