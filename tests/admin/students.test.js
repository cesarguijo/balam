import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  describeStudent,
  findDuplicates,
  findStudents,
  isActive,
  listGroups,
  mergeStudents,
  newestUpdate,
} from '../../public/admin/js/students.js';

/** A student as the list keeps it; dates are milliseconds. */
function makeStudent(overrides) {
  return {
    id: 'a1',
    name: 'Ana López',
    idNumber: null,
    groupId: '7-1',
    hasFamily: false,
    createdAt: 1000,
    updatedAt: 1000,
    deletedAt: null,
    ...overrides,
  };
}

describe('findStudents', () => {
  const ana = makeStudent({
    id: 'a1',
    name: 'Ana López',
    idNumber: '0801-2014-12345',
  });
  const luis = makeStudent({ id: 'b2', name: 'Luis Pérez', groupId: '8-2' });

  test('finds a student by part of the name', () => {
    assert.deepEqual(findStudents([ana, luis], 'ana'), [ana]);
  });

  test('ignores capitals and accents', () => {
    assert.deepEqual(findStudents([ana, luis], 'PEREZ'), [luis]);
  });

  test('finds a student by identity number, without dashes or spaces', () => {
    assert.deepEqual(findStudents([ana, luis], '0801 2014-123'), [ana]);
  });

  test('does not match every student without identity number when the text has no digits', () => {
    assert.deepEqual(findStudents([ana, luis], 'zzz'), []);
  });

  test('an empty search gives everyone, sorted by name', () => {
    assert.deepEqual(findStudents([luis, ana], '  '), [ana, luis]);
  });

  test('leaves out students who left', () => {
    const gone = makeStudent({ id: 'c3', name: 'Ana Gómez', deletedAt: 5000 });
    assert.deepEqual(findStudents([ana, gone], 'ana'), [ana]);
  });
});

describe('isActive (ADR 0048)', () => {
  test('is true while the student is here, also in old copies', () => {
    assert.equal(isActive(makeStudent({ withdrawnOn: null })), true);
    assert.equal(isActive(makeStudent({})), true);
  });

  test('is false for a withdrawn or removed student', () => {
    assert.equal(isActive(makeStudent({ withdrawnOn: '2027-03-05' })), false);
    assert.equal(isActive(makeStudent({ deletedAt: 5000 })), false);
  });

  test('a withdrawn student stays in the search', () => {
    const withdrawn = makeStudent({ withdrawnOn: '2027-03-05' });
    assert.deepEqual(findStudents([withdrawn], 'ana'), [withdrawn]);
  });
});

describe('mergeStudents', () => {
  test('adds the new students', () => {
    const saved = [makeStudent({ id: 'a1' })];
    const changed = [makeStudent({ id: 'b2', name: 'Luis Pérez' })];
    assert.equal(mergeStudents(saved, changed).length, 2);
  });

  test('a changed student replaces the saved one', () => {
    const saved = [makeStudent({ id: 'a1', updatedAt: 1000 })];
    const changed = [
      makeStudent({ id: 'a1', name: 'Ana M.', updatedAt: 2000 }),
    ];
    assert.deepEqual(mergeStudents(saved, changed), changed);
  });

  test('keeps the ones that left, so the list does not download them again', () => {
    const gone = makeStudent({ id: 'a1', deletedAt: 3000, updatedAt: 3000 });
    assert.deepEqual(mergeStudents([makeStudent({ id: 'a1' })], [gone]), [
      gone,
    ]);
  });
});

describe('newestUpdate', () => {
  test('is 0 for an empty list', () => {
    assert.equal(newestUpdate([]), 0);
  });

  test('is the latest updatedAt', () => {
    const students = [
      makeStudent({ id: 'a1', updatedAt: 1000 }),
      makeStudent({ id: 'b2', updatedAt: 4000 }),
      makeStudent({ id: 'c3', updatedAt: 2000 }),
    ];
    assert.equal(newestUpdate(students), 4000);
  });
});

describe('findDuplicates', () => {
  const ana = makeStudent({ id: 'a1', idNumber: '0801-2014-12345' });

  test('finds the same identity number, ignoring dashes and spaces', () => {
    const result = findDuplicates([ana], {
      name: 'Otra Persona',
      idNumber: '0801 2014 12345',
    });
    assert.deepEqual(result, [ana]);
  });

  test('finds the same name, ignoring accents, capitals and order', () => {
    const result = findDuplicates([ana], {
      name: 'lopez  ANA',
      idNumber: null,
    });
    assert.deepEqual(result, [ana]);
  });

  test('does not match different children', () => {
    const result = findDuplicates([ana], {
      name: 'Luis Pérez',
      idNumber: '0801-2015-99999',
    });
    assert.deepEqual(result, []);
  });

  test('without an identity number, a student with none does not match', () => {
    const noId = makeStudent({ id: 'b2', name: 'Luis Pérez', idNumber: null });
    const result = findDuplicates([noId], { name: 'Otro', idNumber: null });
    assert.deepEqual(result, []);
  });

  test('ignores students who left', () => {
    const left = makeStudent({ id: 'c3', deletedAt: 2000 });
    const result = findDuplicates([left], {
      name: 'Ana López',
      idNumber: null,
    });
    assert.deepEqual(result, []);
  });
});

describe('describeStudent', () => {
  test('gives the four facts the student screen shows', () => {
    const student = makeStudent({
      idNumber: '0801-2014-12345',
      hasFamily: true,
      createdAt: new Date(2026, 1, 10).getTime(),
    });
    assert.deepEqual(describeStudent(student), {
      idNumber: '0801-2014-12345',
      groupId: '7-1',
      year: 2026,
      hasFamily: true,
    });
  });

  test('keeps a missing identity number as null', () => {
    assert.equal(
      describeStudent(makeStudent({ idNumber: null })).idNumber,
      null,
    );
  });

  test('the year is the one of the enrollment date', () => {
    const student = makeStudent({
      createdAt: new Date(2025, 11, 31).getTime(),
    });
    assert.equal(describeStudent(student).year, 2025);
  });
});

describe('students without enrollment (ADR 0049)', () => {
  test('is not active', () => {
    assert.equal(isActive(makeStudent({ groupId: null })), false);
  });

  test('listGroups gives each group once, sorted, and skips no group', () => {
    const students = [
      makeStudent({ id: 'a', groupId: '8-1' }),
      makeStudent({ id: 'b', groupId: null }),
      makeStudent({ id: 'c', groupId: '7-1' }),
      makeStudent({ id: 'd', groupId: '8-1' }),
      makeStudent({ id: 'e', groupId: '9-1', deletedAt: 2000 }),
    ];
    assert.deepEqual(listGroups(students), ['7-1', '8-1']);
  });
});
