// Copy of splitNotice in public/js/notice.js: functions/ is deployed alone and
// cannot import from public/. Keep both in sync.
function splitNotice(text) {
  const cleanText = text.trim();
  const index = cleanText.indexOf('\n');
  if (index === -1) return { title: cleanText, body: '' };
  const title = cleanText.slice(0, index);
  const body = cleanText.slice(index + 1);
  const cleanTitle = title.trim();
  const cleanBody = body.trim();
  return {
    title: cleanTitle,
    body: cleanBody,
  };
}

/**
 * Builds the FCM message for an urgent notice: the first line is the title,
 * the rest is the body, like the notice card in the app (ADR 0015).
 * Data only, so the service worker draws the notification (no Firebase SDK there).
 * It also sends the groups, so the service worker can name them in the
 * title with the text catalog (ADR 0016). FCM data values must be text.
 * @param {{ text: string, groupIds: string[], toAll?: boolean }} notice - The notice as saved in Firestore.
 * @param {string[]} fids - The phones to send it to.
 * @returns {{ fids: string[], data: { title: string, body: string, groupIds: string, toAll: string } }}
 */
export function buildPushMessage(notice, fids) {
  const { title, body } = splitNotice(notice.text);
  const groupIds = notice.groupIds.join(',');
  const toAll = notice.toAll ? 'true' : 'false';
  return { fids, data: { title, body, groupIds, toAll } };
}

/**
 * FCM's answer when a phone's registration no longer exists: the service
 * worker was reinstalled or the site data was cleared. That FID will never
 * work again.
 */
const DEAD_PHONE_ERROR = 'messaging/installation-id-not-registered';

/**
 * Picks the phones FCM no longer knows, so the Cloud Function can delete
 * them from `pushIds` and stop reading and sending to them on every notice.
 * Other errors (e.g. FCM is down) may be temporary, so those phones stay.
 * @param {string[]} fids - The phones the message was sent to.
 * @param {{ error?: { code: string } }[]} responses - FCM's answers, in the same order as `fids`.
 * @returns {string[]} The FIDs to delete.
 */
export function getDeadFids(fids, responses) {
  return fids.filter(
    (fid, index) => responses[index].error?.code === DEAD_PHONE_ERROR,
  );
}
