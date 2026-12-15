// Unit 3, Lesson 2: problems with first-degree equations. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

import { sharingDrawing } from '../../../components/sharing-bar/sharing-bar.js';

// The drawings of the notebook example 2.2 (Andrea, 6 and 7, 9 and 2): the same
// boxes with dots as the practice, with 3 dots per row because there are many
const EXAMPLE = {
  a: 9,
  b: 6,
  s: 7,
  f: 2,
  shortFirst: false,
  focus: /** @type {const} */ ('none'),
  people: 'amigos',
  dots: false,
  boxDots: true,
  dotColumns: 3,
};
// Step 1: trying 2 friends. Step 3: the same bag with x friends
const EXAMPLE_TRY = sharingDrawing({ ...EXAMPLE, x: 2, label: false });
const EXAMPLE_X = sharingDrawing({ ...EXAMPLE, x: 4 });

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

// Exercise 2.2 (ADR 0145): two ways to share, one bag. Each case is the same
// bag written two ways: left over adds, short subtracts. The first practice
// has the two-row drawing on every screen; the second one has none (it only
// shows up after a wrong equation).
const SHARING_STATEMENT = '{statement}';

const SHARING_EQUATION_CASE = {
  step: 'equation',
  mustBeRight: true,
  prompt: SHARING_STATEMENT,
  ask: 'Las dos maneras de repartir usan la misma bolsa. ¿Cuál es la ecuación?',
  hint: 'La bolsa es la misma: {short} es igual a {over}.',
  ifWrong:
    'Los que sobran se suman: {over}. Los que faltan se restan: {short}. Es la misma bolsa: {equation}.',
  ifRight:
    '¡Correcto! Sobran {s}: {over}. Faltan {f}: {short}. Es la misma bolsa: {equation}.',
  solution: '{equation}.',
};

const SHARING_SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Tenemos {equation}. Resuélvela en tu cuaderno.',
  ask: '¿Cuánto vale x?',
  hint: 'Junta las x en un lado y los números en el otro.',
  ifWrong:
    '{moved}. {join} es dar {more} más a cada uno, y {sum} son los que sobraban más los que faltaban: {total} {things}. {finish}.',
  ifRight:
    '¡Correcto! {moved}. {join} es dar {more} más a cada uno, y {sum} son los que sobraban más los que faltaban: {total} {things}. {finish}.',
  solution: '{moved}, y luego {finish}.',
};

const SHARING_ANSWER_CASE = {
  step: 'answer',
  mustBeRight: true,
  prompt: '{statement} Al resolver {equation} salió x = {result}.',
  ask: '¿Cuántos {people} hay?',
  hint: 'La x es la cantidad de {people}. Responde con la unidad.',
  ifWrong:
    'La x cuenta {people}: hay {result} {people}. Los {bag} {things} son la bolsa, no la x.',
  ifRight: '¡Correcto! Hay {result} {people}. La bolsa tiene {bag} {things}.',
  solution: 'Hay {result} {people}.',
};

const SHARING_CHECK_CASE = {
  step: 'check',
  mustBeRight: true,
  prompt:
    'Comprobamos las dos filas con x = {result}.<br>{checkShort}<br>{checkOver}',
  ask: '¿Cuánto da cada una?',
  hint: 'Las dos filas deben dar lo mismo: la bolsa.',
  ifWrong:
    'Calcula {checkShort} y {checkOver}: las dos dan la misma bolsa, {bag} {things}.',
  ifRight:
    '¡Correcto! {checkShort} = {bag} y {checkOver} = {bag}. Las dos dan la misma bolsa: {bag} {things}.',
  solution: '{checkShort} = {bag} y {checkOver} = {bag}.',
};

// Stage 1 and 2 (dots): see the story, then discover that one more each takes
// the leftovers and the missing ones. The pairs go over first, then short; the
// child sees them in the order of the statement.
const SHARING_COUNT_OVER = {
  step: 'count',
  which: 'over',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'Si da {b} a cada uno, ¿cuántos {things} sobran?',
  hint: 'Sobran los {things} que quedan en la bolsa.',
  ifWrong:
    'Sobran los que quedan en la bolsa después de dar {b} a cada uno. Son {s}, los del recuadro.',
  ifRight: '¡Correcto! Dio {b} a cada uno y sobran {s}.',
  solution: 'Sobran {s}.',
};

const SHARING_COUNT_SHORT = {
  step: 'count',
  which: 'short',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'Si da {a} a cada uno, ¿cuántos {things} faltan?',
  hint: 'Faltan los círculos vacíos: son los {things} que no hay.',
  ifWrong:
    'Faltan los círculos vacíos, los que no alcanzaron para dar {a} a cada uno. Son {f}.',
  ifRight: '¡Correcto! Para dar {a} a cada uno faltan {f}.',
  solution: 'Faltan {f}.',
};

const SHARING_DISCOVER_CASE = {
  step: 'discover',
  mustBeRight: true,
  prompt:
    'Para pasar de {b} a {a}, cada uno necesita 1 más. Sobran {s} y faltan {f}.',
  ask: '¿Cuántos {people} hay?',
  hint: 'Los que sobraban y los que faltan son 1 para cada uno.',
  ifWrong:
    'Cada uno necesita 1 más: {sum} = {total} {things}, uno para cada uno. Son {total} {people}.',
  ifRight:
    '¡Correcto! {sum} = {total} {things}, uno más para cada uno: son {total} {people}.',
  solution: '{sum} = {total}: son {total} {people}.',
};

