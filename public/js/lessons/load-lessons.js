/**
 * @file The one door to the lessons (ADR 0173). `import()` downloads a file
 * only when the code asks for it, so a phone gets just the grades it needs.
 */

/**
 * How to load each grade that has lesson files. The paths are written in full
 * so the editor can follow them.
 * @type {Record<number, () => Promise<import('./grade-7/index.js').GradeLesson[]>>}
 */
const LOADERS = {
  7: async () => (await import('./grade-7/index.js')).LESSONS_7,
};

/**
 * Loads the lessons of some grades, in teaching order. A grade with no lesson
 * files yet gives nothing: its classes show closed.
 * @param {number[]} grades - E.g. `[7, 8]`.
 * @returns {Promise<(import('./grade-7/index.js').GradeLesson & { grade: number })[]>}
 */
export async function loadLessons(grades) {
  const inOrder = [...grades]
    .sort((a, b) => a - b)
    .filter((grade) => LOADERS[grade]);
  const loaded = await Promise.all(
    inOrder.map(async (grade) => {
      const lessons = await LOADERS[grade]();
      return lessons.map((lesson) => ({ grade, ...lesson }));
    }),
  );
  return loaded.flat();
}

/**
 * Loads the classes of some grades as one list, in teaching order.
 * @param {number[]} grades - E.g. `[7, 8]`.
 * @returns {Promise<import('./grade-7/index.js').LessonClass[]>}
 */
export async function loadClasses(grades) {
  const lessons = await loadLessons(grades);
  return lessons.flatMap(({ classes }) => classes);
}
