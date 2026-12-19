/**
 * @file Fills the Firebase emulator with sample data, so the app can be
 * tried with Live Server without touching the real project.
 *
 * It always points the Admin SDK at the emulator (see the two env vars
 * below), so it can never write to the real Firestore by mistake.
 *
 * Usage (with the emulator already running in another terminal):
 *   npm run seed
 *
 * Running it again resets the sample data: fixed uids and ids mean each
 * document is overwritten, not duplicated.
 *
 * Sample accounts (password for all: secret123):
 * - profe: teacher of math 7-1 and 7-2, homeroom 7-1.
 * - cesar: an admin (ADR 0038).
 * - familia1: one child (Ana, 7-1).
 * - familia2: two siblings (Luis 7-1, Sofía 7-2), to test that a notice
 *   for both groups shows only once.
 * - familia3: Elena, from last school year.
 * - familia4: Lucía (7-1), with classes up to 67 reviewed: the review of
 *   unit 3 is next, then unit 4.
 * - familia16: Nora (7-1), with exercise 1.12 of unit 2 as the task.
 * - familia19: Irene (7-1), alone, with class 75 in progress.
 * - familia25: Carlos (8-1), with class g8-c001 next.
 * - familia26: Dulce (8-1), with class g8-c002 next.
 * - familia27: Erick (8-1), with class g8-c003 next (addition).
 * - familia28: Fanny (8-1), with class g8-c004 next (subtraction).
 * - familia29: Gabriel (8-1), with class g8-c005 next (times a number).
 * - familia30: Helen (8-1), with class g8-c006 next (1.10, two products, then
 *   1.11, polynomials over numbers).
 * - familia20: Marta (7-1), alone, with class 76 in progress (exercise 1.2: draw).
 * - familia21: Olga (7-1), alone, with class 77 in progress (bisector).
 * - familia22: Pablo (7-1), alone, with class 78 in progress (perpendicular).
 * - familia23: Rita (7-1), alone, with class 79 in progress: exercise 3.2
 *   (the perpendicular from P, ADR 0169) first, then 3.3 (mediatriz) and 3.4
 *   (the point O, ADR 0170).
 * - familia24: Saúl (7-1), alone, with class 80 in progress: the distance from
 *   P to the line m, P above and below it.
 * - 5 `students` records for Balam Admin (Ana, Luis, Sofía, Mateo, Carlos).
 * - 20 more students in each group, with progress and a `students` record,
 *   to see the teacher's list full and the attendance report.
 *   All students have sample absences in this and the last month.
 *   One in three had a weekly quiz a week ago; the
 *   rest have not had their first quiz yet (ADR 0033).
 * - To try withdrawals (ADR 0048): Dani López (7-1) stopped coming on the
 *   last four school days; Iván Discua (7-2) is already withdrawn.
 * - To try the monthly report's enrollment (ADR 0048), in 7-1: Beto Martínez
 *   entered three school days ago; Carla Reyes withdrew last month.
 * - Every `students` record has this `schoolYear` (ADR 0049), except Mateo:
 *   he is an old record, without it.
 * - To try "Matricular" (ADR 0049): Elena Soto (familia3) was in 7-1 last
 *   school year and stopped after class 2.
 * - To see "Sin matrícula" (ADR 0049): search Pedro Núñez, whose year is
 *   already closed.
 * - `families/family-demo` holds the demo students and Mateo. It has no login.
 * - Grades of all subjects (ADR 0044) for the first 15 students of each
 *   group, all four partials. The others have none, to see the math
 *   suggestion and the "incomplete grades" note in the report.
 */

import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue, Timestamp } from 'firebase-admin/firestore';
import { dayFromDate } from '../public/js/dates.js';
import { CLASSES as LESSON_1 } from '../public/js/lessons/grade-7/unit-1-lesson-1.js';
import { CLASSES as LESSON_2 } from '../public/js/lessons/grade-7/unit-1-lesson-2.js';

import { CLASSES as UNIT_2_LESSON_1 } from '../public/js/lessons/grade-7/unit-2-lesson-1.js';
import { CLASSES as UNIT_2_LESSON_2 } from '../public/js/lessons/grade-7/unit-2-lesson-2.js';

const CLASSES = [...LESSON_1, ...LESSON_2];
import { CLASSES_7 } from '../public/js/lessons/grade-7/index.js';
import { SCHOOL_YEAR } from '../public/js/school-year.js';
import { schoolDaysOfMonth } from '../public/admin/js/attendance-report.js';
import { SUBJECTS } from '../public/admin/js/grades.js';
import { classPoints } from '../public/progress/js/review-state.js';

// Ports from firebase.json. Set before initializeApp so the Admin SDK
// talks to the emulator instead of the real project.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';

initializeApp({ projectId: 'balam-math' });

/** Same domain as `public/js/firebase/session-adapter.js`. */
const EMAIL_DOMAIN = 'balam.local';
const PASSWORD = 'secret123';

/** The school year of the sample students, e.g. 2027 (ADR 0049). */
const schoolYear = Number(SCHOOL_YEAR.lastDay.slice(0, 4));

/**
 * Creates the Auth user with a fixed uid; if it already exists, leaves it.
 * @param {string} uid - Fixed id, so Firestore documents stay linked.
 * @param {string} username - Becomes `username@balam.local`.
 * @returns {Promise<void>}
 */
async function createUser(uid, username) {
  try {
    await getAuth().createUser({
      uid,
      email: `${username}@${EMAIL_DOMAIN}`,
      password: PASSWORD,
    });
  } catch (error) {
    if (
      /** @type {{ code?: string }} */ (error).code !==
      'auth/uid-already-exists'
    ) {
      throw error;
    }
  }
}

/**
 * A date some days before today, so the notices look spread over time.
 * @param {number} days - How many days ago.
 * @returns {Timestamp}
 */
function daysAgo(days) {
  return Timestamp.fromDate(new Date(Date.now() - days * 24 * 60 * 60 * 1000));
}

const db = getFirestore();

// Teacher
await createUser('teacher-1', 'profe');
await db.doc('teachers/teacher-1').set({
  classes: [
    { id: 'math-7-1', subject: 'math', groupId: '7-1' },
    { id: 'math-7-2', subject: 'math', groupId: '7-2' },
    { id: 'math-8-1', subject: 'math', groupId: '8-1' },
  ],
  homeroomGroupId: '7-1',
  groupIds: ['7-1', '7-2', '8-1'],
});

