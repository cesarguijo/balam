/**
 * @file Drawing of the student review (ADR 0028): turns the classes, the
 * saved review and the draft into HTML. It has no Firebase and no state, so
 * the playground can draw it with sample data.
 */

import { classNumber } from '../../../js/lessons.js';
import { t } from '../../../js/i18n/es.js';
import { icon } from '../../../js/icons.js';
import { exerciseNumber } from '../../js/grade-classes.js';
import { ORDER_TAGS } from '../../js/order-tags.js';
import { canRemoveMasteredClass } from '../../js/quiz-grading.js';
import {
  byExercise,
  classesNotDone,
  classesToFix,
  nextClasses,
  parsePoint,
  pointState,
} from '../../js/review-view.js';

/**
 * @typedef {import('../../js/grade-classes.js').LessonClass} LessonClass
 * @typedef {import('../../js/grade-classes.js').LoadedLesson} LoadedLesson
 * @typedef {import('../../js/review-view.js').PointState} PointState
 * @typedef {import('../../../progress/js/review-state.js').Review} Review
 */

/** Item letters in book order, for "b)". */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

/**
 * Picks a number with its word in singular or plural.
 * @param {number} count
 * @param {string} key - Start of the keys, e.g. `'teachers.progress.behind'`.
 * @returns {string}
 */
function counted(count, key) {
  return `${count} ${t(`${key}-${count === 1 ? 'one' : 'many'}`)}`;
}

/**
 * The line under the student's name: behind, ahead or up to date.
 * @param {{ behind: number, ahead: number }} summary
 * @returns {string}
 */
export function progressLine(summary) {
  if (summary.behind > 0)
    return counted(summary.behind, 'teachers.progress.behind');
  if (summary.ahead > 0)
    return counted(summary.ahead, 'teachers.progress.ahead');
  return t('teachers.progress.up-to-date');
}

/**
 * Gives what a point shows: its letter and text, and its answer key.
 * @param {LessonClass} lessonClass
 * @param {string} pointId
 * @returns {{ label: string, key: string }} HTML of each part.
 */
function pointContent(lessonClass, pointId) {
  const { exercise: number, item } = parsePoint(pointId);
  const exercise = lessonClass.exercises?.find(
    (value) => value.number === number,
  );
  if (!exercise) {
    return { label: t('teachers.review.whole-class'), key: '' };
  }
  if (item === null) {
    return {
      label: t('teachers.review.whole-exercise'),
      key: exercise.answer ?? '',
    };
  }
  return {
    label: `<b>${LETTERS[item]})</b> ${exercise.items[item]}`,
    key: exercise.answers?.[item] ?? '',
  };
}

/**
 * Draws the mark at the end of a row for its state.
 * @param {PointState} state
 * @returns {string}
 */
function drawMark(state) {
  const label = t(`teachers.review.state-${state}`);
  if (state === 'unreviewed') {
    return `<span class="review-item__mark review-item__mark_empty" role="img" aria-label="${label}"></span>`;
  }
  const name = state === 'right' ? 'circle-check' : 'x';
  return /* HTML */ `<span
    class="review-item__mark"
    role="img"
    aria-label="${label}"
    >${icon(name)}</span
  >`;
}

/**
 * Draws the three tag buttons (B, MB, S) for the order and presentation of a
 * class (ADR 0046). The one the class has is pressed.
 * @param {string} classId
 * @param {string | undefined} tag - The tag the class has, if any.
 * @returns {string}
 */
function drawTags(classId, tag) {
  const buttons = ORDER_TAGS.map(
    (name) => /* HTML */ `
      <button
        class="review-tags__button ripple"
        type="button"
        aria-pressed="${name === tag}"
        data-tag="${name}"
        data-class="${classId}"
      >
        ${name}
      </button>
    `,
  ).join('');
  return /* HTML */ `
    <div
      class="review-tags"
      role="group"
      aria-label="${t('teachers.review.tags')}"
    >
      <span class="review-tags__label">${t('teachers.review.tags')}</span>
      ${buttons}
    </div>
  `;
}

/**
 * Draws one row of "Siguiente": the item, its key and its mark.
 * @param {LessonClass} lessonClass
 * @param {string} pointId
 * @param {PointState} state - In the draft.
 * @param {'point' | 'fix'} [tap] - What a tap does: the cycle of three, or only right and wrong.
 * @returns {string}
 */
function drawNextItem(lessonClass, pointId, state, tap = 'point') {
  const { label, key } = pointContent(lessonClass, pointId);
  return /* HTML */ `
    <li>
      <button
        class="review-item review-item_${state} ripple"
        type="button"
        data-${tap}="${pointId}"
      >
        <span class="review-item__content">
          <span class="review-item__label">${label}</span>
          ${key ? `<span class="review-item__key">${key}</span>` : ''}
        </span>
        ${drawMark(state)}
      </button>
    </li>
  `;
}

