// Lesson review (dev tool): shows one class of a lesson file next to the
// teacher guide pages of that class, so the data can be checked against the
// book. Open it with `npm run review` (scripts/review-server.js).
import { UNITS_7 } from '../js/catalog/grade-7.js';
import { UNITS_8 } from '../js/catalog/grade-8.js';
import { UNITS_9 } from '../js/catalog/grade-9.js';
// PDF.js draws the PDF ourselves, so we choose the controls and the colors.
// From the CDN, like Firebase: no npm in the browser (ADR 0001).
import * as pdfjs from 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs';

pdfjs.GlobalWorkerOptions.workerSrc =
  'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';

const UNITS = { 7: UNITS_7, 8: UNITS_8, 9: UNITS_9 };

const gradeSelect = document.querySelector('#grade');
const lessonSelect = document.querySelector('#lesson');
const classSelect = document.querySelector('#class');
const dataPane = document.querySelector('#data');
const pdfPane = document.querySelector('#pdf');
const pageArea = document.querySelector('#page');
const canvas = document.querySelector('#page canvas');
const pageLabel = document.querySelector('#page-label');

/** Classes of the open lesson file; empty while the lesson has no file. */
let lessonClasses = [];

// ---------------------------------------------------------------------------
// Checks: what has been reviewed, saved in public/review/checks.json
// ---------------------------------------------------------------------------

/**
 * Review result of each part, by key:
 * { "g7-c001:ex1:skill": { "status": "ok" },
 *   "g7-c001:ex1:q2": { "status": "wrong", "note": "Two right answers" } }
 */
let checks = {};

/**
 * Names where each part of an exercise saves its check.
 * @param {string} classId - Id of its class, e.g. "g7-c001".
 * @param {object} exercise - An exercise of the lesson file.
 * @returns {{book: string, skill: string, example: string, idea: string, questions: string[]}} Keys.
 */
function exerciseKeys(classId, exercise) {
  const key = `${classId}:ex${exercise.number}`;
  return {
    book: `${key}:book`,
    skill: `${key}:skill`,
    example: `${key}:example`,
    idea: `${key}:idea`,
    questions: (exercise.practice ?? []).map((_, i) => `${key}:q${i + 1}`),
  };
}

/**
 * Every key of a class: its objective and every part of its exercises.
 * @param {object} lessonClass - A class of the lesson file.
 * @returns {string[]} Keys.
 */
function classKeys(lessonClass) {
  return [
    `${lessonClass.id}:objective`,
    ...lessonClass.exercises.flatMap((exercise) => {
      const keys = exerciseKeys(lessonClass.id, exercise);
      return [
        keys.book,
        keys.skill,
        keys.example,
        keys.idea,
        ...keys.questions,
      ];
    }),
  ];
}

/**
 * How the review of a class goes.
 * @param {object} lessonClass - A class of the lesson file.
 * @returns {{ok: number, wrong: number, total: number}} Counts.
 */
function classProgress(lessonClass) {
  const keys = classKeys(lessonClass);
  const statusOf = (key) => checks[key]?.status;
  return {
    ok: keys.filter((key) => statusOf(key) === 'ok').length,
    wrong: keys.filter((key) => statusOf(key) === 'wrong').length,
    total: keys.length,
  };
}

/**
 * A class is done when every part is ok. A wrong part still needs a fix.
 * @param {object} lessonClass - A class of the lesson file.
 * @returns {boolean} Whether there is nothing left to do in it.
 */
function isDone(lessonClass) {
  const { ok, total } = classProgress(lessonClass);
  return ok === total;
}

/** Saves the checks in public/review/checks.json, through the server. */
async function saveChecks() {
  await fetch('/review/checks.json', {
    method: 'POST',
    body: JSON.stringify(checks, null, 2),
  });
}

/**
 * Makes text safe to put inside an HTML attribute.
 * @param {string} text - Any text, such as a note.
 * @returns {string} The text with "&", quotes and "<" escaped.
 */
function escapeAttribute(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;');
}

/**
 * The ✓ and ✗ buttons of one part, its name, and a note field when it is wrong.
 * @param {string} key - Where the check is saved, e.g. "g7-c001:ex1:skill".
 * @param {string} label - Name of the part.
 * @returns {string} HTML.
 */
