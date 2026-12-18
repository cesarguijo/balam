/**
 * @file Firestore rules tests: check who can read and write families and
 * notices, against the Firestore emulator.
 *
 * They do not run with `npm test`, because they need the emulator on. Run
 * them with `npm run test:rules`, which starts the emulator, runs this
 * folder and stops it.
 */

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, afterEach, before, describe, test } from 'node:test';
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { toReEnrollUpdates } from '../../public/admin/js/re-enroll.js';

/** @type {import('@firebase/rules-unit-testing').RulesTestEnvironment} */
let testEnv;

before(async () => {
  testEnv = await initializeTestEnvironment({
    // A project id starting with `demo-` tells Firebase it is not a real
    // project, so a mistake can never touch the real data.
    projectId: 'demo-balam',
    // Loads the rules from the file, not from the console, so the tests
    // check exactly what `firebase deploy` would publish.
    firestore: { rules: readFileSync('firestore.rules', 'utf8') },
  });
});

// Each test starts with an empty database, so one test's data cannot make
// another pass by accident.
afterEach(async () => {
  await testEnv.clearFirestore();
});

after(async () => {
  await testEnv.cleanup();
});

/**
 * Saves documents skipping the rules, the way the Admin SDK script does.
 * The tests use it to prepare the data before checking the rules.
 * @param {Record<string, object>} documents - Path → data, e.g. `{ 'families/ana': { ... } }`.
 * @returns {Promise<void>} Fulfills when every document is saved.
 */
async function seed(documents) {
  await testEnv.withSecurityRulesDisabled(async (context) => {
    const db = context.firestore();
    for (const [path, data] of Object.entries(documents)) {
      await setDoc(doc(db, path), data);
    }
  });
}

/**
 * A server with two families, one teacher, one notice per group and one
 * notice for both groups: 'ana' is in 7-1, 'luis' in 9-2 and the teacher
 * 'teacher' only teaches 7-1.
 * @returns {Promise<void>} Fulfills when everything is saved.
 */
async function seedSchool() {
  await seed({
    'families/ana': { username: 'ana', children: [], groupIds: ['7-1'] },
    'families/luis': { username: 'luis', children: [], groupIds: ['9-2'] },
    'teachers/teacher': { groupIds: ['7-1'] },
    'notices/notice71': notice(['7-1']),
    'notices/notice92': notice(['9-2']),
    'notices/shared': notice(['7-1', '9-2']),
  });
}

/**
 * Builds a notice with the shape the notices adapter saves.
 * @param {string[]} groupIds - The groups it is for, e.g. `['7-1', '8-2']`.
 * @returns {object} The notice data.
 */
function notice(groupIds) {
  return {
    text: 'Classes suspended',
    groupIds,
    authorUid: 'teacher',
    createdAt: new Date(),
    updatedAt: null,
  };
}

/**
 * Returns the Firestore of a fake user signed in with that uid.
 * @param {string} uid - E.g. 'ana' or 'teacher'.
 * @returns {ReturnType<ReturnType<RulesTestEnvironment['authenticatedContext']>['firestore']>} Their Firestore.
 */
function signedIn(uid) {
  return testEnv.authenticatedContext(uid).firestore();
}

/** @typedef {import('@firebase/rules-unit-testing').RulesTestEnvironment} RulesTestEnvironment */

describe('families', () => {
  // Complete example: read it, then follow the same pattern in the TODOs.
  test('A family reads its own document', async () => {
    // 1. Prepare: the data that already exists on the server.
    await seed({
      'families/ana': { username: 'ana', children: [], groupIds: ['7-1'] },
    });
    // 2. Act as someone: a fake user signed in with uid 'ana'.
    const db = testEnv.authenticatedContext('ana').firestore();
    // 3. Check: the rules must allow it (assertSucceeds) or refuse it
    //    (assertFails).
    await assertSucceeds(getDoc(doc(db, 'families/ana')));
  });

  test("A family cannot read another family's document", async () => {
    await seedSchool();
    await assertFails(getDoc(doc(signedIn('ana'), 'families/luis')));
  });

  test('Without a session nobody reads a family', async () => {
    await seedSchool();
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'families/ana')));
  });

  test('A family cannot write its own document', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('ana'), 'families/ana'), { groupIds: ['9-2'] }),
    );
  });
});

