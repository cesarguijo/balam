/**
 * @file Firebase connection: initializes the project and exports what the
 * adapters use. Only the Firebase files import it; it is deleted
 * when moving to PHP (ADR 0008).
 *
 * The config is public by design: security lives in the Firestore rules,
 * not in hiding this data.
 *
 * The Firebase version (13.3.0) shows up in three places that must change
 * together: the CDN URLs in this file, `firebase` in package.json (for the
 * types) and `paths` in jsconfig.json.
 */
import {
  getMessaging,
  register,
  onRegistered,
} from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-messaging.js';

import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js';
import {
  connectAuthEmulator,
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  signInWithEmailAndPassword,
} from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js';
import {
  doc,
  getDoc,
  getFirestore,
  collection,
  where,
  orderBy,
  limit,
  query,
  getDocs,
  setDoc,
  addDoc,
  serverTimestamp,
  startAfter,
  updateDoc,
  connectFirestoreEmulator,
  arrayRemove,
  arrayUnion,
  runTransaction,
  writeBatch,
} from 'https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: 'AIzaSyD-xPIIi_23crQ6Orm6YuAVyPXjXr8BH2Q',
  authDomain: 'balam-math.firebaseapp.com',
  projectId: 'balam-math',
  storageBucket: 'balam-math.firebasestorage.app',
  messagingSenderId: '1054293458563',
  appId: '1:1054293458563:web:4f16863b5a35a8e6ff25b6',
};

/**
 * Host where the Firebase emulators run, or `null` in production. The page is
 * local when opened as localhost or from the local network (e.g. a phone at
 * `http://192.168.x.x:5500`); in that case the emulators are on the same
 * machine that serves the page, so the page's own hostname reaches them.
 * @returns {string | null} The emulator host, or `null` if not local.
 */
function getEmulatorHost() {
  const host = location.hostname;
  if (['localhost', '127.0.0.1'].includes(host)) return '127.0.0.1';
  const isLocalNetwork = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(
    host,
  );
  return isLocalNetwork ? host : null;
}

/**
 * Firebase services of one app (families or teachers) that the adapters use.
 * @typedef {object} Connection
 * @property {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js').Auth} auth - Login service; keeps the session of this connection.
 * @property {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-firestore.js').Firestore} db - Database the adapters read and write.
 * @property {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-app.js').FirebaseApp} app
 */

/**
 * The app's connection, saved by `connect` so the adapters can ask for it
 * with `getConnection`. `null` until the app calls `connect`.
 * @type {Connection | null}
 */
let connection = null;

/**
 * Connects to the Firebase project under its own name. Firebase saves the
 * session per name, so each app keeps its session apart even in the same
 * browser (ADR 0012). Each app calls it only once: a second call with the
 * same name throws.
 * @param {string} name - Name of the connection, e.g. `'families'` or
 * `'teachers'`.
 * @returns {Connection} The login service and the database of this connection.
 */
export function connect(name) {
  const app = initializeApp(firebaseConfig, name);

  const auth = getAuth(app);
  const db = getFirestore(app);
  connection = { app, auth, db };
  const emulatorHost = getEmulatorHost();
  if (emulatorHost !== null) {
    connectAuthEmulator(auth, `http://${emulatorHost}:9099`, {
      disableWarnings: true,
    });
    connectFirestoreEmulator(db, emulatorHost, 8080);
  }
  return connection;
}

/**
 * Returns the connection the app created with `connect`. The adapters ask
 * for it on each call, so they work in both apps without knowing which one
 * they are in.
 * @returns {Connection} The login service and the database of this app.
 * @throws {Error} If the app has not called `connect` yet.
 */
export function getConnection() {
  if (connection === null) {
    throw new Error('connect() was not called');
  }
  return connection;
}

/**
 * Login service of the second app instance, saved by `getSecondaryAuth`.
 * @type {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js').Auth | null}
 */
let secondaryAuth = null;

/**
 * Login service of a second Firebase instance, only for creating family
 * accounts from Balam Admin (ADR 0038). Creating an account signs it in;
 * doing it here keeps the admin's session, in the main instance, open.
 * @returns {import('https://www.gstatic.com/firebasejs/13.3.0/firebase-auth.js').Auth}
 */
export function getSecondaryAuth() {
  if (secondaryAuth !== null) return secondaryAuth;
  // initializeApp throws if 'secondary' already exists, so it runs once
  secondaryAuth = getAuth(initializeApp(firebaseConfig, 'secondary'));
  const emulatorHost = getEmulatorHost();
  if (emulatorHost !== null) {
    connectAuthEmulator(secondaryAuth, `http://${emulatorHost}:9099`, {
      disableWarnings: true,
    });
  }
  return secondaryAuth;
}

// Re-exported with Firebase's own names, so the adapter reads like the
// Firebase docs and only this file knows the CDN URLs.
export {
  arrayRemove,
  arrayUnion,
  createUserWithEmailAndPassword,
  deleteUser,
  doc,
  getDoc,
  runTransaction,
  signInWithEmailAndPassword,
  writeBatch,
  collection,
  where,
  orderBy,
  query,
  limit,
  getDocs,
  setDoc,
  addDoc,
  serverTimestamp,
  startAfter,
  updateDoc,
  getMessaging,
  register,
  onRegistered,
};
