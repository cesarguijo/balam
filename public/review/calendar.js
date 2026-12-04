/**
 * @file Calendar review (dev tool): edits the school year and draws it month
 * by month. It uses the app's own `expectedLesson`, so each week shows
 * exactly the classes the path will ask for. Saving sends the dates to the
 * review server, which checks them and rewrites `public/js/school-year.js`.
 */

import {
  SCHOOL_YEAR,
  toDay,
  toCalendar,
  schoolYearProblems,
} from '../js/school-calendar.js';
import { expectedLesson } from '../js/lessons.js';

/**
 * @typedef {import('../js/school-calendar.js').SchoolYear} SchoolYear
 * @typedef {import('../js/school-calendar.js').OffWeek} OffWeek
 */

/** Classes in 7th grade (ADR 0018). */
const TOTAL_CLASSES = 115;

/** Column titles, Monday first like `expectedLesson`. */
const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D'];

/**
 * What a week is in the school year.
 * - `class`: it has classes.
 * - `holiday`, `exam`: a week without classes.
 * - `spare`: after class 115, free for review.
 * - `outside`: before the first or after the last day.
 * @typedef {'class' | 'holiday' | 'exam' | 'spare' | 'outside'} WeekKind
 */

/**
 * The dates being edited. Starts as a copy of the saved file.
 * @type {SchoolYear}
 */
let year = structuredClone(SCHOOL_YEAR);

/** The dates as they are on disk, to tell whether there are changes. */
let savedText = JSON.stringify(year);

/**
 * Finds an element of the page, or fails loudly if the HTML changed.
 * @param {string} selector - E.g. '#months'.
 * @returns {HTMLElement} The element.
 */
function find(selector) {
  const element = document.querySelector(selector);
  if (!(element instanceof HTMLElement))
    throw new Error(`${selector} not found`);
  return element;
}

/**
 * Builds a date some days after another one.
 * @param {Date} date - The starting date.
 * @param {number} days - How many days later.
 * @returns {Date} The new date.
 */
function addDays(date, days) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

/**
 * Turns a date into 'YYYY-MM-DD' text, the opposite of `toDay`.
 * @param {Date} date - The date.
 * @returns {string} E.g. '2027-02-08'.
 */
