/**
 * @file Families' push: connects the browser's permission, the service worker
 * and the push adapter, so a phone gets the urgent notices of the family's
 * groups (ADR 0015). It is the only thing the families' screens import for
 * push; the decisions live in the pure `push.js`.
 */

import { getPushStatus } from './push.js';
import * as adapter from '../../js/firebase/push-adapter.js';
import { getGroupIds } from './to-family.js';

/** @typedef {import('./push.js').PushStatus} PushStatus */
/** @typedef {import('./family-session.js').Family} Family */

/**
 * Reads the browser's push state right now.
 * @returns {PushStatus}
 */
export function getCurrentPushStatus() {
  const isSupported =
    'Notification' in window &&
    'PushManager' in window &&
    'serviceWorker' in navigator;
  const permission = isSupported ? Notification.permission : 'default';
  return getPushStatus({ isSupported, permission });
}

/**
 * Asks for permission and, if the family accepts, saves this phone so it
 * gets the urgent notices of its children's groups.
 * @param {Family} family - The family with the session open.
 * @returns {Promise<PushStatus>} The new state, so the screen can update.
 */
export async function enablePush(family) {
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') {
    return getPushStatus({ isSupported: true, permission });
  }
  await savePhone(family);
  return 'enabled';
}

/**
 * Whether this phone was already saved since Balam opened, so changing
 * sections does not save it again. It resets when the app is opened again.
 */
let savedThisVisit = false;

/**
 * Saves this phone again each time Balam opens with the notices on. A
 * registration dies when the service worker is reinstalled (e.g. after a
 * new version), and the Cloud Function deletes dead phones; this brings the
 * phone back. It also updates the groups if the children changed group.
 * It costs one write per visit, and only for families that turned push on.
 * @param {Family} family - The family with the session open.
 * @returns {Promise<void>}
 */
export async function refreshPushId(family) {
  if (savedThisVisit || getCurrentPushStatus() !== 'enabled') return;
  savedThisVisit = true;
  await savePhone(family);
}

/**
 * Registers this phone with FCM and saves its FID with the groups of the
 * family's children.
 * @param {Family} family - The family with the session open.
 * @returns {Promise<void>}
 */
async function savePhone(family) {
  const registration = await navigator.serviceWorker.ready;
  const fid = await adapter.getPushId(registration);
  await adapter.savePushId(fid, getGroupIds(family.children));
}
