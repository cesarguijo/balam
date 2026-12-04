// Practice questions made from templates (ADR 0022).

/**
 * One way to fill the template: the phrase and the sign it gives.
 * @typedef {object} SignCase
 * @property {string} phrase - Phrase for the {phrase} blank, e.g. "antes", "más baja", "al Sur".
 * @property {'+' | '-'} sign - Sign of the answer, e.g. "-".
 * @property {string} [hint] - Tip shown above the options, e.g. "Antes de ahora → signo negativo".
 * @property {string} [ifRight] - Feedback after a right answer.
 * @property {string} [ifWrong] - Feedback after a wrong answer, about the task.
 */

/**
 * A sentence whose answer is a number with a sign.
 * @typedef {object} SignTemplate
 * @property {string} template - e.g. "Expresa {n} minutos {phrase} de ahora."
 * @property {SignCase[]} cases - The ways to fill it.
 */

/**
 * A question ready to show.
 * @typedef {object} PracticeQuestion
 * @property {string} prompt - e.g. "Expresa 25 minutos antes de ahora."
 * @property {string} answer - The right option, e.g. "-25".
 * @property {string[]} options - What the child can choose, e.g. ["+25", "-25", "25"].
 * @property {string} [hint] - Tip from the case, shown above the options.
 * @property {string} [ifRight] - Feedback from the case after a right answer.
 * @property {string} [ifWrong] - Feedback from the case after a wrong answer.
 */

/**
 * One step of a practice.
 * @typedef {object} PracticeItem
 * @property {PracticeQuestion} question - The question to show.
 * @property {number} caseIndex - Which case of the template it uses, to ask
 *   the same kind of question again after a mistake.
 * @property {boolean} [isRetry] - True when it comes back after a mistake.
 *   A mistake on a retry is not sent to the end again: the child only corrects it.
 */

/**
 * Fills a sign template with a number and one of its cases.
 * @param {SignTemplate} template - The template to fill.
 * @param {number} number - Number for the {n} blank.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSignTemplate(template, number, caseIndex) {
  const { phrase, sign, hint, ifRight, ifWrong } = template.cases[caseIndex];
  const baseCase = [`+${number}`, `-${number}`];
  // A positive number is the same with or without "+", so "n" would also be right
  const options = sign === '+' ? baseCase : [...baseCase, `${number}`];
  return {
    prompt: template.template
      .replace('{n}', String(number))
      .replace('{phrase}', phrase),
    answer: `${sign}${number}`,
    options,
    hint,
    ifRight,
    ifWrong,
  };
}

/**
 * Builds the questions a practice starts with: one for each case.
 * The numbers come from outside, so the function stays pure and testable.
 * @param {SignTemplate} template - The template of the exercise.
 * @param {number[]} numbers - One number per case, in the same order as template.cases.
 * @returns {PracticeItem[]} The practice, first question first.
 */
export function startPractice(template, numbers) {
  return numbers.map((numberCase, index) => {
    return {
      question: fillSignTemplate(template, numberCase, index),
      caseIndex: index,
    };
  });
}

/**
 * Moves the practice on after the child answers the first question.
 * Returns a new practice; the one it receives does not change.
 * @param {SignTemplate} template - The template of the exercise, to make a new question after a mistake.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {string} choice - The option the child chose, e.g. "-25".
 * @param {number} newNumber - A number for the new question if the answer is wrong.
 * @returns {PracticeItem[]} The practice after the answer; empty when it is over.
 */
export function answerPractice(template, practice, choice, newNumber) {
  const [first, ...rest] = practice;
  if (first.question.answer === choice) return rest;
  // Wrong on a retry: it stays first until the child corrects it
  if (first.isRetry) return practice;
  const retry = {
    question: fillSignTemplate(template, newNumber, first.caseIndex),
    caseIndex: first.caseIndex,
    isRetry: true,
  };
  return [...rest, retry];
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
