/**
 * @file Warm-ups (ADR 0052): short reviews of what a class takes for granted,
 * asked before an exercise. Each is written once, and any exercise of any
 * lesson can use it with `warmUp`.
 */

/**
 * A fraction as a division, one step at a time and with the same numbers:
 * "what number times 3 gives 12?", then 12 ÷ 3, then 12/3.
 * @type {import('../../progress/js/practice.js').PracticeExercise & { keyIdea: string, isWarmUp: true }}
 */
export const FRACTION_AS_DIVISION = {
  isWarmUp: true,
  keyIdea:
    'Dividir es buscar el número que falta en una multiplicación. La raya de una fracción significa dividir.',
  practiceTemplate: {
    type: 'division',
    sameNumbers: true,
    cases: [
      {
        prompt: '¿Qué número multiplicado por {divisor} da {dividend}?',
        ifRight: '¡Correcto! {divisor} × {quotient} = {dividend}.',
        solution:
          '{divisor} filas de {quotient} son {dividend}, así que {divisor} × <b>{quotient}</b> = {dividend}.',
      },
      {
        prompt: '¿Cuánto es {dividend} ÷ {divisor}?',
        ifRight:
          '¡Correcto! {divisor} × {quotient} = {dividend}, por eso {dividend} ÷ {divisor} = {quotient}.',
        solution:
          '{divisor} × {quotient} = {dividend}, por eso {dividend} ÷ {divisor} = <b>{quotient}</b>.',
      },
      {
        prompt:
          '{fraction} significa {dividend}&nbsp;÷&nbsp;{divisor}.<br />¿Cuánto es {fraction}?',
        ifRight: '¡Correcto! {fraction} = {dividend} ÷ {divisor} = {quotient}.',
        solution:
          'La raya significa dividir: {fraction} es {dividend}&nbsp;÷&nbsp;{divisor}. Como {divisor} × {quotient} = {dividend}, {fraction} = <b>{quotient}</b>.',
      },
    ],
  },
};