function check(key, label) {
  const { status, note = '' } = checks[key] ?? {};
  const noteField =
    status === 'wrong'
      ? `<input class="review__note" type="text" value="${escapeAttribute(note)}"
           placeholder="What is wrong?" aria-label="What is wrong in ${label}" />`
      : '';
  return `
    <div class="review__check" data-key="${key}" data-status="${status ?? ''}">
      <button type="button" data-set="ok" aria-pressed="${status === 'ok'}"
        aria-label="${label} is right">✓</button>
      <button type="button" data-set="wrong" aria-pressed="${status === 'wrong'}"
        aria-label="${label} is wrong">✗</button>
      <span>${label}</span>
      ${noteField}
    </div>`;
}

// ---------------------------------------------------------------------------
// Left pane: one class of the lesson file
// ---------------------------------------------------------------------------

/** Red label for a field the screens need but the file does not have. */
const MISSING = '<span class="review__missing">missing</span>';

/**
 * Shows a field with its check above, or "missing" when it is empty.
 * @param {string} key - Where its check is saved.
 * @param {string} label - Name of the field.
 * @param {string | number | undefined} value - HTML to show.
 * @returns {string} HTML.
 */
function field(key, label, value) {
  return `
    <div class="review__field">
      ${check(key, label)}
      <p>${value ?? MISSING}</p>
    </div>`;
}

/**
 * Draws one practice question as a card, with the right option in green.
 * @param {string} key - Where its check is saved.
 * @param {object} question - A practice question.
 * @param {number} index - Position in the practice, from 0.
 * @returns {string} HTML.
 */
function drawQuestion(key, question, index) {
  const illustration = question.illustration
    ? `<p class="review__hint">🖼 ${describeIllustration(question.illustration)}</p>`
    : '';
  const options =
    question.input === 'number-line'
      ? `<li class="review__option review__option--right">✓ Point at ${question.answer}</li>`
      : question.options
          .map((option) =>
            option === question.answer
              ? `<li class="review__option review__option--right">✓ ${option}</li>`
              : `<li class="review__option">${option}</li>`,
          )
          .join('');
  return `
    <div class="review__question">
      ${check(key, `Question ${index + 1}`)}
      <p class="review__prompt">${question.prompt}</p>
      ${illustration}
      <p class="review__hint">💡 ${question.hint ?? MISSING}</p>
      <ul class="review__options">${options}</ul>
      <p class="review__feedback">✓ ${question.ifRight ?? MISSING}</p>
      <p class="review__feedback">↻ ${question.ifWrong ?? MISSING}</p>
    </div>`;
}

/**
 * Describes an illustration in one line, e.g.
 * "number-line-arrows · -5 to 6 · arrows A at -5, B at -3".
 * @param {string | object} illustration - Its name, or an object with a name.
 * @returns {string} Text.
 */
function describeIllustration(illustration) {
  if (typeof illustration === 'string') return illustration;
  const { name, from, to, step, arrows = [], points = [] } = illustration;
  const parts = [name];
  if (from !== undefined) parts.push(`${from} to ${to}`);
  if (step !== undefined) parts.push(`step ${step}`);
  if (points.length > 0) {
    parts.push(`points ${points.map(({ label, at }) => `${label} at ${at}`).join(', ')}`);
  }
  if (arrows.length > 0) {
    const list = arrows.map(({ label, at }) => (label ? `${label} at ${at}` : `${at}`));
    parts.push(`arrows ${list.join(', ')}`);
  }
  return parts.join(' · ');
}

/**
 * Draws one exercise in three blocks: the book, the help and the practice.
 * @param {string} classId - Id of its class, e.g. "g7-c001".
 * @param {object} exercise - An exercise of the lesson file.
 * @returns {string} HTML.
 */
