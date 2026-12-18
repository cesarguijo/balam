import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkChild,
  checkEnrollment,
  checkStudentEdit,
  checkGuardian,
  filterAccounts,
  toChildDocs,
  toEnrollmentDocs,
  toGroupId,
  toLinkDocs,
  toPassword,
  toStudentUpdate,
  toUsername,
} from '../../public/admin/js/enroll.js';

/** A form filled in correctly, as `FormData` gives it: only text. */
const goodForm = {
  guardianFirstName: ' María ',
  guardianLastName: ' López ',
  guardianPhone: '7123 4567',
  childName: ' Ana López ',
  grade: '7',
  section: '1',
  sex: 'F',
  birthDate: '2014-03-09',
  enrolledOn: '2026-02-02',
};

describe('toGroupId', () => {
  test('joins grade and section with a dash', () => {
    assert.equal(toGroupId(7, 1), '7-1');
  });
});

describe('toUsername', () => {
  test('joins first name, last name and year, in lowercase', () => {
    assert.equal(toUsername('María', 'López', 2026), 'marialopez2026');
  });

  test('removes spaces and accents of names with several words', () => {
    assert.equal(
      toUsername('Ana Sofía', 'De la Cruz', 2026),
      'anasofiadelacruz2026',
    );
  });

  test('turns ñ into n and drops other signs', () => {
    assert.equal(
      toUsername('José', "Muñoz-O'Neil", 2026),
      'josemunozoneil2026',
    );
  });
});

describe('toPassword', () => {
  test('joins last name and year, in lowercase', () => {
    assert.equal(toPassword('López', 2026), 'lopez2026');
  });

  test('removes spaces and accents of last names with several words', () => {
    assert.equal(toPassword('De la Peña', 2026), 'delapena2026');
  });
});

