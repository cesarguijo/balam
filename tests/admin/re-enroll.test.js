import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { checkPlacement, schoolYearOf } from '../../public/admin/js/enroll.js';
import {
  firstClassChoices,
  isEnrolled,
  moveChild,
  startYearAt,
  suggestFirstClass,
  suggestGroup,
  toReEnrollUpdates,
} from '../../public/admin/js/re-enroll.js';
import { classIdsBefore } from '../../public/progress/js/year-end.js';

// A tiny school: two classes in 7.º and two in 8.º

const classes = [
  { id: 'g7-c001', exercises: [{ number: 1, items: ['x', 'y'] }] },
  { id: 'g7-c002', exercises: [{ number: 1, items: ['x', 'y'] }] },
  { id: 'g8-c001' },
  { id: 'g8-c002' },
];

describe('checkPlacement', () => {
  test('gives the group as numbers and the date as YYYY-MM-DD', () => {
    assert.deepEqual(
      checkPlacement({ grade: '8', section: ' 1 ', enrolledOn: '01/12/2027' }),
      {
        valid: true,
        placement: { grade: 8, section: 1, enrolledOn: '2027-12-01' },
      },
    );
  });

  test('marks every wrong field', () => {
    assert.deepEqual(
      checkPlacement({ grade: '13', enrolledOn: '30/02/2028' }),
      {
        valid: false,
        errors: { grade: 'grade', section: 'empty', enrolledOn: 'date' },
      },
    );
  });
});

describe('schoolYearOf', () => {
  test('is the current year up to the last day', () => {
    assert.equal(schoolYearOf('2026-11-23', '2027-10-30'), 2027);
    assert.equal(schoolYearOf('2027-10-30', '2027-10-30'), 2027);
  });

  test('is the next year after the last day', () => {
    assert.equal(schoolYearOf('2027-10-31', '2027-10-30'), 2028);
    assert.equal(schoolYearOf('2028-01-15', '2027-10-30'), 2028);
  });
});

describe('suggestGroup', () => {
  test('is the next grade after last year (Luis)', () => {
    assert.deepEqual(suggestGroup({ groupId: '7-1', schoolYear: 2027 }, 2028), {
      grade: 8,
      section: 1,
    });
  });

  for (const [why, last] of [
    ['after a longer absence (Ana)', { groupId: '7-1', schoolYear: 2026 }],
    ['if already enrolled this year', { groupId: '7-1', schoolYear: 2028 }],
    ['if the last year is unknown', { groupId: '7-1', schoolYear: null }],
    ['after 9.º', { groupId: '9-1', schoolYear: 2027 }],
  ]) {
    test(`is null ${why}`, () => {
      assert.equal(suggestGroup(last, 2028), null);
    });
  }
});

describe('suggestFirstClass', () => {
  for (const [marker, expected] of [
    [null, 'g7-c001'],
    ['g7-c001-e1-a', 'g7-c001'],
    ['g7-c001-e1-b', 'g7-c002'],
    ['g7-c001', 'g7-c002'],
    ['g7-c002-e1-b', 'g8-c001'],
    ['g8-c002', null],
  ]) {
    test(`with the marker on ${marker} is ${expected}`, () => {
      assert.equal(suggestFirstClass(classes, marker), expected);
    });
  }

  test('fails if the class of the marker does not exist', () => {
    assert.throws(() => suggestFirstClass(classes, 'g7-c999'), TypeError);
  });
});

describe('startYearAt', () => {
  const progress = {
    reviewedUpTo: 'g7-c001-e1-b',
    wrongExercises: ['g7-c001-e1-a'],
    masteredClasses: ['g7-c001'],
  };

  test('only counts the mastered classes if the suggestion is kept', () => {
    // Class 1 has a wrong item, so no class is clean yet
    const expected = {
      ...progress,
      yearStartMastered: 1,
      yearStartReviewed: 0,
    };
    assert.deepEqual(startYearAt(progress, classes, null), expected);
    assert.deepEqual(startYearAt(progress, classes, 'g7-c002'), expected);
  });

  test('counts the classes before a later one as known (Ana)', () => {
    assert.deepEqual(startYearAt(progress, classes, 'g8-c001'), {
      reviewedUpTo: 'g7-c115',
      wrongExercises: [],
      // All of 7th grade, also the classes with no lesson yet
      masteredClasses: classIdsBefore(8),
      yearStartMastered: 115,
      yearStartReviewed: 115,
    });
  });

  test('works for a student with nothing reviewed', () => {
    const empty = {
      reviewedUpTo: null,
      wrongExercises: [],
      masteredClasses: [],
    };
    assert.equal(startYearAt(empty, classes, 'g8-c002').yearStartMastered, 116);
  });

  test('counts the reviewed classes even if they are not mastered', () => {
    const reviewed = {
      reviewedUpTo: 'g7-c002',
      wrongExercises: [],
      masteredClasses: [],
    };
    const started = startYearAt(reviewed, classes, null);
    assert.equal(started.yearStartMastered, 0);
    assert.equal(started.yearStartReviewed, 2);
  });

  test('does not change the progress it gets', () => {
    const copy = structuredClone(progress);
    startYearAt(progress, classes, 'g8-c002');
    assert.deepEqual(progress, copy);
  });

  test('never goes back', () => {
    assert.throws(() => startYearAt(progress, classes, 'g7-c001'), RangeError);
    const finished = { ...progress, reviewedUpTo: 'g8-c002' };
    assert.throws(() => startYearAt(finished, classes, 'g8-c002'), RangeError);
  });

  test('fails if the class does not exist', () => {
    assert.throws(() => startYearAt(progress, classes, 'g9-c999'), TypeError);
  });
});