const SHARING_UNKNOWN_CASE = {
  step: 'unknown',
  mustBeRight: true,
  prompt: SHARING_STATEMENT,
  ask: '¿Qué representa la x?',
  hint: 'La pregunta es cuántos {people} hay. La x es lo que no sabemos.',
  ifWrong:
    'La x es la cantidad de {people}: es lo que preguntan, y es la misma en las dos filas.',
  ifRight:
    '¡Correcto! La x es la cantidad de {people}. Es la misma en las dos filas.',
  solution: 'La x es la cantidad de {people}.',
};

const SHARING_CASE_OVER = {
  step: 'case',
  which: 'over',
  mustBeRight: true,
  prompt:
    'Si da {b} a cada uno y sobran {s}, ¿cuántos {things} hay en la bolsa?',
  ask: '¿Cómo lo escribes con x {people}?',
  hint: 'Si fueran 2 {people}: {trialOver}. Con x {people}: …',
  ifWrong:
    'Los {s} que sobran también están en la bolsa: se suman a los que repartió.',
  ifRight: '¡Correcto! Repartió {b}x y sobran {s}: la bolsa es {over}.',
  solution: '{over}.',
};

const SHARING_CASE_SHORT = {
  step: 'case',
  which: 'short',
  mustBeRight: true,
  prompt:
    'Si da {a} a cada uno y faltan {f}, ¿cuántos {things} hay en la bolsa?',
  ask: '¿Cómo lo escribes con x {people}?',
  hint: 'Si fueran 2 {people}: {trialShort}. Con x {people}: …',
  ifWrong: 'Faltan {f}: la bolsa tiene {f} menos de los que hacen falta.',
  ifRight: '¡Correcto! Hacen falta {a}x y faltan {f}: la bolsa es {short}.',
  solution: '{short}.',
};

// With the small problem, the answer was already found by counting
const SHARING_SOLVE_SMALL = {
  ...SHARING_SOLVE_CASE,
  ifWrong: `${SHARING_SOLVE_CASE.ifWrong} Es lo mismo que contaste con los puntos.`,
  ifRight: `${SHARING_SOLVE_CASE.ifRight} Es lo mismo que contaste con los puntos.`,
};

const PRACTICE_SHARING = [
  {
    type: 'sharing-small',
    sameNumbers: true,
    cases: [
      SHARING_COUNT_OVER,
      SHARING_COUNT_SHORT,
      SHARING_DISCOVER_CASE,
      SHARING_UNKNOWN_CASE,
      SHARING_CASE_OVER,
      SHARING_CASE_SHORT,
      SHARING_EQUATION_CASE,
      SHARING_SOLVE_SMALL,
    ],
  },
  {
    type: 'sharing',
    part: 2,
    sameNumbers: true,
    cases: [
      { ...SHARING_EQUATION_CASE, barAt: 'feedback' },
      { ...SHARING_SOLVE_CASE, barAt: 'never' },
      { ...SHARING_ANSWER_CASE, barAt: 'never' },
      { ...SHARING_CHECK_CASE, barAt: 'never' },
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
        keyIdea:
          'La x es la cantidad de niños. Cada manera de repartir es la misma bolsa: si sobran, la bolsa tiene lo que se repartió más lo que sobra; si faltan, tiene lo que hacía falta menos lo que falta. Como es la misma bolsa, las dos son iguales.',
        // Example 2.2 of the guide; not the task
        notebookExample: [
          '<span class="notebook__words">Andrea reparte galletas entre varios amigos. Si da 6 a cada uno, sobran 7. Si da 9 a cada uno, faltan 2. ¿Cuántos amigos hay?</span><span class="notebook__label">El problema</span>',
          'Si fueran 2 amigos:<span class="notebook__label">1. Probar con un número</span>',
          `${EXAMPLE_TRY}<span class="notebook__sums">6\u00a0×\u00a02\u00a0+\u00a07\u00a0=\u00a019<br>9\u00a0×\u00a02\u00a0−\u00a02\u00a0=\u00a016</span>`,
          '19\u00a0≠\u00a016: no son 2 amigos.',
          'x: la cantidad de amigos<span class="notebook__label">2. Nombrar con x lo que buscamos</span>',
          `${EXAMPLE_X}<span class="notebook__label">3. Dibujar: la misma bolsa</span>`,
          'A 6 cada uno, sobran 7:\u00a06x\u00a0+\u00a07<br>A 9 cada uno, faltan 2:\u00a09x\u00a0−\u00a02<span class="notebook__label">4. Escribir cada caso: sobran suma, faltan resta</span>',
          '9x\u00a0−\u00a02\u00a0=\u00a06x\u00a0+\u00a07<span class="notebook__label">5. Igualar: es la misma bolsa</span>',
          '9x\u00a0−\u00a06x\u00a0=\u00a07\u00a0+\u00a02<span class="notebook__label">6. Juntar las x y los números</span>',
          '3x\u00a0=\u00a09',
          'x\u00a0=\u00a09\u00a0÷\u00a03\u00a0=\u00a03<span class="notebook__label">7. Repartir</span>',
          'Andrea reparte entre 3 amigos.<span class="notebook__label">8. Responder con la unidad</span>',
          '6\u00a0×\u00a03\u00a0+\u00a07\u00a0=\u00a025\u00a0\u00a0\u00a09\u00a0×\u00a03\u00a0−\u00a02\u00a0=\u00a025\u00a0✓<span class="notebook__label">9. Comprobar: la misma bolsa</span>',
        ],
        practiceTemplate: PRACTICE_SHARING,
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
