/**
 * @file One-time script (ADR 0040): fills in `createdAt`, `updatedAt`,
 * `deletedAt` and `idNumber` in the `students` documents written before the
 * ADR, so the admin's student list can see them.
 *
 * `createdAt` and `updatedAt` take the time the document was created in
 * Firestore, which is the real enrollment date. Documents that already
 * have the fields are not touched, so it is safe to run it twice.
 *
 * It uses the Admin SDK (full permissions), so it only runs here. The
 * private key lives in `scripts/service-account.json`, ignored by Git.
 *
 * Usage:
 *   node scripts/backfill-students.js
 */

import { readFileSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

/** A Firestore batch accepts up to 500 writes; this leaves room. */
const BATCH_SIZE = 400;

const keyUrl = new URL('./service-account.json', import.meta.url);
initializeApp({ credential: cert(JSON.parse(readFileSync(keyUrl, 'utf8'))) });

const db = getFirestore();
const snapshot = await db.collection('students').get();

// Only the documents that lack a date or the other new fields
const pending = snapshot.docs.filter((document) => {
  const data = document.data();
  return (
    data.createdAt === undefined ||
    data.updatedAt === undefined ||
    data.deletedAt === undefined ||
    data.idNumber === undefined
  );
});

for (let start = 0; start < pending.length; start += BATCH_SIZE) {
  const batch = db.batch();
  for (const document of pending.slice(start, start + BATCH_SIZE)) {
    const data = document.data();
    const created = data.createdAt ?? document.createTime;
    batch.update(document.ref, {
      createdAt: created,
      updatedAt: data.updatedAt ?? created,
      deletedAt: data.deletedAt ?? null,
      idNumber: data.idNumber ?? null,
    });
  }
  await batch.commit();
}

console.log(
  `${pending.length} of ${snapshot.size} students updated; the rest were already complete.`,
);