describe('a class without a lesson yet', () => {
  const progress = {
    reviewedUpTo: 'g7-c115',
    wrongExercises: [],
    masteredClasses: [],
  };

  test('suggests the next loaded class', () => {
    assert.equal(suggestFirstClass(classes, 'g7-c115'), 'g8-c001');
  });

  test('keeps the classes of the gap in the reviewed count', () => {
    assert.equal(startYearAt(progress, classes, null).yearStartReviewed, 115);
  });
});

describe('moveChild', () => {
  const luis = { id: 'luis', name: 'Luis', grade: 7, groupId: '7-1' };
  const eva = { id: 'eva', name: 'Eva', grade: 8, groupId: '8-2' };
  const twin = { ...luis, id: 'twin', name: 'Leo' };

  test('changes only that child, and replaces the group', () => {
    const family = { children: [luis, eva], groupIds: ['7-1', '8-2'] };
    assert.deepEqual(moveChild(family, 'luis', 8, '8-1'), {
      children: [{ ...luis, grade: 8, groupId: '8-1' }, eva],
      groupIds: ['8-2', '8-1'],
    });
  });

  test('keeps the old group if a sibling is also in it', () => {
    const family = { children: [luis, twin], groupIds: ['7-1'] };
    assert.deepEqual(moveChild(family, 'luis', 8, '8-1').groupIds, [
      '7-1',
      '8-1',
    ]);
  });

  test('after closing the year, does not add a sibling not enrolled yet', () => {
    const family = { children: [luis, twin, eva], groupIds: [] };
    assert.deepEqual(moveChild(family, 'luis', 8, '8-1').groupIds, ['8-1']);
  });

  test('does not repeat a group', () => {
    const family = { children: [luis, eva], groupIds: ['7-1', '8-2'] };
    assert.deepEqual(moveChild(family, 'luis', 8, '8-2').groupIds, ['8-2']);
  });

  test('fails if the child is not in the family', () => {
    assert.throws(
      () => moveChild({ children: [eva], groupIds: [] }, 'luis', 8, '8-1'),
      TypeError,
    );
  });
});

describe('toReEnrollUpdates', () => {
  const input = {
    studentId: 'luis',
    placement: { grade: 8, section: 1, enrolledOn: '2027-12-01' },
    firstClass: null,
    progress: {
      reviewedUpTo: 'g7-c001',
      wrongExercises: [],
      masteredClasses: ['g7-c001'],
    },
    family: {
      children: [{ id: 'luis', name: 'Luis', grade: 7, groupId: '7-1' }],
      groupIds: ['7-1'],
    },
    classes,
    lastDay: '2027-10-30',
  };

  test('builds the changes of the three documents', () => {
    const enrollment = {
      groupId: '8-1',
      enrolledOn: '2027-12-01',
      withdrawnOn: null,
    };
    assert.deepEqual(toReEnrollUpdates(input), {
      studentUpdate: { ...enrollment, schoolYear: 2028 },
      progressUpdate: {
        ...enrollment,
        ...input.progress,
        yearStartMastered: 1,
        yearStartReviewed: 1,
      },
      familyUpdate: {
        children: [{ id: 'luis', name: 'Luis', grade: 8, groupId: '8-1' }],
        groupIds: ['8-1'],
      },
    });
  });

  test('has no family changes for a student without an account', () => {
    const { familyUpdate } = toReEnrollUpdates({ ...input, family: null });
    assert.equal(familyUpdate, null);
  });
});

describe('firstClassChoices', () => {
  test('starts where the student stopped and only goes forward', () => {
    assert.deepEqual(
      firstClassChoices(classes, 'g7-c002-e1-b').map(({ id }) => id),
      ['g8-c001', 'g8-c002'],
    );
  });

  test('is empty if every class is reviewed', () => {
    assert.deepEqual(firstClassChoices(classes, 'g8-c002'), []);
  });
});

describe('isEnrolled', () => {
  for (const [schoolYear, withdrawnOn, expected] of [
    [2028, null, true],
    [2027, null, false],
    [null, null, false],
    // A withdrawn student can come back the same year
    [2028, '2028-03-01', false],
  ]) {
    test(`with year ${schoolYear} and withdrawal ${withdrawnOn} is ${expected}`, () => {
      assert.equal(isEnrolled({ schoolYear, withdrawnOn }, 2028), expected);
    });
  }
});