describe('progress', () => {
  /**
   * Saves one student of 'ana' in 7-1 and one of 'luis' in 9-2.
   * @returns {Promise<void>} Fulfills when everything is saved.
   */
  async function seedProgress() {
    await seedSchool();
    const empty = {
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      deletedAt: null,
    };
    await seed({
      'progress/ana-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Ana',
        ...empty,
        masteredClasses: ['g7-c001'],
      },
      'progress/luis-child': {
        groupId: '9-2',
        familyUids: ['luis'],
        name: 'Luis',
        ...empty,
      },
    });
  }

  test("A family reads its child's progress", async () => {
    await seedProgress();
    await assertSucceeds(getDoc(doc(signedIn('ana'), 'progress/ana-child')));
  });

  test("A family cannot read another family's child", async () => {
    await seedProgress();
    await assertFails(getDoc(doc(signedIn('ana'), 'progress/luis-child')));
  });

  test('A teacher reads the progress of their group', async () => {
    await seedProgress();
    await assertSucceeds(
      getDoc(doc(signedIn('teacher'), 'progress/ana-child')),
    );
  });

  test('A teacher reads a whole group with one query', async () => {
    await seedProgress();
    const progressQuery = query(
      collection(signedIn('teacher'), 'progress'),
      where('groupId', '==', '7-1'),
      limit(50),
    );
    await assertSucceeds(getDocs(progressQuery));
  });

  test('A teacher cannot read another group', async () => {
    await seedProgress();
    await assertFails(getDoc(doc(signedIn('teacher'), 'progress/luis-child')));
  });

  test('Without a session nobody reads progress', async () => {
    await seedProgress();
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'progress/ana-child')));
  });

  test('A family marks a class as done', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 1,
      }),
    );
  });

  test('A family may jump classes the teacher already reviewed', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 4,
      }),
    );
  });

  test('A family cannot move its mark back', async () => {
    await seedProgress();
    await seed({
      'progress/ana-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        markedUpTo: 3,
        reviewedUpTo: null,
        wrongExercises: [],
        updatedAt: new Date(),
        deletedAt: null,
      },
    });
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 2,
      }),
    );
  });

  test('A family cannot move its child to another group', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        groupId: '9-2',
        markedUpTo: 1,
      }),
    );
  });

  test("A family cannot change the teacher's review (ADR 0028)", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 1,
        reviewedUpTo: 'g7-c001',
      }),
    );
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        wrongExercises: [],
      }),
    );
  });

  test("A family cannot mark another family's child", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/luis-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 1,
      }),
    );
  });

  test('A teacher saves a review of their group', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        reviewedUpTo: 'g7-c002-e2-b',
        wrongExercises: ['g7-c001-e1-a'],
      }),
    );
  });

  test('A teacher marks a class as not done, only with a list (ADR 0078)', async () => {
    await seedProgress();
    const save = (notDone) =>
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        notDone,
      });
    await assertSucceeds(save(['g7-c001']));
    await assertFails(save('g7-c001'));
  });

  test('A family cannot take a class out of the ones not done (ADR 0078)', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        notDone: ['g7-c001'],
      }),
    );
  });

  test('A teacher can take the marker back to nothing', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        reviewedUpTo: null,
        wrongExercises: [],
      }),
    );
  });

  test('A teacher cannot review another group', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/luis-child'), {
        updatedAt: serverTimestamp(),
        reviewedUpTo: 'g7-c001',
      }),
    );
  });

  test("A teacher cannot change the family's mark or the group", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 5,
      }),
    );
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        groupId: '9-2',
      }),
    );
  });

  test("Nobody changes the student's name from the apps (ADR 0029)", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 1,
        name: 'Anita',
      }),
    );
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        name: 'Anita',
      }),
    );
  });

  test('A teacher marks a student of their group absent (ADR 0031)', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        absences: arrayUnion('2026-12-04'),
      }),
    );
  });

  test('A teacher cannot mark a student of another group absent', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/luis-child'), {
        updatedAt: serverTimestamp(),
        absences: arrayUnion('2026-12-04'),
      }),
    );
  });

  test('A teacher cannot save absences that are not a list', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        absences: '2026-12-04',
      }),
    );
  });

  test('A teacher cannot save a marker that is not a text', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        reviewedUpTo: 7,
      }),
    );
  });

  test('A teacher saves a class a student mastered (ADR 0032)', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayUnion('g7-c002'),
      }),
    );
  });

  test('A teacher saves the first mastered class of an older student', async () => {
    await seedProgress();
    await seed({
      'progress/old-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Old',
        markedUpTo: 0,
        updatedAt: new Date(),
        deletedAt: null,
      },
    });
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/old-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayUnion('g7-c001'),
      }),
    );
  });

  test('A teacher saves the quiz: mastered classes and marker (ADR 0033)', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayUnion('g7-c002'),
        lastQuizReviewedUpTo: 'g7-c005-e3-b',
      }),
    );
  });

  test('A teacher saves a quiz where the student got nothing right', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        lastQuizReviewedUpTo: 'g7-c005-e3-b',
      }),
    );
  });

  test('A teacher cannot save a quiz marker that is not a text', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        lastQuizReviewedUpTo: 5,
      }),
    );
  });

  test("A family cannot change its child's quiz marker", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        lastQuizReviewedUpTo: 'g7-c005-e3-b',
      }),
    );
  });

  test('A teacher cannot save mastered classes in another group', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/luis-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayUnion('g9-c001'),
      }),
    );
  });

  test('A mastered class is never taken away (ADR 0032)', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: ['g7-c002'],
      }),
    );
  });

  test('A mastered class is not counted twice (ADR 0032)', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: ['g7-c001', 'g7-c001'],
      }),
    );
  });

  test('A teacher cannot save mastered classes that are not a list', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: 'g7-c001',
      }),
    );
  });

  test("A family cannot change its child's mastered classes", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayUnion('g7-c002'),
      }),
    );
  });

  test('Nobody changes where the year starts from the apps (ADR 0032)', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        yearStartMastered: 5,
      }),
    );
  });

  test('A teacher removes a class marked by mistake (ADR 0035)', async () => {
    await seedProgress();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayRemove('g7-c001'),
      }),
    );
  });

  test('A teacher removes only one mastered class at a time', async () => {
    await seedProgress();
    await seed({
      'progress/ana-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Ana',
        markedUpTo: 0,
        masteredClasses: ['g7-c001', 'g7-c002'],
        updatedAt: new Date(),
        deletedAt: null,
      },
    });
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: [],
      }),
    );
  });

  test('Removing never goes below where the year started (ADR 0035)', async () => {
    await seedProgress();
    await seed({
      'progress/ana-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Ana',
        markedUpTo: 0,
        masteredClasses: ['g7-c001'],
        yearStartMastered: 1,
        updatedAt: new Date(),
        deletedAt: null,
      },
    });
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayRemove('g7-c001'),
      }),
    );
  });

  test("A family cannot remove its child's mastered classes", async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        masteredClasses: arrayRemove('g7-c001'),
      }),
    );
  });

  test('A write without the server time is refused (ADR 0030)', async () => {
    await seedProgress();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), { markedUpTo: 1 }),
    );
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        reviewedUpTo: 'g7-c001',
        updatedAt: new Date(2020, 0, 1),
      }),
    );
  });

  test('Nobody writes a student taken out (ADR 0030)', async () => {
    await seedProgress();
    await seed({
      'progress/ana-child': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Ana',
        markedUpTo: 0,
        reviewedUpTo: null,
        wrongExercises: [],
        updatedAt: new Date(),
        deletedAt: new Date(),
      },
    });
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        markedUpTo: 1,
      }),
    );
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/ana-child'), {
        updatedAt: serverTimestamp(),
        reviewedUpTo: 'g7-c001',
      }),
    );
  });

  test('A teacher downloads only the changes of a group (ADR 0030)', async () => {
    await seedProgress();
    const changes = query(
      collection(signedIn('teacher'), 'progress'),
      where('groupId', '==', '7-1'),
      where('updatedAt', '>', new Date(0)),
      orderBy('updatedAt'),
      limit(60),
    );
    await assertSucceeds(getDocs(changes));
  });
});

