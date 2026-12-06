import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkEnrollment,
  toEnrollmentDocs,
  toGroupId,
  toPassword,
  toUsername,
} from '../../public/admin/js/enroll.js';

/** A form filled in correctly, as `FormData` gives it: only text. */
const goodForm = {
  guardianName: ' López, María ',
  guardianPhone: '7123 4567',
  childName: ' Ana López ',
  grade: '7',
  section: '1',
  sex: 'F',
  birthDate: '2014-03-09',
};

describe('toGroupId', () => {
  test('joins grade and section with a dash', () => {
    assert.equal(toGroupId(7, 1), '7-1');
  });
});

describe('toUsername', () => {
  test('joins last name, first name and year, in lowercase', () => {
    assert.equal(toUsername('López, María', 2026), 'lopezmaria2026');
  });

  test('removes spaces and accents of names with several words', () => {
    assert.equal(
      toUsername('De la Cruz, Ana Sofía', 2026),
      'delacruzanasofia2026',
    );
  });

  test('turns ñ into n and drops other signs', () => {
    assert.equal(toUsername("Muñoz-O'Neil, José", 2026), 'munozoneiljose2026');
  });
});

describe('toPassword', () => {
  test('gives 8 characters', () => {
    assert.equal(toPassword([0, 1, 2, 3, 4, 5, 6, 7]).length, 8);
  });

  test('the same numbers give the same password', () => {
    const numbers = [10, 200, 33, 47, 5, 61, 7, 99];
    assert.equal(toPassword(numbers), toPassword(numbers));
  });

  test('never uses letters that look alike (0 O 1 l I)', () => {
    const numbers = Array.from({ length: 256 }, (_, i) => i);
    const password = numbers.map((n) => toPassword([n])).join('');
    assert.doesNotMatch(password, /[0O1lI]/);
  });
});

describe('checkEnrollment', () => {
  describe('when the form is right', () => {
    test('returns the clean data, with numbers and no extra spaces', () => {
      assert.deepEqual(checkEnrollment(goodForm), {
        valid: true,
        enrollment: {
          guardianName: 'López, María',
          guardianPhone: '7123 4567',
          childName: 'Ana López',
          grade: 7,
          section: 1,
          sex: 'F',
          birthDate: '2014-03-09',
        },
      });
    });
  });

  describe('marks the field when', () => {
    /**
     * Checks the form with one field changed and returns the errors.
     * @param {string} field
     * @param {string} value
     */
    function errorsWith(field, value) {
      const result = checkEnrollment({ ...goodForm, [field]: value });
      assert.equal(result.valid, false);
      return result.valid ? {} : result.errors;
    }

    test('a field is empty', () => {
      assert.deepEqual(errorsWith('childName', '  '), { childName: 'empty' });
    });

    test('the guardian name has no comma', () => {
      assert.deepEqual(errorsWith('guardianName', 'María López'), {
        guardianName: 'guardian-name',
      });
    });

    test('the guardian name has nothing after the comma', () => {
      assert.deepEqual(errorsWith('guardianName', 'López,'), {
        guardianName: 'guardian-name',
      });
    });

    test('the phone has letters', () => {
      assert.deepEqual(errorsWith('guardianPhone', '7123abcd'), {
        guardianPhone: 'phone',
      });
    });

    test('the phone is too short', () => {
      assert.deepEqual(errorsWith('guardianPhone', '1234'), {
        guardianPhone: 'phone',
      });
    });

    test('the grade is out of 1-12', () => {
      assert.deepEqual(errorsWith('grade', '13'), { grade: 'grade' });
      assert.deepEqual(errorsWith('grade', '0'), { grade: 'grade' });
    });

    test('the grade is not a whole number', () => {
      assert.deepEqual(errorsWith('grade', '7.5'), { grade: 'grade' });
    });

    test('the section is less than 1', () => {
      assert.deepEqual(errorsWith('section', '0'), { section: 'section' });
    });

    test('the sex is not F or M', () => {
      assert.deepEqual(errorsWith('sex', 'X'), { sex: 'sex' });
    });

    test('the birth date does not exist', () => {
      assert.deepEqual(errorsWith('birthDate', '2014-02-30'), {
        birthDate: 'birth-date',
      });
    });
  });

  test('marks every wrong field at once', () => {
    const result = checkEnrollment({});
    assert.equal(result.valid, false);
    assert.deepEqual(Object.keys(result.valid ? {} : result.errors).sort(), [
      'birthDate',
      'childName',
      'grade',
      'guardianName',
      'guardianPhone',
      'section',
      'sex',
    ]);
  });
});

describe('toEnrollmentDocs', () => {
  const result = checkEnrollment(goodForm);
  if (!result.valid) throw new Error('goodForm must be valid');
  const docs = toEnrollmentDocs(result.enrollment, 'uid1', 'kid1');

  test('the family has the guardian name and the child', () => {
    assert.deepEqual(docs.family, {
      name: 'López, María',
      children: [{ id: 'kid1', name: 'Ana López', grade: 7, groupId: '7-1' }],
      groupIds: ['7-1'],
    });
  });

  test('the student record has the personal data', () => {
    assert.deepEqual(docs.student, {
      name: 'Ana López',
      groupId: '7-1',
      sex: 'F',
      birthDate: '2014-03-09',
      familyUid: 'uid1',
      guardian: { name: 'López, María', phone: '7123 4567' },
    });
  });

  test('the progress starts empty and has no personal data', () => {
    assert.deepEqual(docs.progress, {
      groupId: '7-1',
      familyUids: ['uid1'],
      name: 'Ana López',
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      masteredClasses: [],
      yearStartMastered: 0,
      lastQuizReviewedUpTo: null,
      deletedAt: null,
    });
  });
});
