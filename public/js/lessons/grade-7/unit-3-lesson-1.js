// Unit 3, Lesson 1: solving first-degree equations. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

// Exercise 1.11 (ADR 0132): the term with x and the loose number cross together.
// The first practice moves them by tapping; the second one picks the result.
const FOLLOW_UP_CASES = [
  {
    step: 'reduce',
    mustBeRight: true,
    prompt: 'Queda {movedMarked}.',
    ask: 'Juntamos los términos de cada lado. ¿Qué queda?',
    hint: 'Junta las x de la izquierda y los números de la derecha: cada lado tiene su propia cuenta.',
    ifWrong:
      'A la izquierda: {reduceLeft}. A la derecha: {reduceRight}. Fíjate en el signo que llegó.',
    ifRight: '¡Correcto! {reduceLeft} y {reduceRight}: queda {reducedEq}.',
    solution: '{reduceLeft} y {reduceRight}.',
  },
  {
    step: 'x',
    mustBeRight: true,
    prompt: 'Queda {focusGlued}. {glueNote}',
    ask: '¿Cuánto vale x?',
    hint: 'Divide el número de la derecha entre el número pegado a la x.',
    ifWrong: '{wrongX}',
    ifRight: '¡Correcto! {finish}.',
    solution: '{finish}.',
  },
  {
    step: 'check',
    mustBeRight: true,
    prompt:
      'Comprobamos {solved} en {equation}. El lado derecho da {rightSide}\u00a0=\u00a0{right}.',
    ask: '¿Cuánto da el lado izquierdo, {leftSide}?',
    hint: 'Cambia la x por {result} y calcula.',
    ifWrong: 'Calcula {leftSide}: debe dar lo mismo que el lado derecho.',
    ifRight:
      '¡Correcto! {leftSide}\u00a0=\u00a0{left}, igual al lado derecho. La solución es correcta.',
    solution: '{leftSide}\u00a0=\u00a0{left}, igual al lado derecho.',
  },
];

const PRACTICE_TWO_TERMS = [
  {
    type: 'transposition-two',
    sameNumbers: true,
    cases: [
      {
        step: 'move',
        byTap: true,
        mustBeRight: true,
        prompt:
          'Tenemos {focusTwo}. Las x van a la izquierda y los números a la derecha.',
        ask: '¿Qué dos términos cambian de lado y con qué signo llegan?',
        hint: 'Pasa el término con x de la derecha y el número suelto de la izquierda. Cada uno llega con el signo contrario.',
        ifWrong:
          'Pasan {xTerm} y {looseTerm}, cada uno con el signo contrario.',
        ifRight:
          '¡Correcto! {xTerm} llega como {arrivalX} y {looseTerm} llega como {arrivalLoose}: {movedMarked}.',
        solution: 'Pasan {xTerm} y {looseTerm}: {movedMarked}.',
      },
      ...FOLLOW_UP_CASES,
    ],
  },
  {
    type: 'transposition-two',
    sameNumbers: true,
    part: 2,
    cases: [
      {
        step: 'move',
        mustBeRight: true,
        prompt:
          'Tenemos {focusTwo}. Las x van a la izquierda y los números a la derecha.',
        ask: 'Pasamos {xTerm} y {looseTerm}. ¿Cómo queda la ecuación?',
        hint: 'Cada término llega con el signo contrario.',
        ifWrong:
          'Pasan los dos, cada uno con el signo contrario: {movedMarked}.',
        ifRight:
          '¡Correcto! {xTerm} llega como {arrivalX} y {looseTerm} llega como {arrivalLoose}: {movedMarked}.',
        solution: 'Pasan {xTerm} y {looseTerm}: {movedMarked}.',
      },
      ...FOLLOW_UP_CASES,
    ],
  },
];

// Exercise 1.12 (ADR 0133): the three steps of the class (move, join, divide).
// The move is picked from options, not tapped: the help fades. The new step is
// dividing by a negative number, so it says why the sign comes out as it does.
const [REDUCE_CASE, , CHECK_CASE] = FOLLOW_UP_CASES;

const PRACTICE_FULL = {
  type: 'transposition-full',
  sameNumbers: true,
  cases: [
    {
      step: 'move',
      mustBeRight: true,
      prompt:
        'Tenemos {equation}. Las x van a la izquierda y los números a la derecha.',
      ask: '¿Cómo queda la ecuación después de pasar los términos?',
      hint: 'Pasa el término con x de la derecha y el número suelto de la izquierda. Cada uno llega con el signo contrario.',
      ifWrong:
        'Pasan {xTerm} y {looseTerm}, cada uno con el signo contrario: {movedMarked}.',
      ifRight:
        '¡Correcto! {xTerm} llega como {arrivalX} y {looseTerm} llega como {arrivalLoose}: {movedMarked}.',
      solution: 'Pasan {xTerm} y {looseTerm}: {movedMarked}.',
    },
    REDUCE_CASE,
    {
      step: 'x',
      mustBeRight: true,
      prompt: 'Queda {focusGlued}. {glueNote}',
      ask: '¿Cuánto vale x?',
      hint: 'Divide el número de la derecha entre el número pegado a la x, con su signo. Si los signos son distintos, el resultado es negativo.',
      ifWrong: '{wrongX} {signWhy}',
      ifRight: '¡Correcto! {finish}. {signWhy}',
      solution: '{finish}. {signWhy}',
    },
    CHECK_CASE,
  ],
};

// Exercise 1.13 (ADR 0134): the parentheses go first. The first practice
// multiplies one term at a time (the second one is where mistakes cluster);
// the second practice does the whole bracket at once: the help fades.
const [MOVE_CASE, , DIVIDE_CASE] = PRACTICE_FULL.cases;

const PARENTHESES_MOVE = {
  ...MOVE_CASE,
  prompt:
    'Sin paréntesis queda {equation}. Las x van a la izquierda y los números a la derecha.',
};

const PARENTHESES_X = {
  ...DIVIDE_CASE,
  hint: 'Si hay un número pegado a la x, pasa dividiendo. Si queda la x sola, ya tienes su valor.',
};

const PRACTICE_PARENTHESES = [
  {
    type: 'parentheses',
    sameNumbers: true,
    cases: [
      {
        step: 'first',
        mustBeRight: true,
        prompt:
          'Tenemos {focusFirst}. Primero se quita el paréntesis: el {k} multiplica a cada término de adentro.',
        ask: '¿Cuánto es {firstProduct}?',
        hint: 'Multiplica el {k} por el número pegado a la x. La x se queda.',
        ifWrong:
          'Se multiplica, no se suma: {firstProduct}\u00a0=\u00a0{firstResult}.',
        ifRight: '¡Correcto! {firstProduct}\u00a0=\u00a0{firstResult}.',
        solution: '{firstProduct}\u00a0=\u00a0{firstResult}.',
      },
      {
        step: 'second',
        mustBeRight: true,
        prompt:
          'Ya tenemos {firstResult}. El {k} también multiplica al otro término: {focusSecond}.',
        ask: '¿Cuánto es {secondProduct}?',
        hint: 'Multiplica el {k} por el número, con su signo.',
        ifWrong:
          'El {k} multiplica a los dos términos, con su signo: {secondProduct}\u00a0=\u00a0{secondResult}. {secondWhy}',
        ifRight:
          '¡Correcto! {secondProduct}\u00a0=\u00a0{secondResult}. Sin paréntesis queda {expandedEq}.',
        solution:
          '{secondProduct}\u00a0=\u00a0{secondResult}: queda {expandedEq}.',
      },
      PARENTHESES_MOVE,
      REDUCE_CASE,
      PARENTHESES_X,
    ],
  },
  {
    type: 'parentheses',
    sameNumbers: true,
    part: 2,
    cases: [
      {
        step: 'expand',
        mustBeRight: true,
        prompt: 'Tenemos {equation}. Primero se quita el paréntesis.',
        ask: '¿Cómo queda sin paréntesis?',
        hint: 'El {k} multiplica a los dos términos del paréntesis, cada uno con su signo.',
        ifWrong:
          'El {k} multiplica a los dos términos: {firstProduct}\u00a0=\u00a0{firstResult} y {secondProduct}\u00a0=\u00a0{secondResult}. {secondWhy}',
        ifRight:
          '¡Correcto! {firstProduct}\u00a0=\u00a0{firstResult} y {secondProduct}\u00a0=\u00a0{secondResult}: queda {expandedEq}.',
        solution: 'Queda {expandedEq}.',
      },
      PARENTHESES_MOVE,
      REDUCE_CASE,
      PARENTHESES_X,
      CHECK_CASE,
    ],
  },
];

// Exercise 1.14 (ADR 0136): parentheses on both sides and a negative number
// outside. The first practice asks each new idea alone (what multiplies the
// parentheses, each product by the negative, the other side, joining each
// side) and the steps already known at once. The second one removes both
// parentheses together: the help fades.
const JOIN_CASE = {
  step: 'join',
  mustBeRight: true,
  prompt:
    'Sin paréntesis queda {expandedEq}. Antes de pasar, junta los números de cada lado.',
  ask: '¿Cómo queda?',
  hint: 'En cada lado, suma los números sueltos, cada uno con su signo. Las x se quedan.',
  ifWrong:
    'Cada número va con su signo. A la izquierda: {joinLeftWork}. A la derecha: {joinRightWork}. Queda {joinedEq}.',
  ifRight: '¡Correcto! {joinLeftWork} y {joinRightWork}: queda {joinedEq}.',
  solution: '{joinLeftWork} y {joinRightWork}: queda {joinedEq}.',
};

const SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Queda {equation}. Termina en tu cuaderno: pasa, junta y divide.',
  ask: '¿Cuánto vale x?',
  hint: 'Las x van a la izquierda y los números a la derecha. Cada término que pasa cambia de signo.',
  ifWrong: 'Pasa: {movedMarked}. Junta: {reducedEq}. Divide: {finish}.',
  ifRight: '¡Correcto! {finish}.',
  solution: 'Pasa: {movedMarked}. Junta: {reducedEq}. Divide: {finish}.',
};

const [, , BOTH_CHECK_CASE] = FOLLOW_UP_CASES;