describe('notices: read', () => {
  test('A family reads a notice of its group', async () => {
    await seedSchool();
    await assertSucceeds(getDoc(doc(signedIn('ana'), 'notices/notice71')));
  });

  test('A family cannot read a notice of another group', async () => {
    await seedSchool();
    await assertFails(getDoc(doc(signedIn('ana'), 'notices/notice92')));
  });

  test('Both families read a notice for both of their groups', async () => {
    await seedSchool();
    await assertSucceeds(getDoc(doc(signedIn('ana'), 'notices/shared')));
    await assertSucceeds(getDoc(doc(signedIn('luis'), 'notices/shared')));
  });

  // The rules use `hasAny` and the screen asks with `array-contains`:
  // Firestore must accept that the query only returns allowed notices.
  // The same query getNoticesUpdatedSince sends for a family with two children
  test('A family with two children asks for what changed in both groups', async () => {
    await seedSchool();
    await seed({
      'families/reyes': {
        username: 'reyes',
        children: [],
        groupIds: ['7-1', '9-2'],
      },
    });
    const notices = collection(signedIn('reyes'), 'notices');
    await assertSucceeds(
      getDocs(
        query(
          notices,
          where('groupIds', 'array-contains-any', ['7-1', '9-2']),
          where('updatedAt', '>', new Date(2026, 0, 1)),
          orderBy('updatedAt'),
          limit(50),
        ),
      ),
    );
  });

  test("A family asks for its group's notices", async () => {
    await seedSchool();
    const notices = collection(signedIn('ana'), 'notices');
    await assertSucceeds(
      getDocs(query(notices, where('groupIds', 'array-contains', '7-1'))),
    );
  });

  test("A family cannot ask for another group's notices", async () => {
    await seedSchool();
    const notices = collection(signedIn('ana'), 'notices');
    await assertFails(
      getDocs(query(notices, where('groupIds', 'array-contains', '9-2'))),
    );
  });

  test('A teacher reads a notice of one of their groups', async () => {
    await seedSchool();
    await assertSucceeds(getDoc(doc(signedIn('teacher'), 'notices/notice71')));
  });

  test('A teacher cannot read a notice of another group', async () => {
    await seedSchool();
    await assertFails(getDoc(doc(signedIn('teacher'), 'notices/notice92')));
  });

  test('Without a session nobody reads a notice', async () => {
    await seedSchool();
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'notices/notice71')));
  });

  test('A user with no family and no teacher document reads nothing', async () => {
    await seedSchool();
    await assertFails(getDoc(doc(signedIn('stranger'), 'notices/notice71')));
  });
});