function drawExercise(classId, exercise) {
  const keys = exerciseKeys(classId, exercise);
  const items = exercise.items.map((item) => `<li>${item}</li>`).join('');
  const example = exercise.workedExample;
  const practice = exercise.practice ?? [];
  const illustration = example?.illustration
    ? describeIllustration(example.illustration)
    : 'no illustration';
  const bookIllustration = exercise.illustration
    ? `<p class="review__hint">🖼 ${describeIllustration(exercise.illustration)}</p>`
    : '';
  const questions = practice
    .map((question, i) => drawQuestion(keys.questions[i], question, i))
    .join('');
  return `
    <article class="review__exercise">
      <header class="review__exercise-head">
        <span class="review__tag">Exercise ${exercise.number}</span>
        <span>Book, page ${exercise.page}</span>
      </header>

      <section class="review__block">
        ${check(keys.book, 'Same as the book')}
        <p>${exercise.prompt}</p>
        <ol class="review__items">${items}</ol>
        ${bookIllustration}
      </section>

      <section class="review__block">
        <h3 class="review__block-title">Help</h3>
        ${field(keys.skill, 'Skill', exercise.skill)}
        <div class="review__box">
          ${check(keys.example, `Worked example · ${illustration}`)}
          <p>${example?.text ?? MISSING}</p>
        </div>
        <div class="review__box review__box--idea">
          ${check(keys.idea, '💡 Key idea')}
          <p>${exercise.keyIdea ?? MISSING}</p>
        </div>
      </section>

      <section class="review__block">
        <h3 class="review__block-title">Practice (${practice.length})</h3>
        ${questions || MISSING}
      </section>
    </article>`;
}

/**
 * Draws one class of the lesson file.
 * @param {object | undefined} lessonClass - The class, if the file has it.
 */
function drawClass(lessonClass) {
  if (!lessonClass) {
    dataPane.innerHTML =
      '<p class="review__empty">This lesson has no file yet.</p>';
    return;
  }
  const { ok, wrong, total } = classProgress(lessonClass);
  const done = ok === total ? 'review__progress--done' : '';
  dataPane.innerHTML = `
    <header class="review__class-head">
      <h2>Class ${lessonClass.number} · ${lessonClass.shortName}</h2>
      <p class="review__meta">${lessonClass.id} · Book, page ${lessonClass.bookPage ?? MISSING}</p>
      <p class="review__progress ${done}">✓ ${ok} · ✗ ${wrong} · of ${total}</p>
      ${field(`${lessonClass.id}:objective`, 'Objective', lessonClass.objective)}
    </header>
    ${lessonClass.exercises
      .map((exercise) => drawExercise(lessonClass.id, exercise))
      .join('')}`;
}

/**
 * The class on screen.
 * @returns {object | undefined} The class, if the lesson file has it.
 */
function currentClass() {
  const number = Number(classSelect.value);
  return lessonClasses.find((lessonClass) => lessonClass.number === number);
}

/**
 * Text of a class in the class menu: ✓ done, ✗ something wrong.
 * @param {number} number - Class number in the lesson.
 * @returns {string} e.g. "✓ Class 1 · Temperatura con signos".
 */
function classOptionText(number) {
  const lessonClass = lessonClasses.find((item) => item.number === number);
  if (!lessonClass) return `Class ${number}`;
  const { ok, wrong, total } = classProgress(lessonClass);
  const mark = wrong > 0 ? '✗ ' : ok === total ? '✓ ' : '';
  return `${mark}Class ${number} · ${lessonClass.shortName}`;
}

/**
 * Draws the summary of the lesson: each class with its exercise numbers.
 * Clicking a class opens it.
 */
function drawSummary() {
  if (!lessonClasses.length) {
    dataPane.innerHTML =
      '<p class="review__empty">This lesson has no file yet.</p>';
    return;
  }
  const rows = lessonClasses
    .map(
      (lessonClass) => `
        <tr>
          <td>
            <button type="button" class="review__summary-class"
              data-open="${lessonClass.number}">
              ${classOptionText(lessonClass.number)}
            </button>
          </td>
          <td>${lessonClass.exercises.map((exercise) => exercise.number).join(', ')}</td>
        </tr>`,
    )
    .join('');
  dataPane.innerHTML = `
    <h2>Summary · ${lessonSelect.value}</h2>
    <table class="review__summary">
      <thead><tr><th>Class</th><th>Exercises</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>`;
  dataPane.scrollTop = 0;
}

/** Draws the class again after a change, keeping the scroll position. */
function redrawClass() {
  const scroll = dataPane.scrollTop;
  drawClass(currentClass());
  dataPane.scrollTop = scroll;
  const option = classSelect.selectedOptions[0];
  option.textContent = classOptionText(Number(option.value));
}

// ---------------------------------------------------------------------------
// Right pane: the teacher guide pages of the class
// ---------------------------------------------------------------------------

/** The open PDF, the page on screen and how close we look at it. */
let pdf = null;
let pageNumber = 1;
let zoom = 1;
let renderTask = null;

