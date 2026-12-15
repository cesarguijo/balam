// Unit 3, Lesson 2: problems with first-degree equations. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

// Exercise 2.1 (ADR 0144): from the words of a problem to its equation. The
// help goes to writing the equation; solving goes almost bare. The first
// practice has the bar drawing on every screen; the second one does not (the
// drawing only shows up after a wrong equation)
const MONEY_STATEMENT = '{name} compró {purchase}. Pagó por todo {paid}.';

const MONEY_EQUATION_CASE = {
  step: 'equation',
  mustBeRight: true,
  prompt: MONEY_STATEMENT,
  ask: '¿Cuál es la ecuación?',
  hint: 'Lo que costaron los {count} {things} ({group}), más lo {loneOf} ({price}), es lo que pagó.',
  ifWrong:
    'Los {count} {things} son {count} cajas iguales: {group}. Lo {loneOf} cuesta {price}. Todo junto es {paid}: {equation}.',
  ifRight:
    '¡Correcto! Los {count} {things} cuestan {group}, lo {loneOf} cuesta {price}, y todo junto es {paid}: {equation}.',
  solution: '{equation}.',
};

const MONEY_SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Tenemos {equation}. Resuélvela en tu cuaderno.',
  ask: '¿Cuánto vale x?',
  hint: 'Primero quita lo {loneOf}. Lo que queda se reparte entre los {count} {things}.',
  ifWrong:
    'Primero se quita lo {loneOf}: {moved}. Quedan {reduced} lempiras para los {count} {things}, y se reparten entre {count}: {finish}.',
  ifRight:
    '¡Correcto! {moved}: se quita lo {loneOf} y quedan {reduced} lempiras para los {count} {things}. Se reparten entre {count}: {finish}.',
  solution: '{moved}, y luego {finish}.',
};

const MONEY_ANSWER_CASE = {
  step: 'answer',
  mustBeRight: true,
  prompt:
    '{name} compró {purchase}. Pagó por todo {paid}. Al resolver {equation} salió x = {result}.',
  ask: '¿Cuánto vale cada {thing}?',
  hint: 'La x es lo que vale una caja. Responde con la unidad.',
  ifWrong:
    'La x es el precio de una sola cosa: cada {thing} vale {result} lempiras. Los {count} {things} juntos cuestan {groupPrice} lempiras.',
  ifRight:
    '¡Correcto! Cada {thing} vale {result} lempiras. Los {count} {things} cuestan {groupPrice} lempiras.',
  solution: 'Cada {thing} vale {result} lempiras.',
};

const MONEY_CHECK_CASE = {
  step: 'check',
  mustBeRight: true,
  prompt: 'Comprobamos en la historia de {name}, con x = {result}.',
  ask: '¿Cuánto da {check}?',
  hint: 'Cada {thing} cuesta {result} lempiras: multiplica por {count} y suma {price}.',
  ifWrong: 'Calcula {check}: debe dar lo que pagó {name}, {paid}.',
  ifRight:
    '¡Correcto! {check} = {right} lempiras, igual a lo que pagó {name}. La respuesta es correcta.',
  solution: '{check} = {right} lempiras, igual a lo que pagó {name}.',
};

const PRACTICE_MONEY = [
  {
    type: 'money',
    sameNumbers: true,
    cases: [
      {
        step: 'unknown',
        mustBeRight: true,
        prompt: MONEY_STATEMENT,
        ask: '¿Qué representa la x?',
        hint: 'Los {count} {things} son {count} cajas iguales. La x es lo que vale una sola caja.',
        ifWrong:
          'La x es lo que vale una caja. Los {count} {things} son {count} cajas iguales: cada caja es el precio de {oneThing}.',
        ifRight:
          '¡Correcto! La x es el precio de {oneThing}. Los {count} {things} son {count} cajas iguales.',
        solution: 'La x es el precio de {oneThing}.',
      },
      {
        step: 'group',
        mustBeRight: true,
        prompt:
          '{name} compró {count} {things}, todos iguales. Cada caja vale x.',
        ask: '¿Cómo escribes lo que costaron los {count} {things}?',
        hint: 'Son {count} cajas iguales, cada una de x.',
        ifWrong:
          'Son {count} cajas de x: {repeated} = {group}. Sumar {count} sueltos no es lo mismo.',
        ifRight: '¡Correcto! {count} cajas de x: {repeated} = {group}.',
        solution: '{repeated} = {group}.',
      },
      MONEY_EQUATION_CASE,
      MONEY_SOLVE_CASE,
      MONEY_ANSWER_CASE,
      MONEY_CHECK_CASE,
    ],
  },
  {
    type: 'money',
    part: 2,
    sameNumbers: true,
    cases: [
      { ...MONEY_EQUATION_CASE, barAt: 'feedback' },
      { ...MONEY_SOLVE_CASE, barAt: 'never' },
      { ...MONEY_ANSWER_CASE, barAt: 'never' },
      { ...MONEY_CHECK_CASE, barAt: 'never' },
    ],
  },
];