describe('notices: write', () => {
  test('A teacher creates a notice in one of their groups', async () => {
    await seedSchool();
    await assertSucceeds(
      setDoc(doc(signedIn('teacher'), 'notices/new'), notice(['7-1'])),
    );
  });

  test('A teacher cannot create a notice in another group', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('teacher'), 'notices/new'), notice(['9-2'])),
    );
  });

  test('A teacher cannot create a notice with one group that is not theirs', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('teacher'), 'notices/new'), notice(['7-1', '9-2'])),
    );
  });

  test('A teacher cannot create a notice without groups', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('teacher'), 'notices/new'), notice([])),
    );
  });

  test('A family cannot create a notice', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('ana'), 'notices/new'), notice(['7-1'])),
    );
  });

  test('A teacher updates a notice of their group', async () => {
    await seedSchool();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'notices/notice71'), {
        text: 'Classes resume on Monday',
      }),
    );
  });

  test('A teacher cannot move a notice to a group that is not theirs', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'notices/notice71'), {
        groupIds: ['9-2'],
      }),
    );
  });

  test('A teacher cannot update a notice of another group', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'notices/notice92'), {
        text: 'Changed',
      }),
    );
  });

  test('A teacher cannot leave a notice without groups', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'notices/notice71'), {
        groupIds: [],
      }),
    );
  });

  test('A teacher cannot update a notice that also goes to another group', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'notices/shared'), {
        text: 'Changed',
      }),
    );
  });

  test('A family cannot update a notice of its group', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'notices/notice71'), { text: 'Changed' }),
    );
  });

  test('A teacher marks a notice of their group as deleted', async () => {
    await seedSchool();
    await assertSucceeds(
      updateDoc(doc(signedIn('teacher'), 'notices/notice71'), {
        deleted: true,
        updatedAt: new Date(),
      }),
    );
  });

  test('A teacher cannot mark a notice of another group as deleted', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'notices/notice92'), {
        deleted: true,
      }),
    );
  });

  test('A family cannot mark a notice of its group as deleted', async () => {
    await seedSchool();
    await assertFails(
      updateDoc(doc(signedIn('ana'), 'notices/notice71'), { deleted: true }),
    );
  });

  test('Nobody erases a notice, not even the teacher of its group', async () => {
    await seedSchool();
    await assertFails(deleteDoc(doc(signedIn('teacher'), 'notices/notice71')));
  });
});

describe('pushIds', () => {
  test('A family saves its phone with its own groups', async () => {
    await seedSchool(); // 'ana' is in 7-1
    await assertSucceeds(
      setDoc(doc(signedIn('ana'), 'pushIds/ana-phone'), {
        groupIds: ['7-1'],
        updatedAt: new Date(),
      }),
    );
  });

  test('A family cannot subscribe to another group', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('ana'), 'pushIds/ana-phone'), {
        groupIds: ['9-2'],
        updatedAt: new Date(),
      }),
    );
  });

  test('A family cannot sneak another group next to its own', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('ana'), 'pushIds/ana-phone'), {
        groupIds: ['7-1', '9-2'],
        updatedAt: new Date(),
      }),
    );
  });

  test('A family cannot save extra fields', async () => {
    await seedSchool();
    await assertFails(
      setDoc(doc(signedIn('ana'), 'pushIds/ana-phone'), {
        groupIds: ['7-1'],
        updatedAt: new Date(),
        extraField: 'text',
      }),
    );
  });

  test('Nobody reads the saved phones, not even their family', async () => {
    await seed({ 'pushIds/ana-phone': { groupIds: ['7-1'] } });
    await assertFails(getDoc(doc(signedIn('ana'), 'pushIds/ana-phone')));
  });
});

describe('admins', () => {
  test('An admin reads its own document', async () => {
    await seed({ 'admins/cesar': {} });
    await assertSucceeds(getDoc(doc(signedIn('cesar'), 'admins/cesar')));
  });

  test("An admin cannot read another admin's document", async () => {
    await seed({ 'admins/cesar': {}, 'admins/otro': {} });
    await assertFails(getDoc(doc(signedIn('cesar'), 'admins/otro')));
  });

  test('Nobody writes an admin document from the app', async () => {
    await assertFails(setDoc(doc(signedIn('cesar'), 'admins/cesar'), {}));
  });
});

describe('schoolDays', () => {
  test('An admin writes and reads the school days of a month', async () => {
    await seed({ 'admins/cesar': {} });
    const ref = doc(signedIn('cesar'), 'schoolDays/7-1_2027-03');
    await assertSucceeds(setDoc(ref, { groupId: '7-1', days: 18 }));
    await assertSucceeds(getDoc(ref));
  });

  test('A teacher or a family cannot write them', async () => {
    await seed({ 'teachers/teacher': { groupIds: ['7-1'] } });
    await assertFails(
      setDoc(doc(signedIn('teacher'), 'schoolDays/7-1_2027-03'), { days: 18 }),
    );
  });
});

