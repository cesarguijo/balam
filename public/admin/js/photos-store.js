/**
 * @file Adapter that keeps student photos in the device's IndexedDB
 * (ADR 0038). Photos are never uploaded. Each photo is a small JPEG data URL
 * saved under the student's id. Also reads a picked image file and shrinks it.
 */

import { fitInside, PHOTO_MAX_SIDE } from './photos.js';

const DB_NAME = 'balam-admin-photos';
const STORE = 'photos';

/**
 * Opens the database, creating the photo store the first time.
 * @returns {Promise<IDBDatabase>}
 */
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Runs one request on the photo store and waits for its result.
 * @template T
 * @param {IDBTransactionMode} mode
 * @param {(store: IDBObjectStore) => IDBRequest<T>} makeRequest
 * @returns {Promise<T>}
 */
async function run(mode, makeRequest) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const request = makeRequest(db.transaction(STORE, mode).objectStore(STORE));
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  }).finally(() => db.close());
}

/**
 * The saved photo of a student.
 * @param {string} studentId
 * @returns {Promise<string | null>} Data URL, or null if there is none.
 */
export async function getPhoto(studentId) {
  return (await run('readonly', (store) => store.get(studentId))) ?? null;
}

/**
 * Saves (or replaces) the photo of a student.
 * @param {string} studentId
 * @param {string} dataUrl
 * @returns {Promise<void>}
 */
export async function savePhoto(studentId, dataUrl) {
  await run('readwrite', (store) => store.put(dataUrl, studentId));
}

/**
 * Deletes the photo of a student.
 * @param {string} studentId
 * @returns {Promise<void>}
 */
export async function deletePhoto(studentId) {
  await run('readwrite', (store) => store.delete(studentId));
}

/**
 * Every saved photo, for the backup.
 * @returns {Promise<Record<string, string>>} Student id → data URL.
 */
export async function getAllPhotos() {
  const db = await openDatabase();
  const store = db.transaction(STORE).objectStore(STORE);
  /** @type {Record<string, string>} */
  const photos = {};
  return new Promise((resolve, reject) => {
    const request = store.openCursor();
    request.onsuccess = () => {
      const cursor = request.result;
      if (!cursor) {
        db.close();
        resolve(photos);
        return;
      }
      photos[String(cursor.key)] = cursor.value;
      cursor.continue();
    };
    request.onerror = () => reject(request.error);
  });
}

/**
 * Saves many photos at once, e.g. when restoring a backup.
 * @param {Record<string, string>} photos - Student id → data URL.
 * @returns {Promise<void>}
 */
export async function savePhotos(photos) {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite');
    const store = transaction.objectStore(STORE);
    for (const [id, dataUrl] of Object.entries(photos)) {
      store.put(dataUrl, id);
    }
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => reject(transaction.error);
  });
}

/**
 * Shrinks a picked image file to a small JPEG.
 * @param {File} file - An image chosen or taken with the camera.
 * @returns {Promise<string>} Data URL of the shrunk photo.
 */
export async function shrinkImage(file) {
  const image = await createImageBitmap(file);
  const { width, height } = fitInside(
    image.width,
    image.height,
    PHOTO_MAX_SIDE,
  );
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('canvas not available');
  context.drawImage(image, 0, 0, width, height);
  image.close();
  return canvas.toDataURL('image/jpeg', 0.8);
}
