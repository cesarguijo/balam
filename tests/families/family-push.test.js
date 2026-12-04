import { describe, test, mock, beforeEach } from 'node:test';
import assert from 'node:assert/strict';

// enablePush needs three outside things that do not exist in Node: the push
// adapter (it loads Firebase), Notification and the service worker. They are
// replaced with fakes before importing family-push.js with `await import(...)`.

/** Fake adapter: the FID is always 'fid-1' and saving always works. */
const getPushId = mock.fn(() => Promise.resolve('fid-1'));
const savePushId = mock.fn(() => Promise.resolve());
mock.module('../../public/js/firebase/push-adapter.js', {
  namedExports: { getPushId, savePushId },
});

/** What the fake permission dialog answers; each test sets it. */
let answer = 'granted';
/** Fake Notification: `permission` is what the browser already knows. */
const fakeNotification = {
  permission: 'default',
  requestPermission: () => Promise.resolve(answer),
};
globalThis.Notification = /** @type {any} */ (fakeNotification);
// getCurrentPushStatus checks these exist, as a browser with push has them.
globalThis.window = /** @type {any} */ (globalThis);
globalThis.PushManager = /** @type {any} */ (class {});
Object.defineProperty(globalThis.navigator, 'serviceWorker', {
  value: { ready: Promise.resolve({}) },
});

const { enablePush, refreshPushId } =
  await import('../../public/families/js/family-push.js');

/** A family with one child in group 7-1. */
const family = {
  username: 'arguijo.reyes',
  children: [{ id: 'test-ana', grade: 7, groupId: '7-1', name: 'Ana Arguijo' }],
};

describe('enablePush', () => {
  beforeEach(() => {
    getPushId.mock.resetCalls();
    savePushId.mock.resetCalls();
  });

  test('returns blocked and saves nothing when the family refuses', async () => {
    answer = 'denied';
    assert.equal(await enablePush(family), 'blocked');
    assert.equal(getPushId.mock.callCount(), 0);
    assert.equal(savePushId.mock.callCount(), 0);
  });

  test('returns ask and saves nothing when the family closes the dialog', async () => {
    answer = 'default';
    assert.equal(await enablePush(family), 'ask');
    assert.equal(getPushId.mock.callCount(), 0);
    assert.equal(savePushId.mock.callCount(), 0);
  });

  test('returns enabled and saves the FID with the groups when the family accepts', async () => {
    answer = 'granted';
    assert.equal(await enablePush(family), 'enabled');
    assert.deepEqual(savePushId.mock.calls[0].arguments, ['fid-1', ['7-1']]);
  });
});

// These share one visit (one import of family-push.js), so their order matters.
describe('refreshPushId', () => {
  beforeEach(() => {
    getPushId.mock.resetCalls();
    savePushId.mock.resetCalls();
  });

  test('saves nothing when the notices are not on', async () => {
    fakeNotification.permission = 'default';
    await refreshPushId(family);
    assert.equal(savePushId.mock.callCount(), 0);
  });

  test('saves the phone again when the notices are on', async () => {
    fakeNotification.permission = 'granted';
    await refreshPushId(family);
    assert.deepEqual(savePushId.mock.calls[0].arguments, ['fid-1', ['7-1']]);
  });

  test('saves it only once per visit', async () => {
    fakeNotification.permission = 'granted';
    await refreshPushId(family);
    assert.equal(savePushId.mock.callCount(), 0);
  });
});