describe('grades', () => {
  test('An admin writes and reads the grades of a group', async () => {
    await seed({ 'admins/cesar': {} });
    const ref = doc(signedIn('cesar'), 'grades/7-1_2027');
    await assertSucceeds(
      setDoc(ref, { groupId: '7-1', grades: { kid1: { math: { p1: 80 } } } }),
    );
    await assertSucceeds(getDoc(ref));
  });

  test('A family or a teacher cannot read or write them', async () => {
    await seed({
      'teachers/teacher': { groupIds: ['7-1'] },
      'grades/7-1_2027': { groupId: '7-1', grades: {} },
    });
    for (const uid of ['teacher', 'family']) {
      const ref = doc(signedIn(uid), 'grades/7-1_2027');
      await assertFails(getDoc(ref));
      await assertFails(setDoc(ref, { grades: {} }));
    }
  });
});

describe('students', () => {
  test('An admin reads a progress document, for the attendance report', async () => {
    await seed({
      'admins/cesar': {},
      'progress/kid1': { groupId: '7-1', familyUids: ['ana'], absences: [] },
    });
    await assertSucceeds(getDoc(doc(signedIn('cesar'), 'progress/kid1')));
  });

  test('An admin reads a student', async () => {
    await seed({
      'admins/cesar': {},
      'students/kid1': { name: 'Kid One' },
    });
    await assertSucceeds(getDoc(doc(signedIn('cesar'), 'students/kid1')));
  });

  test('An admin writes a student', async () => {
    await seed({ 'admins/cesar': {} });
    await assertSucceeds(
      setDoc(doc(signedIn('cesar'), 'students/kid1'), { name: 'Kid One' }),
    );
  });

  test('An admin cannot delete a student (deletedAt is used instead)', async () => {
    await seed({
      'admins/cesar': {},
      'students/kid1': { name: 'Kid One' },
    });
    await assertFails(deleteDoc(doc(signedIn('cesar'), 'students/kid1')));
  });

  test('A family cannot read a student', async () => {
    await seed({
      'families/ana': {
        username: 'ana',
        children: ['kid1'],
        groupIds: ['7-1'],
      },
      'students/kid1': { name: 'Kid One' },
    });
    await assertFails(getDoc(doc(signedIn('ana'), 'students/kid1')));
  });

  test('A teacher cannot read a student', async () => {
    await seed({
      'teachers/teacher': { groupIds: ['7-1'] },
      'students/kid1': { name: 'Kid One' },
    });
    await assertFails(getDoc(doc(signedIn('teacher'), 'students/kid1')));
  });

  test('A family cannot write a student', async () => {
    await seed({
      'families/ana': {
        username: 'ana',
        children: ['kid1'],
        groupIds: ['7-1'],
      },
    });
    await assertFails(
      setDoc(doc(signedIn('ana'), 'students/kid1'), { name: 'Kid One' }),
    );
  });

  test('Without a session nobody reads a student', async () => {
    await seed({ 'students/kid1': { name: 'Kid One' } });
    const db = testEnv.unauthenticatedContext().firestore();
    await assertFails(getDoc(doc(db, 'students/kid1')));
  });
});

describe('enrollment (ADR 0038)', () => {
  /**
   * Writes the three documents of a new family in one batch, as the
   * enrollment adapter does.
   * @param {string} uid - Who signs in.
   */
  function enrollBatch(uid) {
    const db = signedIn(uid);
    const batch = writeBatch(db);
    batch.set(doc(db, 'families/newfam'), {
      name: 'López, María',
      children: [{ id: 'kid9', name: 'Ana', grade: 7, groupId: '7-1' }],
      groupIds: ['7-1'],
    });
    batch.set(doc(db, 'createdAccounts/newfam'), {
      username: 'marialopez2026',
    });
    batch.set(doc(db, 'students/kid9'), { name: 'Ana', groupId: '7-1' });
    batch.set(doc(db, 'progress/kid9'), {
      groupId: '7-1',
      familyUids: ['newfam'],
      name: 'Ana',
      markedUpTo: 0,
    });
    return batch.commit();
  }

  test('An admin creates family, student and progress in one batch', async () => {
    await seed({ 'admins/cesar': {} });
    await assertSucceeds(enrollBatch('cesar'));
  });

  test('A teacher cannot enroll a student', async () => {
    await seedSchool();
    await assertFails(enrollBatch('teacher'));
  });

  test('A family cannot create another family', async () => {
    await seedSchool();
    await assertFails(enrollBatch('ana'));
  });

  test('An admin cannot overwrite an existing family', async () => {
    await seed({
      'admins/cesar': {},
      'families/ana': { name: 'x', children: [], groupIds: ['7-1'] },
    });
    await assertFails(
      setDoc(doc(signedIn('cesar'), 'families/ana'), { groupIds: ['9-2'] }),
    );
  });
});