/** Draws the current page. With zoom 1 it is as wide as the pane. */
async function drawPage() {
  const page = await pdf.getPage(pageNumber);
  const fitWidth = pageArea.clientWidth / page.getViewport({ scale: 1 }).width;
  // Draw at the screen's real pixel density so the text stays sharp
  const viewport = page.getViewport({
    scale: fitWidth * zoom * devicePixelRatio,
  });
  // A new drawing replaces one still in progress (e.g. while zooming)
  renderTask?.cancel();
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  canvas.style.width = `${zoom * 100}%`;
  renderTask = page.render({
    canvasContext: canvas.getContext('2d'),
    viewport,
  });
  pageLabel.textContent = `${pageNumber} / ${pdf.numPages}`;
  await renderTask.promise.catch(() => {});
}

/**
 * Moves to another page, without leaving the PDF.
 * @param {number} step - +1 for the next page, -1 for the previous one.
 */
function turnPage(step) {
  const next = pageNumber + step;
  if (!pdf || next < 1 || next > pdf.numPages) return;
  pageNumber = next;
  pageArea.scrollTop = 0;
  drawPage();
}

/**
 * Opens the teacher guide pages of one class.
 * @param {string} name - File name without extension, e.g. "unit-1-lesson-1-class-3".
 */
async function showPdf(name) {
  try {
    const url = `/teacher-guides/grade-${gradeSelect.value}/classes/${name}.pdf`;
    pdf = await pdfjs.getDocument(url).promise;
    pageNumber = 1;
    drawPage();
  } catch {
    pdf = null;
    canvas.width = 0;
    pageLabel.textContent = `No PDF for ${name}. Is npm run review running?`;
  }
}

// ---------------------------------------------------------------------------
// Moving between grades, lessons and classes
// ---------------------------------------------------------------------------

/** Shows the chosen class: its data on the left, its pages on the right. */
function showClass() {
  drawClass(currentClass());
  dataPane.scrollTop = 0;
  showPdf(`${lessonSelect.value}-class-${classSelect.value}`);
}

/**
 * Finds a lesson of the catalog by its value in the lesson menu.
 * @param {string} value - e.g. "unit-1-lesson-2".
 * @returns {object} The lesson, with its sections.
 */
function findLesson(value) {
  const [, unit, , lesson] = value.split('-').map(Number);
  return UNITS[gradeSelect.value]
    .find((item) => item.unit === unit)
    .lessons.find((item) => item.lesson === lesson);
}

/**
 * Reads the classes of a lesson file.
 * @param {string} value - Lesson, e.g. "unit-1-lesson-2".
 * @returns {Promise<object[]>} Its classes; none if it has no file yet.
 */
async function loadClasses(value) {
  try {
    const module = await import(
      `../js/lessons/grade-${gradeSelect.value}/${value}.js`
    );
    return module.CLASSES;
  } catch {
    return [];
  }
}

/**
 * Loads the chosen lesson, fills the class menu and shows one class.
 * @param {number} [classNumber] - Class to show; the first one if not given.
 */
async function showLesson(classNumber = 1) {
  lessonClasses = await loadClasses(lessonSelect.value);
  // The catalog knows how many classes the lesson has, even without its file
  const lesson = findLesson(lessonSelect.value);
  const total = lesson.sections.reduce(
    (sum, section) => sum + section.classes,
    0,
  );
  classSelect.innerHTML = Array.from(
    { length: total },
    (_, i) => `<option value="${i + 1}">${classOptionText(i + 1)}</option>`,
  ).join('');
  classSelect.value = String(classNumber);
  showClass();
}

/** Fills the lesson menu with the lessons of the chosen grade. */
function fillLessons() {
  lessonSelect.innerHTML = UNITS[gradeSelect.value]
    .flatMap((unit) =>
      unit.lessons.map((lesson) => {
        const value = `unit-${unit.unit}-lesson-${lesson.lesson}`;
        return `<option value="${value}">${value} · ${lesson.title}</option>`;
      }),
    )
    .join('');
}

/**
 * Opens the first class of the grade that is not done yet. A lesson without
 * a file counts as not done, since it still has to be written.
 */
async function showFirstPending() {
  for (const option of lessonSelect.options) {
    const classes = await loadClasses(option.value);
    const pending = classes.length
      ? classes.find((item) => !isDone(item))
      : { number: 1 };
    if (pending) {
      lessonSelect.value = option.value;
      await showLesson(pending.number);
      return;
    }
  }
  await showLesson(); // everything is done: start from the beginning
}

