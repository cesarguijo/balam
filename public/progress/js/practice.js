// The practice of a class: questions made from templates (ADR 0022) or written
// in the lesson file (ADR 0051).

/**
 * One way to fill the template: the phrase and the sign it gives.
 * @typedef {object} SignCase
 * @property {string} phrase - Phrase for the {phrase} blank, e.g. "antes", "más baja", "al Sur".
 * @property {'+' | '-'} sign - Sign of the answer, e.g. "-".
 * @property {string} [ifRight] - Feedback after a right answer.
 * @property {string} [solution] - This question solved, with its numbers; {n} is the
 *   number. Shown after a mistake and by the bulb.
 */

/**
 * A sentence whose answer is a number with a sign.
 * @typedef {object} SignTemplate
 * @property {'sign'} type - Which function fills it (`fillTemplate`).
 * @property {string} template - e.g. "Expresa {n} minutos {phrase} de ahora."
 * @property {SignCase[]} cases - The ways to fill it.
 */

/**
 * A division asked in several ways (ADR 0052). Its texts may have the blanks
 * {divisor}, {quotient}, {dividend} and {fraction}.
 * @typedef {object} DivisionTemplate
 * @property {'division'} type - Which function fills it (`fillTemplate`).
 * @property {boolean} [sameNumbers] - True to ask every case with the same numbers.
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/** @typedef {SignTemplate | DivisionTemplate} Template */

/**
 * What fills a template: a number, or the numbers of an exact division. The
 * quotient is 3 or more: with 2 ÷ 2, two options would be the same.
 * @typedef {number | { divisor: number, quotient: number }} Numbers
 */

/**
 * Gives numbers for a type of template; random ones in the app.
 * @typedef {(type: Template['type']) => any} NextNumbers
 */

/**
 * A question ready to show.
 * @typedef {object} PracticeQuestion
 * @property {string} prompt - e.g. "Expresa 25 minutos antes de ahora."
 * @property {string} answer - The right option, e.g. "-25".
 * @property {string[]} options - What the child can choose, e.g. ["+25", "-25", "25"].
 * @property {string | object} [illustration] - Drawing under the prompt.
 * @property {string} [ifRight] - Feedback from the case after a right answer.
 * @property {string} [solution] - The question solved, shown after a mistake and by the bulb.
 * @property {string | object} [solutionIllustration] - Drawing under the solution.
 */

/**
 * A written question of the lesson file. Without `options` it needs something
 * the app cannot ask yet, like moving a point on the number line.
 * @typedef {object} WrittenQuestion
 * @property {string} prompt
 * @property {string[]} [options]
 * @property {string | number} answer
 * @property {string | object} [illustration] - Drawing under the prompt.
 * @property {string} [ifRight]
 * @property {string} [solution]
 */

/**
 * An exercise of the lesson file, with what the practice needs.
 * @typedef {object} PracticeExercise
 * @property {Template} [practiceTemplate]
 * @property {PracticeExercise} [warmUp] - Asked before it, from `warm-ups.js`.
 * @property {WrittenQuestion[]} [practice]
 */

/**
 * One step of a practice.
 * @typedef {object} PracticeItem
 * @property {PracticeQuestion} question - The question to show.
 * @property {any} exercise - The exercise or warm-up it comes from: the retry
 *   is made from it.
 * @property {number} caseIndex - Which case of the template it uses, to ask
 *   the same kind of question again after a mistake.
 * @property {boolean} [isRetry] - True when it comes back after a mistake.
 *   A mistake on a retry is not sent to the end again: the child only corrects it.
 */

/** Written questions asked per exercise; the one after them is the retry. */
const PER_EXERCISE = 2;

/**
 * Fills a sign template with a number and one of its cases.
 * @param {SignTemplate} template - The template to fill.
 * @param {number} number - Number for the {n} blank.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSignTemplate(template, number, caseIndex) {
  const { phrase, sign, ifRight, solution } = template.cases[caseIndex];
  const baseCase = [`+${number}`, `-${number}`];
  // A positive number is the same with or without "+", so "n" would also be right
  const options = sign === '+' ? baseCase : [...baseCase, `${number}`];
  return {
    prompt: template.template
      .replace('{n}', String(number))
      .replace('{phrase}', phrase),
    answer: `${sign}${number}`,
    options,
    ifRight,
    solution: solution?.replaceAll('{n}', String(number)),
  };
}

/**
 * Fills a division template. The wrong options are real mistakes: a slip in
 * the times table (one less) and subtracting instead of dividing.
 * @param {DivisionTemplate} template - The template to fill.
 * @param {{ divisor: number, quotient: number }} numbers - e.g. 3 and 4, for 12 ÷ 3.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivisionTemplate(template, numbers, caseIndex) {
  const { divisor, quotient } = numbers;
  const dividend = divisor * quotient;
  const fill = (text) =>
    text
      .replaceAll('{divisor}', String(divisor))
      .replaceAll('{quotient}', String(quotient))
      .replaceAll('{dividend}', String(dividend))
      .replaceAll(
        '{fraction}',
        `<math><mfrac><mn>${dividend}</mn><mn>${divisor}</mn></mfrac></math>`,
      );
  const { prompt, ifRight, solution } = template.cases[caseIndex];

  const options = [quotient - 1, quotient, dividend - divisor].map(String);
  // Turns the list, so the right option is not always in the same place
  const turn = (divisor + quotient + caseIndex) % options.length;
  return {
    prompt: fill(prompt),
    answer: String(quotient),
    options: [...options.slice(turn), ...options.slice(0, turn)],
    ifRight: fill(ifRight),
    solution: fill(solution),
    solutionIllustration: {
      name: 'dot-array',
      rows: divisor,
      columns: quotient,
    },
  };
}

/** The function that fills each type of template. */
const FILLERS = {
  division: fillDivisionTemplate,
  sign: fillSignTemplate,
};