describe('createdAccounts (ADR 0038)', () => {
  test('An admin reads the accounts', async () => {
    await seed({
      'admins/cesar': {},
      'createdAccounts/ana': { username: 'ana' },
    });
    await assertSucceeds(getDoc(doc(signedIn('cesar'), 'createdAccounts/ana')));
  });

  test('A family cannot read its own credentials', async () => {
    await seed({ 'createdAccounts/ana': { username: 'ana' } });
    await assertFails(getDoc(doc(signedIn('ana'), 'createdAccounts/ana')));
  });

  test('A teacher cannot read the accounts', async () => {
    await seedSchool();
    await seed({ 'createdAccounts/ana': { username: 'ana' } });
    await assertFails(getDoc(doc(signedIn('teacher'), 'createdAccounts/ana')));
  });

  test('An admin cannot edit an account', async () => {
    await seed({
      'admins/cesar': {},
      'createdAccounts/ana': { username: 'ana' },
    });
    await assertFails(
      setDoc(doc(signedIn('cesar'), 'createdAccounts/ana'), { username: 'x' }),
    );
  });
});

describe('adding a child to a family (ADR 0039)', () => {
  const ana = { id: 'kid1', name: 'Ana', grade: 7, groupId: '7-1' };
  const luis = { id: 'kid2', name: 'Luis', grade: 5, groupId: '5-2' };

  /** A family with one child and an admin. */
  async function seedFamily() {
    await seed({
      'admins/cesar': {},
      'teachers/teacher': { groupIds: ['7-1'] },
      'families/ana': {
        name: 'María López',
        children: [ana],
        groupIds: ['7-1'],
      },
    });
  }

  /**
   * Adds Luis in one batch, as the addChild adapter does.
   * @param {string} uid - Who signs in.
   */
  function addChildBatch(uid) {
    const db = signedIn(uid);
    const batch = writeBatch(db);
    batch.update(doc(db, 'families/ana'), {
      children: arrayUnion(luis),
      groupIds: arrayUnion('5-2'),
    });
    batch.set(doc(db, 'students/kid2'), { name: 'Luis', familyUid: 'ana' });
    batch.set(doc(db, 'progress/kid2'), {
      groupId: '5-2',
      familyUids: ['ana'],
      name: 'Luis',
      markedUpTo: 0,
    });
    return batch.commit();
  }

  test('An admin adds a child, its student and progress in one batch', async () => {
    await seedFamily();
    await assertSucceeds(addChildBatch('cesar'));
  });

  test('An admin adds a sibling in a group the family already has', async () => {
    await seedFamily();
    const twin = { id: 'kid3', name: 'Eva', grade: 7, groupId: '7-1' };
    await assertSucceeds(
      updateDoc(doc(signedIn('cesar'), 'families/ana'), {
        children: arrayUnion(twin),
        groupIds: arrayUnion('7-1'),
      }),
    );
  });

  test('A family cannot add a child to itself', async () => {
    await seedFamily();
    await assertFails(addChildBatch('ana'));
  });

  test('A teacher cannot add a child', async () => {
    await seedFamily();
    await assertFails(addChildBatch('teacher'));
  });

  test('An admin cannot change the family name', async () => {
    await seedFamily();
    await assertFails(
      updateDoc(doc(signedIn('cesar'), 'families/ana'), {
        name: 'Otro nombre',
        children: arrayUnion(luis),
      }),
    );
  });

  test('An admin cannot remove a child', async () => {
    await seedFamily();
    await assertFails(
      updateDoc(doc(signedIn('cesar'), 'families/ana'), {
        children: arrayRemove(ana),
      }),
    );
  });

  test('An admin cannot replace a child with another', async () => {
    await seedFamily();
    await assertFails(
      updateDoc(doc(signedIn('cesar'), 'families/ana'), { children: [luis] }),
    );
  });
});

