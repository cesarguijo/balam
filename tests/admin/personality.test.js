import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  countInPartial,
  mostRepeatedTag,
  suggestInterpersonal,
  suggestOrder,
  suggestPunctuality,
  suggestTraits,
  suggestWorkSpirit,
} from '../../public/admin/js/personality.js';

const OFF_WEEKS = [
  { monday: '2027-04-05', kind: 'exam' },
  { monday: '2027-06-14', kind: 'exam' },
  { monday: '2027-07-05', kind: 'holiday' },
];

describe('suggestPunctuality', () => {
  test('0 or 1 absence is S', () => {
    assert.equal(suggestPunctuality(0), 'S');
    assert.equal(suggestPunctuality(1), 'S');
  });

  test('2 or 3 absences is MB', () => {
    assert.equal(suggestPunctuality(2), 'MB');
    assert.equal(suggestPunctuality(3), 'MB');
  });

  test('4 or more absences is B', () => {
    assert.equal(suggestPunctuality(4), 'B');
    assert.equal(suggestPunctuality(12), 'B');
  });
});

describe('suggestWorkSpirit', () => {
  test('45 to 50 homework points is S', () => {
    assert.equal(suggestWorkSpirit(50), 'S');
    assert.equal(suggestWorkSpirit(45), 'S');
  });

  test('35 to 44 is MB', () => {
    assert.equal(suggestWorkSpirit(44), 'MB');
    assert.equal(suggestWorkSpirit(35), 'MB');
  });

  test('less than 35 is B', () => {
    assert.equal(suggestWorkSpirit(34), 'B');
    assert.equal(suggestWorkSpirit(0), 'B');
  });
});

describe('mostRepeatedTag', () => {
  test('gives the tag that appears most', () => {
    assert.equal(mostRepeatedTag(['MB', 'S', 'MB']), 'MB');
  });

  test('a tie goes to the higher tag', () => {
    assert.equal(mostRepeatedTag(['B', 'MB']), 'MB');
    assert.equal(mostRepeatedTag(['MB', 'S']), 'S');
    assert.equal(mostRepeatedTag(['S', 'B', 'MB', 'B', 'S']), 'S');
  });

  test('no tags gives null', () => {
    assert.equal(mostRepeatedTag([]), null);
  });
});

describe('suggestOrder', () => {
  test('no tags is S', () => {
    assert.equal(suggestOrder([]), 'S');
  });

  test('uses the most repeated tag', () => {
    assert.equal(suggestOrder(['B', 'B', 'S']), 'B');
  });
});

describe('suggestInterpersonal', () => {
  test('no notes is S', () => {
    assert.equal(suggestInterpersonal(0), 'S');
  });

  test('with notes there is no suggestion', () => {
    assert.equal(suggestInterpersonal(2), null);
  });
});

describe('countInPartial', () => {
  test('counts only the days that belong to that partial', () => {
    const days = ['2027-03-01', '2027-04-20', '2027-04-21', '2027-06-30'];
    assert.equal(countInPartial(days, 1, OFF_WEEKS), 1);
    assert.equal(countInPartial(days, 2, OFF_WEEKS), 2);
    assert.equal(countInPartial(days, 3, OFF_WEEKS), 1);
  });

  test('the exam week still belongs to the partial it closes', () => {
    assert.equal(countInPartial(['2027-04-07'], 1, OFF_WEEKS), 1);
  });
});

describe('suggestTraits', () => {
  test('the worked example of ADR 0046: Carlos, partial 2', () => {
    assert.deepEqual(
      suggestTraits({
        absences: 1,
        homeworkPoints: 41,
        tags: ['MB', 'S', 'MB'],
        notes: 2,
      }),
      {
        punctuality: 'S',
        workSpirit: 'MB',
        orderAndPresentation: 'MB',
        sociability: 'S',
        interpersonal: null,
      },
    );
  });
});
