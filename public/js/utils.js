/**
 * @file General-purpose helpers shared by several screens.
 */
/**
 * Pauses the code for the given time.
 * @param {number} ms - Waiting time in milliseconds.
 * @returns {Promise<void>} A promise that fulfills when the wait is over.
 */
export function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Tells whether a value is an object with properties that can be checked.
 * It does not throw: each validation decides its own message.
 * @param {unknown} x - Any value, e.g. what `JSON.parse` returns.
 * @returns {x is Record<string, unknown>} `true` if it is an object (and not `null`).
 */
export function isObject(x) {
  return typeof x === 'object' && x !== null;
}

/**
 * Tells whether a value is text with at least one character.
 * @param {unknown} x - Any value, e.g. a field read from the server.
 * @returns {x is string} `true` if it is a string and not `''`.
 */
export function hasText(x) {
  return typeof x === 'string' && x !== '';
}

/**
 * Throws if a value is not text with at least one character. After the
 * call, the editor knows the value is a string.
 * @param {unknown} value - The value to check, e.g. `childData.id`.
 * @param {string} message - What the error says, e.g. `'Child 0 has no text id'`.
 * @returns {asserts value is string}
 * @throws {TypeError} If the value is not a non-empty string.
 */
export function assertText(value, message) {
  if (!hasText(value)) throw new TypeError(message);
}

/**
 * Throws if a value is not a whole number. `Number.isInteger` also rules out
 * `NaN` and decimals, which `typeof` would accept as numbers.
 * @param {unknown} value - The value to check, e.g. `childData.grade`.
 * @param {string} message - What the error says, e.g. `'Child 0 has no whole-number grade'`.
 * @returns {asserts value is number}
 * @throws {TypeError} If the value is not a whole number.
 */
export function assertInteger(value, message) {
  if (!Number.isInteger(value)) throw new TypeError(message);
}

/**
 * Throws if a value is not an object (or is `null`). After the call, the
 * editor knows its properties can be read.
 * @param {unknown} value - The value to check, e.g. `childData`.
 * @param {string} message - What the error says, e.g. `'Child 0 is not an object'`.
 * @returns {asserts value is Record<string, unknown>}
 * @throws {TypeError} If the value is not an object.
 */
export function assertObject(value, message) {
  if (!isObject(value)) {
    throw new TypeError(message);
  }
}

/**
 * Throws if a value is not a list with at least one item. It only checks
 * the list: each item is still `unknown` until its own validation.
 * @param {unknown} value - The value to check, e.g. `familyData.children`.
 * @param {string} message - What the error says, e.g. `'The family has no list with at least one child'`.
 * @returns {asserts value is unknown[]}
 * @throws {TypeError} If the value is not an array or is empty.
 */
export function assertItems(value, message) {
  if (!Array.isArray(value) || value.length === 0) throw new TypeError(message);
}

/**
 * Throws if a value is not a list with at least one item, or if any item is
 * not text. After the call, the editor knows the value is `string[]`, which
 * checking each item on its own does not achieve.
 * @param {unknown} value - The value to check, e.g. `data.groupIds`.
 * @param {string} message - What the error says, e.g. `'The notice has no list of text groupIds'`.
 *   The position of the wrong item is added at the end, e.g. `(item 2)`.
 * @returns {asserts value is string[]}
 * @throws {TypeError} If the value is not a non-empty array of non-empty strings.
 */
export function assertTextItems(value, message) {
  assertItems(value, message);
  value.forEach((item, index) => {
    assertText(item, `${message} (item ${index})`);
  });
}

/**
 * Throws if a value is missing: `null` or `undefined`. Other "empty" values
 * such as `0` or `''` pass. After the call, the editor removes `null` and
 * `undefined` from the value's type (e.g. `string | null` becomes `string`).
 * @template T
 * @param {T} value - The value to check, e.g. `auth.currentUser`.
 * @param {string} message - What the error says, e.g. `'There is no logged-in user'`.
 * @returns {asserts value is NonNullable<T>}
 * @throws {TypeError} If the value is `null` or `undefined`.
 */
export function assertValue(value, message) {
  if (value === null || value === undefined) throw new TypeError(message);
}

/**
 * Checks that a value is of the expected type, and throws if it is not.
 * Works with any class, so one function replaces an `assert…` per type.
 * After calling it, VS Code knows the exact type of the value.
 * @template T
 * @param {unknown} value - What to check, e.g. `event` or `event.target`.
 * @param {new (...args: any[]) => T} type - The expected class, e.g. `CustomEvent` or `BalamMessageComposer`.
 * @returns {asserts value is T}
 * @throws {TypeError} If the value is not of that type, or is `null`.
 */
export function assertType(value, type) {
  if (!(value instanceof type)) {
    throw new TypeError(`Expected ${type.name}`);
  }
}

/**
 * Finds an element and checks that it exists and is of the expected type.
 * Joins `querySelector` and the `assert…` check, so screens and components
 * do not repeat them for every element they use.
 * @template {Element} T
 * @param {ParentNode} root - Where to search, e.g. `app` in a screen or `this` in a component.
 * @param {string} selector - What to search for, e.g. `textarea` or `[data-send]`.
 * @param {new () => T} type - The expected kind of element, e.g. `HTMLTextAreaElement`.
 * @returns {T} The element found, already with its exact type.
 * @throws {TypeError} If nothing matches the selector, or it is another kind of element.
 */