describe('linking a family to a student (ADR 0040)', () => {
  /** An admin, a teacher and a student with no family. */
  async function seedStudentWithoutFamily() {
    await seed({
      'admins/cesar': {},
      'teachers/teacher': { groupIds: ['7-1'] },
      'progress/kid1': {
        groupId: '7-1',
        familyUids: [],
        name: 'Ana',
        markedUpTo: 0,
        deletedAt: null,
      },
    });
  }

  /**
   * Links the family `ana` to the student, as the adapter does.
   * @param {string} uid - Who signs in.
   */
  function linkBatch(uid) {
    const db = signedIn(uid);
    const batch = writeBatch(db);
    batch.set(doc(db, 'families/ana'), {
      name: 'María López',
      children: [{ id: 'kid1', name: 'Ana', grade: 7, groupId: '7-1' }],
      groupIds: ['7-1'],
    });
    batch.update(doc(db, 'students/kid1'), { familyUid: 'ana' });
    batch.update(doc(db, 'progress/kid1'), {
      familyUids: arrayUnion('ana'),
      updatedAt: serverTimestamp(),
    });
    return batch.commit();
  }

  test('An admin links a family to the student', async () => {
    await seedStudentWithoutFamily();
    await seed({ 'students/kid1': { name: 'Ana', familyUid: null } });
    await assertSucceeds(linkBatch('cesar'));
  });

  test('A teacher cannot link a family', async () => {
    await seedStudentWithoutFamily();
    await assertFails(
      updateDoc(doc(signedIn('teacher'), 'progress/kid1'), {
        familyUids: arrayUnion('ana'),
        updatedAt: serverTimestamp(),
      }),
    );
  });

  test('Only an admin changes the enrollment date (ADR 0048)', async () => {
    await seedStudentWithoutFamily();
    const change = (uid) =>
      updateDoc(doc(signedIn(uid), 'progress/kid1'), {
        enrolledOn: '2026-06-15',
        updatedAt: serverTimestamp(),
      });
    await assertFails(change('teacher'));
    await assertSucceeds(change('cesar'));
  });

  /**
   * Withdraws the student, as the adapter does.
   * @param {string} uid - Who signs in.
   * @param {object} [extra] - Fields to add or replace in `progress`.
   */
  function withdrawBatch(uid, extra = {}) {
    const db = signedIn(uid);
    const change = {
      withdrawnOn: '2026-06-15',
      updatedAt: serverTimestamp(),
    };
    const batch = writeBatch(db);
    batch.update(doc(db, 'students/kid1'), change);
    batch.update(doc(db, 'progress/kid1'), { ...change, ...extra });
    return batch.commit();
  }

  test('An admin withdraws a student and corrects the date later (ADR 0048)', async () => {
    await seedStudentWithoutFamily();
    await seed({ 'students/kid1': { name: 'Ana', deletedAt: null } });
    await assertSucceeds(withdrawBatch('cesar'));
    await assertSucceeds(withdrawBatch('cesar', { withdrawnOn: '2026-06-12' }));
  });

  test('Only an admin withdraws a student, in both documents', async () => {
    await seedStudentWithoutFamily();
    await seed({
      'students/kid1': { name: 'Ana', deletedAt: null },
      'progress/kid2': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Luis',
        deletedAt: null,
      },
    });
    const change = {
      withdrawnOn: '2026-06-15',
      updatedAt: serverTimestamp(),
    };
    for (const uid of ['teacher', 'ana']) {
      const db = signedIn(uid);
      await assertFails(updateDoc(doc(db, 'students/kid1'), change));
      await assertFails(updateDoc(doc(db, 'progress/kid2'), change));
    }
  });

  test('Withdrawing changes nothing else and needs the date', async () => {
    await seedStudentWithoutFamily();
    await seed({ 'students/kid1': { name: 'Ana', deletedAt: null } });
    await assertFails(withdrawBatch('cesar', { markedUpTo: 5 }));
    await assertFails(withdrawBatch('cesar', { withdrawnOn: null }));
    await assertFails(withdrawBatch('cesar', { deletedAt: serverTimestamp() }));
  });

  test('An admin cannot add two families at once', async () => {
    await seedStudentWithoutFamily();
    await assertFails(
      updateDoc(doc(signedIn('cesar'), 'progress/kid1'), {
        familyUids: ['ana', 'luis'],
        updatedAt: serverTimestamp(),
      }),
    );
  });

  test('An admin cannot change anything else while linking', async () => {
    await seedStudentWithoutFamily();
    await assertFails(
      updateDoc(doc(signedIn('cesar'), 'progress/kid1'), {
        familyUids: arrayUnion('ana'),
        markedUpTo: 5,
        updatedAt: serverTimestamp(),
      }),
    );
  });
});

