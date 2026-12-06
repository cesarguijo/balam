/**
 * @file Adapter that keeps the personality data in the phone's IndexedDB
 * (ADR 0046). It never reaches Firebase. Both apps live on the same site, so
 * the teachers' app writes the order and presentation tags and Balam Admin
 * reads them. The anecdotal notes share this database.
 */

const DB_NAME = 'balam-personality';
const TAGS = 'tags';
const NOTES = 'notes';

/**
 * @typedef {object} OrderTag
 * @property {string} id - Student and class, see `tagId`.
 * @property {string} studentId
 * @property {number} partial - 1 to 4.
 * @property {string} classId
 * @property {string} tag - `'B'`, `'MB'` or `'S'`.
 */

/** @typedef {import('../admin/js/notes.js').Note} Note */

/**
 * Opens the database, creating each store the first time (version 2 added the notes).
 * @returns {Promise<IDBDatabase>}
 */
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 2);
    request.onupgradeneeded = () => {
      const db = request.result;
      for (const name of [TAGS, NOTES]) {
        if (!db.objectStoreNames.contains(name)) {
          db.createObjectStore(name, { keyPath: 'id' });
        }
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Runs one request on a store and waits for its result.
 * @template T
 * @param {string} storeName
 * @param {IDBTransactionMode} mode
 * @param {(store: IDBObjectStore) => IDBRequest<T>} makeRequest
 * @returns {Promise<T>}
 */
async function run(storeName, mode, makeRequest) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const store = db.transaction(storeName, mode).objectStore(storeName);
    const request = makeRequest(store);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).finally(() => db.close());
}

/**
 * The tags of one student in one partial.
 * @param {string} studentId
 * @param {number} partial
 * @returns {Promise<Record<string, string>>} Class id → tag.
 */
export async function getTags(studentId, partial) {
  // Ids start with "studentId:", so this range holds all the student's tags
  const range = IDBKeyRange.bound(`${studentId}:`, `${studentId}:￿`);
  /** @type {OrderTag[]} */
  const all = await run(TAGS, 'readonly', (store) => store.getAll(range));
  return Object.fromEntries(
    all
      .filter((item) => item.partial === partial)
      .map((item) => [item.classId, item.tag]),
  );
}

/**
 * Saves (or replaces) the tag of a class.
 * @param {OrderTag} item
 * @returns {Promise<void>}
 */
export async function saveTag(item) {
  await run(TAGS, 'readwrite', (store) => store.put(item));
}

/**
 * Takes the tag off a class.
 * @param {string} id - See `tagId`.
 * @returns {Promise<void>}
 */
export async function deleteTag(id) {
  await run(TAGS, 'readwrite', (store) => store.delete(id));
}

/**
 * The notes of one student.
 * @param {string} studentId
 * @returns {Promise<Note[]>}
 */
export async function getNotes(studentId) {
  // Ids start with "studentId:", so this range holds all the student's notes
  const range = IDBKeyRange.bound(`${studentId}:`, `${studentId}:\uffff`);
  return run(NOTES, 'readonly', (store) => store.getAll(range));
}

/**
 * Saves a note.
 * @param {Note} note
 * @returns {Promise<void>}
 */
export async function saveNote(note) {
  await run(NOTES, 'readwrite', (store) => store.put(note));
}

/**
 * Every tag, for the backup.
 * @returns {Promise<OrderTag[]>}
 */
export function getAllTags() {
  return run(TAGS, 'readonly', (store) => store.getAll());
}

/**
 * Every note, for the backup.
 * @returns {Promise<Note[]>}
 */
export function getAllNotes() {
  return run(NOTES, 'readonly', (store) => store.getAll());
}

/**
 * Saves many tags and notes at once, e.g. when restoring a backup.
 * @param {{ tags: OrderTag[], notes: Note[] }} data
 * @returns {Promise<void>}
 */
export async function savePersonality({ tags, notes }) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction([TAGS, NOTES], 'readwrite');
    for (const item of tags) transaction.objectStore(TAGS).put(item);
    for (const note of notes) transaction.objectStore(NOTES).put(note);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
  });
}
