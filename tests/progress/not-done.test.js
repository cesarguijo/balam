import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  classTasks,
  countDoneClasses,
  oldestPendingTask,
  tasksNotDone,
} from '../../public/progress/js/task-state.js';
import {
  classesBehind,
  cleanReviewedClasses,
  toggleNotDone,
} from '../../public/progress/js/review-state.js';
import { quizClasses } from '../../public/progress/js/weekly-quiz.js';
import { rowState } from '../../public/progress/js/row-state.js';
import {
  bubbleKind,
  learnKind,
  ringCount,
} from '../../public/families/js/learn.js';
import {
  countChanges,
  nextClasses,
} from '../../public/teachers/js/review-view.js';
import { removeSent } from '../../public/teachers/js/outbox.js';
import { startYearAt } from '../../public/admin/js/re-enroll.js';

const classes = ['g7-c001', 'g7-c002', 'g7-c003', 'g7-c004'].map((id) => ({
  id,
}));
const points = classes.map(({ id }) => id);

// The family marked everything; the teacher reviewed 1 and 3, but not 2
const progress = {
  markedUpTo: 3,
  reviewedUpTo: 'g7-c003',
  wrongExercises: [],
  notDone: ['g7-c002'],
};
const tasks = classTasks({ classes, progress, expected: 4 });

test('a class not done stays so, whatever the family marked; the rest do not change', () => {
  assert.deepEqual(
    tasks.map(({ state }) => state),
    ['reviewed', 'notDone', 'reviewed', 'pending'],
  );
  assert.deepEqual(tasksNotDone(tasks), [
    { classId: 'g7-c002', state: 'notDone' },
  ]);
});

test('it does not block the next class and does not count as done', () => {
  assert.equal(oldestPendingTask(tasks)?.classId, 'g7-c004');
  assert.equal(countDoneClasses(tasks), 2);
  assert.equal(classesBehind(tasks, 4), 2);
});

test('it is not homework points and does not go into the quiz', () => {
  assert.equal(cleanReviewedClasses({ classes, ...progress }), 2);
  const quiz = quizClasses({
    classes,
    ...progress,
    lastQuizReviewedUpTo: null,
    masteredClasses: [],
  });
  assert.deepEqual(quiz, ['g7-c001', 'g7-c003']);
});

test('a class not done and with something wrong is discounted only once', () => {
  assert.equal(
    cleanReviewedClasses({
      classes,
      reviewedUpTo: 'g7-c003',
      wrongExercises: ['g7-c002'],
      notDone: ['g7-c002'],
    }),
    2,
  );
});

test('the family opens it from the path, without a button to mark it', () => {
  const state = rowState({ task: tasks[1], currentId: 'g7-c004' });
  assert.equal(state, 'not-done');
  assert.equal(learnKind('notDone', false), 'review');
  assert.equal(ringCount({ state, total: 3, learned: 0, wrong: 0 }), 0);
  assert.equal(bubbleKind({ state, wrong: 1, allPracticed: true }), 'not-done');
});

test('the teacher marks a class as not done, and takes it back', () => {
  const review = { reviewedUpTo: 'g7-c001', wrongExercises: [] };
  const marked = toggleNotDone(review, 'g7-c002');
  assert.deepEqual(marked.notDone, ['g7-c002']);
  assert.deepEqual(toggleNotDone(marked, 'g7-c002').notDone, []);
  assert.equal(countChanges(review, marked, points), 1);
});

test('reviewing a later class does not count the one not done as a change', () => {
  const saved = { reviewedUpTo: 'g7-c001', wrongExercises: [] };
  const draft = { ...saved, reviewedUpTo: 'g7-c003', notDone: ['g7-c002'] };
  // Class 2 not done and class 3 reviewed
  assert.equal(countChanges(saved, draft, points), 2);
});

test('"Siguiente" skips the classes not done', () => {
  const saved = {
    reviewedUpTo: 'g7-c001',
    wrongExercises: [],
    notDone: ['g7-c002'],
  };
  assert.deepEqual(
    nextClasses(classes, saved).map(({ lessonClass }) => lessonClass.id),
    ['g7-c003', 'g7-c004'],
  );
});

test('a newer save that only changes "not done" stays in the outbox', () => {
  const sent = { reviewedUpTo: null, wrongExercises: [] };
  const newer = { ...sent, notDone: ['g7-c001'] };
  assert.deepEqual(removeSent({ ana: newer }, 'ana', sent), { ana: newer });
});

test('enrolling again at a later class forgives the classes before it', () => {
  const marks = startYearAt(
    { ...progress, masteredClasses: [], reviewedUpTo: 'g7-c002' },
    classes,
    'g7-c004',
  );
  assert.deepEqual(marks.notDone, []);
});
