/**
 * @file Balam's Cloud Functions: server code that runs on Google's servers,
 * never on the phones. It holds the project's private key, so it can send
 * pushes that nobody else can fake (ADR 0015).
 */

import { onDocumentCreated } from 'firebase-functions/firestore';
import { logger } from 'firebase-functions';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { getMessaging } from 'firebase-admin/messaging';
import { buildPushMessage, getDeadFids } from './push-message.js';

initializeApp();

/**
 * Most phones one notice is sent to; FCM accepts up to 500 per call.
 * Far more than one class needs.
 */
const MAX_PHONES = 500;

/**
 * When the teacher publishes a notice, sends it as a push to the phones of
 * the families in its groups. Only on create: editing or deleting a notice
 * never sends another push.
 */
export const sendNoticePush = onDocumentCreated(
  'notices/{noticeId}',
  async (event) => {
    const notice = event.data?.data();
    if (!notice) return;

    const db = getFirestore();

    // One query for every group of the notice (array-contains-any accepts up to 30).
    const phones = await db
      .collection('pushIds')
      .where('groupIds', 'array-contains-any', notice.groupIds)
      .limit(MAX_PHONES)
      .get();
    if (phones.empty) return;

    const fids = phones.docs.map((phone) => phone.id);
    const result = await getMessaging().sendEachForMulticast(
      buildPushMessage(notice.text, fids),
    );
    logger.info('Notice push sent', {
      noticeId: event.params.noticeId,
      sent: result.successCount,
      failed: result.failureCount,
      // Why each failed phone failed, e.g. 'messaging/installation-id-not-registered'.
      errors: result.responses
        .map((response, index) => ({
          fid: fids[index],
          error: response.error?.code,
        }))
        .filter((failure) => failure.error),
    });

    // Phones FCM no longer knows are deleted, so the next notice does not
    // read them or try to send to them again. One batch: a single request.
    const deadFids = getDeadFids(fids, result.responses);
    if (deadFids.length === 0) return;
    const batch = db.batch();
    deadFids.forEach((fid) => batch.delete(db.collection('pushIds').doc(fid)));
    await batch.commit();
    logger.info('Dead phones deleted', { deadFids });
  },
);
