/**
 * @file Admin creation script: creates (or resets) an admin account in
 * Firebase Auth and Firestore from the teacher's computer (ADR 0038).
 *
 * It uses the Admin SDK, which has full permissions, so it only runs here
 * and never ships in `public/`. The private key lives in
 * `scripts/service-account.json`, which is ignored by Git.
 *
 * Usage:
 *   node scripts/create-admin.js <username> <password>
 * Example:
 *   node scripts/create-admin.js profe.cesar secret123
 *
 * If the user already exists, it keeps its uid and only changes the
 * password; that way it also works to reset a lost password.
 */

import { readFileSync } from 'node:fs';
import { initializeApp, cert } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';
import { validateCredentials } from '../public/components/login-form/validation.js';

/**
 * Domain of the made-up emails. It must match the one in
 * `public/js/firebase/session-adapter.js`, or the app will not find the user.
 */
const EMAIL_DOMAIN = 'balam.local';

const [rawUsername = '', password = ''] = process.argv.slice(2);

// The same check as the login screen: a username the app would reject is
// not created, so no test account is born unusable.
const validation = validateCredentials(rawUsername, password);
if (!validation.valid) {
  console.error(`Invalid credentials: ${validation.error}`);
  process.exit(1);
}
// Firebase Auth rejects passwords shorter than 6 characters.
if (password.length < 6) {
  console.error('The password must have at least 6 characters.');
  process.exit(1);
}

const keyUrl = new URL('./service-account.json', import.meta.url);
initializeApp({ credential: cert(JSON.parse(readFileSync(keyUrl, 'utf8'))) });

const username = validation.username;
const email = `${username}@${EMAIL_DOMAIN}`;

/**
 * Creates the Auth user, or changes its password if it already exists.
 * Updating instead of deleting keeps the uid, so `admins/{uid}` stays linked.
 * @returns {Promise<string>} The user's uid.
 */
async function savePassword() {
  try {
    const user = await getAuth().getUserByEmail(email);
    await getAuth().updateUser(user.uid, { password });
    console.log(`User existed; password updated (${user.uid}).`);
    return user.uid;
  } catch (error) {
    if (
      /** @type {{ code?: string }} */ (error).code !== 'auth/user-not-found'
    ) {
      throw error;
    }
    const user = await getAuth().createUser({ email, password });
    console.log(`User created (${user.uid}).`);
    return user.uid;
  }
}

const uid = await savePassword();
// admins/{uid} has no fields yet (ADR 0038). The document just marks that
// the account is an admin: if it exists, the rules allow reading students.
await getFirestore().doc(`admins/${uid}`).set({});
console.log(`Admin account ready.`);
