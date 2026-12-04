/**
 * @file Review of one student's notebook (ADR 0028). The teacher has the
 * student in front: first what the student had to fix, then the next
 * exercises, each item with its answer key. Tapping the last item the
 * student did marks everything up to it right; tapping it again makes it
 * wrong, and once more takes it back to not reviewed. "Guardar" saves once per student, through the outbox, and goes
 * back to the group list. Leaving without saving drops the taps.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/button/button.js';
import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { expectedLesson } from '../../../js/lessons.js';
import { SCHOOL_CALENDAR } from '../../../js/school-calendar.js';
import { today } from '../../../js/today.js';
import { requireElement } from '../../../js/utils.js';
import { classPoints } from '../../../progress/js/review-state.js';
import { classesForGroup } from '../../js/grade-classes.js';
import { summarize } from '../../js/student-summary.js';
import { getGroup, saveReview } from '../../js/teacher-progress.js';
import { countChanges, tapPoint, toggleFix } from '../../js/review-view.js';
import { drawBody, progressLine } from './review-draw.js';

/** @typedef {import('../../../progress/js/review-state.js').Review} Review */

/**
 * Shows the review of the student named in the route, e.g.
 * `#/progress/student?group=7-1&child=child-1`. The group comes from the
 * copy the list just read, so opening a student costs no read.
 * @param {HTMLElement} box - The layout's secondary place.
 * @param {URLSearchParams} [params] - `group` and `child` from the route.
 */
export async function showReview(box, params = new URLSearchParams()) {
  const groupId = params.get('group') ?? '';
  const childId = params.get('child') ?? '';
  const back = `#/progress?group=${groupId}`;
  const classes = classesForGroup(groupId);
  const { students } = await getGroup(groupId).catch(() => ({ students: [] }));
  const student = students.find((item) => item.id === childId);

  if (!classes || !student) {
    box.innerHTML = /* HTML */ `
      ${drawAppBar(`<balam-page-title text="" back="${back}"></balam-page-title>`)}
      <p class="review__message">${t('teachers.review.not-found')}</p>
    `;
    return;
  }

  const points = classes.flatMap(classPoints);
  /** @type {Review} */
  const saved = {
    reviewedUpTo: student.progress.reviewedUpTo,
    wrongExercises: student.progress.wrongExercises,
  };
  let draft = saved;
  const expected = expectedLesson({
    ...SCHOOL_CALENDAR,
    today: today(),
    totalLessons: classes.length,
  });
  const summary = summarize(student, { classes, expected, seenIds: [] });

  box.innerHTML = /* HTML */ `
    <div class="review">
      ${drawAppBar(/* HTML */ `
        <balam-page-title
          text="${student.name}"
          detail="${progressLine(summary)}"
          back="${back}"
        ></balam-page-title>
      `)}
      <div class="review__body" data-review-body>
        ${drawBody({ groupId, classes, points, saved, draft })}
      </div>
      <footer class="review__footer">
        <balam-button text="${t('teachers.review.save')}" data-save></balam-button>
      </footer>
    </div>
  `;

  const body = requireElement(box, '[data-review-body]', HTMLElement);
  const save = requireElement(box, '[data-save]', BalamButton);

  /** Draws the body again and updates "Guardar (n)". */
  function update() {
    body.innerHTML = drawBody({ groupId, classes, points, saved, draft });
    const changes = countChanges(saved, draft, points);
    save.text =
      changes > 0
        ? `${t('teachers.review.save')} (${changes})`
        : t('teachers.review.save');
    save.disabled = changes === 0;
  }
  update();

  body.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const row = event.target.closest('[data-point], [data-fix]');
    if (!(row instanceof HTMLElement)) return;
    // A row to fix goes between "wrong" and "fixed"; a next row cycles
    // through not reviewed, right and wrong
    draft = row.dataset.fix
      ? toggleFix(draft, points, row.dataset.fix)
      : tapPoint(draft, points, row.dataset.point ?? '');
    update();
  });

  save.addEventListener('click', () => {
    if (countChanges(saved, draft, points) === 0) return;
    saveReview(childId, draft);
    location.hash = back;
  });
}