const PRACTICE_BOTH_PARENTHESES = [
  {
    type: 'both-parentheses',
    sameNumbers: true,
    cases: [
      {
        step: 'which',
        mustBeRight: true,
        prompt: 'Tenemos {focusWhich}.',
        ask: '¿Qué número multiplica a {rightInside}?',
        hint: 'El menos va pegado a su número.',
        ifWrong:
          'Lo multiplica el {negative}: el menos va con el {m}. No se calcula primero {loose} − {m}, porque la multiplicación va antes.',
        ifRight:
          '¡Correcto! El {negative} multiplica a cada término del paréntesis, con su signo.',
        solution: 'Lo multiplica el {negative}, con su signo.',
      },
      {
        step: 'first',
        mustBeRight: true,
        prompt:
          'Tenemos {focusFirst}. El {negative} multiplica primero al término con x.',
        ask: '¿Cuánto es {firstProduct}?',
        hint: 'Multiplica los números y después mira los signos: signos distintos dan negativo.',
        ifWrong:
          'Se multiplica, con su signo: {firstProduct}\u00a0=\u00a0{firstResult}. Signos distintos dan resultado negativo.',
        ifRight: '¡Correcto! {firstProduct}\u00a0=\u00a0{firstResult}.',
        solution: '{firstProduct}\u00a0=\u00a0{firstResult}.',
      },
      {
        step: 'second',
        mustBeRight: true,
        prompt:
          'Ya tenemos {firstResult}. El {negative} también multiplica al otro término: {focusSecond}.',
        ask: '¿Cuánto es {secondProduct}?',
        hint: 'El menos de afuera es como un espejo: cambia el signo de cada término de adentro.',
        ifWrong:
          'El {negative} multiplica a los dos términos, con su signo: {secondProduct}\u00a0=\u00a0{secondResult}. {secondWhy}',
        ifRight:
          '¡Correcto! {secondProduct}\u00a0=\u00a0{secondResult}. Ese lado queda {negativeExpanded}.',
        solution:
          '{secondProduct}\u00a0=\u00a0{secondResult}: ese lado queda {negativeExpanded}.',
      },
      {
        step: 'other',
        mustBeRight: true,
        prompt: 'Ahora el otro lado: {otherSide}.',
        ask: '¿Cómo queda sin paréntesis?',
        hint: 'El {j} multiplica a los dos términos de adentro. El {otherLoose} de afuera no se multiplica.',
        ifWrong:
          'El {j} multiplica solo lo de adentro, a los dos términos. El {otherLoose} se queda igual: {otherExpanded}.',
        ifRight: '¡Correcto! Queda {otherExpanded}.',
        solution: 'Queda {otherExpanded}.',
      },
      JOIN_CASE,
      SOLVE_CASE,
    ],
  },
  {
    type: 'both-parentheses',
    part: 2,
    sameNumbers: true,
    cases: [
      {
        step: 'expand',
        mustBeRight: true,
        prompt: 'Tenemos {equation}. Primero se quitan los dos paréntesis.',
        ask: '¿Cómo queda sin paréntesis?',
        hint: 'Cada número de afuera multiplica a los dos términos de su paréntesis, con su signo.',
        ifWrong:
          'El {negative} multiplica a los dos términos, con su signo: {secondProduct}\u00a0=\u00a0{secondResult}. Queda {expandedEq}.',
        ifRight: '¡Correcto! Queda {expandedEq}.',
        solution: 'Queda {expandedEq}.',
      },
      JOIN_CASE,
      SOLVE_CASE,
      BOTH_CHECK_CASE,
    ],
  },
];

// Exercise 1.15 (ADR 0137): decimals. Both sides are multiplied by 10 first.
// The first practice multiplies each kind of term alone (with x, loose, bare
// x); the second one does the whole equation at once: the help fades.
const DECIMAL_SOLVE_CASE = {
  ...SOLVE_CASE,
  prompt: 'Sin decimales queda {equation}. Termina en tu cuaderno.',
  // The second practice can end dividing by a negative number
  ifWrong: `${SOLVE_CASE.ifWrong} {signWhy}`,
};

const PRACTICE_DECIMALS = [
  {
    type: 'decimals',
    sameNumbers: true,
    cases: [
      {
        step: 'decimal',
        mustBeRight: true,
        prompt:
          'Para quitar los decimales de {equation} se multiplican los dos lados por 10: {focusDecimal}.',
        ask: '¿Cuánto es {decimalProduct}?',
        hint: 'Al multiplicar por 10, cada cifra sube un lugar: las décimas pasan a ser unidades.',
        ifWrong:
          'Multiplicar por 10 no es agregar un cero: {decimalProduct}\u00a0=\u00a0{decimalResult}.',
        ifRight: '¡Correcto! {decimalProduct}\u00a0=\u00a0{decimalResult}.',
        solution: '{decimalProduct}\u00a0=\u00a0{decimalResult}.',
      },
      {
        step: 'whole',
        mustBeRight: true,
        prompt:
          'El 10 también multiplica al número que no tiene decimales: {focusWhole}.',
        ask: '¿Cuánto es {wholeProduct}?',
        hint: 'El 10 multiplica a todos los términos, tengan decimales o no.',
        ifWrong:
          'El 10 multiplica a todos los términos: {wholeProduct}\u00a0=\u00a0{wholeResult}.',
        ifRight: '¡Correcto! {wholeProduct}\u00a0=\u00a0{wholeResult}.',
        solution: '{wholeProduct}\u00a0=\u00a0{wholeResult}.',
      },
      {
        step: 'bare',
        mustBeRight: true,
        prompt: 'Y también a la x sola, que es 1x: {focusBare}.',
        ask: '¿Cuánto es {bareProduct}?',
        hint: 'La x sola tiene un 1 escondido: es 1x.',
        ifWrong:
          'La x es 1x, y el 10 la multiplica: {bareProduct}\u00a0=\u00a0{bareResult}.',
        ifRight:
          '¡Correcto! {bareProduct}\u00a0=\u00a0{bareResult}. Además, {looseProduct}\u00a0=\u00a0{looseResult}. Sin decimales queda {noDecimals}.',
        solution: '{bareProduct}\u00a0=\u00a0{bareResult}.',
      },
      DECIMAL_SOLVE_CASE,
    ],
  },
  {
    type: 'decimals-any-side',
    part: 2,
    sameNumbers: true,
    cases: [
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Primero se multiplican los dos lados por 10.',
        ask: '¿Cómo queda sin decimales?',
        hint: 'El 10 multiplica a todos los términos de los dos lados: también a los números enteros y a la x sola.',
        ifWrong:
          'El 10 multiplica a todos los términos de los dos lados: {factorEquation}. Queda {noDecimals}.',
        ifRight: '¡Correcto! Queda {noDecimals}.',
        solution: '{factorEquation}: queda {noDecimals}.',
      },
      DECIMAL_SOLVE_CASE,
      BOTH_CHECK_CASE,
    ],
  },
];

// Exercise 1.16 (ADR 0138): hundredths. The new step is choosing 10 or 100.
// The first practice multiplies each kind of term alone; the second one mixes
// in equations of 1.15, so choosing is a real choice.
const FACTOR_CASE = {
  step: 'factor',
  mustBeRight: true,
  prompt: 'Vamos a quitar los decimales de {equation}.',
  ask: '¿Por cuánto multiplicas los dos lados?',
  hint: 'Busca el número con más cifras después del punto. Una cifra: por 10. Dos cifras: por 100.',
  ifWrong:
    'El término con más cifras después del punto, {mostDigits}, tiene {digits}: se multiplica por {factor}.',
  ifRight:
    '¡Correcto! El término con más cifras después del punto, {mostDigits}, tiene {digits}: se multiplica por {factor}.',
  solution: 'Se multiplica por {factor}, porque {mostDigits} tiene {digits}.',
};

const PRACTICE_HUNDREDTHS = [
  {
    type: 'hundredths',
    sameNumbers: true,
    cases: [
      FACTOR_CASE,
      {
        step: 'hundredth',
        mustBeRight: true,
        prompt:
          'El 100 multiplica al término con centésimas: {focusHundredth}.',
        ask: '¿Cuánto es {hundredthProduct}?',
        hint: 'Al multiplicar por 100, cada cifra sube dos lugares.',
        ifWrong:
          'Con 100 cada cifra sube dos lugares, no uno: {hundredthProduct}\u00a0=\u00a0{hundredthResult}.',
        ifRight: '¡Correcto! {hundredthProduct}\u00a0=\u00a0{hundredthResult}.',
        solution: '{hundredthProduct}\u00a0=\u00a0{hundredthResult}.',
      },
      {
        step: 'tenth',
        mustBeRight: true,
        prompt:
          'El 100 también multiplica al término con décimas: {focusTenth}.',
        ask: '¿Cuánto es {tenthProduct}?',
        hint: '{tenth} es lo mismo que {tenthAsHundredths}: sube dos lugares.',
        ifWrong:
          'Como {tenth}\u00a0=\u00a0{tenthAsHundredths}, sube dos lugares: {tenthProduct}\u00a0=\u00a0{tenthResult}.',
        ifRight:
          '¡Correcto! Como {tenth}\u00a0=\u00a0{tenthAsHundredths}, {tenthProduct}\u00a0=\u00a0{tenthResult}.',
        solution: '{tenthProduct}\u00a0=\u00a0{tenthResult}.',
      },
      {
        step: 'whole',
        mustBeRight: true,
        prompt:
          'El 100 también multiplica al número que no tiene decimales: {focusWhole}.',
        ask: '¿Cuánto es {wholeProduct}?',
        hint: 'Un número entero por 100 termina con dos ceros más.',
        ifWrong:
          'Un número entero recibe dos ceros: {wholeProduct}\u00a0=\u00a0{wholeResult}.',
        ifRight:
          '¡Correcto! {wholeProduct}\u00a0=\u00a0{wholeResult}. Además, {looseProduct}\u00a0=\u00a0{looseResult}. Sin decimales queda {noDecimals}.',
        solution: '{wholeProduct}\u00a0=\u00a0{wholeResult}.',
      },
      DECIMAL_SOLVE_CASE,
    ],
  },
  {
    type: 'decimals-mixed',
    part: 2,
    sameNumbers: true,
    cases: [
      FACTOR_CASE,
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Los dos lados se multiplican por {factor}.',
        ask: '¿Cómo queda sin decimales?',
        hint: 'El {factor} multiplica a todos los términos de los dos lados: también a los números enteros.',
        ifWrong:
          'El {factor} multiplica a todos los términos de los dos lados: {factorEquation}. Queda {noDecimals}.',
        ifRight: '¡Correcto! Queda {noDecimals}.',
        solution: '{factorEquation}: queda {noDecimals}.',
      },
      DECIMAL_SOLVE_CASE,
      BOTH_CHECK_CASE,
    ],
  },
];

// Exercise 1.17 (ADR 0139): fractions of equal denominator, with the steps of
// 1.12. The first practice asks each new piece alone (join the fractions,
// divide by 1/d) and then the whole equation; the second one is 1.12 with
// fractions, of kind A or B at random.
const FRACTION_DIVIDE_CASE = {
  step: 'divide',
  mustBeRight: true,
  prompt: 'Queda {joined}: un {piece} de x es {n}.',
  ask: '¿Cuánto vale x?',
  hint: 'Dividir entre {unit} es multiplicar por {d}.',
  ifWrong:
    'Dividir entre {unit} es multiplicar por {d}, no dividir: {divideWork}. Comprobamos: {divideCheck}.',
  ifRight: '¡Correcto! {divideWork}. Comprobamos: {divideCheck}.',
  solution: '{divideWork}. Comprobamos: {divideCheck}.',
};

