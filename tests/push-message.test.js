import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPushMessage, getDeadFids } from '../functions/push-message.js';

/**
 * @typedef {object} PushMessageInput
 * @property {{ text: string, groupIds: string[], toAll?: boolean }} notice - The notice as saved in Firestore.
 * @property {string[]} fids - The phones to send it to.
 */

/** @typedef {ReturnType<typeof buildPushMessage>} PushMessage */

describe('buildPushMessage', () => {
  /** @type {TestCase<PushMessageInput, PushMessage>[]} */
  const cases = [
    {
      testName: 'uses the first line as the title and the rest as the body',
      input: {
        notice: {
          text: 'Salida temprano\nLos estudiantes salen a las 4:30',
          groupIds: ['7-1'],
        },
        fids: ['fid-1'],
      },
      expectedOutput: {
        fids: ['fid-1'],
        data: {
          title: 'Salida temprano',
          body: 'Los estudiantes salen a las 4:30',
          groupIds: '7-1',
          toAll: 'false',
        },
      },
    },
    {
      testName: 'leaves the body empty when the notice has one line',
      input: {
        notice: { text: 'No hay clases mañana', groupIds: ['7-1'] },
        fids: ['fid-1', 'fid-2'],
      },
      expectedOutput: {
        fids: ['fid-1', 'fid-2'],
        data: {
          title: 'No hay clases mañana',
          body: '',
          groupIds: '7-1',
          toAll: 'false',
        },
      },
    },
    {
      testName: 'removes the spaces and blank lines around title and body',
      input: {
        notice: {
          text: '  Salida temprano  \n\n  Los estudiantes salen a las 4:30\n',
          groupIds: ['7-1'],
        },
        fids: ['fid-1'],
      },
      expectedOutput: {
        fids: ['fid-1'],
        data: {
          title: 'Salida temprano',
          body: 'Los estudiantes salen a las 4:30',
          groupIds: '7-1',
          toAll: 'false',
        },
      },
    },
    {
      testName: 'sends the groups as text, because FCM data is only text',
      input: {
        notice: { text: 'Reunión', groupIds: ['7-1', '8-2'], toAll: true },
        fids: ['fid-1'],
      },
      expectedOutput: {
        fids: ['fid-1'],
        data: {
          title: 'Reunión',
          body: '',
          groupIds: '7-1,8-2',
          toAll: 'true',
        },
      },
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.deepEqual(
        buildPushMessage(input.notice, input.fids),
        expectedOutput,
      );
    });
  });
});

describe('getDeadFids', () => {
  /** An answer from FCM for a phone that got the message. */
  const sent = {};
  /** An answer from FCM for a phone whose registration no longer exists. */
  const dead = { error: { code: 'messaging/installation-id-not-registered' } };
  /** An answer from FCM for a problem that may be temporary. */
  const unavailable = { error: { code: 'messaging/server-unavailable' } };

  test('returns the phones FCM no longer knows', () => {
    assert.deepEqual(
      getDeadFids(['fid-1', 'fid-2', 'fid-3'], [dead, sent, dead]),
      ['fid-1', 'fid-3'],
    );
  });

  test('returns nothing when every phone got the message', () => {
    assert.deepEqual(getDeadFids(['fid-1', 'fid-2'], [sent, sent]), []);
  });

  test('keeps the phones whose error may be temporary', () => {
    assert.deepEqual(getDeadFids(['fid-1', 'fid-2'], [unavailable, dead]), [
      'fid-2',
    ]);
  });
});