/**
 * Draws one row of "Requiere corrección": the item, its key, and either
 * "Marcar corregido" or "Corregido".
 * @param {LessonClass} lessonClass
 * @param {string} pointId
 * @param {boolean} isFixed - In the draft it is no longer wrong.
 * @returns {string}
 */
function drawFixItem(lessonClass, pointId, isFixed) {
  const { label, key } = pointContent(lessonClass, pointId);
  const action = isFixed
    ? `<span class="review-item__fixed">${icon('circle-check')} ${t('teachers.review.fixed')}</span>`
    : `<span class="review-item__fix">${t('teachers.review.mark-fixed')}</span>`;
  return /* HTML */ `
    <li>
      <button
        class="review-item review-item_${isFixed ? 'fixed' : 'to-fix'} ripple"
        type="button"
        data-fix="${pointId}"
      >
        <span class="review-item__content">
          <span class="review-item__label">${label}</span>
          ${key ? `<span class="review-item__key">${key}</span>` : ''}
        </span>
        ${action}
      </button>
    </li>
  `;
}

/**
 * Draws "Ver paso a paso": each item's solution, with its numbered steps
 * under it. Nothing when the exercise has no solutions yet.
 * @param {import('../../../js/lessons.js').Exercise} exercise
 * @returns {string}
 */
function drawSolutions(exercise) {
  if (!exercise.solutions) return '';
  const items = exercise.solutions
    .map(
      ({ given, steps }, index) => /* HTML */ `
        <li class="review-solution">
          <p class="review-solution__given">
            <b>${LETTERS[index]})</b> ${given}
          </p>
          <ol class="review-solution__steps">
            ${steps.map((step) => `<li>${step}</li>`).join('')}
          </ol>
        </li>
      `,
    )
    .join('');
  // Both labels are drawn; CSS shows "Ocultar" only while it is open
  return /* HTML */ `
    <details class="review-exercise__steps">
      <summary>
        <span class="review-exercise__show"
          >${t('teachers.review.show-steps')}</span
        >
        <span class="review-exercise__hide"
          >${t('teachers.review.hide-steps')}</span
        >
        ${icon('chevron-down')}
      </summary>
      <ul class="review-exercise__solutions">
        ${items}
      </ul>
    </details>
  `;
}

/**
 * Draws the card of one exercise (or of a class with no exercises yet) with
 * its rows.
 * @param {LoadedLesson[]} lessons - To number the exercises as the book.
 * @param {LessonClass} lessonClass
 * @param {number | null} number - The exercise number; `null` for a whole class.
 * @param {string} rows - HTML of the rows.
 * @returns {string}
 */
function drawExercise(lessons, lessonClass, number, rows) {
  const exercise = lessonClass.exercises?.find(
    (value) => value.number === number,
  );
  if (!exercise) {
    return /* HTML */ `
      <section class="review-exercise">
        <header class="review-exercise__header">
          <p class="review-exercise__number">
            ${t('progress.class')} ${classNumber(lessonClass.id)} ·
            ${t('teachers.review.page')} ${lessonClass.bookPage}
          </p>
          <h3 class="review-exercise__prompt">${lessonClass.shortName}</h3>
          <p class="review-exercise__note">
            ${t('teachers.review.check-book')}
          </p>
        </header>
        <ul class="review-exercise__items">
          ${rows}
        </ul>
      </section>
    `;
  }
  return /* HTML */ `
    <section class="review-exercise">
      <header class="review-exercise__header">
        <p class="review-exercise__number">
          ${t('teachers.review.exercise')}
          ${exerciseNumber(lessons, lessonClass.id, exercise.number)} ·
          ${t('teachers.review.page')} ${exercise.page}
        </p>
        <h3 class="review-exercise__prompt">${exercise.prompt}</h3>
      </header>
      <ul class="review-exercise__items">
        ${rows}
      </ul>
      ${drawSolutions(exercise)}
    </section>
  `;
}

/**
 * Draws "No la hizo" of a class (ADR 0078), pressed when it is not done.
 * @param {string} classId
 * @param {boolean} isNotDone - In the draft.
 * @returns {string}
 */
function drawNotDone(classId, isNotDone) {
  return /* HTML */ `
    <button
      class="review__not-done ripple"
      type="button"
      aria-pressed="${isNotDone}"
      data-not-done="${classId}"
    >
      ${t('teachers.review.not-done')}
    </button>
  `;
}

/**
 * Draws the body: what to fix, the classes not done, then the next exercises.
 * @param {object} input
 * @param {LoadedLesson[]} input.lessons - From `loadGroupLessons`.
 * @param {LessonClass[]} input.classes
 * @param {string[]} input.points - Every point of the grade.
 * @param {Review} input.saved - Decides which exercises are shown.
 * @param {Review} input.draft - Decides each row's state.
 * @param {Record<string, string>} [input.tags] - Class id → order tag.
 * @returns {string}
 */
