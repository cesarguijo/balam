/**
 * @file Tells the app when a new version was deployed, so it can offer the
 * "update" button (ADR 0037). Every `firebase deploy` writes a stamp in
 * `/version.txt`; the app compares the stamp it is running with the one on
 * the server.
 */

/** File the deploy writes with its stamp (see `predeploy` in firebase.json). */
const VERSION_FILE = '/version.txt';

/**
 * Says whether the server has a newer version than the one running. Without
 * one of the two stamps (Live Server has no file, or there is no internet)
 * there is nothing to compare, so it says no.
 * @param {string | null} running - Stamp of the version the phone is running.
 * @param {string | null} latest - Stamp of the version on the server.
 * @returns {boolean} `true` if both are known and different.
 */
export function isNewVersion(running, latest) {
  if (running === null || latest === null) return false;
  return running !== latest;
}

/**
 * Reads a version stamp. The normal read gives the stamp of the files the
 * phone is running: in the teachers' app it comes from the offline cache,
 * like the rest of the files. The fresh read (`no-store`) skips every cache
 * and asks the server.
 * @param {boolean} fresh - `true` to ask the server, skipping the caches.
 * @returns {Promise<string | null>} The stamp, or `null` if it could not be
 *   read (no internet, or no file on Live Server).
 */
export async function readVersion(fresh) {
  try {
    const response = await fetch(
      VERSION_FILE,
      fresh ? { cache: 'no-store' } : {},
    );
    if (!response.ok) return null;
    return (await response.text()).trim();
  } catch {
    return null;
  }
}

/**
 * Loads the new version: deletes the files saved on the phone and reloads
 * the page, so every file comes from the server again.
 */
export async function updateApp() {
  const names = await caches.keys();
  await Promise.all(names.map((name) => caches.delete(name)));
  location.reload();
}
