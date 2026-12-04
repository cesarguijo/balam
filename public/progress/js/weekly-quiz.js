const DAY_IN_MS = 24 * 60 * 60 * 1000;

/**
 * Whether a reviewed class can go into a weekly quiz (ADR 0020, rule 1).
 * @param {Date} reviewedAt - When the teacher marked the class as reviewed.
 * @param {Date} quizDate - The day of the quiz.
 * @returns {boolean}
 */
export function isReadyForQuiz(reviewedAt, quizDate) {
  const days = (quizDate.getTime() - reviewedAt.getTime()) / DAY_IN_MS;
  return days >= 7;
}

/**
 * The classes that go into a student's next weekly quiz (ADR 0020, rule 4).
 * @param {{ classId: string, state: string, reviewedAt?: Date }[]} classes
 * @param {Date} quizDate - The day of the quiz.
 * @returns {string[]} The ids of the classes for the quiz.
 */
export function quizClasses(classes, quizDate) {
  return classes
    .filter(
      (item) =>
        item.state === 'reviewed' &&
        item.reviewedAt !== undefined &&
        isReadyForQuiz(item.reviewedAt, quizDate),
    )
    .sort((a, b) => Number(a.reviewedAt) - Number(b.reviewedAt))

    .map((item) => item.classId);
}