/**
 * Fills a template with the function of its type.
 * @param {Template} template - The template to fill.
 * @param {any} numbers - What its type needs (`Numbers`).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 * @throws {Error} If no function knows the type.
 */
export function fillTemplate(template, numbers, caseIndex) {
  /** @type {any} */
  const fill = FILLERS[template.type];
  if (!fill) throw new Error(`Unknown template type: ${template.type}`);
  return fill(template, numbers, caseIndex);
}

/**
 * The written questions of an exercise that the app can ask.
 * @param {PracticeExercise} exercise
 * @returns {PracticeQuestion[]}
 */
function writtenQuestions(exercise) {
  const questions = (exercise.practice ?? []).filter(({ options }) => options);
  return /** @type {PracticeQuestion[]} */ (questions);
}

/**
 * Says whether the app can ask something about an exercise.
 * @param {PracticeExercise} exercise
 * @returns {boolean}
 */
export function hasPractice(exercise) {
  return (
    Boolean(exercise.practiceTemplate) || writtenQuestions(exercise).length > 0
  );
}

/**
 * Asks each case of a template once.
 * @param {Template} template
 * @param {NextNumbers} nextNumbers
 * @returns {PracticeQuestion[]}
 */
function templateQuestions(template, nextNumbers) {
  const next = () => nextNumbers(template.type);
  const isShared = template.type === 'division' && template.sameNumbers;
  const shared = isShared ? next() : null;
  return template.cases.map((_, index) =>
    fillTemplate(template, shared ?? next(), index),
  );
}

/**
 * Builds the questions a practice starts with, exercise by exercise: its
 * warm-up, if any, and one question per case of the template or, without a
 * template, the first two written ones. The numbers come from outside, so
 * the function can be tested.
 * @param {PracticeExercise[]} exercises - In book order.
 * @param {NextNumbers} nextNumbers - Gives the numbers of each template question.
 * @returns {PracticeItem[]} The practice, first question first.
 */
export function startPractice(exercises, nextNumbers) {
  const withWarmUps = exercises.flatMap((exercise) =>
    exercise.warmUp ? [exercise.warmUp, exercise] : [exercise],
  );
  return withWarmUps.flatMap((exercise) => {
    const questions = exercise.practiceTemplate
      ? templateQuestions(exercise.practiceTemplate, nextNumbers)
      : writtenQuestions(exercise).slice(0, PER_EXERCISE);
    return questions.map((question, caseIndex) => ({
      question,
      exercise,
      caseIndex,
    }));
  });
}

/**
 * Makes the question that comes back after a mistake: the template with
 * another number, or the written question not asked yet.
 * @param {PracticeItem} item - The question answered wrong.
 * @param {NextNumbers} nextNumbers - Gives the new number.
 * @returns {PracticeQuestion}
 */
function retryQuestion({ exercise, caseIndex, question }, nextNumbers) {
  const template = exercise.practiceTemplate;
  if (template) {
    return fillTemplate(template, nextNumbers(template.type), caseIndex);
  }
  return writtenQuestions(exercise)[PER_EXERCISE] ?? question;
}

/**
 * Moves the practice on after the child answers the first question.
 * Returns a new practice; the one it receives does not change.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {string} choice - The option the child chose, e.g. "-25".
 * @param {NextNumbers} nextNumbers - Gives a number for the new question if the answer is wrong.
 * @returns {PracticeItem[]} The practice after the answer; empty when it is over.
 */
export function answerPractice(practice, choice, nextNumbers) {
  const [first, ...rest] = practice;
  if (first.question.answer === choice) return rest;
  // Wrong on a retry: it stays first until the child corrects it
  if (first.isRetry) return practice;
  const question = retryQuestion(first, nextNumbers);
  return [...rest, { ...first, question, isRetry: true }];
}

/**
 * Counts the first-round questions already finished, right or wrong. A
 * retry after a mistake is not counted, so the total never grows: "2 de 2"
 * stays "de 2" even if the child has questions to review.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {number} total - Questions the practice started with, one per case.
 * @returns {number} How many of them are done, from 0 to total.
 */
export function firstRoundDone(practice, total) {
  const left = practice.filter((item) => !item.isRetry).length;
  return total - left;
}
