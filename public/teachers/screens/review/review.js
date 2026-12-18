/**
 * @file Review of one student's notebook (ADR 0028). The teacher has the
 * student in front: first what the student had to fix, then the next
 * exercises, each item with its answer key. Tapping the last item the
 * student did marks everything up to it right; tapping it again makes it
 * wrong, and once more takes it back to not reviewed. "Guardar" saves once per student, through the outbox, and goes
 * back to the group list. Leaving without saving drops the taps. Below,
 * the classes mastered in the quizzes can be removed one by one, when one
 * was marked by mistake (ADR 0035); that needs the internet.
 * "No la hizo" marks a class not done: the family sees it again (ADR 0078).
 * Each class also has the tags B, MB and S for order and presentation
 * (ADR 0046); they are saved on the phone as soon as they are tapped.
 */

import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import '../../../components/page-title/page-title.js';
import '../../../components/button/button.js';
import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { expectedLesson } from '../../../js/lessons.js';
import { today } from '../../../js/today.js';
import { SCHOOL_CALENDAR, SCHOOL_YEAR } from '../../../js/school-calendar.js';
import { deleteTag, getTags, saveTag } from '../../../js/personality-store.js';
import { currentPartial } from '../../../progress/js/current-partial.js';
import { requireElement } from '../../../js/utils.js';
import {
  classPoints,
  toggleNotDone,
} from '../../../progress/js/review-state.js';
import { loadGroupLessons } from '../../js/grade-classes.js';
import { gradeOfGroup } from '../../../js/lessons/grades-to-load.js';
import { CLASSES_PER_GRADE } from '../../../progress/js/year-end.js';
import { summarize } from '../../js/student-summary.js';
import {
  getGroup,
  removeMastered,
  saveReview,
} from '../../js/teacher-progress.js';
import { nextTag, tagId } from '../../js/order-tags.js';
import { countChanges, tapPoint, toggleFix } from '../../js/review-view.js';
import { drawBody, drawMastered, progressLine } from './review-draw.js';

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
  const { students } = await getGroup(groupId).catch(() => ({ students: [] }));
  const group = await loadGroupLessons(groupId, students);
  const student = students.find((item) => item.id === childId);

  if (!group || !student) {
    box.innerHTML = /* HTML */ `
      ${drawAppBar(`<balam-page-title text="" back="${back}"></balam-page-title>`)}
      <p class="review__message">${t('teachers.review.not-found')}</p>
    `;
    return;
  }

  const { lessons, classes } = group;
  const points = classes.flatMap(classPoints);
  /** @type {Review} */
  const saved = {
    reviewedUpTo: student.progress.reviewedUpTo,
    wrongExercises: student.progress.wrongExercises,
    notDone: student.progress.notDone ?? [],
  };
  let draft = saved;
  const partial = currentPartial(today(), SCHOOL_YEAR.offWeeks);
  // Tags live on the phone; if the database fails the screen still works
  let tags = await getTags(childId, partial).catch(() => ({}));
  const expected = expectedLesson({
    ...SCHOOL_CALENDAR,
    today: today(),
    totalLessons: CLASSES_PER_GRADE[gradeOfGroup(groupId)],
    enrolledOn: student.progress.enrolledOn,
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
        ${drawBody({ lessons, classes, points, saved, draft })}
      </div>
      <div data-mastered>${drawMastered(classes, student.progress)}</div>
      <p class="review__message" role="status" data-mastered-status></p>
      <footer class="review__footer">
        <balam-button
          text="${t('teachers.review.save')}"
          data-save
        ></balam-button>
      </footer>
    </div>
  `;

  const body = requireElement(box, '[data-review-body]', HTMLElement);
  const save = requireElement(box, '[data-save]', BalamButton);
  const mastered = requireElement(box, '[data-mastered]', HTMLElement);
  const status = requireElement(box, '[data-mastered-status]', HTMLElement);
  let progress = student.progress;

  /** Draws the body again and updates "Guardar (n)". */
  function update() {
    body.innerHTML = drawBody({ lessons, classes, points, saved, draft, tags });
    const changes = countChanges(saved, draft, points);
    save.text =
      changes > 0
        ? `${t('teachers.review.save')} (${changes})`
        : t('teachers.review.save');
    save.disabled = changes === 0;
  }
  update();

  body.addEventListener('click', async (event) => {
    if (!(event.target instanceof Element)) return;
    const tagButton = event.target.closest('[data-tag]');
    if (tagButton instanceof HTMLElement) {
      const classId = tagButton.dataset.class ?? '';
      const tag = nextTag(tags[classId] ?? null, tagButton.dataset.tag ?? '');
      tags = { ...tags };
      if (tag) tags[classId] = tag;
      else delete tags[classId];
      update();
      const id = tagId(childId, classId);
      await (
        tag
          ? saveTag({ id, studentId: childId, partial, classId, tag })
          : deleteTag(id)
      ).catch(() => {});
      return;
    }
    const notDoneButton = event.target.closest('[data-not-done]');
    if (notDoneButton instanceof HTMLElement) {
      draft = toggleNotDone(draft, notDoneButton.dataset.notDone ?? '');
      update();
      return;
    }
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

  mastered.addEventListener('click', async (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest('[data-remove]');
    if (!(button instanceof BalamButton)) return;
    const classId = button.dataset.remove ?? '';
    if (!confirm(t('teachers.review.remove-confirm'))) return;
    button.loading = true;
    try {
      await removeMastered(childId, classId);
      progress = {
        ...progress,
        masteredClasses: progress.masteredClasses.filter(
          (id) => id !== classId,
        ),
      };
      mastered.innerHTML = drawMastered(classes, progress);
      // Keeps the list open after drawing it again
      mastered.querySelector('details')?.setAttribute('open', '');
      status.textContent = t('teachers.review.removed');
    } catch (error) {
      button.loading = false;
      status.textContent =
        error.type === 'offline'
          ? t('teachers.review.remove-offline')
          : t('teachers.review.remove-error');
    }
  });
}
