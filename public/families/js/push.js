/**
 * @file Push status: pure logic that decides what the screen shows about the
 * urgent-notice notifications (ADR 0015). It reads nothing from the browser,
 * so it can be tested in Node.
 */

/**
 * What the browser says about push, passed in so the function stays pure.
 * @typedef {object} PushStatusOption
 * @property {boolean} isSupported - The browser has Notification and PushManager.
 * @property {NotificationPermission} permission - 'default' | 'granted' | 'denied'.
 */

/**
 * @typedef {object} PushBannerContext
 * @property {PushStatus} status - From `getPushStatus`.
 * @property {boolean} dismissed - Whether the family already closed the banner on this phone.
 */

/**
 * State of the phone for push: 'unsupported' (no push in this browser),
 * 'ask' (the family has not answered), 'enabled' (accepted) or 'blocked'
 * (refused).
 * @typedef {'unsupported' | 'ask' | 'enabled' | 'blocked'} PushStatus
 */

/**
 * Decides which push state the phone is in, so the screen knows what to show.
 * @param {PushStatusOption} options
 * @returns {PushStatus}
 */
export function getPushStatus({ isSupported, permission }) {
  if (!isSupported) return 'unsupported';
  if (permission === 'granted') return 'enabled';
  if (permission === 'denied') return 'blocked';
  return 'ask';
}

/**
 * Tells whether to invite the family to turn on the urgent notices: only
 * while they have not answered the browser and have not closed the banner.
 * @param {PushBannerContext} context- From `getPushStatus`.
 * @returns {boolean} `true` if the banner must be shown.
 */
export function shouldShowPushBanner({ status, dismissed }) {
  return status === 'ask' && !dismissed;
}