describe('checkEnrollment', () => {
  describe('when the form is right', () => {
    test('returns the clean data, with numbers and no extra spaces', () => {
      assert.deepEqual(checkEnrollment(goodForm), {
        valid: true,
        enrollment: {
          guardian: {
            firstName: 'María',
            lastName: 'López',
            phone: '7123 4567',
            idNumber: null,
          },
          childName: 'Ana López',
          idNumber: null,
          grade: 7,
          section: 1,
          sex: 'F',
          birthDate: '2014-03-09',
          enrolledOn: '2026-02-02',
        },
      });
    });
  });

  describe('without a guardian (ADR 0040)', () => {
    const noGuardian = {
      ...goodForm,
      guardianFirstName: '',
      guardianLastName: ' ',
      guardianPhone: '',
    };

    test('accepts the form with the three guardian fields empty', () => {
      const result = checkEnrollment(noGuardian);
      assert.equal(result.valid, true);
      assert.equal(result.valid && result.enrollment.guardian, null);
    });

    test('accepts a form where the guardian fields are missing', () => {
      const child = {
        childName: 'Ana López',
        grade: '7',
        section: '1',
        sex: 'F',
        birthDate: '2014-03-09',
        enrolledOn: '2026-02-02',
      };
      assert.equal(checkEnrollment(child).valid, true);
    });

    test('marks the empty guardian fields when only one is filled', () => {
      const result = checkEnrollment({
        ...noGuardian,
        guardianPhone: '7123 4567',
      });
      assert.deepEqual(result.valid ? {} : result.errors, {
        guardianFirstName: 'empty',
        guardianLastName: 'empty',
      });
    });

    test('the guardian identity number alone does not count as a guardian', () => {
      const result = checkEnrollment({
        ...noGuardian,
        guardianIdNumber: '0801-1980-00001',
      });
      assert.equal(result.valid && result.enrollment.guardian, null);
    });

    test('still marks the wrong child fields', () => {
      const result = checkEnrollment({ ...noGuardian, grade: '13' });
      assert.deepEqual(result.valid ? {} : result.errors, { grade: 'grade' });
    });
  });

  describe('identity numbers are optional and kept as typed', () => {
    test('the child and the guardian', () => {
      const result = checkEnrollment({
        ...goodForm,
        idNumber: ' 0801-2014-12345 ',
        guardianIdNumber: '0801-1985-00123',
      });
      assert.equal(
        result.valid && result.enrollment.idNumber,
        '0801-2014-12345',
      );
      assert.equal(
        result.valid && result.enrollment.guardian?.idNumber,
        '0801-1985-00123',
      );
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
    const result = checkEnrollment({ guardianPhone: '1' });
    assert.equal(result.valid, false);
    assert.deepEqual(Object.keys(result.valid ? {} : result.errors).sort(), [
      'birthDate',
      'childName',
      'enrolledOn',
      'grade',
      'guardianFirstName',
      'guardianLastName',
      'guardianPhone',
      'section',
      'sex',
    ]);
  });
});

describe('toEnrollmentDocs', () => {
  const result = checkEnrollment(goodForm);
  if (!result.valid) throw new Error('goodForm must be valid');
  const docs = toEnrollmentDocs(
    result.enrollment,
    'uid1',
    'kid1',
    {
      username: 'marialopez2026',
      password: 'lopez2026',
    },
    '2026-10-30',
  );

  test('the account record has the username and the initial password', () => {
    assert.deepEqual(docs.account, {
      username: 'marialopez2026',
      initialPassword: 'lopez2026',
      guardianName: 'María López',
      childName: 'Ana López',
      grade: 7,
      groupId: '7-1',
    });
  });

  test('the family has the guardian name and the child', () => {
    assert.deepEqual(docs.family, {
      name: 'María López',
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
      enrolledOn: '2026-02-02',
      schoolYear: 2026,
      familyUid: 'uid1',
      idNumber: null,
      guardian: { name: 'María López', phone: '7123 4567', idNumber: null },
      deletedAt: null,
    });
  });

  test('the progress starts empty and has no personal data', () => {
    assert.deepEqual(docs.progress, {
      groupId: '7-1',
      familyUids: ['uid1'],
      name: 'Ana López',
      enrolledOn: '2026-02-02',
      markedUpTo: 0,
      reviewedUpTo: null,
      wrongExercises: [],
      masteredClasses: [],
      yearStartMastered: 0,
      yearStartReviewed: 0,
      lastQuizReviewedUpTo: null,
      deletedAt: null,
    });
  });
});

describe('toChildDocs for a new student in 8.º or 9.º (ADR 0049)', () => {
  const child = {
    childName: 'Ana López',
    idNumber: null,
    grade: 9,
    section: 1,
    sex: /** @type {const} */ ('F'),
    birthDate: '2012-03-09',
    enrolledOn: '2027-02-08',
  };
  const { progress } = toChildDocs(child, null, 'kid1', null, '2027-10-30');

  test('every class of 7.º and 8.º counts as known: mastered and reviewed', () => {
    assert.equal(progress.masteredClasses.length, 233);
    assert.equal(progress.reviewedUpTo, 'g8-c118');
    assert.equal(progress.yearStartMastered, 233);
    assert.equal(progress.yearStartReviewed, 233);
  });
});

describe('toEnrollmentDocs without a guardian (ADR 0040)', () => {
  const result = checkEnrollment({
    ...goodForm,
    guardianFirstName: '',
    guardianLastName: '',
    guardianPhone: '',
    idNumber: '0801-2014-12345',
  });
  if (!result.valid) throw new Error('the form must be valid');
  const docs = toEnrollmentDocs(
    result.enrollment,
    null,
    'kid1',
    null,
    '2026-01-30',
  );

  test('there is no account and no family', () => {
    assert.equal(docs.account, null);
    assert.equal(docs.family, null);
  });

  test('the student has no family or guardian but keeps the identity number', () => {
    assert.equal(docs.student.familyUid, null);
    // Enrolled after the last day: it is for the next year (ADR 0049)
    assert.equal(docs.student.schoolYear, 2027);
    assert.equal(docs.student.guardian, null);
    assert.equal(docs.student.idNumber, '0801-2014-12345');
    assert.equal(docs.student.deletedAt, null);
  });

  test('the progress has no family uids', () => {
    assert.deepEqual(docs.progress.familyUids, []);
  });
});

describe('checkChild', () => {
  const childForm = {
    childName: ' Luis López ',
    grade: '5',
    section: '2',
    sex: 'M',
    birthDate: '2016-04-10',
    enrolledOn: '2026-02-02',
  };

  test('accepts a child without guardian fields', () => {
    assert.deepEqual(checkChild(childForm), {
      valid: true,
      child: {
        childName: 'Luis López',
        idNumber: null,
        grade: 5,
        section: 2,
        sex: 'M',
        birthDate: '2016-04-10',
        enrolledOn: '2026-02-02',
      },
    });
  });

  test('marks the wrong child fields, like checkEnrollment', () => {
    assert.deepEqual(checkChild({ ...childForm, grade: '13', sex: '' }), {
      valid: false,
      errors: { grade: 'grade', sex: 'empty' },
    });
  });
});

describe('toChildDocs', () => {
  const child = {
    childName: 'Luis López',
    idNumber: null,
    grade: 5,
    section: 2,
    sex: /** @type {const} */ ('M'),
    birthDate: '2016-04-10',
    enrolledOn: '2026-02-02',
  };
  const guardian = { name: 'María López', phone: '7123 4567', idNumber: null };
  const docs = toChildDocs(child, 'uid1', 'kid2', guardian, '2026-10-30');

  test('the family gets the child and its group', () => {
    assert.equal(docs.groupId, '5-2');
    assert.deepEqual(docs.familyChild, {
      id: 'kid2',
      name: 'Luis López',
      grade: 5,
      groupId: '5-2',
    });
  });

  test('the student record copies the family guardian', () => {
    assert.deepEqual(docs.student, {
      name: 'Luis López',
      groupId: '5-2',
      sex: 'M',
      birthDate: '2016-04-10',
      enrolledOn: '2026-02-02',
      schoolYear: 2026,
      idNumber: null,
      familyUid: 'uid1',
      guardian: { name: 'María López', phone: '7123 4567', idNumber: null },
      deletedAt: null,
    });
  });

  test('the progress starts empty and belongs to the same family', () => {
    assert.equal(docs.progress.markedUpTo, 0);
    assert.deepEqual(docs.progress.familyUids, ['uid1']);
    assert.equal(docs.progress.groupId, '5-2');
  });
});

describe('filterAccounts', () => {
  const accounts = [
    {
      username: 'marialopez2026',
      guardianName: 'María López',
      childName: 'Ana',
    },
    { username: 'jose2026', guardianName: 'José Pérez', childName: 'Luis' },
  ];

  test('finds by username', () => {
    assert.deepEqual(filterAccounts(accounts, 'jose20'), [accounts[1]]);
  });

  test('finds by guardian name without accents or capitals', () => {
    assert.deepEqual(filterAccounts(accounts, ' MARIA '), [accounts[0]]);
  });

  test('an empty search keeps everyone', () => {
    assert.deepEqual(filterAccounts(accounts, ''), accounts);
  });
});

describe('checkGuardian', () => {
  test('accepts the three fields and trims them', () => {
    const result = checkGuardian(goodForm);
    assert.deepEqual(result, {
      valid: true,
      guardian: {
        firstName: 'María',
        lastName: 'López',
        phone: '7123 4567',
        idNumber: null,
      },
    });
  });

  test('requires all three fields, unlike enrolling', () => {
    const result = checkGuardian({});
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, {
      guardianFirstName: 'empty',
      guardianLastName: 'empty',
      guardianPhone: 'empty',
    });
  });

  test('marks a wrong phone', () => {
    const result = checkGuardian({ ...goodForm, guardianPhone: '12' });
    assert.equal(result.valid, false);
    assert.deepEqual(result.errors, { guardianPhone: 'phone' });
  });
});

describe('toLinkDocs (ADR 0040)', () => {
  const guardian = {
    firstName: 'María',
    lastName: 'López',
    phone: '7123 4567',
    idNumber: '0801-1985-00123',
  };
  const docs = toLinkDocs(
    { id: 'kid1', name: 'Ana López', groupId: '7-1' },
    guardian,
    'uid1',
    { username: 'marialopez2026', password: 'lopez2026' },
  );

  test('the account record has the username, the password and the child', () => {
    assert.deepEqual(docs.account, {
      username: 'marialopez2026',
      initialPassword: 'lopez2026',
      guardianName: 'María López',
      childName: 'Ana López',
      grade: 7,
      groupId: '7-1',
    });
  });

  test('the family points at the existing student id', () => {
    assert.deepEqual(docs.family, {
      name: 'María López',
      children: [{ id: 'kid1', name: 'Ana López', grade: 7, groupId: '7-1' }],
      groupIds: ['7-1'],
    });
  });

  test('the student gets the family uid and the guardian', () => {
    assert.deepEqual(docs.studentUpdate, {
      familyUid: 'uid1',
      guardian: {
        name: 'María López',
        phone: '7123 4567',
        idNumber: '0801-1985-00123',
      },
    });
  });
});

describe('checkStudentEdit (ADR 0041)', () => {
  const editForm = {
    idNumber: ' 0801-2014-12345 ',
    sex: 'F',
    birthDate: '2014-03-09',
    enrolledOn: '2026-02-02',
    guardianPhone: ' 7123 4567 ',
    guardianIdNumber: '',
  };

  test('cleans the data and keeps the guardian only when there is one', () => {
    const result = checkStudentEdit(editForm, true);
    assert.deepEqual(result, {
      valid: true,
      edit: {
        idNumber: '0801-2014-12345',
        sex: 'F',
        birthDate: '2014-03-09',
        enrolledOn: '2026-02-02',
        guardian: { phone: '7123 4567', idNumber: null },
      },
    });
  });

  test('a student without a guardian does not need a phone', () => {
    const result = checkStudentEdit({ ...editForm, guardianPhone: '' }, false);
    assert.equal(result.valid, true);
    assert.equal(result.valid && result.edit.guardian, null);
  });

  test('requires sex and birth date, so old records get filled in', () => {
    const result = checkStudentEdit(
      { ...editForm, sex: '', birthDate: '' },
      false,
    );
    assert.deepEqual(result, {
      valid: false,
      errors: { sex: 'empty', birthDate: 'empty' },
    });
  });

  test('refuses a wrong phone when there is a guardian', () => {
    const result = checkStudentEdit({ ...editForm, guardianPhone: '12' }, true);
    assert.deepEqual(result, {
      valid: false,
      errors: { guardianPhone: 'phone' },
    });
  });
});

describe('enrollment date (ADR 0048)', () => {
  test('is required and typed as dd/mm/aaaa when enrolling', () => {
    const typed = checkEnrollment({ ...goodForm, enrolledOn: '15/06/2026' });
    assert.equal(typed.valid && typed.enrollment.enrolledOn, '2026-06-15');
    const blank = checkEnrollment({ ...goodForm, enrolledOn: '' });
    assert.deepEqual(blank.valid ? {} : blank.errors, { enrolledOn: 'empty' });
  });

  test('may stay blank when editing an old record, and writes nothing', () => {
    const result = checkStudentEdit(
      { sex: 'F', birthDate: '2014-03-09', enrolledOn: '' },
      false,
    );
    if (!result.valid) throw new Error('the form must be valid');
    const update = toStudentUpdate(result.edit);
    assert.equal(update.progressUpdate, null);
    assert.equal('enrolledOn' in update.studentUpdate, false);
  });

  test('refuses a day that does not exist when editing', () => {
    const result = checkStudentEdit(
      { sex: 'F', birthDate: '2014-03-09', enrolledOn: '30/02/2026' },
      false,
    );
    assert.deepEqual(result.valid ? {} : result.errors, { enrolledOn: 'date' });
  });
});

describe('toStudentUpdate (ADR 0041)', () => {
  const edit = {
    idNumber: null,
    sex: /** @type {'F'} */ ('F'),
    birthDate: '2014-03-09',
    enrolledOn: '2026-02-02',
    guardian: { phone: '7123 4567', idNumber: null },
  };

  test('changes only the edited fields of the student and of the guardian', () => {
    assert.deepEqual(toStudentUpdate(edit), {
      studentUpdate: {
        idNumber: null,
        sex: 'F',
        birthDate: '2014-03-09',
        enrolledOn: '2026-02-02',
      },
      progressUpdate: { enrolledOn: '2026-02-02' },
      guardianUpdate: {
        'guardian.phone': '7123 4567',
        'guardian.idNumber': null,
      },
    });
  });

  test('has no guardian update for a student without a family', () => {
    assert.equal(
      toStudentUpdate({ ...edit, guardian: null }).guardianUpdate,
      null,
    );
  });
});