export function requireElement(root, selector, type) {
  const element = root.querySelector(selector);
  if (!(element instanceof type)) {
    throw new TypeError(selector + ' not found');
  }
  return element;
}

/**
 * Makes text safe to put inside HTML, so `<` shows as a symbol
 * instead of starting a tag.
 * @param {string} text - Text typed by a person.
 * @returns {string} The same text with special characters escaped.
 */
export function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

/**
 * Counts the business days (Monday to Friday) between two dates, counting
 * both ends: from a Monday to the Friday of the same week gives 5. The time
 * of day is ignored.
 * @param {Date} startDate - First day to count.
 * @param {Date} endDate - Last day to count.
 * @returns {number} Business days in the range, or `0` if `endDate` is
 *   before `startDate`.
 */
export function countBusinessDays(startDate, endDate) {
  const start = new Date(
    startDate.getFullYear(),
    startDate.getMonth(),
    startDate.getDate(),
  );
  const end = new Date(
    endDate.getFullYear(),
    endDate.getMonth(),
    endDate.getDate(),
  );

  if (end < start) return 0;

  const msPerDay = 86400000;
  const totalDias =
    Math.floor((end.getTime() - start.getTime()) / msPerDay) + 1;

  const completeWeek = Math.floor(totalDias / 7);
  let businessDays = completeWeek * 5;

  const remainingDays = totalDias % 7;
  let currentDay = start.getUTCDay(); // 0 = Domingo, 6 = Sábado

  for (let i = 0; i < remainingDays; i++) {
    if (currentDay !== 0 && currentDay !== 6) {
      businessDays++;
    }
    currentDay = (currentDay + 1) % 7;
  }

  return businessDays;
}

/**
 * Validates whether a given date falls between Monday and Friday.
 * @param {Date} date
 * @return {boolean}
 */
export function isBusinessDay(date) {
  const day = date.getDay(); // 0 = Sunday, 6 = Saturday
  return day >= 1 && day <= 5; // or: day !== 0 && day !== 6
}

/**
 * Checks if targetDate falls on a strictly later calendar day than baseDate (ignoring time).
 * @param {Date} targetDate
 * @param {Date} baseDate
 * @returns { boolean }
 */
export function isAfterDay(targetDate, baseDate) {
  // Normalize both dates to 00:00:00
  const target = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate(),
  );
  const base = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate(),
  );

  return target.getTime() > base.getTime();
}

/**
 * Checks if two dates fall within the same week (Monday to Sunday).
 * @param {Date} dateA
 * @param {Date} dateB
 * @returns { boolean }
 */
export function isSameWeek(dateA, dateB) {
  return getStartOfWeek(dateA) === getStartOfWeek(dateB);
}

/**
 *
 * @param {Date} date
 * @returns {number}
 */
function getStartOfWeek(date) {
  // Clone and normalize to midnight (00:00:00)
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const day = d.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday

  // Calculate how many days to subtract to get back to Monday
  // If Sunday (0), go back 6 days; otherwise go back (day - 1) days
  const diffToMonday = day === 0 ? -6 : 1 - day;

  d.setDate(d.getDate() + diffToMonday);
  return d.getTime();
}

/**
 * Keeps an operation such as "(+1) + (+3)" or "a × a", or the value of a
 * letter such as "x = −4", on one line: its spaces become non-breaking spaces, so the whole
 * piece moves to the next line. A fraction and the parentheses it multiplies
 * are wrapped in a `no-break` span, as a space cannot join them. A `value`
 * attribute stays as it is: it is
 * compared with the right answer.
 * @param {string} html - Text or HTML to show.
 * @returns {string}
 */
export function keepTogether(html) {
  return (
    html
      // A short equation with x: "3x + 3 = 9", "12 − x = 8"
      .replace(
        /(?<![\p{L}\d])(?:\d*x(?: [+−] \d+)+|\d+ − x) = −?\d+(?: [+−] \d+)*(?![\p{L}\d])/gu,
        (side) => side.replaceAll(' ', '\u00a0'),
      )
      // A short sum with x and no "=": "x − 5 + 5"
      .replace(/(?<![\p{L}\d])\d*x(?: [+−] \d+)+(?![\p{L}\d=)])/gu, (side) =>
        side.replaceAll(' ', '\u00a0'),
      )
      .replace(
        /(?<!<span class="no-break">)(<math>(?:(?!<\/math>).)*<\/math>\([^()<]*\)|\([^()<]*\) × <math>(?:(?!<\/math>).)*<\/math>)/g,
        '<span class="no-break">$1</span>',
      )
      .replace(
        /(value="[^"]*")|\) ([-+−×÷]) (?=\()|(?<!\p{L})(\p{L}²?) = (?=[-+−]?\d)|(?<!\p{L})(\p{L}) × (?=\p{L}(?!\p{L}))/gu,
        (match, value, sign, letter, factor) => {
          if (value) return value;
          if (factor) return `${factor}\u00a0×\u00a0`;
          return letter ? `${letter}\u00a0=\u00a0` : `)\u00a0${sign}\u00a0`;
        },
      )
      .replace(
        /(value="[^"]*")|(?<![\p{L}\d])(\d+) \+ (?=\(−\d+\)(?![²³]))|(?<!\p{L})(\p{L}) − (?=\d\p{L})/gu,
        (match, value, number, letter) =>
          value ??
          (number ? `${number}\u00a0+\u00a0` : `${letter}\u00a0−\u00a0`),
      )
  );
}