const PRACTICE_LIKE_FRACTIONS = [
  {
    type: 'like-fractions',
    sameNumbers: true,
    cases: [
      {
        step: 'join-fractions',
        mustBeRight: true,
        prompt:
          'Tenemos {joinTerms}. Las dos fracciones tienen el mismo número abajo: son {pieces} de x.',
        ask: '¿Cómo queda al juntarlas?',
        hint: 'Se juntan como 2x\u00a0−\u00a0x: se restan los de arriba y el de abajo se queda.',
        ifWrong:
          'El de abajo no se resta ni se pierde: {joinWords}. Queda {joinedTerm}.',
        ifRight: '¡Correcto! {joinWords}: queda {joinedTerm}.',
        solution: '{joinWords}: queda {joinedTerm}.',
      },
      { ...FRACTION_DIVIDE_CASE, step: 'divide-fraction' },
      {
        step: 'solve',
        mustBeRight: true,
        prompt:
          'Ahora la ecuación completa: {equation}. Resuélvela en tu cuaderno: pasa, junta y divide.',
        ask: '¿Cuánto vale x?',
        hint: 'El término con x de la derecha pasa con el signo contrario. Después junta las fracciones y divide.',
        ifWrong: 'Pasa: {movedMarked}. Junta: {joined}. Divide: {divideWork}.',
        ifRight: '¡Correcto! {divideWork}.',
        solution: 'Pasa: {movedMarked}. Junta: {joined}. Divide: {divideWork}.',
      },
    ],
  },
  {
    type: 'like-fractions-mixed',
    part: 2,
    sameNumbers: true,
    cases: [
      {
        step: 'move',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Las x van a la izquierda y los números a la derecha.',
        ask: '¿Cómo queda después de pasar?',
        hint: 'Pasa solo el término que está del lado equivocado. Llega con el signo contrario.',
        ifWrong:
          '{movedTerm} pasa y llega como {arrival}. Lo demás se queda igual: {movedMarked}.',
        ifRight: '¡Correcto! {movedTerm} llega como {arrival}: {movedMarked}.',
        solution: '{movedTerm} llega como {arrival}: {movedMarked}.',
      },
      {
        step: 'join',
        mustBeRight: true,
        prompt: 'Queda {moved}.',
        ask: 'Juntamos las fracciones del mismo tipo. ¿Qué queda?',
        hint: 'Se suman o restan los de arriba, cada uno con su signo. El de abajo se queda.',
        ifWrong:
          'El de abajo se queda y cada número va con el signo con que llegó: {joinWords}. Queda {joined}.',
        ifRight: '¡Correcto! {joinWords}: queda {joined}.',
        solution: '{joinWords}: queda {joined}.',
      },
      FRACTION_DIVIDE_CASE,
      {
        step: 'check',
        mustBeRight: true,
        prompt:
          'Comprobamos {solved} en {equation}. El lado derecho da {rightWork}.',
        ask: '¿Cuánto da el lado izquierdo, {leftSide}?',
        hint: 'Para multiplicar por una fracción, multiplica por el de arriba y divide entre el de abajo.',
        ifWrong: 'Calcula: {leftWork}. Debe dar lo mismo que el lado derecho.',
        ifRight:
          '¡Correcto! {leftWork}, igual al lado derecho. La solución es correcta.',
        solution: '{leftWork}, igual al lado derecho.',
      },
    ],
  },
];

// Exercise 1.18 (ADR 0140): different denominators. Both sides are multiplied
// by the l.c.m. The first practice asks each new piece alone and compares the
// two ways; the second one does the whole equation, with less help
const LCM_CASE = {
  step: 'lcm',
  mustBeRight: true,
  prompt: 'Vamos a quitar las fracciones de {equation}.',
  ask: '¿Por cuánto multiplicas los dos lados?',
  hint: 'Escribe los múltiplos de cada número de abajo. Busca el primero que está en las dos listas.',
  ifWrong:
    'El primer número que está en las dos listas es el {factor}. {lists}{productNote}',
  ifRight:
    '¡Correcto! El primer número que está en las dos listas es el {factor}. {lists}',
  solution: 'Se multiplica por {factor}. {lists}',
};

const UNLIKE_SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Sin fracciones queda {whole}. Termina en tu cuaderno.',
  ask: '¿Cuánto vale x?',
  hint: 'Las x van a la izquierda y los números a la derecha. Cada término que pasa cambia de signo.',
  ifWrong: 'Pasa: {movedMarked}. {divideWhy} {finish}. {signWhy}',
  ifRight: '¡Correcto! {finish}.',
  solution: 'Pasa: {movedMarked}. {divideWhy} {finish}.',
};

const LIST_CASE = {
  mustBeRight: true,
  ask: '¿Cuál es tu lista?',
  hint: 'Los múltiplos de {n} son {n}\u00a0×\u00a01, {n}\u00a0×\u00a02, {n}\u00a0×\u00a03…',
  ifWrong: 'Se cuenta de {n} en {n}. La lista es {list}.',
  ifRight: '¡Correcto! Se cuenta de {n} en {n}: {list}.',
  solution: 'La lista es {list}.',
};

const PRACTICE_UNLIKE_FRACTIONS = [
  // ADR 0141: the l.c.m. with lists of multiples, before any equation
  {
    type: 'multiples',
    sameNumbers: true,
    cases: [
      {
        ...LIST_CASE,
        step: 'multiples-a',
        prompt: 'Escribe en tu cuaderno los primeros 6 múltiplos de {n}.',
      },
      {
        ...LIST_CASE,
        step: 'multiples-b',
        prompt: 'Ahora escribe los primeros 6 múltiplos de {n}.',
      },
      {
        step: 'common',
        mustBeRight: true,
        prompt: 'Estas son las dos listas: {lists}',
        ask: '¿Qué números están en las dos listas?',
        hint: 'Busca en la segunda lista cada número de la primera.',
        ifWrong:
          'Solo sirven los que están en las dos: {markedLists} El más pequeño, {lcm}, es el m.c.m.',
        ifRight:
          '¡Correcto! El más pequeño que está en las dos, {lcm}, es el m.c.m. de {a} y {b}.',
        solution: 'El más pequeño que está en las dos listas es {lcm}.',
      },
    ],
  },
  {
    type: 'unlike-fractions',
    part: 2,
    sameNumbers: true,
    cases: [
      {
        ...LCM_CASE,
        // ADR 0141: the lists of the practice before stay in sight
        prompt: 'Vamos a quitar las fracciones de {equation}. {helpLists}',
        hint: 'Busca el primer número que está en las dos listas.',
      },
      {
        step: 'fraction-term',
        mustBeRight: true,
        prompt: 'El {factor} multiplica a la fracción: {focusFraction}.',
        ask: '¿Cuánto es {fractionProduct}?',
        hint: 'Primero divide entre el número de abajo.',
        ifWrong:
          'Se divide entre {a}, el número de abajo: {factor}\u00a0÷\u00a0{a}\u00a0=\u00a0{quotient}. Arriba hay un 1, así que queda {fractionResult}.',
        ifRight:
          '¡Correcto! {factor}\u00a0÷\u00a0{a}\u00a0=\u00a0{quotient}: queda {fractionResult}, sin fracción.',
        solution: '{fractionProduct} = {fractionResult}.',
      },
      {
        step: 'whole',
        mustBeRight: true,
        prompt:
          'El {factor} también multiplica al número entero: {focusWhole}.',
        ask: '¿Cuánto es {wholeProduct}?',
        hint: 'El {factor} multiplica a todos los términos, con su signo.',
        ifWrong:
          'El número entero también se multiplica, con su signo: {wholeProduct} = {wholeResult}.',
        ifRight:
          '¡Correcto! {wholeProduct} = {wholeResult}. Sin fracciones queda {whole}.',
        solution: '{wholeProduct} = {wholeResult}.',
      },
      UNLIKE_SOLVE_CASE,
      {
        step: 'compare',
        mustBeRight: true,
        options: ['Con las fracciones', 'Con el m.c.m.'],
        prompt:
          'La ecuación del ejemplo, resuelta de dos formas. Con el m.c.m.: {lcmWay} Con las fracciones: {fractionWay}',
        ask: '¿En qué camino hay que sumar fracciones de distinto denominador?',
        hint: 'Mira la primera línea de cada camino.',
        ifWrong:
          'Con el m.c.m. todos los números son enteros: no hay fracciones que sumar.',
        ifRight:
          '¡Correcto! Con el m.c.m. todos los números son enteros: no hay fracciones que sumar.',
        solution:
          'Con las fracciones hay que sumarlas. Con el m.c.m. todos los números son enteros.',
      },
    ],
  },
  {
    type: 'unlike-fractions-mixed',
    part: 3,
    sameNumbers: true,
    cases: [
      LCM_CASE,
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Los dos lados se multiplican por {factor}.',
        ask: '¿Cómo queda sin fracciones?',
        hint: 'El {factor} multiplica a todos los términos de los dos lados: también al número entero.',
        ifWrong:
          'El {factor} multiplica a todos los términos de los dos lados: {factorEquation}. Queda {whole}.',
        ifRight: '¡Correcto! Queda {whole}.',
        solution: '{factorEquation}: queda {whole}.',
      },
      UNLIKE_SOLVE_CASE,
      {
        step: 'check',
        mustBeRight: true,
        prompt:
          'Comprobamos {solved} en {equation}. El lado {givenName} es {givenWork}, que da {givenSteps}.',
        ask: '¿Cuánto da el lado {askName}, {askWork}?',
        hint: 'Multiplicar por una fracción con un 1 arriba es dividir entre el número de abajo.',
        ifWrong:
          'Divide entre {b}, el número de abajo, y fíjate en el signo: {askWork} = {value}.',
        ifRight: '¡Correcto! {askWork} = {value}: los dos lados dan lo mismo.',
        solution: '{askWork} = {value}, igual al otro lado.',
      },
    ],
  },
];

// Exercise 1.19 (ADR 0142): two terms on top. The bar groups them like a
// parenthesis, written apart before the distributive property. The first
// practice asks each piece alone; the second one, with less help, adds the
// pairs where neither denominator divides the other
const TWO_TERM_LCM_CASE = {
  ...LCM_CASE,
  hint: 'Busca el primer número que está en las dos listas de múltiplos.',
};

const PRACTICE_TWO_TERM_FRACTIONS = [
  {
    type: 'two-term-fractions',
    sameNumbers: true,
    cases: [
      {
        ...TWO_TERM_LCM_CASE,
        // The lists are in sight here, and not in the next practice
        prompt: 'Vamos a quitar las fracciones de {equation}. {helpLists}',
      },
      {
        step: 'simplify',
        mustBeRight: true,
        prompt: 'El {factor} multiplica a la fracción: {focusProduct}.',
        ask: '¿Qué queda?',
        hint: 'Divide {factor} entre el número de abajo. La raya agrupa todo lo que está arriba.',
        ifWrong:
          '{factor}\u00a0÷\u00a0{bottom}\u00a0=\u00a0{by}: se multiplica por {by}. La raya agrupaba {top}: va entre paréntesis.',
        ifRight:
          '¡Correcto! {factor}\u00a0÷\u00a0{bottom}\u00a0=\u00a0{by}. La raya agrupaba {top}: ahora va entre paréntesis. Del otro lado, {factor}\u00a0÷\u00a0{otherBottom}\u00a0=\u00a0{otherBy}: queda {otherResult}.',
        solution: '{top} va entre paréntesis, por {by}.',
      },
      {
        step: 'expand',
        mustBeRight: true,
        prompt: 'Tenemos {product}. Ahora se quita el paréntesis.',
        ask: '¿Cómo queda sin paréntesis?',
        hint: 'El {by} multiplica a los dos términos del paréntesis, cada uno con su signo.',
        ifWrong:
          'El {by} multiplica a los dos términos: {firstProduct}\u00a0=\u00a0{firstResult} y {secondProduct}\u00a0=\u00a0{secondResult}. Queda {expanded}.',
        ifRight:
          '¡Correcto! {firstProduct}\u00a0=\u00a0{firstResult} y {secondProduct}\u00a0=\u00a0{secondResult}: queda {expanded}.',
        solution: 'Queda {expanded}.',
      },
      UNLIKE_SOLVE_CASE,
    ],
  },
  {
    type: 'two-term-fractions-mixed',
    part: 2,
    sameNumbers: true,
    cases: [
      { ...TWO_TERM_LCM_CASE, prompt: LCM_CASE.prompt },
      {
        step: 'needs-parenthesis',
        mustBeRight: true,
        both: 'Las dos',
        prompt: 'Mira estas dos: {twoWays}',
        ask: '¿Cuál necesita paréntesis al quitar la raya?',
        hint: 'Cuenta los términos que hay arriba de cada raya.',
        ifWrong:
          'La raya agrupa lo que está arriba. Con dos términos hace falta el paréntesis; con uno solo, no.',
        ifRight:
          '¡Correcto! Arriba hay dos términos: la raya los agrupa. Con un solo término no hace falta.',
        solution: 'La que tiene dos términos arriba.',
      },
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Los dos lados se multiplican por {factor}.',
        ask: '¿Cómo queda sin fracciones?',
        hint: 'Primero divide {factor} entre cada número de abajo. Lo de arriba va entre paréntesis.',
        ifWrong:
          'Se divide entre el número de abajo y se multiplica a los dos términos: {grouped}. Queda {whole}.',
        ifRight: '¡Correcto! {grouped}: queda {whole}.',
        solution: '{grouped}: queda {whole}.',
      },
      UNLIKE_SOLVE_CASE,
      {
        step: 'check',
        mustBeRight: true,
        prompt:
          'Comprobamos {solved} en {equation}. El lado izquierdo es {givenWork}, que da {value}.',
        ask: '¿Cuánto da el lado derecho, {askWork}?',
        hint: 'Primero calcula lo de arriba. Después divide entre el número de abajo.',
        ifWrong:
          'Calcula arriba y divide entre {askBottom}, sin perder el signo: {askSteps}.',
        ifRight: '¡Correcto! {askSteps}: los dos lados dan lo mismo.',
        solution: '{askSteps}, igual al otro lado.',
      },
    ],
  },
];