function toText(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Gives the Monday of the week of a date.
 * @param {Date} date - Any day.
 * @returns {Date} The Monday of its week (getDay gives 0 on Sunday).
 */
function mondayOf(date) {
  return addDays(date, -((date.getDay() + 6) % 7));
}

/**
 * Tells whether two dates are the same day.
 * @param {Date} a - One date.
 * @param {Date} b - The other date.
 * @returns {boolean} `true` if they fall on the same day.
 */
function sameDay(a, b) {
  return a.toDateString() === b.toDateString();
}

/**
 * Makes text safe to put inside HTML, such as a week's name.
 * @param {string} text - Any text.
 * @returns {string} The text with &, <, > and " escaped.
 */
function escape(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Formats a date in Spanish.
 * @param {Date} date - The date.
 * @param {Intl.DateTimeFormatOptions} options - Which parts to show.
 * @returns {string} E.g. "lun 8 feb 2027".
 */
function format(date, options) {
  return date.toLocaleDateString('es-MX', options);
}

/**
 * Counts the classes due by a date, with no upper limit.
 * @param {Date} today - The date to check.
 * @returns {number} Classes that should be finished by then.
 */
function classesBy(today) {
  return expectedLesson({
    ...toCalendar(year),
    today,
    totalLessons: Infinity,
  });
}

/**
 * Tells what a week is and which classes it has. Its classes are the ones
 * due the Monday after it, minus the ones due on its own Monday.
 * @param {Date} monday - The Monday of the week.
 * @returns {{ kind: WeekKind, label: string, name: string }} E.g. `{ kind: 'class', label: '1–4', name: '' }`.
 */
function describeWeek(monday) {
  if (monday < toDay(year.startDate) || monday > toDay(year.lastDay)) {
    return { kind: 'outside', label: '', name: '' };
  }
  const offWeek = year.offWeeks.find((week) => week.monday === toText(monday));
  if (offWeek) return { kind: offWeek.kind, label: '—', name: offWeek.name };
  const first = classesBy(monday) + 1;
  const last = classesBy(addDays(monday, 7));
  if (first > TOTAL_CLASSES) return { kind: 'spare', label: 'spare', name: '' };
  const label = `${first}–${Math.min(last, TOTAL_CLASSES)}`;
  return { kind: 'class', label, name: '' };
}

/**
 * Draws one day of a week row. Days of other months are left empty, and
 * days after the last day of classes count as outside.
 * @param {Date} day - The day.
 * @param {number} month - The month being drawn, from 0.
 * @param {WeekKind} kind - What its week is.
 * @param {string} name - The name of a week off, shown when hovering; empty otherwise.
 * @returns {string} HTML of the cell.
 */
function drawDay(day, month, kind, name) {
  if (day.getMonth() !== month) return '<span class="calendar__day"></span>';
  const lastDay = toDay(year.lastDay);
  const dayKind = day > lastDay ? 'outside' : kind;
  const weekend = day.getDay() === 0 || day.getDay() === 6;
  const edge = sameDay(day, toDay(year.startDate)) || sameDay(day, lastDay);
  const modifiers = [
    `calendar__day_${dayKind}`,
    weekend ? 'calendar__day_weekend' : '',
    edge ? 'calendar__day_edge' : '',
  ].join(' ');
  const hint = name ? ` title="${escape(name)}"` : '';
  return /* HTML */ `<button
    class="calendar__day ${modifiers}"
    type="button"
    data-day="${toText(day)}"
    ${hint}
  >
    ${day.getDate()}
  </button>`;
}

/**
 * Lists the weeks off whose Monday falls in the month, with their names,
 * e.g. "22 mar · Semana Santa".
 * @param {number} monthYear - The year of the month, e.g. 2027.
 * @param {number} month - From 0, e.g. 2 for March.
 * @returns {string} HTML of the list; empty if the month has none.
 */
function drawOffWeeks(monthYear, month) {
  const items = year.offWeeks
    .filter((week) => {
      const monday = toDay(week.monday);
      return monday.getFullYear() === monthYear && monday.getMonth() === month;
    })
    .map((week) => {
      const day = format(toDay(week.monday), {
        day: 'numeric',
        month: 'short',
      });
      return /* HTML */ `
        <li class="calendar__note calendar__note_${week.kind}">
          ${day} · ${escape(week.name || '(no name)')}
        </li>
      `;
    })
    .join('');
  return items ? `<ul class="calendar__notes">${items}</ul>` : '';
}

/**
 * Draws one month: the weekday titles, then one row per week with the
 * classes of that week at the end.
 * @param {number} monthYear - E.g. 2027.
 * @param {number} month - From 0, e.g. 1 for February.
 * @returns {string} HTML of the month.
 */
function drawMonth(monthYear, month) {
  const firstDay = new Date(monthYear, month, 1);
  let monday = mondayOf(firstDay);
  const title = format(firstDay, { month: 'long', year: 'numeric' });

  let cells = WEEKDAYS.map(
    (name) => `<span class="calendar__weekday">${name}</span>`,
  ).join('');
  cells += '<span class="calendar__weekday">Classes</span>';

  while (monday.getMonth() === month || monday < firstDay) {
    const { kind, label, name } = describeWeek(monday);
    for (let offset = 0; offset < 7; offset += 1) {
      cells += drawDay(addDays(monday, offset), month, kind, name);
    }
    cells += `<span class="calendar__classes">${label}</span>`;
    monday = addDays(monday, 7);
  }

  return /* HTML */ `
    <section class="calendar__month">
      <h2 class="calendar__month-title">${title}</h2>
      <div class="calendar__grid">${cells}</div>
      ${drawOffWeeks(monthYear, month)}
    </section>
  `;
}

/**
 * Draws every month from the first to the last day of classes.
 * @returns {string} HTML of the months.
 */
function drawMonths() {
  let html = '';
  const start = toDay(year.startDate);
  const lastDay = toDay(year.lastDay);
  for (
    let month = new Date(start.getFullYear(), start.getMonth(), 1);
    month <= lastDay;
    month = new Date(month.getFullYear(), month.getMonth() + 1, 1)
  ) {
    html += drawMonth(month.getFullYear(), month.getMonth());
  }
  return html;
}

/**
 * Draws the editable list of weeks off: date, kind and name, plus a button
 * to remove it. It is drawn again only when a week is added or removed, so
 * typing a name does not lose the cursor.
 */
function drawWeekList() {
  find('#weeks').innerHTML = year.offWeeks
    .map(
      (week, index) => /* HTML */ `
        <li class="calendar__week" data-index="${index}">
          <input
            type="date"
            data-field="monday"
            value="${week.monday}"
            aria-label="Monday"
          />
          <select data-field="kind" aria-label="Kind">
            <option
              value="holiday"
              ${week.kind === 'holiday' ? 'selected' : ''}
            >
              Holiday
            </option>
            <option value="exam" ${week.kind === 'exam' ? 'selected' : ''}>
              Exam
            </option>
          </select>
          <input
            type="text"
            data-field="name"
            value="${escape(week.name)}"
            placeholder="e.g. Examen primer parcial"
            aria-label="Name"
          />
          <button
            class="calendar__button"
            type="button"
            data-remove
            aria-label="Remove"
          >
            ✕
          </button>
        </li>
      `,
    )
    .join('');
}

/**
 * Tells whether every date is complete, so the months can be drawn. A week
 * on a wrong day can still be drawn; a missing date cannot.
 * @returns {boolean} `true` if the start, the last day and every Monday are dates in order.
 */
function canDraw() {
  const isDate = (text) => /^\d{4}-\d{2}-\d{2}$/.test(text);
  return (
    isDate(year.startDate) &&
    isDate(year.lastDay) &&
    year.startDate < year.lastDay &&
    year.offWeeks.every((week) => isDate(week.monday))
  );
}

/**
 * Redraws everything that depends on the dates: the summary, the problems,
 * the save button and the months. The inputs are left alone.
 */
function render() {
  const problems = schoolYearProblems(year);
  find('#problems').innerHTML = problems
    .map((problem) => `<li>${escape(problem)}</li>`)
    .join('');
  const changed = JSON.stringify(year) !== savedText;
  const save = find('#save');
  if (save instanceof HTMLButtonElement) {
    save.disabled = problems.length > 0 || !changed;
  }
  find('#status').textContent = changed ? 'Unsaved changes' : '';

  // A missing date cannot be drawn; the problems already say what to fix
  if (!canDraw()) return;

  const fit = classesBy(addDays(toDay(year.lastDay), 7));
  const options = /** @type {const} */ ({
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  find('#summary').textContent =
    `Start: ${format(toDay(year.startDate), options)} · ` +
    `Weeks off: ${year.offWeeks.length} · ` +
    `Last day: ${format(toDay(year.lastDay), options)} · ` +
    `Room for ${fit} classes, 7th grade needs ${TOTAL_CLASSES} ` +
    `(${fit >= TOTAL_CLASSES ? 'spare' : 'missing'}: ${Math.abs(fit - TOTAL_CLASSES)}).`;
  find('#months').innerHTML = drawMonths();
}

/**
 * Adds a week off, or focuses it if it is already in the list.
 * @param {string} monday - Its Monday, as 'YYYY-MM-DD'.
 */
function addWeek(monday) {
  let index = year.offWeeks.findIndex((week) => week.monday === monday);
  if (index === -1) {
    year.offWeeks.push({ monday, kind: 'holiday', name: '' });
    year.offWeeks.sort((a, b) => a.monday.localeCompare(b.monday));
    index = year.offWeeks.findIndex((week) => week.monday === monday);
    drawWeekList();
    render();
  }
  const name = find('#weeks').querySelector(
    `[data-index="${index}"] [data-field="name"]`,
  );
  if (name instanceof HTMLInputElement) name.focus();
}

// Start and last day. The start always moves to its Monday.
const startInput = /** @type {HTMLInputElement} */ (find('#start-date'));
const lastInput = /** @type {HTMLInputElement} */ (find('#last-day'));
startInput.value = year.startDate;
lastInput.value = year.lastDay;
startInput.addEventListener('change', () => {
  if (startInput.value) {
    startInput.value = toText(mondayOf(toDay(startInput.value)));
  }
  year.startDate = startInput.value;
  render();
});
lastInput.addEventListener('change', () => {
  year.lastDay = lastInput.value;
  render();
});

// The list of weeks off: one listener for every row
find('#weeks').addEventListener('input', (event) => {
  const field = event.target;
  if (!(
    field instanceof HTMLInputElement || field instanceof HTMLSelectElement
  )) {
    return;
  }
  const row = field.closest('[data-index]');
  if (!(row instanceof HTMLElement)) return;
  const week = year.offWeeks[Number(row.dataset.index)];
  if (field.dataset.field === 'monday') {
    // Wait for a full date; then move it to its Monday
    if (!field.value) return;
    field.value = toText(mondayOf(toDay(field.value)));
    week.monday = field.value;
  } else if (field.dataset.field === 'kind') {
    week.kind = field.value === 'exam' ? 'exam' : 'holiday';
  } else {
    week.name = field.value;
  }
  render();
});
find('#weeks').addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement) || !target.closest('[data-remove]')) {
    return;
  }
  const row = target.closest('[data-index]');
  if (!(row instanceof HTMLElement)) return;
  year.offWeeks.splice(Number(row.dataset.index), 1);
  drawWeekList();
  render();
});

find('#add-week').addEventListener('click', () => {
  // The first Monday after the last week off, or the start
  const last = year.offWeeks.at(-1)?.monday ?? year.startDate;
  addWeek(toText(addDays(toDay(last), 7)));
});

// Clicking a day of the calendar adds its week
find('#months').addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const day = target.closest('[data-day]');
  if (!(day instanceof HTMLElement) || !day.dataset.day) return;
  addWeek(toText(mondayOf(toDay(day.dataset.day))));
});

find('#editor').addEventListener('submit', async (event) => {
  event.preventDefault();
  const status = find('#status');
  status.textContent = 'Saving…';
  try {
    const response = await fetch('/review/school-year', {
      method: 'POST',
      body: JSON.stringify(year),
    });
    if (response.status === 400) {
      status.textContent = `Not saved: ${(await response.json()).join('; ')}`;
      return;
    }
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    savedText = JSON.stringify(year);
    render();
    status.textContent = 'Saved in public/js/school-year.js';
  } catch (error) {
    console.warn(error);
    status.textContent = 'Not saved: open this page with `npm run review`';
  }
});

drawWeekList();
render();