/** Goes to the next class; after the last one, to the next lesson. */
function showNext() {
  if (classSelect.selectedIndex < classSelect.options.length - 1) {
    classSelect.selectedIndex += 1;
    showClass();
  } else if (lessonSelect.selectedIndex < lessonSelect.options.length - 1) {
    lessonSelect.selectedIndex += 1;
    showLesson();
  }
}

// ---------------------------------------------------------------------------
// Events
// ---------------------------------------------------------------------------

gradeSelect.addEventListener('change', () => {
  fillLessons();
  showFirstPending();
});
lessonSelect.addEventListener('change', () => showLesson());
classSelect.addEventListener('change', showClass);
document.querySelector('#next').addEventListener('click', showNext);
document.querySelector('#summary').addEventListener('click', drawSummary);
// A class in the summary opens that class
dataPane.addEventListener('click', (event) => {
  const number = event.target.closest('[data-open]')?.dataset.open;
  if (!number) return;
  classSelect.value = number;
  showClass();
});

// ✓ or ✗: pressing the one already on clears it
dataPane.addEventListener('click', (event) => {
  const button = event.target.closest('[data-set]');
  if (!button) return;
  const key = button.closest('[data-key]').dataset.key;
  const status = button.dataset.set;
  if (checks[key]?.status === status) delete checks[key];
  else checks[key] = status === 'wrong' ? { status, note: '' } : { status };
  redrawClass();
  saveChecks();
  // Ready to write what is wrong
  dataPane.querySelector(`[data-key="${key}"] .review__note`)?.focus();
});

// The note is saved when the field loses focus or Enter is pressed
dataPane.addEventListener('change', (event) => {
  if (!event.target.classList.contains('review__note')) return;
  const key = event.target.closest('[data-key]').dataset.key;
  checks[key].note = event.target.value;
  saveChecks();
});

pdfPane.addEventListener('click', (event) => {
  const step = event.target.closest('[data-step]')?.dataset.step;
  if (step) turnPage(Number(step));
});
// The mouse wheel zooms in and out, keeping the spot under the mouse in place
pageArea.addEventListener(
  'wheel',
  (event) => {
    if (!pdf) return;
    event.preventDefault();
    // Where the mouse is, as a fraction of the whole page (0 to 1)
    const box = pageArea.getBoundingClientRect();
    const mouseX = event.clientX - box.left;
    const mouseY = event.clientY - box.top;
    const fractionX = (pageArea.scrollLeft + mouseX) / pageArea.scrollWidth;
    const fractionY = (pageArea.scrollTop + mouseY) / pageArea.scrollHeight;

    const factor = event.deltaY < 0 ? 1.1 : 1 / 1.1;
    zoom = Math.min(4, Math.max(0.5, zoom * factor));
    // Stretch the current drawing right away, so the zoom feels instant…
    canvas.style.width = `${zoom * 100}%`;
    pageArea.scrollLeft = fractionX * pageArea.scrollWidth - mouseX;
    pageArea.scrollTop = fractionY * pageArea.scrollHeight - mouseY;
    // …then draw it again, sharp at the new size
    drawPage();
  },
  { passive: false },
);

// Dragging the page moves it, like a map
let drag = null;
pageArea.addEventListener('pointerdown', (event) => {
  drag = {
    x: event.clientX,
    y: event.clientY,
    left: pageArea.scrollLeft,
    top: pageArea.scrollTop,
  };
  pageArea.setPointerCapture(event.pointerId);
  pageArea.classList.add('review__page--dragging');
});
pageArea.addEventListener('pointermove', (event) => {
  if (!drag) return;
  pageArea.scrollLeft = drag.left - (event.clientX - drag.x);
  pageArea.scrollTop = drag.top - (event.clientY - drag.y);
});
for (const type of ['pointerup', 'pointercancel']) {
  pageArea.addEventListener(type, () => {
    drag = null;
    pageArea.classList.remove('review__page--dragging');
  });
}
// Arrow keys turn pages too, unless a menu or the note field has the focus
document.addEventListener('keydown', (event) => {
  if (['SELECT', 'INPUT'].includes(event.target.tagName)) return;
  if (event.key === 'ArrowRight') turnPage(1);
  if (event.key === 'ArrowLeft') turnPage(-1);
});

// Checks saved before; none yet the first time
const saved = await fetch('/review/checks.json');
checks = saved.ok ? await saved.json() : {};
fillLessons();
showFirstPending();