// Exercise 1.20 (ADR 0143): several fractions and a number alone. The l.c.m.
// multiplies every term, also the number with no bar. The first practice asks
// that on its own screen (which terms) and the number alone on another; the
// second one does not: the help fades
// The lists are not in sight here, so the hint says which ones to write
const SEVERAL_LCM_CASE = {
  ...TWO_TERM_LCM_CASE,
  hint: 'Mira los números de abajo: {a} y {b}. Escribe en tu cuaderno los múltiplos de {a} y los de {b}, y busca el primero que está en las dos listas.',
};

const PRACTICE_SEVERAL_FRACTIONS = [
  {
    type: 'several-fractions',
    sameNumbers: true,
    cases: [
      SEVERAL_LCM_CASE,
      {
        step: 'which-terms',
        mustBeRight: true,
        all: 'Todos, en los dos lados',
        onlyFractions: 'Solo las fracciones',
        onlyLeft: 'Solo los del lado izquierdo',
        prompt: 'Los dos lados se multiplican por {factor}: {focusEquation}',
        ask: '¿Qué términos multiplicas por {factor}?',
        hint: 'Cuenta los términos de cada lado. El {alone} también es un término.',
        ifWrong:
          'Cada término recibe su × {factor}, también el {alone}. Si alguno se queda sin multiplicar, ese lado cambia y la igualdad se rompe.',
        ifRight:
          '¡Correcto! Cada término recibe su × {factor}, también el {alone}. Así los dos lados se multiplican por lo mismo.',
        solution: 'Todos los términos, también el {alone}.',
      },
      {
        step: 'whole',
        mustBeRight: true,
        prompt: 'El {factor} también multiplica al {alone}: {focusWhole}.',
        ask: '¿Cuánto es {wholeProduct}?',
        hint: 'El {factor} multiplica al número con su signo.',
        ifWrong:
          'El número se multiplica con su signo: {wholeProduct} = {wholeResult}.',
        ifRight: '¡Correcto! {wholeProduct} = {wholeResult}.',
        solution: '{wholeProduct} = {wholeResult}.',
      },
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Los dos lados se multiplican por {factor}.',
        ask: '¿Cómo queda sin fracciones?',
        hint: 'Divide {factor} entre cada número de abajo. El {alone} también se multiplica.',
        ifWrong:
          'Se divide {factor} entre cada número de abajo y el {alone} también se multiplica: {grouped}. Queda {whole}.',
        ifRight: '¡Correcto! {grouped}: queda {whole}.',
        solution: '{grouped}: queda {whole}.',
      },
      UNLIKE_SOLVE_CASE,
    ],
  },
  {
    type: 'several-fractions-mixed',
    part: 2,
    sameNumbers: true,
    cases: [
      SEVERAL_LCM_CASE,
      {
        step: 'multiply',
        mustBeRight: true,
        prompt:
          'Tenemos {equation}. Los dos lados se multiplican por {factor}.',
        ask: '¿Cómo queda sin fracciones?',
        hint: 'Divide {factor} entre cada número de abajo; lo de arriba va entre paréntesis. El número que está solo también se multiplica.',
        ifWrong:
          'Se divide {factor} entre cada número de abajo y el número que está solo también se multiplica: {grouped}.',
        ifRight: '¡Correcto! {grouped}.',
        solution: '{grouped}.',
      },
      {
        step: 'join',
        mustBeRight: true,
        prompt:
          'Tenemos {grouped}. Quita los paréntesis y junta los términos semejantes de cada lado.',
        ask: '¿Cómo queda?',
        hint: 'Cada número multiplica a los dos términos de su paréntesis. Después junta las x y junta los números.',
        ifWrong:
          'Cada paréntesis se multiplica completo: {expanded}. Se juntan las x y los números: queda {whole}.',
        ifRight: '¡Correcto! {expanded}: queda {whole}.',
        solution: '{expanded}: queda {whole}.',
      },
      UNLIKE_SOLVE_CASE,
      {
        step: 'check',
        mustBeRight: true,
        prompt:
          'Comprobamos {solved} en {equation}. El primer término es {givenWork}, que da {givenValue}.',
        ask: '¿Cuánto da el segundo término, {askWork}?',
        hint: 'Primero calcula lo de arriba. Después divide entre el número de abajo.',
        ifWrong:
          'Calcula arriba y divide entre {askBottom}, sin perder el signo: {askSteps}.',
        ifRight:
          '¡Correcto! {askSteps}. Los dos términos suman {sumSteps}, igual al otro lado.',
        solution: '{askSteps}. {sumSteps}, igual al otro lado.',
      },
    ],
  },
];

