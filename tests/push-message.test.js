import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { buildPushMessage, getDeadFids } from '../functions/push-message.js';

/**
 * @typedef {object} PushMessageInput
 * @property {string} text - The notice as the teacher typed it.
 * @property {string[]} fids - The phones to send it to.
 */

/** @typedef {ReturnType<typeof buildPushMessage>} PushMessage */

describe('buildPushMessage', () => {
  /** @type {TestCase<PushMessageInput, PushMessage>[]} */
  const cases = [
    {
      testName: 'uses the first line as the title and the rest as the body',
      input: {
        text: 'Salida temprano\nLos estudiantes salen a las 4:30',
        fids: ['fid-1'],
      },
      expectedOutput: {
        fids: ['fid-1'],
        data: {
          title: 'Salida temprano',
          body: 'Los estudiantes salen a las 4:30',
        },
      },
    },
    {
      testName: 'leaves the body empty when the notice has one line',
      input: {
        text: 'No hay clases mañana',
        fids: ['fid-1', 'fid-2'],
      },
      expectedOutput: {
        fids: ['fid-1', 'fid-2'],
        data: { title: 'No hay clases mañana', body: '' },
      },
    },
    {
      testName: 'removes the spaces and blank lines around title and body',
      input: {
        text: '  Salida temprano  \n\n  Los estudiantes salen a las 4:30\n',
        fids: ['fid-1'],
      },
      expectedOutput: {
        fids: ['fid-1'],
        data: {
          title: 'Salida temprano',
          body: 'Los estudiantes salen a las 4:30',
        },
      },
    },
  ];

  cases.forEach(({ testName, input, expectedOutput }) => {
    test(testName, () => {
      assert.deepEqual(
        buildPushMessage(input.text, input.fids),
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