export const CLASSES = [
  {
    id: 'g7-c064',
    number: 1,
    shortName: 'Problemas de dinero',
    objective:
      'Resolver problemas de dinero utilizando ecuaciones de primer grado.',
    bookPage: 79,
    exercises: [
      {
        number: 1,
        page: 79,
        prompt:
          'Carlos compró 3 lápices y un cuaderno que vale 15 lempiras. Si pagó por todo 45 lempiras, ¿cuánto vale cada lápiz?',
        items: [],
        keyIdea:
          'La x es el precio de una sola cosa. Tres cosas iguales cuestan 3x: tres cajas iguales. Lo que cuestan las cosas, más lo otro que se compró, es lo que se pagó.',
        // Example 2.1 of the guide; not the task
        notebookExample: [
          '<span class="notebook__words">María compró 3 cuadernos y 2 lápices de 7\u00a0lempiras cada uno. Si pagó por todo 41\u00a0lempiras, ¿cuánto vale cada cuaderno?</span><span class="notebook__label">El problema</span>',
          '[x]\u00a0[x]\u00a0[x]\u00a0[7]\u00a0[7]\u00a0→\u00a041\u00a0lempiras<span class="notebook__label">1. Dibujar</span>',
          'x: el precio de un cuaderno<span class="notebook__label">2. Nombrar con x lo que buscamos</span>',
          '3 cuadernos: 3x<br>2 lápices: 2\u00a0×\u00a07\u00a0=\u00a014',
          '3x\u00a0+\u00a014\u00a0=\u00a041<span class="notebook__label">3. Escribir la ecuación: cuadernos + lápices = total</span>',
          '3x\u00a0=\u00a041\u00a0−\u00a014<span class="notebook__label">4. Quitar lo que costaron los lápices</span>',
          '3x\u00a0=\u00a027',
          'x\u00a0=\u00a027\u00a0÷\u00a03\u00a0=\u00a09<span class="notebook__label">5. Repartir entre los 3 cuadernos</span>',
          'Cada cuaderno vale 9 lempiras.<span class="notebook__label">6. Responder con la unidad</span>',
          '3\u00a0×\u00a09\u00a0+\u00a014\u00a0=\u00a041\u00a0✓<span class="notebook__label">7. Comprobar en el problema</span>',
        ],
        practiceTemplate: PRACTICE_MONEY,
      },
    ],
  },
  {
    id: 'g7-c065',
    number: 2,
    shortName: 'Problemas de reparto',
    objective:
      'Resolver problemas de distribución utilizando ecuaciones de primer grado.',
    bookPage: 80,
    exercises: [
      {
        number: 2,
        page: 80,
        prompt:
          'Se van a repartir confites a varios niños. Si se le dan 8 confites a cada uno hacen falta 3 y si se le dan 7 confites a cada uno sobran 4. ¿Cuántos niños hay en total?',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c066',
    number: 3,
    shortName: 'Distancia y tiempo',
    objective:
      'Resolver problemas de distancias o tiempo utilizando ecuaciones de primer grado.',
    bookPage: 81,
    exercises: [
      {
        number: 3,
        page: 81,
        prompt:
          'Dos autos A y B salen de una misma ciudad. El auto A sale a una velocidad de 50 km/h. 2 horas después sale el auto B hacia la misma dirección a una velocidad de 70 km/h. ¿Después de cuántas horas de salida del auto B, el auto B alcanza al auto A?',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c067',
    number: 4,
    shortName: 'Problemas de dinero (2)',
    objective:
      'Resolver problemas que involucren dinero utilizando ecuaciones de primer grado.',
    bookPage: 82,
    exercises: [
      {
        number: 4,
        page: 82,
        prompt:
          'José necesita 2 cintas, una verde y una amarilla. El largo de la cinta verde es 10 cm más que la cinta amarilla, si la suma del largo de ambas cintas debe ser de 100 cm. ¿Cuánto debe medir la cinta amarilla? y ¿cuánto debe medir la cinta verde?',
        items: [],
      },
    ],
  },
];