// Admin (ADR 0038)
await createUser('admin-1', 'cesar');
await db.doc('admins/admin-1').set({});

// Families
await createUser('family-1', 'familia1');
await db.doc('families/family-1').set({
  username: 'familia1',
  children: [{ id: 'child-1', name: 'Ana', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

await createUser('family-2', 'familia2');
await db.doc('families/family-2').set({
  username: 'familia2',
  children: [
    { id: 'child-2', name: 'Luis', grade: 7, groupId: '7-1' },
    { id: 'child-3', name: 'Sofía', grade: 7, groupId: '7-2' },
  ],
  groupIds: ['7-1', '7-2'],
});

await createUser('family-3', 'familia3');
await db.doc('families/family-3').set({
  username: 'familia3',
  children: [{ id: 'last-year', name: 'Elena', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

await createUser('family-4', 'familia4');
await db.doc('families/family-4').set({
  username: 'familia4',
  children: [{ id: 'first-day', name: 'Lucía', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 2.8 (ADR 0072): its class is Mateo's task
await createUser('family-5', 'familia5');
await db.doc('families/family-5').set({
  username: 'familia5',
  children: [{ id: 'practice-2-8', name: 'Mateo', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercises 2.10 and 2.11 (ADR 0073 and 0074): its class is Julia's task
await createUser('family-6', 'familia6');
await db.doc('families/family-6').set({
  username: 'familia6',
  children: [{ id: 'practice-2-10', name: 'Julia', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 2.12 (ADR 0075): its class is Diego's task
await createUser('family-7', 'familia7');
await db.doc('families/family-7').set({
  username: 'familia7',
  children: [{ id: 'practice-2-12', name: 'Diego', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 3.9 (ADR 0091): its class is Sofia's task
await createUser('family-10', 'familia10');
await db.doc('families/family-10').set({
  username: 'familia10',
  children: [{ id: 'practice-3-9', name: 'Sofia', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 3.10 (ADR 0092): its class is Lucia's task
await createUser('family-11', 'familia11');
await db.doc('families/family-11').set({
  username: 'familia11',
  children: [{ id: 'practice-3-10', name: 'Lucia', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 3.12 (ADR 0094): its class is Daniel's task
await createUser('family-12', 'familia12');
await db.doc('families/family-12').set({
  username: 'familia12',
  children: [{ id: 'practice-3-12', name: 'Daniel', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 3.14 (ADR 0097): its class is Elena's task
await createUser('family-13', 'familia13');
await db.doc('families/family-13').set({
  username: 'familia13',
  children: [{ id: 'practice-3-14', name: 'Elena', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 3.15 (ADR 0098): its class is Hugo's task
await createUser('family-14', 'familia14');
await db.doc('families/family-14').set({
  username: 'familia14',
  children: [{ id: 'practice-3-15', name: 'Hugo', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 1.2 of unit 2 (ADR 0099): its class is
// Sara's task
await createUser('family-15', 'familia15');
await db.doc('families/family-15').set({
  username: 'familia15',
  children: [{ id: 'practice-u2-1-2', name: 'Sara', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the practice of exercise 1.12 of unit 2 (ADR 0103): its class is
// Nora's task
await createUser('family-16', 'familia16');
await db.doc('families/family-16').set({
  username: 'familia16',
  children: [
    { id: 'practice-u2-1-12', name: 'Nora', grade: 7, groupId: '7-1' },
  ],
  groupIds: ['7-1'],
});

// To try the practices of exercises 1.17 to 1.23 of unit 2 (ADR 0108 to 0114):
// the class of 1.17 and 1.18 is Mateo's task, the one of 1.19 is Lucía's and
// the one of 1.20 and 1.21 is Diego's, and the one of 1.22 and 1.23 is Valeria's.
// The class of exercise 2.1 (ADR 0115) is Andrés's task, and the one of
// exercise 2.2 (piles and holes, ADR 0116) is Camila's, and the one of
// exercises 2.3 to 2.5 is Pablo's, and the one of exercise 2.6 is Josué's
await createUser('family-18', 'familia18');
await db.doc('families/family-18').set({
  username: 'familia18',
  children: [
    { id: 'practice-u4-1', name: 'Iris', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-1', name: 'Bruno', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-2', name: 'Lía', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-3', name: 'Nora', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-4', name: 'Inés', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-5', name: 'Olga', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-2-6', name: 'Rosa', grade: 7, groupId: '7-1' },
    { id: 'practice-u4-3-1', name: 'Tania', grade: 7, groupId: '7-1' },
    { id: 'practice-u5-4-1', name: 'Tomás', grade: 7, groupId: '7-1' },
    { id: 'practice-u5-1-2', name: 'Gael', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-1-17', name: 'Mateo', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-1-19', name: 'Lucía', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-1-20', name: 'Diego', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-1-22', name: 'Valeria', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-1', name: 'Andrés', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-2', name: 'Camila', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-3', name: 'Pablo', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-4', name: 'Josué', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-8', name: 'Elías', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-9', name: 'Noemí', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-10', name: 'Andrea', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-11', name: 'Gael', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-12', name: 'Valeria', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-13', name: 'Mateo', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-14', name: 'Camila', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-15', name: 'Emiliano', grade: 7, groupId: '7-1' },
    { id: 'practice-u2-2-16', name: 'Renata', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-9', name: 'Ximena', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-10', name: 'Sofía', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-11', name: 'Camila', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-12', name: 'Valeria', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-13', name: 'Lucía', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-14', name: 'Gabriel', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-15', name: 'Elisa', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-16', name: 'Samuel', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-17', name: 'Gael', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-18', name: 'Daniela', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-19', name: 'Julián', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-1-20', name: 'Renata', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-2-1', name: 'Iván', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-2-2', name: 'Marta', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-2-3', name: 'Valentina', grade: 7, groupId: '7-1' },
    { id: 'practice-u3-2-4', name: 'Camila', grade: 7, groupId: '7-1' },
    { id: 'unit-1-exercises', name: 'Andrea', grade: 7, groupId: '7-1' },
    { id: 'unit-2-exercises', name: 'Daniel', grade: 7, groupId: '7-1' },
    { id: 'unit-3-exercises', name: 'Paola', grade: 7, groupId: '7-1' },
  ],
  groupIds: ['7-1'],
});

// To try the practices of exercises 2.13 and 2.14 (ADR 0076, 0077): their
// class is Marco's task
await createUser('family-8', 'familia8');
await db.doc('families/family-8').set({
  username: 'familia8',
  children: [{ id: 'practice-2-13', name: 'Marco', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try class 75 (ADR 0165): a family with one pupil, so there is nothing to
// choose between
await createUser('family-19', 'familia19');
await db.doc('families/family-19').set({
  username: 'familia19',
  children: [
    { id: 'practice-u5-1-1', name: 'Irene', grade: 7, groupId: '7-1' },
  ],
  groupIds: ['7-1'],
});

// To try the drawing of exercise 1.2 of class 76 (ADR 0165): one pupil too
await createUser('family-20', 'familia20');
await db.doc('families/family-20').set({
  username: 'familia20',
  children: [
    { id: 'practice-u5-1-3', name: 'Marta', grade: 7, groupId: '7-1' },
  ],
  groupIds: ['7-1'],
});

// To try the bisector with the compass, class 77 (ADR 0167): one pupil too
await createUser('family-21', 'familia21');
await db.doc('families/family-21').set({
  username: 'familia21',
  children: [{ id: 'practice-u5-2-1', name: 'Olga', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the perpendicular with the compass, class 78: one pupil too
await createUser('family-22', 'familia22');
await db.doc('families/family-22').set({
  username: 'familia22',
  children: [
    { id: 'practice-u5-3-1', name: 'Pablo', grade: 7, groupId: '7-1' },
  ],
  groupIds: ['7-1'],
});

// To try class 79 with the compass: 3.2 (perpendicular from P), 3.3 (mediatriz) and 3.4 (O)
await createUser('family-23', 'familia23');
await db.doc('families/family-23').set({
  username: 'familia23',
  children: [{ id: 'practice-u5-3-2', name: 'Rita', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try class 80: the distance from P to the line m, with P above and below
await createUser('family-24', 'familia24');
await db.doc('families/family-24').set({
  username: 'familia24',
  children: [{ id: 'practice-u5-3-5', name: 'Saúl', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try a class not done (ADR 0078): Elena owes class 2
await createUser('family-9', 'familia9');
await db.doc('families/family-9').set({
  username: 'familia9',
  children: [{ id: 'not-done', name: 'Elena', grade: 7, groupId: '7-1' }],
  groupIds: ['7-1'],
});

// To try the first classes of 8th grade (ADR 0173): each pupil finished 7th
for (const [number, name, id] of [
  [25, 'Carlos', 'practice-g8-1'],
  [26, 'Dulce', 'practice-g8-2'],
  [27, 'Erick', 'practice-g8-3'],
  [28, 'Fanny', 'practice-g8-4'],
  [29, 'Gabriel', 'practice-g8-5'],
  [30, 'Helen', 'practice-g8-6'],
]) {
  await createUser(`family-${number}`, `familia${number}`);
  await db.doc(`families/family-${number}`).set({
    username: `familia${number}`,
    children: [{ id, name, grade: 8, groupId: '8-1' }],
    groupIds: ['8-1'],
  });
}

// Progress of each child (ADR 0028), one case each. Lesson 1 of 7th grade:
// class 1 has exercise 1 (items a–d); class 2 starts with exercise 2.
// - Ana: the family marked up to class 2; the teacher reviewed class 1 with
//   items b) and d) wrong, so class 1 is to fix and class 2 is not reviewed.
// - Luis: the teacher reviewed item a) of class 2 in class; the family has
//   not marked anything, so class 2 is in progress.
// - Sofía: just starting.
/** The enrollment date of the one student who arrived late. */
const LATE_ENTRY = `${new Date().getFullYear()}-08-17`;

const progress = [
  {
    childId: 'practice-g8-1',
    name: 'Carlos',
    groupId: '8-1',
    familyUid: 'family-25',
    markedUpTo: 115,
    reviewedUpTo: 'g7-c115',
    wrongExercises: [],
  },
  {
    childId: 'practice-g8-2',
    name: 'Dulce',
    groupId: '8-1',
    familyUid: 'family-26',
    markedUpTo: 116,
    reviewedUpTo: 'g8-c001',
    wrongExercises: [],
  },
  {
    childId: 'practice-g8-3',
    name: 'Erick',
    groupId: '8-1',
    familyUid: 'family-27',
    markedUpTo: 117,
    reviewedUpTo: 'g8-c002',
    wrongExercises: [],
  },
  {
    childId: 'practice-g8-4',
    name: 'Fanny',
    groupId: '8-1',
    familyUid: 'family-28',
    markedUpTo: 118,
    reviewedUpTo: 'g8-c003',
    wrongExercises: [],
  },
  {
    childId: 'practice-g8-5',
    name: 'Gabriel',
    groupId: '8-1',
    familyUid: 'family-29',
    markedUpTo: 119,
    reviewedUpTo: 'g8-c004',
    wrongExercises: [],
  },
  {
    childId: 'practice-g8-6',
    name: 'Helen',
    groupId: '8-1',
    familyUid: 'family-30',
    markedUpTo: 120,
    reviewedUpTo: 'g8-c005',
    wrongExercises: [],
  },
  {
    childId: 'not-done',
    name: 'Elena',
    groupId: '7-1',
    familyUid: 'family-9',
    markedUpTo: 4,
    reviewedUpTo: 'g7-c003',
    wrongExercises: [],
    notDone: ['g7-c002'],
  },
  {
    childId: 'practice-3-9',
    name: 'Sofia',
    groupId: '7-1',
    familyUid: 'family-10',
    markedUpTo: 22,
    reviewedUpTo: 'g7-c023-e9-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-3-10',
    name: 'Lucia',
    groupId: '7-1',
    familyUid: 'family-11',
    markedUpTo: 23,
    reviewedUpTo: 'g7-c023-e9-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-3-12',
    name: 'Daniel',
    groupId: '7-1',
    familyUid: 'family-12',
    markedUpTo: 24,
    reviewedUpTo: 'g7-c024-e11-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-3-14',
    name: 'Elena',
    groupId: '7-1',
    familyUid: 'family-13',
    markedUpTo: 25,
    reviewedUpTo: 'g7-c025-e13-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-3-15',
    name: 'Hugo',
    groupId: '7-1',
    familyUid: 'family-14',
    markedUpTo: 26,
    reviewedUpTo: 'g7-c026-e14-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-12',
    name: 'Nora',
    groupId: '7-1',
    familyUid: 'family-16',
    markedUpTo: 32,
    reviewedUpTo: 'g7-c034-e11-b',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-14',
    name: 'Iris',
    groupId: '7-1',
    familyUid: 'family-17',
    markedUpTo: 34,
    reviewedUpTo: 'g7-c035-e13',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-17',
    name: 'Mateo',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 37,
    reviewedUpTo: 'g7-c037-e16-e',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-19',
    name: 'Lucía',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 38,
    reviewedUpTo: 'g7-c037-e16-e',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-20',
    name: 'Diego',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 39,
    reviewedUpTo: 'g7-c037-e16-e',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-22',
    name: 'Valeria',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 40,
    reviewedUpTo: 'g7-c037-e16-e',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-1',
    name: 'Andrés',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 38,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_1.find(({ id }) => id === 'g7-c040'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-2',
    name: 'Camila',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 41,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c041'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-3',
    name: 'Pablo',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 42,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c042'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-4',
    name: 'Josué',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 43,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c043'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-8',
    name: 'Elías',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 44,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c044'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-9',
    name: 'Noemí',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 45,
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c045'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-10',
    name: 'Andrea',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 46,
    // Exercise 2.9 already reviewed: 2.10 is next
    reviewedUpTo: 'g7-c046-e9-d',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-11',
    name: 'Gael',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 47,
    // Exercise 2.10 already reviewed: 2.11 is next
    reviewedUpTo: classPoints(
      UNIT_2_LESSON_2.find(({ id }) => id === 'g7-c046'),
    ).at(-1),
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-12',
    name: 'Valeria',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 47,
    // Exercise 2.11 already reviewed: 2.12 is next
    reviewedUpTo: 'g7-c047-e11-c',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-13',
    name: 'Mateo',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 48,
    // Exercise 2.12 already reviewed: 2.13 is next
    reviewedUpTo: 'g7-c047-e12-c',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-14',
    name: 'Camila',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 48,
    // Exercise 2.13 already reviewed: 2.14 is next
    reviewedUpTo: 'g7-c048-e13-b',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-15',
    name: 'Emiliano',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 49,
    // Exercise 2.14 already reviewed: 2.15 is next
    reviewedUpTo: 'g7-c048-e14-d',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-2-16',
    name: 'Renata',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 49,
    // Exercise 2.15 already reviewed: 2.16 is next
    reviewedUpTo: 'g7-c049-e15-c',
    wrongExercises: [],
  },
  {
    childId: 'unit-2-exercises',
    name: 'Daniel',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 49,
    // Lesson 2 already reviewed: the review of unit 2 is next
    reviewedUpTo: 'g7-c049-e16-d',
    wrongExercises: [],
  },
  {
    childId: 'unit-3-exercises',
    name: 'Paola',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 67,
    // Lesson 2 already reviewed: the review of unit 3 is next
    reviewedUpTo: 'g7-c067',
    wrongExercises: [],
  },
  {
    childId: 'unit-1-exercises',
    name: 'Andrea',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 28,
    // Lesson 3 already reviewed: the exercises of unit 1 are next
    reviewedUpTo: 'g7-c027-e15',
    wrongExercises: [],
  },
  {
    childId: 'practice-u2-1-2',
    name: 'Sara',
    groupId: '7-1',
    familyUid: 'family-15',
    markedUpTo: 30,
    reviewedUpTo: 'g7-c030-e1-f',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.9 of unit 3 (transposition, ADR 0130):
    // the class of 1.9 and 1.10 is her task; exercise 1.8 is already reviewed
    childId: 'practice-u3-1-9',
    name: 'Ximena',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 58,
    reviewedUpTo: 'g7-c057-e8-f',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.10 of unit 3 (x on both sides):
    // exercise 1.9 is already reviewed
    childId: 'practice-u3-1-10',
    name: 'Sofía',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 58,
    reviewedUpTo: 'g7-c058-e9-f',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.11 of unit 3 (tap the terms to move
    // them): exercise 1.10 is already reviewed
    childId: 'practice-u3-1-11',
    name: 'Camila',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 59,
    reviewedUpTo: 'g7-c058-e10-b',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.12 of unit 3 (the full procedure,
    // dividing by a negative number): exercise 1.11 is already reviewed
    childId: 'practice-u3-1-12',
    name: 'Valeria',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 59,
    reviewedUpTo: 'g7-c059-e11-d',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.13 of unit 3 (equations with
    // parentheses): exercise 1.12 is already reviewed
    childId: 'practice-u3-1-13',
    name: 'Lucía',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 60,
    reviewedUpTo: 'g7-c059-e12-f',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.14 of unit 3 (parentheses on both
    // sides, a negative outside): exercise 1.13 is already reviewed
    childId: 'practice-u3-1-14',
    name: 'Gabriel',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 60,
    reviewedUpTo: 'g7-c060-e13-c',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.15 of unit 3 (equations with
    // decimals): class 60 is already reviewed and class 61 is marked
    childId: 'practice-u3-1-15',
    name: 'Elisa',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 61,
    reviewedUpTo: 'g7-c060-e14-b',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.16 of unit 3 (equations with
    // hundredths): exercise 1.15 is already reviewed
    childId: 'practice-u3-1-16',
    name: 'Samuel',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 61,
    reviewedUpTo: 'g7-c061-e15-c',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.17 of unit 3 (equations with
    // fractions of equal denominator): class 61 is reviewed, 62 is marked
    childId: 'practice-u3-1-17',
    name: 'Gael',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 62,
    reviewedUpTo: 'g7-c061-e16-b',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.18 of unit 3 (equations with
    // fractions of different denominator): exercise 1.17 is already reviewed
    childId: 'practice-u3-1-18',
    name: 'Daniela',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 62,
    reviewedUpTo: 'g7-c062-e17-b',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.19 of unit 3 (fractions with two
    // terms on top): exercise 1.18 is already reviewed
    childId: 'practice-u3-1-19',
    name: 'Julián',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 63,
    reviewedUpTo: 'g7-c062-e18-c',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 1.20 of unit 3 (several fractions and
    // a number alone): exercise 1.19 is already reviewed
    childId: 'practice-u3-1-20',
    name: 'Renata',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 63,
    reviewedUpTo: 'g7-c063-e19-c',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 2.1 of unit 3 (money problems):
    // exercise 1.20 is already reviewed
    childId: 'practice-u3-2-1',
    name: 'Iván',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 64,
    reviewedUpTo: 'g7-c063-e20-c',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 2.2 of unit 3 (sharing problems):
    // the whole of class 64 (money problems) is already reviewed
    childId: 'practice-u3-2-2',
    name: 'Marta',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 65,
    reviewedUpTo: 'g7-c064',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 2.3 of unit 3 (catch-up problems):
    // the whole of class 65 (sharing problems) is already reviewed
    childId: 'practice-u3-2-3',
    name: 'Valentina',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 66,
    reviewedUpTo: 'g7-c065',
    wrongExercises: [],
  },
  {
    // To try the practice of exercise 2.4 of unit 3 (comparison problems):
    // the whole of class 66 (catch-up problems) is already reviewed
    childId: 'practice-u3-2-4',
    name: 'Camila',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 67,
    reviewedUpTo: 'g7-c066',
    wrongExercises: [],
  },
  {
    // To try the practice of point, line and plane (class 70): the review of
    // unit 3 is done
    childId: 'practice-u4-1',
    name: 'Iris',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 70,
    reviewedUpTo: 'g7-c069',
    wrongExercises: [],
  },
  {
    // To try the practice of class 71, exercise 1: draw ray CD and name it
    // (ADR 0158), the ruler (ADR 0150), the shortest way from one point to
    // another, and the review. The practice of class 70 is done
    childId: 'practice-u4-2-1',
    name: 'Bruno',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 71,
    reviewedUpTo: 'g7-c070',
    wrongExercises: [],
  },
  {
    // To try exercise 2.2 of class 71 (ADR 0152): exercise 1 is reviewed,
    // so the practice opens on drawing the figure, then each step alone
    childId: 'practice-u4-2-2',
    name: 'Lía',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 71,
    reviewedUpTo: 'g7-c071-e1',
    wrongExercises: [],
  },
  {
    // To try the midpoint practice on the geometry board (class 72): the
    // whole of class 71 (segments and rays) is already reviewed
    childId: 'practice-u4-2-3',
    name: 'Nora',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 72,
    reviewedUpTo: 'g7-c071-e2',
    wrongExercises: [],
  },
  {
    // To try exercise 4 of class 72 (ADR 0154): exercise 3 is reviewed, so
    // the practice opens on «which point is the midpoint, and why»
    childId: 'practice-u4-2-4',
    name: 'Inés',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 72,
    reviewedUpTo: 'g7-c072-e3',
    wrongExercises: [],
  },
  {
    // To try exercise 2.5 (ADR 0155): exercises 3 and 4 of class 72 are
    // reviewed, so the practice opens on the bisectors
    childId: 'practice-u4-2-5',
    name: 'Olga',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 72,
    reviewedUpTo: 'g7-c072-e4',
    wrongExercises: [],
  },
  {
    // To try class 73 (ADRs 0156 and 0157): class 72 is reviewed, so the practice opens
    // on the collinear points
    childId: 'practice-u4-2-6',
    name: 'Rosa',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 73,
    reviewedUpTo: 'g7-c072-e5',
    wrongExercises: [],
  },
  {
    // To try the review exam of unit 4 (class 74, ADR 0164): class 73 is
    // reviewed, so the practice opens on the exam of ten questions
    childId: 'practice-u4-3-1',
    name: 'Tania',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 74,
    reviewedUpTo: 'g7-c073',
    wrongExercises: [],
  },
  {
    // To try the review exam of unit 5 (class 81, ADR 0172): class 80 is
    // reviewed, so the practice opens on the exam of five questions
    childId: 'practice-u5-4-1',
    name: 'Tomás',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 81,
    reviewedUpTo: 'g7-c080',
    wrongExercises: [],
  },
  {
    // To try class 75 (ADR 0165): in progress, because the family has not
    // marked it yet (an exercise the teacher already reviewed is not
    // practiced again). Its practice opens on naming an angle (the warm-up
    // before exercise 1)
    childId: 'practice-u5-1-1',
    name: 'Irene',
    groupId: '7-1',
    familyUid: 'family-19',
    markedUpTo: 74,
    reviewedUpTo: 'g7-c074',
    wrongExercises: [],
  },
  {
    // To try exercise 1.2 of class 76 (ADR 0165): class 75 is done, and class 76
    // is in progress because the family has not marked it yet
    childId: 'practice-u5-1-3',
    name: 'Marta',
    groupId: '7-1',
    familyUid: 'family-20',
    markedUpTo: 75,
    reviewedUpTo: 'g7-c075',
    wrongExercises: [],
  },
  {
    // To try class 77 (ADR 0167): class 76 is done, and class 77 is in progress
    // because the family has not marked it yet (the bisector with the compass)
    childId: 'practice-u5-2-1',
    name: 'Olga',
    groupId: '7-1',
    familyUid: 'family-21',
    markedUpTo: 76,
    reviewedUpTo: 'g7-c076',
    wrongExercises: [],
  },
  {
    // To try class 78: class 77 is done, and class 78 is in progress because
    // the family has not marked it yet (the perpendicular with the compass)
    childId: 'practice-u5-3-1',
    name: 'Pablo',
    groupId: '7-1',
    familyUid: 'family-22',
    markedUpTo: 77,
    reviewedUpTo: 'g7-c077',
    wrongExercises: [],
  },
  {
    // To try class 79: class 78 is done, and class 79 is in progress because
    // the family has not marked it yet. Its first exercise is 3.2 (the
    // perpendicular from P), so its practice opens first; 3.3 comes after it
    childId: 'practice-u5-3-2',
    name: 'Rita',
    groupId: '7-1',
    familyUid: 'family-23',
    markedUpTo: 78,
    reviewedUpTo: 'g7-c078',
    wrongExercises: [],
  },
  {
    // To try class 80: class 79 is done, so exercise 5 opens (the distance)
    childId: 'practice-u5-3-5',
    name: 'Saúl',
    groupId: '7-1',
    familyUid: 'family-24',
    markedUpTo: 79,
    reviewedUpTo: 'g7-c079',
    wrongExercises: [],
  },
  {
    // To try exercises 3, 4 and 5 of class 76 (ADR 0166): class 75 is reviewed, so
    // the practice opens on the two steps of each angle (its kind, then its
    // reason), the three lines of a complement and a supplement, and the crossing lines
    childId: 'practice-u5-1-2',
    name: 'Gael',
    groupId: '7-1',
    familyUid: 'family-18',
    markedUpTo: 76,
    reviewedUpTo: 'g7-c075',
    wrongExercises: [],
  },
  {
    childId: 'practice-2-13',
    name: 'Marco',
    groupId: '7-1',
    familyUid: 'family-8',
    markedUpTo: 14,
    reviewedUpTo: 'g7-c015-e12-f',
    wrongExercises: [],
  },
  {
    childId: 'practice-2-12',
    name: 'Diego',
    groupId: '7-1',
    familyUid: 'family-7',
    markedUpTo: 14,
    reviewedUpTo: 'g7-c014-e11-d',
    wrongExercises: [],
  },
  {
    childId: 'practice-2-10',
    name: 'Julia',
    groupId: '7-1',
    familyUid: 'family-6',
    markedUpTo: 13,
    reviewedUpTo: 'g7-c013-e9-d',
    wrongExercises: [],
  },
  {
    childId: 'practice-2-8',
    name: 'Mateo',
    groupId: '7-1',
    familyUid: 'family-5',
    markedUpTo: 12,
    reviewedUpTo: 'g7-c012-e7-d',
    wrongExercises: [],
  },
  {
    childId: 'child-1',
    name: 'Ana',
    groupId: '7-1',
    familyUid: 'family-1',
    markedUpTo: 10,
    reviewedUpTo: 'g7-c009-e1-a',
    wrongExercises: ['g7-c005-e13-b', 'g7-c007-e14-d'],
  },
  {
    childId: 'child-2',
    name: 'Luis',
    groupId: '7-1',
    familyUid: 'family-2',
    markedUpTo: 8,
    reviewedUpTo: 'g7-c005-e13-c',
    wrongExercises: [],
  },
  {
    childId: 'child-3',
    name: 'Sofía',
    groupId: '7-2',
    familyUid: 'family-2',
    markedUpTo: 2,
    reviewedUpTo: 'g7-c002-e2-a',
    wrongExercises: [],
  },
];
// 20 more students per group, to see a full list (ADR 0028). They belong to
// a family with no account: only the teacher reads them. Each one stops at a
// different item, so the list has students behind, up to date and ahead,
// with and without items to fix. With the calendar's dates the group is on
// class 4, which ends at item 21.
// The list in Balam Admin's "Usuarios y claves" screen. The last name is
// long on purpose, to see how it wraps.
const ACCOUNTS = [
  ['family-1', 'familia1', 'María López', 'Ana López'],
  [
    'family-2',
    'familia2',
    'Carmen Castellanos',
    'José Alejandro Guadalupe Hernández Castellanos',
  ],
];
for (const [uid, username, guardianName, childName] of ACCOUNTS) {
  await db.doc(`createdAccounts/${uid}`).set({
    username,
    initialPassword: PASSWORD,
    guardianName,
    childName,
    grade: 7,
    createdAt: FieldValue.serverTimestamp(),
  });
}

const POINTS = CLASSES.flatMap(classPoints);
const REACHED = [
  0, 2, 4, 7, 10, 13, 16, 18, 21, 21, 21, 25, 30, 4, 10, 16, 21, 8, 0, 39,
];
const WRONG = [0, 1, 0, 2, 0, 0, 3, 1, 0, 0, 2, 0, 1, 1, 0, 4, 0, 1, 0, 0];
const NAMES = {
  '7-1': [
    'Dani López',
    'Beto Martínez',
    'Carla Reyes',
    'Álvaro Cruz',
    'Mateo Flores',
    'Valeria Castro',
    'José Hernández',
    'María Fernanda Díaz',
    'Kevin Zelaya',
    'Andrea Mejía',
    'Carlos Rivera',
    'Daniela Pineda',
    'Fernando Ortiz',
    'Gabriela Mendoza',
    'Héctor Banegas',
    'Isabel Aguilar',
    'Jorge Funes',
    'Karla Ramos',
    'Luis Fernando Paz',
    'Nicole Velásquez',
  ],
  '7-2': [
    'Óscar Matute',
    'Paola Euceda',
    'Ricardo Turcios',
    'Sara Midence',
    'Tomás Lagos',
    'Úrsula Bonilla',
    'Víctor Maradiaga',
    'Wendy Cáceres',
    'Ximena Sierra',
    'Yair Ordóñez',
    'Zoe Medina',
    'Adrián Cálix',
    'Brenda Fúnez',
    'César Andino',
    'Diana Lobo',
    'Eduardo Varela',
    'Fátima Rosales',
    'Gerson Amador',
    'Helen Padilla',
    'Iván Discua',
  ],
};

/**
 * How many classes are fully inside the first `reached` points.
 * @param {number} reached
 * @returns {number}
 */
function classesCovered(reached) {
  let covered = 0;
  let total = 0;
  for (const lessonClass of CLASSES) {
    total += classPoints(lessonClass).length;
    if (total > reached) break;
    covered += 1;
  }
  return covered;
}

/**
 * The quiz fields of a student whose last quiz was a week ago, when the
 * teacher had reviewed half of what is reviewed now. Every class of that
 * quiz but the last was answered right, so the last one comes back.
 * @param {number} reached - How many points are reviewed now.
 * @returns {{ lastQuizReviewedUpTo: string | null, masteredClasses: string[] }}
 */
function lastWeekQuiz(reached) {
  const half = Math.floor(reached / 2);
  const covered = classesCovered(half);
  return {
    lastQuizReviewedUpTo: half === 0 ? null : POINTS[half - 1],
    masteredClasses: CLASSES.slice(0, Math.max(covered - 1, 0)).map(
      (lessonClass) => lessonClass.id,
    ),
  };
}

for (const [groupId, names] of Object.entries(NAMES)) {
  // The second group starts the patterns further along, so it looks different
  const shift = groupId === '7-1' ? 0 : 5;
  names.forEach((name, index) => {
    const at = (index + shift) % REACHED.length;
    const reached = REACHED[at];
    const wrong = Math.min(WRONG[at], reached);
    progress.push({
      childId: `demo-${groupId}-${index + 1}`,
      name,
      groupId,
      familyUid: 'family-demo',
      // Some families marked one class more than the teacher reviewed
      markedUpTo: classesCovered(reached) + (index % 4 === 0 ? 1 : 0),
      reviewedUpTo: reached === 0 ? null : POINTS[reached - 1],
      // The last items reviewed are the wrong ones
      wrongExercises: POINTS.slice(reached - wrong, reached),
      ...(index % 3 === 0 ? lastWeekQuiz(reached) : {}),
    });
  });
}

// Absences (ADR 0031) in this month and the one before, so the monthly
// attendance report (ADR 0042) has numbers. Each student misses a different
// set of days; every third student never misses.
const now = new Date();
const monthBefore = new Date(now.getFullYear(), now.getMonth() - 1, 1);
const sampleDays = [
  ...schoolDaysOfMonth(monthBefore.getFullYear(), monthBefore.getMonth() + 1),
  ...schoolDaysOfMonth(now.getFullYear(), now.getMonth() + 1),
];
/**
 * Picks the absences of one student.
 * @param {number} position - The student's place in the list.
 * @returns {string[]} Days as 'YYYY-MM-DD'.
 */
function sampleAbsences(position) {
  if (position % 3 === 0) return [];
  return sampleDays.filter((_, day) => (day + position) % 6 === 0);
}

// School days the principal gave, for last month only: this month has none
// saved, so the report shows the calendar's suggestion (ADR 0042)
const lastMonth = `${monthBefore.getFullYear()}-${String(monthBefore.getMonth() + 1).padStart(2, '0')}`;
for (const groupId of ['7-1', '7-2']) {
  await db.doc(`schoolDays/${groupId}_${lastMonth}`).set({
    groupId,
    month: lastMonth,
    days: 18,
    updatedAt: FieldValue.serverTimestamp(),
  });
}

// Withdrawals (ADR 0048): one student who stopped coming, ready to withdraw,
// and one already withdrawn
const STOPPED_COMING = 'demo-7-1-1';
const WITHDRAWN = 'demo-7-2-20';
const pastDays = sampleDays.filter((day) => day <= dayFromDate(now));
const withdrawal = { withdrawnOn: pastDays.at(-1) ?? dayFromDate(now) };
/**
 * The dates of the students who entered late or withdrew.
 * @type {Record<string, { enrolledOn?: string | null, withdrawnOn?: string | null }>}
 */
const dates = {
  [WITHDRAWN]: withdrawal,
  'demo-7-1-2': { enrolledOn: pastDays.at(-3) ?? null },
  'demo-7-1-3': {
    withdrawnOn: pastDays.findLast((day) => day.startsWith(lastMonth)) ?? null,
  },
};

for (const [position, { childId, familyUid, ...data }] of progress.entries()) {
  // Demo students have no `students` record yet: Balam Admin needs one
  // (with sex) to build the attendance report
  if (childId.startsWith('demo-')) {
    await db.doc(`students/${childId}`).set({
      name: data.name,
      groupId: data.groupId,
      idNumber: null,
      sex: position % 2 === 0 ? 'F' : 'M',
      birthDate: `${2013 + (position % 2)}-0${1 + (position % 9)}-15`,
      familyUid,
      guardian: null,
      enrolledOn: data.enrolledOn ?? null,
      schoolYear,
      createdAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
      deletedAt: null,
      ...dates[childId],
    });
  }
  await db.doc(`progress/${childId}`).set({
    ...data,
    absences:
      childId === STOPPED_COMING
        ? pastDays.slice(-4)
        : sampleAbsences(position),
    familyUids: [familyUid],
    // Set by the server, so the teacher's phone downloads it (ADR 0030)
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
    deletedAt: null,
    ...dates[childId],
  });
}

// The demo students and Mateo share a family without a login. Enrolling one
// again updates this document, so it must exist (ADR 0049)
await db.doc('families/family-demo').set({
  username: 'familia-demo',
  children: [
    ...progress.filter((student) => student.familyUid === 'family-demo'),
    { childId: 'old-student', name: 'Mateo', groupId: '7-1' },
  ].map(({ childId, name, groupId }) => ({
    id: childId,
    name,
    grade: 7,
    groupId,
  })),
  groupIds: ['7-1', '7-2'],
});

// Grades of all subjects (ADR 0044): one document per group and year, with
// complete grades for the first 15 students of each group
const gradesYear = new Date().getFullYear();
for (const groupId of ['7-1', '7-2']) {
  /** @type {Record<string, Record<string, Record<string, number>>>} */
  const grades = {};
  const inGroup = progress.filter((student) => student.groupId === groupId);
  for (const [position, student] of inGroup.slice(0, 15).entries()) {
    grades[student.childId] = Object.fromEntries(
      SUBJECTS.map((subject, subjectIndex) => [
        subject,
        Object.fromEntries(
          [1, 2, 3, 4].map((partial) => [
            `p${partial}`,
            55 + ((position * 7 + subjectIndex * 5 + partial * 3) % 45),
          ]),
        ),
      ]),
    );
  }
  // Cases for the honor roll (ADR 0047). Every subject gets the same grades.
  const sameEverySubject = (/** @type {number[]} */ byPartial) =>
    Object.fromEntries(
      SUBJECTS.map((subject) => [
        subject,
        Object.fromEntries(byPartial.map((grade, i) => [`p${i + 1}`, grade])),
      ]),
    );
  const honorCases = [
    sameEverySubject([95, 96, 95, 97]), // on the honor roll in every partial
    sameEverySubject([90, 91]), // 90 in partial 1 (no); 90.5 → 91 in partial 2 (yes)
    sameEverySubject([90, 90, 90, 90]), // 90: never on the honor roll
    sameEverySubject([92, 92]), // honor roll in 1 and 2; no grades in 3 and 4 (left out)
  ];
  for (const [position, caseGrades] of honorCases.entries()) {
    if (inGroup[position]) grades[inGroup[position].childId] = caseGrades;
  }
  // Cases for the failing list (ADR 0047): 70 passes, 69 fails.
  const failingCases = [
    { math: [65, 75], science: [80, 58] }, // partial 2: math 70 passes, science 69 fails
    { spanish: [50, 50], english: [60, 60], arts: [40, 40] }, // three subjects
  ];
  for (const [offset, subjects] of failingCases.entries()) {
    const student = inGroup[5 + offset];
    if (!student) continue;
    grades[student.childId] = sameEverySubject([85, 85]);
    for (const [subject, byPartial] of Object.entries(subjects)) {
      grades[student.childId][subject] = Object.fromEntries(
        byPartial.map((grade, i) => [`p${i + 1}`, grade]),
      );
    }
  }

  // One grade missing in partial 1: left out of every partial's report
  if (inGroup[4]) delete grades[inGroup[4].childId]?.science?.p1;

  await db.doc(`grades/${groupId}_${gradesYear}`).set({
    groupId,
    year: gradesYear,
    grades,
    updatedAt: FieldValue.serverTimestamp(),
  });
}

// Notices: one per group, one for everyone, and one deleted (ADR 0014).
const notices = [
  {
    id: 'notice-1',
    text: 'Tarea de fracciones\nResolver la página 42, ejercicios 1 al 10.',
    groupIds: ['7-1'],
    toAll: false,
    days: 1,
  },
  {
    id: 'notice-2',
    text: 'Examen el viernes\nTemas: suma y resta de fracciones.',
    groupIds: ['7-2'],
    toAll: false,
    days: 2,
  },
  {
    id: 'notice-3',
    text: 'Reunión de padres\nEl lunes a las 7:00 en el salón.',
    groupIds: ['7-1', '7-2'],
    toAll: true,
    days: 3,
  },
  {
    id: 'notice-4',
    text: 'Aviso borrado\nNo debería verse en la app.',
    groupIds: ['7-1'],
    toAll: false,
    days: 4,
    deleted: true,
  },
];

for (const { id, days, ...data } of notices) {
  await db.doc(`notices/${id}`).set({
    ...data,
    authorUid: 'teacher-1',
    createdAt: daysAgo(days),
    updatedAt: daysAgo(days),
  });
}

// Students for Balam Admin (ADR 0040, ADR 0041). Only a few, to try each case:
// - Ana: a full record, with the guardian.
// - Luis and Sofía: siblings; editing the guardian's phone in one must
//   change it in the other.
// - Mateo: an old record, without sex, birth date or identity number, to
//   fill in with "Editar".
// - Carlos: no family account yet, to try "Crear cuenta a un alumno".
// - Elena: enrolled last school year, to try "Matricular".
// - Lucía: classes up to 67 reviewed; the review of unit 3 is next
//   (the class before exercise 1.13 of unit 3).
// - Pedro: last year is closed, so he has no group ("Sin matrícula").
const guardianMaria = {
  name: 'María López',
  phone: '7123 4567',
  idNumber: null,
};
const guardianPedro = {
  name: 'Pedro Mejía',
  phone: '7765 4321',
  idNumber: '0801-1985-01234',
};
const students = [
  {
    id: 'child-1',
    name: 'Ana',
    groupId: '7-1',
    idNumber: '0801-2014-12345',
    sex: 'F',
    birthDate: '2014-03-09',
    familyUid: 'family-1',
    guardian: guardianMaria,
  },
  {
    id: 'child-2',
    name: 'Luis',
    groupId: '7-1',
    idNumber: null,
    sex: 'M',
    birthDate: '2013-11-20',
    familyUid: 'family-2',
    guardian: guardianPedro,
  },
  {
    id: 'child-3',
    name: 'Sofía',
    groupId: '7-2',
    idNumber: null,
    sex: 'F',
    birthDate: '2014-06-02',
    familyUid: 'family-2',
    guardian: guardianPedro,
  },
  {
    id: 'old-student',
    name: 'Mateo',
    groupId: '7-1',
    familyUid: 'family-demo',
    guardian: { name: 'Rosa Pérez', phone: '7000 1111' },
  },
  {
    id: 'no-family',
    name: 'Carlos Mejía',
    groupId: '7-2',
    idNumber: null,
    sex: 'M',
    birthDate: '2014-01-15',
    familyUid: null,
    guardian: null,
    // Arrived in the middle of the year (ADR 0048)
    enrolledOn: LATE_ENTRY,
  },
  {
    id: 'last-year',
    name: 'Elena Soto',
    groupId: '7-1',
    idNumber: null,
    sex: 'F',
    birthDate: '2013-08-04',
    familyUid: 'family-3',
    guardian: { name: 'Julia Soto', phone: '7222 3333', idNumber: null },
    schoolYear: schoolYear - 1,
  },
  {
    id: 'first-day',
    name: 'Lucía Rivas',
    groupId: '7-1',
    idNumber: null,
    sex: 'F',
    birthDate: '2014-04-18',
    familyUid: 'family-4',
    guardian: { name: 'Marta Rivas', phone: '7444 5555', idNumber: null },
  },
  {
    id: 'closed-year',
    name: 'Pedro Núñez',
    groupId: null,
    lastGroupId: '7-1',
    idNumber: null,
    sex: 'M',
    birthDate: '2013-05-12',
    familyUid: null,
    guardian: null,
    schoolYear: schoolYear - 1,
  },
];
for (const { id, ...data } of students) {
  await db.doc(`students/${id}`).set({
    // Mateo is an old record: it has no school year
    ...(id !== 'old-student' && { schoolYear }),
    ...data,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
    deletedAt: null,
  });
}
// The students that are not in the `progress` list above need theirs
const classTwoEnd = classPoints(CLASSES[1]).at(-1);
// The last class of lesson 2 of unit 3. Fixed id, so adding classes does not
// move Lucía's progress
const lastEquationClass = CLASSES_7.findIndex(({ id }) => id === 'g7-c067');
for (const [id, name, groupId, familyUids, reviewedUpTo, markedUpTo = 0] of [
  ['old-student', 'Mateo', '7-1', ['family-demo'], null],
  ['no-family', 'Carlos Mejía', '7-2', [], null],
  ['last-year', 'Elena Soto', '7-1', ['family-3'], classTwoEnd],
  [
    'first-day',
    'Lucía Rivas',
    '7-1',
    ['family-4'],
    classPoints(CLASSES_7[lastEquationClass]).at(-1),
    lastEquationClass + 1,
  ],
  ['closed-year', 'Pedro Núñez', null, [], classTwoEnd],
  // In 8th grade and still on 7th: the 8-1 list loads 7th grade (ADR 0173)
  ['behind', 'Kevin Paz', '8-1', [], 'g7-c050'],
]) {
  await db.doc(`progress/${id}`).set({
    ...(id === 'no-family' && { enrolledOn: LATE_ENTRY }),
    name,
    groupId,
    familyUids,
    markedUpTo,
    reviewedUpTo,
    wrongExercises: [],
    masteredClasses: [],
    yearStartMastered: 0,
    lastQuizReviewedUpTo: null,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
    deletedAt: null,
  });
}

console.log(
  `Emulator ready. Users: profe, familia1, familia2, familia3, familia4 / secret123. ${progress.length} students.`,
);
