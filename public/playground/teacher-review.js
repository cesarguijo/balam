/**
 * @file Sample of the teacher's student review (ADR 0028), with no Firebase:
 * it draws `review-draw.js` with fixed data and answers taps like the real
 * screen, to look at it in a browser. `?start` shows a student with nothing
 * reviewed yet.
 */

import { drawAppBar } from '../components/app-bar/app-bar.js';
import '../components/page-title/page-title.js';
import '../components/button/button.js';
import { listenRipples } from '../components/ripple/ripple.js';
import { classPoints } from '../progress/js/review-state.js';
import { loadGroupLessons } from '../teachers/js/grade-classes.js';
import {
  countChanges,
  tapPoint,
  toggleFix,
} from '../teachers/js/review-view.js';
import { drawBody } from '../teachers/screens/review/review-draw.js';

listenRipples();
const groupId = '7-1';
const { lessons = [], classes = [] } = (await loadGroupLessons(groupId)) ?? {};
const points = classes.flatMap(classPoints);
const isStart = new URLSearchParams(location.search).has('start');
const saved = isStart
  ? { reviewedUpTo: null, wrongExercises: [] }
  : {
      reviewedUpTo: 'g7-c001-e1-d',
      wrongExercises: ['g7-c001-e1-b', 'g7-c001-e1-d'],
    };
let draft = saved;

const app = document.getElementById('app');
if (!app) throw new Error('#app not found');
app.innerHTML = /* HTML */ `
  <div class="review">
    ${drawAppBar(`<balam-page-title text="Ana" detail="3 clases atrás" back="#"></balam-page-title>`)}
    <div class="review__body" data-review-body></div>
    <footer class="review__footer">
      <balam-button text="Guardar" data-save></balam-button>
    </footer>
  </div>
`;
const body = app.querySelector('[data-review-body]');
const save = app.querySelector('[data-save]');

function update() {
  if (!(body instanceof HTMLElement) || !save) return;
  body.innerHTML = drawBody({ lessons, classes, points, saved, draft });
  const changes = countChanges(saved, draft, points);
  // @ts-ignore: BalamButton setters
  save.text = changes > 0 ? `Guardar (${changes})` : 'Guardar';
  // @ts-ignore
  save.disabled = changes === 0;
}
update();

body?.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;
  const row = event.target.closest('[data-point], [data-fix]');
  if (!(row instanceof HTMLElement)) return;
  draft = row.dataset.fix
    ? toggleFix(draft, points, row.dataset.fix)
    : tapPoint(draft, points, row.dataset.point ?? '');
  update();
});
