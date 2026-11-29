/**
 * @file Push adapter: registers this phone with Firebase Cloud Messaging and
 * saves its FID with the family's groups, so the Cloud Function knows where
 * to send each urgent notice (ADR 0015). It is the only file that talks to
 * Firebase Messaging; it is deleted when moving to PHP (ADR 0008).
 */

import {
  getConnection,
  getMessaging,
  onRegistered,
  register,
  setDoc,
  doc,
  serverTimestamp,
} from './connection.js';

/**
 * Public VAPID key: tells the browser to accept only the pushes signed by
 * Balam's server. Public by design; the private half stays in Firebase.
 * Firebase console → Project settings → Cloud Messaging → Web Push certificates.
 */
const VAPID_KEY =
  'BKXrJnR3U63jxi3EIl1-qcctst0DIfANAbcF7sLb_fIV1CEnTjxBgXE1mKDYge7GBl_Q3PDrwz2p-QR8ucfPqVI';

/**
 * Registers this phone with FCM and returns its FID: the "address" the
 * Cloud Function sends the pushes to.
 * @param {ServiceWorkerRegistration} registration - Balam's service worker; it receives the pushes.
 * @returns {Promise<string>} The FID of this phone.
 */
export function getPushId(registration) {
  const messaging = getMessaging(getConnection().app);
  return new Promise((resolve, reject) => {
    const stopListening = onRegistered(messaging, (fid) => {
      stopListening();
      resolve(fid);
    });
    register(messaging, {
      vapidKey: VAPID_KEY,
      serviceWorkerRegistration: registration,
    }).catch((error) => {
      stopListening();
      reject(error);
    });
  });
}

/**
 * Saves the FID with the groups of the family's children. The FID is the
 * document id, so saving it again only updates it (never duplicates).
 * @param {string} fid - From `getPushId`.
 * @param {string[]} groupIds - From `getGroupIds`.
 * @returns {Promise<void>}
 */
export function savePushId(fid, groupIds) {
  const { db } = getConnection();
  return setDoc(doc(db, 'pushIds', fid), {
    groupIds,
    updatedAt: serverTimestamp(),
  });
}
