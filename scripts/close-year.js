/**
 * @file Closes the school year (ADR 0049). Run it once a year, after printing
 * the last report. Students not yet enrolled for the new year lose their
 * group (kept in `students.lastGroupId`), their families stop reading its
 * notices, and `pushIds` is emptied. Nothing else is deleted.
 *
 * Without `--save` it only says what it would do. It refuses to save before
 * the school year's last day. If it stops halfway, run it again: it continues
 * where it stopped.
 *
 * It uses the Admin SDK (full permissions), so it only runs here. The
 * private key lives in `scripts/service-account.json`, ignored by Git.
 *
 * Usage:
 *   node scripts/close-year.js              (only shows)
 *   node scripts/close-year.js --save       (saves)
 * Add `--emulator` to use the emulator, on any date.
 */

import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { dayFromDate } from '../public/js/dates.js';
import { SCHOOL_YEAR } from '../public/js/school-year.js';
import {
  canClose,
  familiesToUpdate,
  studentsToClose,
} from './close-year-plan.js';

/** A Firestore batch accepts up to 500 writes; each student makes two. */
const BATCH_SIZE = 200;

// parseArgs stops on a misspelled option
const { values: options } = parseArgs({
  options: { save: { type: 'boolean' }, emulator: { type: 'boolean' } },
});
const { lastDay } = SCHOOL_YEAR;

if (
  options.save &&
  !options.emulator &&
  !canClose(dayFromDate(new Date()), lastDay)
) {
  console.error(`The school year ends on ${lastDay}. Nothing was saved.`);
  process.exit(1);
}

if (options.emulator) {
  process.env.FIRESTORE_EMULATOR_HOST = '127.0.0.1:8080';
  initializeApp({ projectId: 'balam-math' });
} else {
  // Otherwise this variable would send the real run to the emulator
  delete process.env.FIRESTORE_EMULATOR_HOST;
  const keyUrl = new URL('./service-account.json', import.meta.url);
  initializeApp({ credential: cert(JSON.parse(readFileSync(keyUrl, 'utf8'))) });
}

const db = getFirestore();

/**
 * Saves a list in batches.
 * @template T
 * @param {T[]} items
 * @param {(batch: FirebaseFirestore.WriteBatch, item: T) => void} write - Adds the item's writes to the batch.
 */
async function saveAll(items, write) {
  for (let start = 0; start < items.length; start += BATCH_SIZE) {
    const batch = db.batch();
    for (const item of items.slice(start, start + BATCH_SIZE)) {
      write(batch, item);
    }
    await batch.commit();
  }
}

const [studentDocs, familyDocs, progressDocs, pushDocs] = await Promise.all([
  db.collection('students').get(),
  db.collection('families').get(),
  // Only to know which ones exist
  db.collection('progress').select().get(),
  db.collection('pushIds').select().get(),
]);
const students = studentDocs.docs.map((document) => ({
  id: document.id,
  groupId: document.data().groupId ?? null,
  enrolledOn: document.data().enrolledOn ?? null,
}));
const families = familyDocs.docs.map((document) => ({
  id: document.id,
  children: document.data().children ?? [],
  groupIds: document.data().groupIds ?? [],
}));
// Saving fails if a document changed after this read, e.g. if an admin
// enrolled the student meanwhile
const readTimes = new Map(
  [...studentDocs.docs, ...familyDocs.docs].map((document) => [
    document.ref.path,
    document.updateTime,
  ]),
);
const progressIds = new Set(progressDocs.docs.map(({ id }) => id));

const closing = studentsToClose(students, lastDay);
// Once every student is closed there is nothing to do: the phones saved
// since then must keep their notifications
const isDone = closing.length === 0;
const changedFamilies = isDone
  ? []
  : familiesToUpdate(families, students, lastDay);
const phones = isDone ? [] : pushDocs.docs;

console.log(`School year that ends on ${lastDay}:`);
console.log(
  `- ${closing.length} of ${students.length} students lose their group`,
);
console.log(
  `- ${changedFamilies.length} of ${families.length} families change`,
);
console.log(`- ${phones.length} phones removed from pushIds`);

// They cannot be enrolled again, so they keep their group until someone looks
const studentIds = new Set(students.map(({ id }) => id));
const orphans = [...progressIds].filter((id) => !studentIds.has(id));
if (orphans.length > 0) {
  console.warn(
    `Not touched, progress without a students record: ${orphans.join(', ')}`,
  );
}

if (!options.save) {
  console.log('Nothing was saved. To save, add --save');
} else {
  // Students go last: if it stops before, the next run starts again
  await saveAll(phones, (batch, document) => batch.delete(document.ref));
  await saveAll(changedFamilies, (batch, { id, groupIds }) => {
    const path = `families/${id}`;
    batch.update(
      db.doc(path),
      { groupIds },
      { lastUpdateTime: readTimes.get(path) },
    );
  });
  await saveAll(closing, (batch, { id, groupId }) => {
    const path = `students/${id}`;
    const change = { groupId: null, updatedAt: FieldValue.serverTimestamp() };
    batch.update(
      db.doc(path),
      { ...change, lastGroupId: groupId },
      { lastUpdateTime: readTimes.get(path) },
    );
    if (progressIds.has(id)) batch.update(db.doc(`progress/${id}`), change);
  });
  console.log('Saved.');
}