export function drawBody({
  lessons,
  classes,
  points,
  saved,
  draft,
  tags = {},
}) {
  const toFix = classesToFix(classes, saved.wrongExercises)
    .flatMap(({ lessonClass, points: classPart }) =>
      byExercise(classPart).map(({ exercise, points: exercisePart }) =>
        drawExercise(
          lessons,
          lessonClass,
          exercise,
          exercisePart
            .map((id) =>
              drawFixItem(lessonClass, id, !draft.wrongExercises.includes(id)),
            )
            .join(''),
        ),
      ),
    )
    .join('');

  /** Whether a class is not done in the draft. */
  const isNotDone = (id) => (draft.notDone ?? []).includes(id);

  const owed = classesNotDone(classes, saved)
    .map(({ lessonClass, points: classPart }) => {
      // Already done: its items show up, to mark the wrong ones
      const shown = isNotDone(lessonClass.id) ? [] : classPart;
      const exercises = byExercise(shown)
        .map(({ exercise, points: exercisePart }) =>
          drawExercise(
            lessons,
            lessonClass,
            exercise,
            exercisePart
              .map((id) =>
                drawNextItem(
                  lessonClass,
                  id,
                  pointState(draft, points, id),
                  'fix',
                ),
              )
              .join(''),
          ),
        )
        .join('');
      return /* HTML */ `
        <h2 class="review__heading">
          ${t('progress.class')} ${classNumber(lessonClass.id)},
          ${t('teachers.review.page')} ${lessonClass.bookPage}
        </h2>
        ${drawNotDone(lessonClass.id, isNotDone(lessonClass.id))} ${exercises}
      `;
    })
    .join('');

  // A class the student just brought comes back to "Siguiente" at once
  const parts = nextClasses(classes, {
    ...saved,
    notDone: saved.notDone?.filter(isNotDone),
  });
  const next = parts
    .map(({ lessonClass, points: classPart }, index) => {
      const title = `${t('progress.class')} ${classNumber(lessonClass.id)}, ${t('teachers.review.page')} ${lessonClass.bookPage}`;
      const heading =
        index === 0
          ? `<h2 class="review__heading">${t('teachers.review.next')} · ${title}</h2>
             <p class="review__how-to">${t('teachers.review.how-to')}</p>`
          : `<h2 class="review__heading">${title}</h2>`;
      // A class not done has nothing to review
      const exercises = byExercise(isNotDone(lessonClass.id) ? [] : classPart)
        .map(({ exercise, points: exercisePart }) =>
          drawExercise(
            lessons,
            lessonClass,
            exercise,
            exercisePart
              .map((id) =>
                drawNextItem(lessonClass, id, pointState(draft, points, id)),
              )
              .join(''),
          ),
        )
        .join('');
      // One brought today already has its button above
      const notDone = saved.notDone?.includes(lessonClass.id)
        ? ''
        : drawNotDone(lessonClass.id, isNotDone(lessonClass.id));
      return (
        heading +
        drawTags(lessonClass.id, tags[lessonClass.id]) +
        notDone +
        exercises
      );
    })
    .join('');

  return /* HTML */ `
    ${
      toFix
        ? `<p class="review__tag">${icon('alert-triangle')} ${t('teachers.review.to-fix')}</p>${toFix}`
        : ''
    }
    ${
      owed
        ? `<p class="review__tag">${icon('alert-triangle')} ${t('teachers.review.owed')}</p>
           <p class="review__how-to">${t('teachers.review.owed-how-to')}</p>${owed}`
        : ''
    }
    ${next || `<p class="review__message">${t('teachers.review.all-done')}</p>`}
  `;
}

/**
 * Draws the classes the student mastered in the weekly quizzes, folded, each
 * with "Quitar" for a class marked by mistake (ADR 0035). Only the classes of
 * the student's grade are listed.
 * @param {LessonClass[]} classes - The classes of the grade, in book order.
 * @param {{ masteredClasses?: string[], yearStartMastered?: number }} progress
 * @returns {string} Empty when nothing is mastered yet.
 */
export function drawMastered(classes, progress) {
  const ids = progress.masteredClasses ?? [];
  const mastered = classes.filter((lessonClass) =>
    ids.includes(lessonClass.id),
  );
  if (mastered.length === 0) return '';
  const rows = mastered
    .map((lessonClass) => {
      const remove = canRemoveMasteredClass(progress, lessonClass.id)
        ? `<balam-button text="${t('teachers.review.remove')}" variant="danger-secondary" data-remove="${lessonClass.id}"></balam-button>`
        : '';
      return /* HTML */ `
        <li class="review__mastered-row">
          <span
            >${t('progress.class')} ${classNumber(lessonClass.id)},
            ${t('teachers.review.page')} ${lessonClass.bookPage}</span
          >
          ${remove}
        </li>
      `;
    })
    .join('');
  return /* HTML */ `
    <details class="review__mastered">
      <summary class="review__heading">
        ${t('teachers.review.mastered')} (${mastered.length})
      </summary>
      <ul class="review__mastered-list">
        ${rows}
      </ul>
    </details>
  `;
}
