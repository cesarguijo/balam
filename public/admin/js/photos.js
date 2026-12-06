/**
 * @file Pure logic for student photos (ADR 0038): the size they are shrunk
 * to and the backup file. Photos never leave the device, so they are kept as
 * small JPEG data URLs (text) that fit in IndexedDB and in a JSON backup.
 */

/** Longest side, in pixels, of a saved photo (about 30 KB as JPEG). */
export const PHOTO_MAX_SIDE = 320;

/** Identifies a backup file made by Balam Admin. */
const BACKUP_KIND = 'balam-photos';

/**
 * Size that fits a photo inside a square of `maxSide`, keeping its shape.
 * @param {number} width
 * @param {number} height
 * @param {number} maxSide
 * @returns {{ width: number, height: number }}
 */
export function fitInside(width, height, maxSide) {
  const longSide = Math.max(width, height);
  if (longSide <= maxSide) return { width, height };
  const scale = maxSide / longSide;
  return {
    width: Math.round(width * scale),
    height: Math.round(height * scale),
  };
}

/**
 * Turns the photos into the text of a backup file.
 * @param {Record<string, string>} photos - Student id → photo as data URL.
 * @returns {string}
 */
export function buildBackup(photos) {
  return JSON.stringify({ kind: BACKUP_KIND, version: 1, photos });
}

/**
 * Reads the text of a backup file. Entries that are not images are skipped,
 * so a edited file cannot put anything else in the photo list.
 * @param {string} text
 * @returns {Record<string, string>} Student id → photo as data URL.
 */
export function readBackup(text) {
  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error('not a Balam photo backup');
  }
  if (data?.kind !== BACKUP_KIND || typeof data.photos !== 'object') {
    throw new Error('not a Balam photo backup');
  }
  /** @type {Record<string, string>} */
  const photos = {};
  for (const [id, photo] of Object.entries(data.photos ?? {})) {
    if (typeof photo === 'string' && photo.startsWith('data:image/')) {
      photos[id] = photo;
    }
  }
  return photos;
}
