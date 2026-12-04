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
 * - familia1: one child (Ana, 7-1).
 * - familia2: two siblings (Luis 7-1, Sofía 7-2), to test that a notice
 *   for both groups shows only once.
 */

import { initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, Timestamp } from 'firebase-admin/firestore';

// Ports from firebase.json. Set before initializeApp so the Admin SDK
// talks to the emulator instead of the real project.
process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
process.env.FIREBASE_AUTH_EMULATOR_HOST = '127.0.0.1:9099';

initializeApp({ projectId: 'balam-math' });

/** Same domain as `public/js/firebase/session-adapter.js`. */
const EMAIL_DOMAIN = 'balam.local';
const PASSWORD = 'secret123';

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
  ],
  homeroomGroupId: '7-1',
  groupIds: ['7-1', '7-2'],
});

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

// Progress of each child (ADR 0024 and 0026), one case each:
// - Ana: 4 classes marked, one waiting for the teacher and two to fix
//   (class 2 has two wrong items). The oldest to fix is the current task;
//   the next one shows the "needs fixing" row on the path.
// - Luis: class 1 to fix, both exercises wrong (the help box lists two skills).
// - Sofía: just starting.
const progress = [
  {
    childId: 'child-1',
    groupId: '7-1',
    familyUid: 'family-1',
    markedUpTo: 4,
    notReviewed: ['g7-c004'],
    needsFixing: ['g7-c002', 'g7-c003'],
    wrongExercises: ['g7-c002-e2-b', 'g7-c002-e3-a'],
  },
  {
    childId: 'child-2',
    groupId: '7-1',
    familyUid: 'family-2',
    markedUpTo: 1,
    notReviewed: [],
    needsFixing: ['g7-c001'],
    wrongExercises: ['g7-c001-e1-b', 'g7-c001-e1-d'],
  },
  {
    childId: 'child-3',
    groupId: '7-2',
    familyUid: 'family-2',
    markedUpTo: 0,
    notReviewed: [],
    needsFixing: [],
    wrongExercises: [],
  },
];
for (const { childId, familyUid, ...data } of progress) {
  await db.doc(`progress/${childId}`).set({ ...data, familyUids: [familyUid] });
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

console.log('Emulator ready. Users: profe, familia1, familia2 / secret123');