describe('enrolling again (ADR 0049)', () => {
  const luis = { id: 'kid1', name: 'Luis', grade: 7, groupId: '7-1' };
  const eva = { id: 'kid2', name: 'Eva', grade: 8, groupId: '8-2' };
  const movedLuis = { ...luis, grade: 8, groupId: '8-1' };

  /** Luis withdrew from 7-1; his family `ana` has another child, Eva. */
  async function seedStudent() {
    await seed({
      'admins/cesar': {},
      'teachers/teacher': { groupIds: ['7-1', '8-1'] },
      'families/ana': {
        name: 'María López',
        children: [luis, eva],
        groupIds: ['7-1', '8-2'],
      },
      'students/kid1': { name: 'Luis', groupId: '7-1', familyUid: 'ana' },
      'progress/kid1': {
        groupId: '7-1',
        familyUids: ['ana'],
        name: 'Luis',
        withdrawnOn: '2027-06-15',
        markedUpTo: 1,
        reviewedUpTo: 'g7-c001',
        wrongExercises: ['g7-c001'],
        masteredClasses: ['g7-c001'],
        yearStartMastered: 0,
        deletedAt: null,
      },
    });
  }

  /**
   * Enrolls Luis in 8-1, as the reEnroll adapter does.
   * @param {string} uid - Who signs in.
   * @param {string | null} firstClass - The class the admin chose.
   */
  function reEnroll(uid, firstClass = null) {
    const db = signedIn(uid);
    const studentRef = doc(db, 'students/kid1');
    const progressRef = doc(db, 'progress/kid1');
    const familyRef = doc(db, 'families/ana');
    return runTransaction(db, async (transaction) => {
      await transaction.get(studentRef);
      const progress = await transaction.get(progressRef);
      const family = await transaction.get(familyRef);
      const updates = toReEnrollUpdates({
        studentId: 'kid1',
        placement: { grade: 8, section: 1, enrolledOn: '2027-12-01' },
        firstClass,
        progress: /** @type {any} */ (progress.data()),
        family: /** @type {any} */ (family.data()),
        classes: [{ id: 'g7-c001' }, { id: 'g7-c002' }, { id: 'g8-c001' }],
        lastDay: '2027-10-30',
      });
      const stamp = { updatedAt: serverTimestamp() };
      transaction.update(studentRef, { ...updates.studentUpdate, ...stamp });
      transaction.update(progressRef, { ...updates.progressUpdate, ...stamp });
      transaction.update(familyRef, updates.familyUpdate);
    });
  }

  /** What `progress` gets, to change one field at a time. */
  const progressChange = {
    groupId: '8-1',
    enrolledOn: '2027-12-01',
    withdrawnOn: null,
    reviewedUpTo: 'g7-c001',
    wrongExercises: ['g7-c001'],
    masteredClasses: ['g7-c001'],
    yearStartMastered: 1,
    yearStartReviewed: 1,
    updatedAt: serverTimestamp(),
  };

  test('An admin enrolls a student again', async () => {
    await seedStudent();
    await assertSucceeds(reEnroll('cesar'));
    await testEnv.withSecurityRulesDisabled(async (context) => {
      const snapshot = await getDoc(doc(context.firestore(), 'families/ana'));
      assert.deepEqual(snapshot.data(), {
        name: 'María López',
        children: [movedLuis, eva],
        groupIds: ['8-2', '8-1'],
      });
    });
  });

  test('An admin enrolls a student again from a later class', async () => {
    await seedStudent();
    await assertSucceeds(reEnroll('cesar', 'g8-c001'));
  });

  test('Saving the same enrollment twice works', async () => {
    await seedStudent();
    await assertSucceeds(reEnroll('cesar'));
    await assertSucceeds(reEnroll('cesar'));
  });

  test('Only an admin writes each of the three documents', async () => {
    await seedStudent();
    for (const uid of ['teacher', 'ana']) {
      const db = signedIn(uid);
      await assertFails(
        updateDoc(doc(db, 'students/kid1'), { groupId: '8-1' }),
      );
      await assertFails(updateDoc(doc(db, 'progress/kid1'), progressChange));
      await assertFails(
        updateDoc(doc(db, 'families/ana'), {
          children: [movedLuis, eva],
          groupIds: ['8-1', '8-2'],
        }),
      );
    }
  });

  test('A teacher cannot read a family, and an admin cannot list them', async () => {
    await seedStudent();
    await assertFails(getDoc(doc(signedIn('teacher'), 'families/ana')));
    await assertFails(
      getDocs(query(collection(signedIn('cesar'), 'families'), limit(1))),
    );
  });

  for (const [what, change] of [
    ['remove a child', { children: [movedLuis] }],
    ['add two children', { children: [movedLuis, eva, luis, luis] }],
    ['replace a child', { children: [luis, { ...eva, id: 'kid9' }] }],
    ['repeat a child in place of another', { children: [luis, luis] }],
    ['rename a child', { children: [{ ...movedLuis, name: 'Leo' }, eva] }],
    [
      'move two children at once',
      { children: [movedLuis, { ...eva, grade: 9, groupId: '9-1' }] },
    ],
    ['change the family name', { children: [movedLuis, eva], name: 'Otro' }],
    ['break the groups', { children: [movedLuis, eva], groupIds: '8-1' }],
  ]) {
    test(`In families, an admin cannot ${what}`, async () => {
      await seedStudent();
      await assertFails(
        updateDoc(doc(signedIn('cesar'), 'families/ana'), change),
      );
    });
  }

  test('In progress, the base change is valid', async () => {
    await seedStudent();
    await assertSucceeds(
      updateDoc(doc(signedIn('cesar'), 'progress/kid1'), progressChange),
    );
  });

  for (const [what, change] of [
    ['change another field', { markedUpTo: 5 }],
    ['change the families', { familyUids: ['ana', 'luis'] }],
    ['lose a mastered class', { masteredClasses: [], yearStartMastered: 0 }],
    ['count the mastered classes wrong', { yearStartMastered: 0 }],
    ['count the reviewed classes below zero', { yearStartReviewed: -1 }],
    ['keep the student withdrawn', { withdrawnOn: '2027-06-15' }],
    ['leave the student without a group', { groupId: null }],
    ['skip updatedAt', { updatedAt: new Date(0) }],
  ]) {
    test(`In progress, an admin cannot ${what}`, async () => {
      await seedStudent();
      await assertFails(
        updateDoc(doc(signedIn('cesar'), 'progress/kid1'), {
          ...progressChange,
          ...change,
        }),
      );
    });
  }
});