export const CLASSES = [
  {
    id: 'g7-c052',
    number: 1,
    shortName: 'Ecuación de primer grado',
    objective: 'Definir una ecuación de primer grado.',
    bookPage: 64,
    exercises: [
      {
        number: 1,
        page: 65,
        prompt:
          'Para cuáles de las siguientes ecuaciones, x = 3 es una solución.',
        items: ['x - 8 = 5', '4x - 5 = 7', '12 - x = 8'],
        keyIdea:
          'Una <strong>solución</strong> es el número que hace que los dos lados den lo mismo.',
        // A model to copy the form, with an equation that is not in the task
        notebookExample: [
          '¿x = 2 es solución de 3x + 1 = 7?',
          '3 × (2) + 1 = 7',
          '7 = 7. Sí es solución.',
        ],
        practiceTemplate: {
          type: 'solution',
          cases: [
            {
              step: 'balance',
              mustBeRight: true,
              prompt: 'La balanza muestra {equation}.',
              ask: '¿Qué valor de x la deja nivelada?',
              ifWrong:
                'Los platos no pesan igual. Prueba otro valor y mira la balanza.',
              ifRight:
                '¡Correcto! {work}. Los dos lados dan lo mismo: x = {value} es la <strong>solución</strong>.',
              solution: '{work}, igual que el otro lado.',
            },
            {
              step: 'left',
              mustBeRight: true,
              prompt: 'Si x = {value}, ¿cuánto da {side}?',
              ask: 'Elige el resultado.',
              ifWrong: '{times}x quiere decir {times} × x. Primero multiplica.',
              ifRight: '¡Correcto! {work}.',
              solution: '{work}.',
            },
            {
              step: 'minus',
              prompt: '¿x = {value} es solución de {equation}?',
              ask: 'Calcula el lado izquierdo y compara.',
              ifYes:
                '¡Correcto! {work}, igual que el lado derecho. Sí es solución.',
              ifNo: '{work}, pero el lado derecho es {right}. No es solución.',
            },
            {
              step: 'from',
              prompt: '¿x = {value} es solución de {equation}?',
              ask: 'Calcula el lado izquierdo y compara.',
              ifYes:
                '¡Correcto! {work}, igual que el lado derecho. Sí es solución.',
              ifNo: '{work}, pero el lado derecho es {right}. No es solución.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c053',
    number: 2,
    shortName: 'Ecuaciones con balanzas',
    objective: 'Resolver ecuaciones de primer grado utilizando balanzas.',
    bookPage: 66,
    exercises: [
      // Figure in the book: Balance: x and 1 on the left, four 1s on the right; 3 grams are added to each side.
      {
        number: 2,
        page: 66,
        prompt:
          'Seleccione qué pasaría en la siguiente balanza si agregamos 3 gramos a cada uno de sus lados.',
        items: [
          'Se inclina a la izquierda',
          'Se mantiene en equilibrio',
          'Se inclina a la derecha',
        ],
        illustration: {
          name: 'balance',
          left: ['x', '1'],
          right: ['1', '1', '1', '1'],
        },
        keyIdea:
          'Si pones lo mismo en los dos platos, la balanza sigue nivelada.',
        practiceTemplate: {
          type: 'balance-play',
          sameNumbers: true,
          cases: [
            {
              step: 'both',
              mustBeRight: true,
              prompt: 'La balanza muestra {equation}.',
              ask: 'Agrega {add} a cada plato. La balanza debe quedar horizontal.',
              hint: 'Usa − y + en cada plato. Cuando lo logres, toca Comprobar.',
              ifWrong:
                'Agrega algo a los dos platos y deja la balanza horizontal.',
              ifRight:
                '¡Correcto! {grown}: los dos lados ganan lo mismo y sigue nivelada.',
              solution: '{grown}: los dos lados ganan lo mismo.',
            },
            {
              step: 'fix',
              mustBeRight: true,
              prompt:
                'Se agregó {add} al plato izquierdo y la balanza se inclinó.',
              ask: 'Nivela la balanza: haz que quede horizontal.',
              hint: 'Usa − y + en cada plato. Cuando lo logres, toca Comprobar.',
              ifWrong:
                'Sin quitar lo que se agregó, nivela la balanza con el otro plato.',
              ifRight:
                '¡Correcto! Para nivelarla, los dos lados tienen que ganar lo mismo.',
              solution: '{grown}: los dos lados ganan lo mismo.',
            },
            {
              step: 'clear',
              mustBeRight: true,
              prompt: 'La balanza muestra {equation}.',
              ask: 'Deja la x sola en el plato izquierdo, con la balanza horizontal.',
              hint: 'Usa − y + en cada plato. Cuando lo logres, toca Comprobar.',
              ifWrong:
                'La x debe quedar sola a la izquierda y la balanza horizontal. Quita lo mismo de cada plato.',
              ifRight:
                '¡Correcto! Quitaste {plus} de cada plato y quedó x = {value}.',
              solution: '{taken}, entonces x = {value}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c054',
    number: 3,
    shortName: 'Ecuaciones con balanzas (2)',
    objective: 'Resolver ecuaciones de primer grado utilizando balanzas.',
    bookPage: 67,
    exercises: [
      // Figure in the book: Three balances: a) 3x and 9 ones, b) 2x and 10 ones, c) 4x and 12 ones.
      {
        number: 3,
        page: 67,
        prompt:
          'Observe la balanza, complete la ecuación en el paso 1 y qué significa x en el paso 2.',
        items: [
          '___x = 9 y x = ___',
          '___x = 10 y x = ___',
          '___x = 12 y x = ___',
        ],
        // One figure for each item: the balance before and after (Paso 1 and 2)
        itemIllustrations: [
          { name: 'balance-steps', times: 3, ones: 9 },
          { name: 'balance-steps', times: 2, ones: 10 },
          { name: 'balance-steps', times: 4, ones: 12 },
        ],
        keyIdea:
          'Si hay 3 x iguales, los unos se reparten en 3 grupos iguales. Una x pesa lo que un grupo: se divide.',
        // A model to copy the form, with a balance that is not in the task
        notebookExample: ['Paso 1: 2x = 8', 'Paso 2: x = 4'],
        practiceTemplate: {
          type: 'balance-share',
          sameNumbers: true,
          cases: [
            {
              step: 'read',
              mustBeRight: true,
              prompt: 'Observa la balanza.',
              ask: '¿Qué ecuación representa?',
              hint: 'Cuenta cuántas x hay y cuántos unos.',
              ifWrong:
                'Hay {times} x, no una x sumada: es {times} veces x. Se escribe {times}x.',
              ifRight: '¡Correcto! Hay {times} x y {ones} unos: {equation}.',
              solution: '{times} x contra {ones} unos: {equation}.',
            },
            {
              step: 'remove',
              mustBeRight: true,
              prompt: 'La balanza muestra {equation}.',
              ask: 'Quita grupos hasta dejar una x sola, con la balanza horizontal.',
              hint: 'Usa − y + en cada plato. Cuando lo logres, toca Comprobar.',
              ifWrong:
                'Debe quedar una sola x y la balanza horizontal. Si quitas una x, quita también un grupo del otro plato.',
              ifRight:
                '¡Correcto! Una x pesa lo que un grupo de {value} unos: x = {value}.',
              solution:
                'Los {ones} unos se reparten en {times} grupos iguales: cada x pesa {value}.',
            },
            {
              step: 'calc',
              mustBeRight: true,
              prompt: 'Si {equation}, ¿cómo se encuentra x?',
              ask: 'Elige la operación.',
              hint: 'Piensa en los grupos iguales.',
              ifWrong:
                'Hay {times} x iguales: los {ones} unos se reparten en {times} grupos iguales. Repartir en grupos iguales es dividir.',
              ifRight:
                '¡Correcto! Dividimos entre {times} porque hay {times} x: {answer}.',
              solution: '{answer}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c055',
    number: 4,
    shortName: 'Propiedades 1 y 2',
    objective:
      'Resolver ecuaciones de primer grado utilizando las propiedades 1 y 2 de la igualdad.',
    bookPage: 68,
    exercises: [
      {
        number: 4,
        page: 68,
        prompt:
          'Resuelva las siguientes ecuaciones aplicando la propiedad 1 de la igualdad.',
        items: ['x - 4 = 3', 'x - 1 = 7'],
        keyIdea:
          'Para dejar la x sola se suma el número que la acompaña: −4 + 4 = 0. Lo que se suma de un lado, se suma del otro y la balanza sigue nivelada.',
        // A model to copy the form, with an equation that is not in the task
        notebookExample: ['x - 5 = 1', 'x - 5 + 5 = 1 + 5', 'x = 6'],
        practiceTemplate: {
          type: 'add-both-sides',
          sameNumbers: true,
          cases: [
            {
              step: 'left',
              mustBeRight: true,
              prompt:
                'En {equation}, el signo = separa la ecuación en dos lados.',
              ask: '¿Qué hay en el lado izquierdo, antes del =?',
              hint: 'El lado izquierdo es lo que está antes del signo =.',
              ifWrong:
                'Eso está después del =. El lado izquierdo es lo que está antes.',
              ifRight: '¡Correcto! El lado izquierdo es {left}.',
              solution: 'Antes del = está {left}: ese es el lado izquierdo.',
            },
            {
              step: 'right',
              mustBeRight: true,
              prompt: 'En {equation}, el lado izquierdo es {left}.',
              ask: '¿Qué hay en el lado derecho, después del =?',
              hint: 'El lado derecho es lo que está después del signo =.',
              ifWrong:
                'Eso está antes del =. El lado derecho es lo que está después.',
              ifRight: '¡Correcto! El lado derecho es {b}.',
              solution: 'Después del = está {b}: ese es el lado derecho.',
            },
            {
              step: 'cancel',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué número se suma para que −{a} se vuelva 0?',
              hint: 'Piensa: −{a} más qué número da 0.',
              ifWrong:
                'Restar otra vez no lo quita. Se necesita un número que sumado a −{a} dé 0: es {a}.',
              ifRight: '¡Correcto! −{a} + {a} = 0, y la x queda sola.',
              solution: '−{a} + {a} = 0, así que se suma {a}.',
            },
            {
              step: 'both',
              mustBeRight: true,
              prompt:
                'En {equation} sumamos {a} a la izquierda: x − {a} + {a}.',
              ask: '¿Cómo queda el lado derecho para que la igualdad se mantenga?',
              hint: 'Lo que se hace de un lado, se hace del otro.',
              ifWrong:
                'Se suma {a} también a la derecha, como en la balanza: lo mismo en los dos platos.',
              ifRight: '¡Correcto! Queda {added}.',
              solution: 'Se suma {a} en los dos lados: {added}.',
            },
            {
              step: 'result',
              mustBeRight: true,
              prompt: 'Queda {added}.',
              ask: '¿Cuánto vale x?',
              hint: 'A la izquierda quedó solo x. Calcula el lado derecho.',
              ifWrong: 'Se sumó {a}: el lado derecho es {b} + {a}.',
              ifRight: '¡Correcto! {b} + {a} = {result}, así que {solved}.',
              solution: '{b} + {a} = {result}: {solved}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y calcula.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {b}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {b}, igual al lado derecho.',
            },
          ],
        },
      },
      {
        number: 5,
        page: 69,
        prompt:
          'Resuelva las siguientes ecuaciones aplicando la propiedad 2 de la igualdad.',
        items: ['x + 2 = 10', '4 + x = 15'],
        keyIdea:
          'Para dejar la x sola se resta el número que la acompaña: +2 − 2 = 0. Lo que se resta de un lado, se resta del otro y la balanza sigue nivelada.',
        // A model to copy the form, with an equation that is not in the task
        notebookExample: ['x + 3 = 9', 'x + 3 − 3 = 9 − 3', 'x = 6'],
        practiceTemplate: {
          type: 'subtract-both-sides',
          cases: [
            {
              step: 'cancel',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué hay que hacer en los dos lados para que +{a} se vuelva 0?',
              hint: 'Piensa qué hace falta para que +{a} se vuelva 0.',
              ifWrong:
                'Con eso, +{a} no se vuelve 0. Hay que quitar {a}: se resta.',
              ifRight: '¡Correcto! +{a} − {a} = 0, y la x queda sola.',
              solution: '+{a} − {a} = 0, así que se resta {a}.',
            },
            {
              step: 'both',
              mustBeRight: true,
              sameAsBefore: true,
              prompt:
                'En {equation} restamos {a} a la izquierda: x + {a} <mark>− {a}</mark>.',
              ask: '¿Cómo queda el lado derecho para que la igualdad se mantenga?',
              hint: 'Lo que se hace de un lado, se hace del otro.',
              ifWrong:
                'Se resta {a} también a la derecha, como en la balanza: quitas lo mismo de los dos platos.',
              ifRight: '¡Correcto! Queda {taken}.',
              solution: 'Se resta {a} en los dos lados: {taken}.',
            },
            {
              step: 'result',
              mustBeRight: true,
              sameAsBefore: true,
              prompt: 'Queda {taken}.',
              ask: '¿Cuánto vale x?',
              hint: 'A la izquierda quedó solo x. Calcula el lado derecho.',
              ifWrong: 'Se restó {a}: el lado derecho es {b} − {a}.',
              ifRight: '¡Correcto! {b} − {a} = {result}, así que {solved}.',
              solution: '{b} − {a} = {result}: {solved}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              sameAsBefore: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y calcula.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {b}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {b}, igual al lado derecho.',
            },
            {
              step: 'flip',
              mustBeRight: true,
              prompt: 'Ahora el número está antes de la x: {flipped}.',
              ask: '¿Qué hay que hacer en los dos lados para dejar la x sola?',
              hint: 'Es el mismo número, solo cambió de lugar.',
              ifWrong:
                'El número cambió de lugar, pero sigue sumando {a}. Para dejar la x sola se resta {a}.',
              ifRight:
                '¡Correcto! {a} + x <mark>− {a}</mark> = x: se resta {a} en los dos lados, igual que antes.',
              solution:
                'Se resta {a} en los dos lados, esté antes o después de la x.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c056',
    number: 5,
    shortName: 'Propiedades 3 y 4',
    objective:
      'Resolver ecuaciones de primer grado utilizando las propiedades 3 y 4 de la igualdad.',
    bookPage: 70,
    exercises: [
      {
        number: 6,
        page: 70,
        prompt:
          'Resuelva las siguientes ecuaciones aplicando la propiedad 3 de la igualdad.',
        items: [
          '<math><mfrac><mi>x</mi><mn>5</mn></mfrac></math> = -1',
          '<math><mfrac><mi>x</mi><mn>4</mn></mfrac></math> = -3',
          '<math><mfrac><mi>x</mi><mn>3</mn></mfrac></math> = 2',
        ],
        keyIdea:
          'x/5 quiere decir que x se reparte en 5 partes iguales. Para volver a juntarlas se multiplica por 5: x ÷ 5 × 5 = x. Lo que se multiplica de un lado, se multiplica del otro y la balanza sigue nivelada.',
        // A model to copy the form, with an equation that is not in the task
        notebookExample: [
          '<math><mfrac><mi>x</mi><mn>2</mn></mfrac></math> = −4',
          '<math><mfrac><mi>x</mi><mn>2</mn></mfrac></math> <mark>× 2</mark> = (−4) <mark>× 2</mark>',
          'x = −8',
        ],
        practiceTemplate: {
          type: 'multiply-both-sides',
          sameNumbers: true,
          cases: [
            {
              step: 'cancel',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué hay que hacer en los dos lados?',
              hint: 'La x está dividida entre {d}. ¿Qué operación deshace una división?',
              ifWrong:
                'Eso no deshace la división. Multiplicar por {d} sí: x ÷ {d} × {d} = x.',
              ifRight: '¡Correcto! x ÷ {d} × {d} = x, y la x queda sola.',
              solution: 'La x está dividida entre {d}: se multiplica por {d}.',
            },
            {
              step: 'both',
              mustBeRight: true,
              prompt:
                'En {equation} multiplicamos por {d} a la izquierda: {left}.',
              ask: '¿Cómo queda el lado derecho para que la igualdad se mantenga?',
              hint: 'Lo que se hace de un lado, se hace del otro.',
              ifWrong:
                'Se multiplica por {d} también a la derecha, como en la balanza: lo mismo en los dos platos.',
              ifRight: '¡Correcto! Queda {taken}.',
              solution: 'Se multiplica por {d} en los dos lados: {taken}.',
            },
            {
              step: 'result',
              mustBeRight: true,
              prompt: 'Queda {taken}.',
              ask: '¿Cuánto vale x?',
              hint: 'A la izquierda quedó solo x. Calcula el lado derecho con la regla de los signos.',
              ifWrong: 'Calcula {rightTimes}: fíjate en el signo.',
              ifRight: '¡Correcto! {rightTimes} = {result}, así que {solved}.',
              solution: '{rightTimes} = {result}: {solved}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y divide.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {right}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {right}, igual al lado derecho.',
            },
          ],
        },
      },
      {
        number: 7,
        page: 71,
        prompt:
          'Resuelva las siguientes ecuaciones aplicando la propiedad 4 de la igualdad.',
        items: ['5x = 40', '7x = -21', '-8x = -16'],
        keyIdea:
          '5x quiere decir 5 veces x. Para dejar una x sola, se reparte en 5 grupos iguales: se divide entre 5. Lo que se divide de un lado, se divide del otro y la balanza sigue nivelada. Si el número tiene signo, el menos va con su número: −8x se divide entre (−8).',
        // A model to copy the form, with a negative number that is not in the task
        notebookExample: [
          '−3x = 12',
          '−3x <mark>÷ (−3)</mark> = 12 <mark>÷ (−3)</mark>',
          'x = −4',
        ],
        practiceTemplate: {
          type: 'divide-both-sides',
          sameNumbers: true,
          cases: [
            {
              step: 'cancel',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué hay que hacer en los dos lados?',
              hint: 'La x está multiplicada por {a}. ¿Qué operación deshace una multiplicación?',
              ifWrong:
                'Eso no deshace la multiplicación. Dividir entre {a} sí: {a} × x ÷ {a} = x. Si el número es negativo, el menos va con él.',
              ifRight: '¡Correcto! Dividimos entre {a} y la x queda sola.',
              solution: 'La x está multiplicada por {a}: se divide entre {a}.',
            },
            {
              step: 'both',
              mustBeRight: true,
              prompt:
                'En {equation} dividimos entre {a} a la izquierda: {left}.',
              ask: '¿Cómo queda el lado derecho para que la igualdad se mantenga?',
              hint: 'Lo que se hace de un lado, se hace del otro. Primero va el número de la derecha y luego el divisor.',
              ifWrong:
                'Se divide también el lado derecho, y el número de la derecha va primero: {rightDivided}. Así la balanza sigue nivelada.',
              ifRight: '¡Correcto! Queda {taken}.',
              solution: 'Se divide entre {a} en los dos lados: {taken}.',
            },
            {
              step: 'result',
              mustBeRight: true,
              prompt: 'Queda {taken}.',
              ask: '¿Cuánto vale x?',
              hint: 'A la izquierda quedó solo x. Calcula el lado derecho con la regla de los signos.',
              ifWrong:
                'Calcula {rightDivided}: signos iguales dan positivo y signos distintos dan negativo.',
              ifRight:
                '¡Correcto! {rightDivided} = {result}, así que {solved}.',
              solution: '{rightDivided} = {result}: {solved}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y multiplica.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {right}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {right}, igual al lado derecho.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c057',
    number: 6,
    shortName: 'Propiedades de la igualdad',
    objective:
      'Aplicar propiedades de la igualdad para encontrar la solución de ecuaciones de primer grado.',
    bookPage: 72,
    exercises: [
      {
        number: 8,
        page: 72,
        prompt: 'Resuelva aplicando las propiedades de la igualdad.',
        items: [
          '6x + 3 = 21',
          '4x - 1 = 7',
          '<math><mfrac><mn>1</mn><mn>5</mn></mfrac></math>x + 2 = 4',
          '<math><mfrac><mi>x</mi><mn>2</mn></mfrac></math> + 10 = 14',
          '<math><mfrac><mrow><mn>2</mn><mi>x</mi></mrow><mn>5</mn></mfrac></math> = 6',
          '<math><mfrac><mrow><mn>4</mn><mi>x</mi></mrow><mn>3</mn></mfrac></math> - 2 = 2',
        ],
        keyIdea:
          'Para vestirte, primero los calcetines y luego los zapatos. Para desvestirte, al revés: primero los zapatos. Aquí igual: primero se quita el número suelto (el que se suma o se resta) y después el que está pegado a la x. Lo que se hace de un lado, se hace del otro.',
        // A model to copy the form, with a subtraction that is not in the task
        notebookExample: [
          [
            '3x\u00a0−\u00a05\u00a0=\u00a010',
            '3x\u00a0−\u00a05\u00a0<mark>+\u00a05</mark>\u00a0=\u00a010\u00a0<mark>+\u00a05</mark>',
            '3x\u00a0=\u00a015',
            '3x\u00a0<mark>÷\u00a03</mark>\u00a0=\u00a015\u00a0<mark>÷\u00a03</mark>',
            'x\u00a0=\u00a05',
          ],
          [
            '<math><mfrac><mi>x</mi><mn>3</mn></mfrac></math>\u00a0−\u00a02\u00a0=\u00a01',
            '<math><mfrac><mi>x</mi><mn>3</mn></mfrac></math>\u00a0−\u00a02\u00a0<mark>+\u00a02</mark>\u00a0=\u00a01\u00a0<mark>+\u00a02</mark>',
            '<math><mfrac><mi>x</mi><mn>3</mn></mfrac></math>\u00a0=\u00a03',
            '<math><mfrac><mi>x</mi><mn>3</mn></mfrac></math>\u00a0<mark>×\u00a03</mark>\u00a0=\u00a03\u00a0<mark>×\u00a03</mark>',
            'x\u00a0=\u00a09',
          ],
        ],
        practiceTemplate: {
          type: 'two-steps',
          sameNumbers: true,
          cases: [
            {
              step: 'order',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué número se quita primero?',
              hint: 'El {loose} está suelto. El {glued} está pegado a la x. Primero se quita el que está suelto.',
              ifWrong:
                'Primero el {loose}: está suelto. Si empiezas por el {glued}, tendrías que repartirlo también con el {loose}.',
              ifRight:
                '¡Correcto! Primero se quita el {loose}, que está suelto.',
              solution: 'Primero el {loose}, que está suelto.',
            },
            {
              step: 'loose',
              mustBeRight: true,
              prompt: 'En {equation} quitamos primero el {loose}.',
              ask: '¿Qué hay que hacer en los dos lados?',
              hint: 'Piensa en la operación contraria a la que ves junto al {loose}.',
              ifWrong:
                'Esa operación no deja solo el término con x. Hay que hacer la operación contraria a la del {loose}.',
              ifRight: '¡Correcto! Queda {taken}.',
              solution:
                'Se hace la operación contraria a la del {loose}, en los dos lados.',
            },
            {
              step: 'side',
              mustBeRight: true,
              prompt: 'Queda {taken}.',
              ask: '¿Cuánto queda a la derecha?',
              hint: 'Calcula {right} con la operación que está marcada.',
              ifWrong:
                'Haz la cuenta del lado derecho con la operación marcada. Fíjate en el signo.',
              ifRight: '¡Correcto! Queda {reduced}.',
              solution: 'A la derecha queda {newRight}.',
            },
            {
              step: 'result',
              mustBeRight: true,
              prompt:
                'Queda {reduced}. Ahora se quita el {glued} que está pegado a la x: {gluedWords} en los dos lados.',
              ask: '¿Cuánto vale x?',
              hint: 'Haz esa operación con el número de la derecha.',
              ifWrong:
                'Falta el último paso: {gluedWords} el número de la derecha.',
              ifRight: '¡Correcto! {solved}.',
              solution: '{solved}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y calcula.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {right}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {right}, igual al lado derecho.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c058',
    number: 7,
    shortName: 'Transponer términos',
    objective:
      'Encontrar la solución de una ecuación usando transposición de términos.',
    bookPage: 73,
    exercises: [
      {
        number: 9,
        page: 73,
        prompt: 'Resuelva las siguientes ecuaciones utilizando transposición.',
        items: ['x - 1 = 8', '4x - 5 = 3'],
        keyIdea:
          'Pasar un número al otro lado es hacer lo contrario en los dos lados, sin escribir ese renglón. El número viaja con su signo y llega con el signo contrario: −4 llega como +4. El número pegado a la x pasa dividiendo y conserva su signo.',
        // Both ways side by side, with the same "+ 4" marked; a model that is not in the task
        notebookExampleWays: true,
        notebookExample: [
          [
            '3x\u00a0−\u00a04\u00a0=\u00a011',
            '3x\u00a0−\u00a04\u00a0<mark>+\u00a04</mark>\u00a0=\u00a011\u00a0<mark>+\u00a04</mark><span class="notebook__label">Manera 1: se suma 4 en los dos lados</span>',
            '3x\u00a0=\u00a015',
          ],
          [
            '3x\u00a0−\u00a04\u00a0=\u00a011',
            '3x\u00a0=\u00a011\u00a0<mark>+\u00a04</mark><span class="notebook__label">Manera 2: el −4 pasa como +4, sin escribir el renglón de arriba</span>',
            '3x\u00a0=\u00a015',
            'x\u00a0=\u00a015\u00a0÷\u00a03<span class="notebook__label">El 3 pasa dividiendo</span>',
            'x\u00a0=\u00a05',
          ],
        ],
        practiceTemplate: {
          type: 'transposition',
          sameNumbers: true,
          cases: [
            {
              step: 'term',
              mustBeRight: true,
              prompt: 'Queremos dejar la x sola en {equation}.',
              ask: '¿Qué término se pasa primero al otro lado?',
              hint: 'Se pasa el número suelto, el que no está pegado a la x. Va con su signo.',
              ifWrong:
                'Primero se pasa el número suelto, con su signo: {focusLoose}. El que está pegado a la x se pasa después.',
              ifRight:
                '¡Correcto! Se pasa el número suelto, con su signo: {focusLoose}.',
              solution: 'Se pasa el número suelto, con su signo: {focusLoose}.',
            },
            {
              step: 'arrive',
              mustBeRight: true,
              prompt: 'Pasamos el {term} al otro lado: {focusLoose}.',
              ask: '¿Cómo queda la ecuación?',
              hint: 'Al pasar al otro lado, el número llega con el signo contrario.',
              ifWrong:
                'El {term} llega con el signo contrario, como {arrival}. Lo demás no se mueve: {moved}.',
              ifRight:
                '¡Correcto! El {term} llega como {arrival}: {moved}. Es lo mismo que hacer {undo} en los dos lados, sin escribir ese renglón.',
              solution: 'El {term} llega como {arrival}: {moved}.',
            },
            {
              step: 'left',
              mustBeRight: true,
              prompt: 'Queda {moved}.',
              ask: '¿Cuánto queda a la derecha?',
              hint: 'Haz la cuenta de la derecha con el signo que llegó.',
              ifWrong:
                'La cuenta es {rightMoved}. Fíjate en el signo que llegó.',
              ifRight:
                '¡Correcto! {rightMoved} = {reduced}: queda {reducedEq}.',
              solution: '{rightMoved} = {reduced}.',
            },
            {
              step: 'x',
              mustBeRight: true,
              prompt: 'Queda {focusGlued}. {glueNote}',
              ask: '¿Cuánto vale x?',
              hint: 'Haz esa cuenta con el número de la derecha.',
              ifWrong: '{wrongX}',
              ifRight: '¡Correcto! {finish}.',
              solution: '{finish}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: 'Comprobamos {solved} en {equation}.',
              ask: '¿Cuánto da {check}?',
              hint: 'Cambia la x por {result} y calcula.',
              ifWrong: 'Calcula {check}: debe dar lo que hay a la derecha.',
              ifRight:
                '¡Correcto! {check} = {right}, igual al lado derecho. La solución es correcta.',
              solution: '{check} = {right}, igual al lado derecho.',
            },
          ],
        },
      },
      {
        number: 10,
        page: 73,
        prompt:
          'Resuelva las siguientes ecuaciones utilizando transposición. (Observe el caso 2 del Ejemplo 1.12)',
        items: ['6x = -2x + 8', '2x = 7x + 5'],
        keyIdea:
          'Las x se juntan en un lado y los números en el otro. El término con x que cambia de lado también llega con el signo contrario: −2x llega como +2x. Después se juntan las x y el número pegado a la x pasa dividiendo.',
        // Both ways side by side, with the same "− 5x" marked; a model that is not in the task
        notebookExampleWays: true,
        notebookExample: [
          [
            '8x\u00a0=\u00a05x\u00a0+\u00a06',
            '8x\u00a0<mark>−\u00a05x</mark>\u00a0=\u00a05x\u00a0<mark>−\u00a05x</mark>\u00a0+\u00a06<span class="notebook__label">Manera 1: se resta 5x en los dos lados</span>',
            '8x\u00a0−\u00a05x\u00a0=\u00a06',
          ],
          [
            '8x\u00a0=\u00a05x\u00a0+\u00a06',
            '8x\u00a0<mark class="notebook__sign">−</mark>\u00a05x\u00a0=\u00a06<span class="notebook__label">Manera 2: el +5x pasa como −5x, sin escribir el renglón de arriba</span>',
            '3x\u00a0=\u00a06<span class="notebook__label">Se juntan las x</span>',
            'x\u00a0=\u00a06\u00a0÷\u00a03<span class="notebook__label">El 3 pasa dividiendo</span>',
            'x\u00a0=\u00a02',
          ],
        ],
        practiceTemplate: {
          type: 'transposition-x',
          sameNumbers: true,
          cases: [
            {
              step: 'term',
              mustBeRight: true,
              prompt:
                'Hay x en los dos lados de {focusTerm}. Las x deben quedar a la izquierda.',
              ask: '¿Qué término se pasa al lado izquierdo?',
              hint: 'Se pasa el término con x que está a la derecha. Va con su signo.',
              ifWrong:
                'Se pasa el término con x que está a la derecha, con su signo: {focusTerm}. El número suelto se queda donde está.',
              ifRight:
                '¡Correcto! Se pasa {term}: es el término con x que está a la derecha.',
              solution: 'Se pasa {term}.',
            },
            {
              step: 'arrive',
              mustBeRight: true,
              prompt: 'Pasamos el {term} al lado izquierdo: {focusTerm}.',
              ask: '¿Cómo queda la ecuación?',
              hint: 'Al pasar al otro lado, el término llega con el signo contrario.',
              ifWrong:
                'El {term} llega con el signo contrario, como {arrival}. Lo demás no se mueve: {moved}.',
              ifRight:
                '¡Correcto! El {term} llega como {arrival}: {moved}. Es lo mismo que hacer {undo} en los dos lados, sin escribir ese renglón.',
              solution: 'El {term} llega como {arrival}: {moved}.',
            },
            {
              step: 'join',
              mustBeRight: true,
              prompt: 'Queda {moved}.',
              ask: 'Juntamos las x de la izquierda. ¿Cuántas x quedan?',
              hint: 'Haz la cuenta de los números pegados a las x, con el signo que llegó.',
              ifWrong: 'La cuenta es {joinSum}. Fíjate en el signo que llegó.',
              ifRight: '¡Correcto! {joinSum}: queda {joinedEq}.',
              solution: '{joinSum}.',
            },
            {
              step: 'x',
              mustBeRight: true,
              prompt: 'Queda {focusGlued}. {glueNote}',
              ask: '¿Cuánto vale x?',
              hint: 'Divide el número de la derecha entre el número pegado a la x.',
              ifWrong: '{wrongX}',
              ifRight: '¡Correcto! {finish}.',
              solution: '{finish}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt:
                'Comprobamos {solved} en {equation}. El lado izquierdo da {leftSide} = {left}.',
              ask: '¿Cuánto da el lado derecho, {check}?',
              hint: 'Cambia la x por {result} y calcula.',
              ifWrong:
                'Calcula {check}: debe dar lo mismo que el lado izquierdo.',
              ifRight:
                '¡Correcto! {check} = {left}, igual al lado izquierdo. La solución es correcta.',
              solution: '{check} = {left}, igual al lado izquierdo.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c059',
    number: 8,
    shortName: 'Transponer términos (2)',
    objective:
      'Encontrar la solución de una ecuación usando transposición de términos.',
    bookPage: 74,
    exercises: [
      {
        number: 11,
        page: 74,
        prompt: 'Resuelva las siguientes ecuaciones utilizando transposición.',
        items: [
          '2x - 5 = -4x + 7',
          '4x + 1 = x + 4',
          '6x - 5 = 2x + 7',
          '-2x - 1 = 3x + 14',
        ],
        keyIdea:
          'Se pasan dos términos a la vez: el término con x (a la izquierda) y el número suelto (a la derecha). Cada uno llega con el signo contrario: +3x llega como −3x, y −4 llega como +4.',
        // The two terms that move are marked; a model that is not in the task
        notebookExample: [
          '12x − 9 = 8x + 11',
          '12x <mark class="notebook__sign">−</mark> 8x = 11 <mark class="notebook__sign">+</mark> 9<span class="notebook__label">El +8x pasa como −8x y el −9 pasa como +9</span>',
          '4x = 20<span class="notebook__label">Se juntan los términos de cada lado</span>',
          'x = 20 ÷ 4<span class="notebook__label">El 4 pasa dividiendo</span>',
          'x = 5',
        ],
        practiceTemplate: PRACTICE_TWO_TERMS,
      },
      {
        number: 12,
        page: 74,
        prompt:
          'Resuelva las siguientes ecuaciones por transposición de términos.',
        items: [
          '9x - 3 = 5x + 9',
          '-3x + 5 = -x - 1',
          '2x + 5 = 4x - 3',
          '8x - 2 = 6x + 10',
          '4x + 8 = 20 + 2x',
          '9x + 4 = 25 + 2x',
        ],
        keyIdea:
          'Son tres pasos: pasar los términos, juntarlos y dividir. Si el número pegado a la x queda negativo, también pasa dividiendo y conserva su signo: −4x = 12 da x = 12 ÷ (−4) = −3.',
        // The three steps are named, as the guide does; a model that is not in the task
        notebookExample: [
          '3x\u00a0−\u00a02\u00a0=\u00a07x\u00a0+\u00a010',
          '3x\u00a0<mark class="notebook__sign">−</mark>\u00a07x\u00a0=\u00a010\u00a0<mark class="notebook__sign">+</mark>\u00a02<span class="notebook__label">1. Pasar: el +7x pasa como −7x y el −2 pasa como +2</span>',
          '−4x\u00a0=\u00a012<span class="notebook__label">2. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a012\u00a0÷\u00a0(−4)<span class="notebook__label">3. Dividir: el −4 pasa dividiendo y conserva su signo</span>',
          'x\u00a0=\u00a0−3',
        ],
        practiceTemplate: PRACTICE_FULL,
      },
    ],
  },
  {
    id: 'g7-c060',
    number: 9,
    shortName: 'Ecuaciones con paréntesis',
    objective:
      'Encontrar la solución de una ecuación de primer grado con signo de agrupación.',
    bookPage: 75,
    exercises: [
      {
        number: 13,
        page: 75,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '3(5x - 4) = 10x + 8',
          '3(x - 2) = -x + 6',
          '4x - 2 = 3(x + 1)',
        ],
        keyIdea:
          'Primero se quita el paréntesis: el número de afuera multiplica a cada término de adentro. 2(x − 3) son dos veces (x − 3), así que da 2x − 6. Después se pasa, se junta y se divide, como antes.',
        // Example 1.15 of the guide, with the four steps named; not a task item
        notebookExample: [
          '2(x\u00a0−\u00a03)\u00a0=\u00a0−x\u00a0+\u00a09',
          '<mark>2x\u00a0−\u00a06</mark>\u00a0=\u00a0−x\u00a0+\u00a09<span class="notebook__label">1. Quitar paréntesis: el 2 multiplica a los dos términos</span>',
          '2x\u00a0<mark class="notebook__sign">+</mark>\u00a0x\u00a0=\u00a09\u00a0<mark class="notebook__sign">+</mark>\u00a06<span class="notebook__label">2. Pasar: el −x pasa como +x y el −6 pasa como +6</span>',
          '3x\u00a0=\u00a015<span class="notebook__label">3. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a015\u00a0÷\u00a03<span class="notebook__label">4. Dividir: el 3 pasa dividiendo</span>',
          'x\u00a0=\u00a05',
        ],
        practiceTemplate: PRACTICE_PARENTHESES,
      },
      {
        number: 14,
        page: 75,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: ['5(3x - 2) = 2(x + 3) - 3', '5 - 4(3x + 1) = 1 + 4(2x + 20)'],
        keyIdea:
          'Cuando hay paréntesis en los dos lados, se quitan los dos. El menos va con su número: en 5 − 4(3x + 1) lo multiplica el −4, y no se resta 5 − 4 primero. −4(3x + 1) son cuatro veces (3x + 1) en el espejo: −12x − 4. Antes de pasar, se juntan los números de cada lado.',
        // Example 1.16 of the guide, with the five steps named; not a task item
        notebookExample: [
          '4(x\u00a0−\u00a02)\u00a0+\u00a01\u00a0=\u00a0−5(x\u00a0−\u00a05)\u00a0−\u00a05',
          '<mark>4x\u00a0−\u00a08</mark>\u00a0+\u00a01\u00a0=\u00a0<mark>−5x\u00a0+\u00a025</mark>\u00a0−\u00a05<span class="notebook__label">1. Quitar paréntesis: el −5 multiplica a los dos términos, con su signo</span>',
          '4x\u00a0−\u00a07\u00a0=\u00a0−5x\u00a0+\u00a020<span class="notebook__label">2. Juntar los números de cada lado</span>',
          '4x\u00a0<mark class="notebook__sign">+</mark>\u00a05x\u00a0=\u00a020\u00a0<mark class="notebook__sign">+</mark>\u00a07<span class="notebook__label">3. Pasar: el −5x pasa como +5x y el −7 pasa como +7</span>',
          '9x\u00a0=\u00a027<span class="notebook__label">4. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a027\u00a0÷\u00a09<span class="notebook__label">5. Dividir: el 9 pasa dividiendo</span>',
          'x\u00a0=\u00a03',
        ],
        practiceTemplate: PRACTICE_BOTH_PARENTHESES,
      },
    ],
  },
  {
    id: 'g7-c061',
    number: 10,
    shortName: 'Ecuaciones con decimales',
    objective:
      'Encontrar la solución de una ecuación de primer grado con coeficientes decimales.',
    bookPage: 76,
    exercises: [
      {
        number: 15,
        page: 76,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '0.4x - 0.2 = 0.6',
          '0.3x + 1.8 = 0.2x + 2.2',
          '0.9x + 2 = x + 1.7',
        ],
        keyIdea:
          'Con decimales, primero se multiplican por 10 los dos lados, en <strong>todos</strong> los términos. Cada cifra sube un lugar: 0.6\u00a0×\u00a010\u00a0=\u00a06, no se agrega un cero. Un número entero sí termina en cero: 3\u00a0×\u00a010\u00a0=\u00a030. La x sola es 1x: 10\u00a0×\u00a0x\u00a0=\u00a010x.',
        // Example 1.17 of the guide, with the five steps named; not a task item
        notebookExample: [
          'x\u00a0+\u00a00.6\u00a0=\u00a00.2x\u00a0+\u00a03',
          '10(x\u00a0+\u00a00.6)\u00a0=\u00a010(0.2x\u00a0+\u00a03)<span class="notebook__label">1. Multiplicar por 10 los dos lados</span>',
          '<mark>10x\u00a0+\u00a06</mark>\u00a0=\u00a0<mark>2x\u00a0+\u00a030</mark><span class="notebook__label">2. Quitar paréntesis: el 10 multiplica a cada término</span>',
          '10x\u00a0<mark class="notebook__sign">−</mark>\u00a02x\u00a0=\u00a030\u00a0<mark class="notebook__sign">−</mark>\u00a06<span class="notebook__label">3. Pasar: el 2x pasa como −2x y el 6 pasa como −6</span>',
          '8x\u00a0=\u00a024<span class="notebook__label">4. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a024\u00a0÷\u00a08<span class="notebook__label">5. Dividir: el 8 pasa dividiendo</span>',
          'x\u00a0=\u00a03',
        ],
        practiceTemplate: PRACTICE_DECIMALS,
      },
      {
        number: 16,
        page: 76,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: ['4x + 5 = 2 + 3.25x', '2 + 1.25x = 10 - 2.75x'],
        keyIdea:
          'Mira el término con más cifras después del punto: una cifra, por 10; dos cifras, por 100. Con 100: 0.25\u00a0×\u00a0100\u00a0=\u00a025, y 0.2\u00a0×\u00a0100\u00a0=\u00a020, porque 0.2\u00a0=\u00a00.20. Un número entero recibe dos ceros: 5\u00a0×\u00a0100\u00a0=\u00a0500.',
        // Example 1.18 of the guide, with the five steps named; not a task item
        notebookExample: [
          '−0.2x\u00a0+\u00a00.15\u00a0=\u00a0−0.25x',
          '<span class="notebook__long">100(−0.2x\u00a0+\u00a00.15)\u00a0=\u00a0100(−0.25x)</span><span class="notebook__label">1. Multiplicar por 100: hay dos cifras después del punto</span>',
          '<mark>−20x\u00a0+\u00a015</mark>\u00a0=\u00a0<mark>−25x</mark><span class="notebook__label">2. Quitar paréntesis: el 100 multiplica a cada término</span>',
          '−20x\u00a0<mark class="notebook__sign">+</mark>\u00a025x\u00a0=\u00a0<mark class="notebook__sign">−</mark>15<span class="notebook__label">3. Pasar: el −25x pasa como +25x y el +15 pasa como −15</span>',
          '5x\u00a0=\u00a0−15<span class="notebook__label">4. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a0−15\u00a0÷\u00a05<span class="notebook__label">5. Dividir: el 5 pasa dividiendo</span>',
          'x\u00a0=\u00a0−3',
        ],
        practiceTemplate: PRACTICE_HUNDREDTHS,
      },
    ],
  },
  {
    id: 'g7-c062',
    number: 11,
    shortName: 'Ecuaciones con fracciones',
    objective:
      'Encontrar la solución de una ecuación de primer grado con coeficientes fraccionarios.',
    bookPage: 77,
    exercises: [
      {
        number: 17,
        page: 77,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '<math><mfrac><mn>3</mn><mn>7</mn></mfrac></math>x = <math><mfrac><mn>2</mn><mn>7</mn></mfrac></math>x + 2',
          '<math><mfrac><mn>1</mn><mn>9</mn></mfrac></math>x - <math><mfrac><mn>1</mn><mn>5</mn></mfrac></math> = <math><mfrac><mn>4</mn><mn>5</mn></mfrac></math>',
        ],
        keyIdea:
          'Las fracciones con el mismo número abajo se juntan como términos semejantes: se suman o restan los de arriba y el de abajo se queda. 2 tercios − 1 tercio = 1 tercio. La x de <math><mfrac><mn>1</mn><mn>9</mn></mfrac></math>x tiene un 1 arriba: es un noveno de x. Dividir entre <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math> es multiplicar por 3.',
        // Example 1.19 of the guide, with the three steps of 1.12; not a task item
        notebookExample: [
          '<math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>x = <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x − 1',
          '<math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>x <mark class="notebook__sign">−</mark> <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x = −1<span class="notebook__label">1. Pasar: el +<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x pasa como −<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x</span>',
          '<math><mfrac><mn class="notebook__top">1</mn><mn>3</mn></mfrac></math>x = −1<span class="notebook__label">2. Juntar: 2 tercios − 1 tercio = 1 tercio</span>',
          'x = −1 <mark>÷</mark> <mark class="notebook__sign"><math><mfrac><mn>1</mn><mn>3</mn></mfrac></math></mark><span class="notebook__label">3. Dividir: <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math> pasa dividiendo</span>',
          'x = −1 <mark>×</mark> <mark class="notebook__sign">3</mark><span class="notebook__label">Dividir entre <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math> es multiplicar por 3</span>',
          'x = −3',
        ],
        practiceTemplate: PRACTICE_LIKE_FRACTIONS,
      },
      {
        number: 18,
        page: 77,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x - 3 = <math><mfrac><mn>1</mn><mn>5</mn></mfrac></math>x',
          '<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>x + 2 = <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x',
          '<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x - 1 = <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x',
        ],
        keyIdea:
          'Si hay decimales o fracciones, primero quítalos multiplicando los dos lados. Con fracciones se multiplica por el m.c.m.: el primer número que está en las dos listas de múltiplos (2:\u00a02, 4, 6 y 3:\u00a03, 6). En 6\u00a0×\u00a0<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x primero se divide: 6\u00a0÷\u00a02\u00a0=\u00a03, queda 3x. El número entero también se multiplica: 6\u00a0×\u00a0(−5)\u00a0=\u00a0−30.',
        // Example 1.20 of the guide, with the five steps named; not a task item
        notebookExample: [
          '<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x\u00a0−\u00a05\u00a0=\u00a0−<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x',
          '<span class="notebook__long"><mark>6</mark>(<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>x\u00a0−\u00a05)\u00a0=\u00a0<mark>6</mark>(−<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>x)</span><span class="notebook__label">1. Multiplicar por 6: el m.c.m. de 2 y 3</span>',
          '3x\u00a0−\u00a030\u00a0=\u00a0−2x<span class="notebook__label">2. Quitar paréntesis: el 6 multiplica a cada término</span>',
          '3x\u00a0<mark class="notebook__sign">+</mark>\u00a02x\u00a0=\u00a0<mark class="notebook__sign">+</mark>\u00a030<span class="notebook__label">3. Pasar: el −2x pasa como +2x y el −30 pasa como +30</span>',
          '5x\u00a0=\u00a030<span class="notebook__label">4. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a030\u00a0÷\u00a05<span class="notebook__label">5. Dividir: el 5 pasa dividiendo</span>',
          'x\u00a0=\u00a06',
        ],
        practiceTemplate: PRACTICE_UNLIKE_FRACTIONS,
      },
    ],
  },
  {
    id: 'g7-c063',
    number: 12,
    shortName: 'Ecuaciones fraccionarias',
    objective:
      'Encontrar la solución de una ecuación de primer grado expresada en forma fraccionaria.',
    bookPage: 78,
    exercises: [
      {
        number: 19,
        page: 78,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '<math><mfrac><mrow><mi>x</mi><mo>-</mo><mn>4</mn></mrow><mn>2</mn></mfrac></math> = <math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>2</mn></mrow><mn>4</mn></mfrac></math>',
          '<math><mfrac><mrow><mn>2</mn><mi>x</mi><mo>-</mo><mn>7</mn></mrow><mn>5</mn></mfrac></math> = <math><mfrac><mrow><mi>x</mi><mo>-</mo><mn>5</mn></mrow><mn>10</mn></mfrac></math>',
          '<math><mfrac><mrow><mn>5</mn><mi>x</mi><mo>-</mo><mn>1</mn></mrow><mn>6</mn></mfrac></math> = <math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>3</mn></mrow><mn>2</mn></mfrac></math>',
        ],
        keyIdea:
          'La raya de fracción agrupa lo que está arriba, como un paréntesis. Al multiplicar por el m.c.m., primero divide entre el número de abajo y escribe el paréntesis: (x\u00a0−\u00a02)\u00a0×\u00a02. Después ese número multiplica a los dos términos: 2x\u00a0−\u00a04.',
        // Example 1.21 of the guide; not a task item
        notebookExample: [
          '<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mn>3</mn></mfrac></math>\u00a0=\u00a0<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mn>6</mn></mfrac></math>',
          '<span class="notebook__long"><span class="practice__arc"><mark>6</mark>\u00a0×\u00a0<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mn>3</mn></mfrac></math></span>\u00a0=\u00a0<span class="practice__arc"><mark>6</mark>\u00a0×\u00a0<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mn>6</mn></mfrac></math></span></span><span class="notebook__label">1. Multiplicar por 6: el m.c.m. de 3 y 6</span>',
          '(x\u00a0−\u00a02)\u00a0×\u00a02\u00a0=\u00a0(x\u00a0+\u00a04)\u00a0×\u00a01<span class="notebook__label">2. Simplificar: 6\u00a0÷\u00a03\u00a0=\u00a02 y 6\u00a0÷\u00a06\u00a0=\u00a01<br>La raya agrupaba x\u00a0−\u00a02: va entre paréntesis</span>',
          '2x\u00a0−\u00a04\u00a0=\u00a0x\u00a0+\u00a04<span class="notebook__label">3. Quitar paréntesis: el 2 multiplica a los dos términos</span>',
          '2x\u00a0<mark class="notebook__sign">−</mark>\u00a0x\u00a0=\u00a04\u00a0<mark class="notebook__sign">+</mark>\u00a04<span class="notebook__label">4. Pasar: cada término que pasa cambia de signo</span>',
          'x\u00a0=\u00a08<span class="notebook__label">5. Juntar los términos de cada lado</span>',
        ],
        practiceTemplate: PRACTICE_TWO_TERM_FRACTIONS,
      },
      {
        number: 20,
        page: 78,
        prompt: 'Resuelva las siguientes ecuaciones.',
        items: [
          '<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>4</mn></mrow><mn>7</mn></mfrac></math> + <math><mfrac><mrow><mi>x</mi><mo>-</mo><mn>8</mn></mrow><mn>2</mn></mfrac></math> = 3',
          '<math><mfrac><mn>5</mn><mn>3</mn></mfrac></math> - <math><mfrac><mi>x</mi><mn>3</mn></mfrac></math> = <math><mfrac><mrow><mn>1</mn><mo>-</mo><mi>x</mi></mrow><mn>2</mn></mfrac></math>',
          '<math><mfrac><mi>x</mi><mn>2</mn></mfrac></math> - 4 = <math><mfrac><mrow><mi>x</mi><mo>-</mo><mn>6</mn></mrow><mn>3</mn></mfrac></math>',
        ],
        keyIdea:
          'El m.c.m. multiplica a todos los términos de los dos lados, también al número que no tiene fracción. Cada término recibe su\u00a0×\u00a012.',
        // Example 1.22 of the guide; not a task item
        notebookExample: [
          '<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mn>4</mn></mfrac></math>\u00a0−\u00a0<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>\u00a0=\u00a0<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mn>3</mn></mfrac></math>',
          '<span class="notebook__long"><span class="practice__arc"><mark>12</mark>\u00a0×\u00a0<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>2</mn></mrow><mn>4</mn></mfrac></math></span>\u00a0−\u00a0<span class="practice__arc"><mark>12</mark>\u00a0×\u00a0<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math></span>\u00a0=\u00a0<span class="practice__arc"><mark>12</mark>\u00a0×\u00a0<math><mfrac><mrow><mi>x</mi><mo>−</mo><mn>1</mn></mrow><mn>3</mn></mfrac></math></span></span><span class="notebook__label">1. Multiplicar cada término por 12: el m.c.m. de 4, 2 y 3</span>',
          '(x\u00a0−\u00a02)\u00a0×\u00a03\u00a0−\u00a01\u00a0×\u00a06\u00a0=\u00a0(x\u00a0−\u00a01)\u00a0×\u00a04<span class="notebook__label">2. Simplificar: 12\u00a0÷\u00a04\u00a0=\u00a03, 12\u00a0÷\u00a02\u00a0=\u00a06 y 12\u00a0÷\u00a03\u00a0=\u00a04</span>',
          '3x\u00a0−\u00a06\u00a0−\u00a06\u00a0=\u00a04x\u00a0−\u00a04<span class="notebook__label">3. Quitar paréntesis</span>',
          '3x\u00a0−\u00a012\u00a0=\u00a04x\u00a0−\u00a04<span class="notebook__label">4. Juntar los términos del mismo lado</span>',
          '3x\u00a0<mark class="notebook__sign">−</mark>\u00a04x\u00a0=\u00a0−4\u00a0<mark class="notebook__sign">+</mark>\u00a012<span class="notebook__label">5. Pasar: cada término que pasa cambia de signo</span>',
          '−x\u00a0=\u00a08<span class="notebook__label">6. Juntar los términos de cada lado</span>',
          'x\u00a0=\u00a0−8<span class="notebook__label">7. Dividir entre −1</span>',
        ],
        practiceTemplate: PRACTICE_SEVERAL_FRACTIONS,
      },
    ],
  },
];
