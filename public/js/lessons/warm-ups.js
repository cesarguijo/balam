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

/**
 * Simplifying a fraction: divide top and bottom by the same number. Asked
 * for that number, then for the simplest fraction.
 * @type {import('../../progress/js/practice.js').PracticeExercise & { keyIdea: string, isWarmUp: true }}
 */
export const SIMPLIFY_FRACTION = {
  isWarmUp: true,
  keyIdea:
    'Simplificar es dividir arriba y abajo entre el mismo número. La fracción cambia de escritura, pero no de valor.',
  practiceTemplate: {
    type: 'simplify',
    cases: [
      {
        ask: 'factor',
        prompt:
          'Simplifica {fraction}. ¿Entre qué número se dividen el {top} y el {bottom}?',
        ifRight:
          '¡Correcto! {top} ÷ {factor} = {smallTop} y {bottom} ÷ {factor} = {smallBottom}.',
        solution:
          'Se dividen arriba y abajo entre {factor}: {top} ÷ {factor} = {smallTop} y {bottom} ÷ {factor} = {smallBottom}. Por eso el número es <b>{factor}</b>.',
      },
      {
        ask: 'simple',
        prompt: 'Simplifica {fraction}. ¿Cuál es la fracción más simple?',
        ifRight:
          '¡Correcto! Dividiendo entre el mismo número, {fraction} = {simple}.',
        solution:
          '{fraction} se divide arriba y abajo entre {factor}, y queda <b>{simple}</b>.',
      },
    ],
  },
};

/**
 * Drawing a number line (ADR 0065). Its steps are the ruler, the line, the marks
 * and the numbers.
 * @type {import('../../progress/js/practice.js').PracticeExercise & { keyIdea: string, isWarmUp: true }}
 */
export const DRAW_NUMBER_LINE = {
  isWarmUp: true,
  keyIdea: 'Una recta numérica empieza con una línea recta y larga.',
  practice: [
    {
      prompt: 'Mueve la regla hasta la raya azul de la cuadrícula.',
      input: 'place-ruler',
      answer: 'aligned',
      ifRight:
        '¡Correcto! El borde de la regla quedó sobre la raya de la cuadrícula.',
      solution:
        'Pon el dedo en la regla y bájala hasta que su borde toque la raya azul.',
      plainPaper: {
        prompt: 'Mueve la regla hasta la raya azul, a la mitad de la hoja.',
        ifRight: '¡Correcto! La regla quedó derecha, a la mitad de la hoja.',
      },
    },
    {
      prompt: 'Arrastra el dedo por el borde de la regla, de lado a lado.',
      input: 'draw-line',
      answer: 'line',
      ifRight:
        '¡Correcto! En el cuaderno, pon la regla sobre una raya de la cuadrícula y traza la línea.',
      plainPaper: {
        ifRight: '¡Correcto! En el cuaderno, traza la línea con la regla.',
      },
      solution:
        'Pon el dedo en un lado de la regla y arrástralo hasta el otro, sin levantarlo.',
    },
    {
      prompt: 'Pon una marca cada 2 cuadritos, hasta el 7 de la regla.',
      input: 'place-marks',
      answer: 'marks',
      ifRight:
        '¡Correcto! Todas están a la misma distancia. En el cuaderno, cuenta 2 cuadritos entre marca y marca.',
      solution:
        'La primera marca está en el 1 de la regla. Cuenta 2 cuadritos y pon la siguiente en el 2. Sigue igual hasta el 7.',
      plainPaper: {
        prompt: 'Pon una marca cada centímetro, hasta el 7 de la regla.',
        ifRight:
          '¡Correcto! Todas están a la misma distancia. En el cuaderno, mide 1 cm entre marca y marca.',
        solution:
          'La primera marca está en el 1 de la regla. Pon la siguiente en el 2. Sigue igual hasta el 7.',
      },
    },
    {
      prompt: 'Lleva cada número a su marca.',
      input: 'place-numbers',
      answer: 'numbers',
      ifRight:
        '¡Correcto! Ya es una recta numérica. En el cuaderno, escribe los números debajo de las marcas.',
      solution:
        'El 0 va en la marca del centro. A la derecha van +1, +2 y +3. A la izquierda van -1, -2 y -3.',
    },
  ],
};
