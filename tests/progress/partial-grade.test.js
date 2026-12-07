import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { partialGrade } from '../../public/progress/js/partial-grade.js';

// 120 classes in the path, so 30 are expected by partial 1.
describe('partialGrade', () => {
  test("gives Luis's grade from ADR 0045: 45 + 30 = 75", () => {
    assert.deepEqual(
      partialGrade({ homework: 27, mastery: 18, pathLength: 120, partial: 1 }),
      { homework: 45, mastery: 30, total: 75 },
    );
  });

  test('is 100 when both halves reach the classes expected', () => {
    assert.equal(
      partialGrade({ homework: 30, mastery: 30, pathLength: 120, partial: 1 })
        .total,
      100,
    );
  });

  test('never gives a half above 50 when the student is ahead', () => {
    assert.deepEqual(
      partialGrade({ homework: 60, mastery: 10, pathLength: 120, partial: 1 }),
      { homework: 50, mastery: 17, total: 67 },
    );
  });

  test('never gives a half below 0', () => {
    assert.equal(
      partialGrade({ homework: -3, mastery: 0, pathLength: 120, partial: 1 })
        .homework,
      0,
    );
  });

  test('rounds each half, so the breakdown adds up to the total', () => {
    // 1 ÷ 4 × 50 = 12.5 → 13 in each half
    const grade = partialGrade({
      homework: 1,
      mastery: 1,
      pathLength: 16,
      partial: 1,
    });
    assert.equal(grade.total, grade.homework + grade.mastery);
    assert.equal(grade.total, 26);
  });

  test('expects only the time since entering (ADR 0048)', () => {
    // 115 × (3 − 2.5) ÷ 4 ≈ 14 classes
    const grade = partialGrade({
      homework: 14,
      mastery: 7,
      pathLength: 115,
      partial: 3,
      entryPoint: 2.5,
    });
    assert.deepEqual(grade, { homework: 50, mastery: 25, total: 75 });
  });

  test('has no grade for a partial that ended before entering', () => {
    const input = { homework: 5, mastery: 5, pathLength: 115, entryPoint: 2.5 };
    assert.equal(partialGrade({ ...input, partial: 2 }), null);
  });

  test('expects a growing share of the path in each partial', () => {
    // Luis in 8.º (ADR 0032): path 175, expected 44, 88, 131, 175
    for (const [partial, finished] of [
      [2, 70],
      [3, 105],
      [4, 140],
    ]) {
      assert.equal(
        partialGrade({
          homework: finished,
          mastery: finished,
          pathLength: 175,
          partial,
        }).total,
        80,
      );
    }
  });
});
