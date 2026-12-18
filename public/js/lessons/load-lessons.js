/**
 * @file The one door to the lessons (ADR 0173). `import()` downloads a file
 * only when the code asks for it, so a phone gets just the grades it needs.
 * The browser keeps each file it downloaded: asking again costs nothing.
 */

/**
 * A lesson as the screens get it: its classes, its grade and its titles.
 * @typedef {import('./grade-7/index.js').GradeLesson & {
 *   grade: number,
 *   unitTitle: string,
 *   title: string,
 * }} LoadedLesson
 * - `unitTitle`: e.g. `'Números positivos y negativos'`.
 * - `title`: the lesson's title; `''` for the exercises of a unit (lesson 0).
 */

/**
 * How to load each grade that has lesson files. The paths are written in full
 * so the editor can follow them.
 * @type {Record<number, () => Promise<import('./grade-7/index.js').GradeLesson[]>>}
 */
const LOADERS = {
  7: async () => (await import('./grade-7/index.js')).LESSONS_7,
  8: async () => (await import('./grade-8/index.js')).LESSONS_8,
};

/**
 * How to load the catalog (names of units and lessons) of each grade.
 * @type {Record<number, () => Promise<typeof import('../catalog/grade-7.js').UNITS_7>>}
 */
const UNIT_LOADERS = {
  7: async () => (await import('../catalog/grade-7.js')).UNITS_7,
  8: async () => (await import('../catalog/grade-8.js')).UNITS_8,
  9: async () => (await import('../catalog/grade-9.js')).UNITS_9,
};

/**
 * Loads the names of the units and lessons of one grade.
 * @param {number} grade - 7, 8 or 9.
 * @returns {Promise<typeof import('../catalog/grade-7.js').UNITS_7>}
 */
export async function loadUnits(grade) {
  return UNIT_LOADERS[grade]();
}

/**
 * Loads the lessons of some grades, in teaching order. A grade with no lesson
 * files yet gives nothing: its classes show closed.
 * @param {number[]} grades - E.g. `[7, 8]`.
 * @returns {Promise<LoadedLesson[]>}
 */
export async function loadLessons(grades) {
  const inOrder = [...grades]
    .sort((a, b) => a - b)
    .filter((grade) => LOADERS[grade]);
  const loaded = await Promise.all(
    inOrder.map(async (grade) => {
      const [lessons, units] = await Promise.all([
        LOADERS[grade](),
        loadUnits(grade),
      ]);
      return lessons.map((lesson) => {
        const unit = units[lesson.unit - 1];
        // Lesson 0 is the exercises of the unit: it is not in the catalog
        const title =
          lesson.lesson === 0 ? '' : unit.lessons[lesson.lesson - 1].title;
        return { grade, unitTitle: unit.title, title, ...lesson };
      });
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
