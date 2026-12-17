// Unit 3, Lesson 2: problems with first-degree equations. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

import { sharingDrawing } from '../../../components/sharing-bar/sharing-bar.js';
import { chaseDrawing } from '../../../components/chase-bar/chase-bar.js';
import { compareDrawing } from '../../../components/compare-bar/compare-bar.js';

// The drawing of the notebook example 2.3 (Gloria and Luis, 50 and 80 m/min,
// 6 minutes before): not to scale, with "…" and x, as in stage 3
const CHASE_EXAMPLE = chaseDrawing({
  names: ['Gloria', 'Luis'],
  v1: 50,
  v2: 80,
  h: 6,
  x: 10,
  d: 30,
  unit: 'm',
  speedUnit: 'm/min',
  times: 'minutos',
  headTime: '6\u00a0minutos',
  focus: 'none',
  toScale: false,
});

// The drawing of the notebook example 2.4: the same kind of problem as the
// task (two amounts, one longer, a total) with other numbers; not to scale,
// with x and the piece, as in stage 3
const COMPARE_EXAMPLE = compareDrawing({
  names: ['cuerda azul', 'cuerda roja'],
  colors: ['blue', 'red'],
  x: 27,
  d: 8,
  total: 62,
  unit: 'cm',
  focus: 'none',
  toScale: false,
  cut: false,
});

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

// Exercise 2.3 (ADR 0146): the one who leaves later reaches the same point. The
// first practice is a small problem drawn hour by hour; the second one has large
// numbers and less help. The drawing is `chase-bar`.
const CATCH_COUNT_HEAD = {
  step: 'count',
  which: 'head',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'Cuando sale {name2}, ¿cuántos {unit} lleva {name1}?',
  hint: '{name1} viaja {headTime} solo: {v1km} en cada {time1}.',
  ifWrong:
    '{name1} viaja {headTime} solo: {v1km} en cada {time1}. En total lleva {headDistance}.',
  ifRight: '¡Correcto! {name1} viaja {headTime} solo: {headWork}.',
  solution: '{name1} lleva {headDistance}.',
};

const CATCH_COUNT_GAP = {
  step: 'count',
  which: 'gap',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'En cada {time1}, ¿cuántos {unit} le quita {name2} a {name1}?',
  hint: 'En una {time1}, {name2} avanza {v2km} y {name1} avanza {v1km}.',
  ifWrong:
    'Van en la misma dirección: {name2} avanza {v2km} y {name1} avanza {v1km}. Se acerca la diferencia: {dkm}.',
  ifRight:
    '¡Correcto! {name2} avanza {v2km} y {name1} {v1km} en cada {time1}: se acerca {dkm}.',
  solution: 'Le quita {dkm} en cada {time1}.',
};

const CATCH_DISCOVER_CASE = {
  step: 'discover',
  mustBeRight: true,
  prompt:
    'La ventaja es {headDistance} y {name2} le quita {dkm} en cada {time1}.',
  ask: '¿Cuánto tiempo pasa hasta que lo alcanza?',
  hint: 'En cada {time1} la ventaja baja {dkm}. ¿Cuántas veces cabe {dkm} en {headDistance}?',
  ifWrong:
    '{gapWork}: la ventaja llega a 0 cuando {name2} lleva {xTime}. El tiempo extra de {name1} ({headTime}) fue antes de que saliera {name2}.',
  ifRight: '¡Correcto! {gapWork}: después de {xTime} la ventaja es 0.',
  solution: '{gapWork}: {xTime}.',
};

const CATCH_UNKNOWN_CASE = {
  step: 'unknown',
  mustBeRight: true,
  prompt: '{statement}',
  ask: '¿Qué representa la x?',
  hint: 'La pregunta es cuánto tiempo viaja {name2} hasta alcanzarlo. La x es lo que no sabemos.',
  ifWrong:
    'La x es el tiempo que viaja {name2}, contado desde que sale. {name1} salió antes: viaja más tiempo.',
  ifRight:
    '¡Correcto! La x es el tiempo que viaja {name2}, contado desde que sale.',
  solution: 'La x es el tiempo que viaja {name2}.',
};

const CATCH_CASE_SECOND = {
  step: 'case',
  which: 'second',
  mustBeRight: true,
  prompt: '{name2} viaja a {speed2} durante x {times}.',
  ask: '¿Cuántos {unit} recorre {name2}?',
  hint: 'En cada {time1} son {v2km}, y hay x {times}: …',
  ifWrong:
    'La distancia es la rapidez por el tiempo: {v2km} en cada {time1}, durante x {times}.',
  ifRight:
    '¡Correcto! {name2} recorre {second}: {v2km} en cada {time1}, durante x {times}.',
  solution: '{second}.',
};

const CATCH_CASE_FIRST = {
  step: 'case',
  which: 'first',
  mustBeRight: true,
  prompt: '{name1} viaja a {speed1} y salió {headTime} antes que {name2}.',
  ask: '¿Cuántos {unit} recorre {name1}?',
  hint: '{name1} viaja {headTime} más x {times}: …',
  ifWrong:
    '{name1} salió {headTime} antes: viaja {headTime} más x {times}, y todo ese tiempo se multiplica por {v1}.',
  ifRight: '¡Correcto! {name1} viaja {headTime} más x {times}: {first}.',
  solution: '{first}.',
};

const CATCH_EQUATION_CASE = {
  step: 'equation',
  mustBeRight: true,
  prompt: 'Cuando {name2} alcanza a {name1}, están en el mismo punto.',
  ask: '¿Cuál es la ecuación?',
  hint: 'Lo que recorre {name1}, {first}, es lo mismo que recorre {name2}, {second}.',
  ifWrong:
    '{name1} recorre {first} y {name2} recorre {second}. Están en el mismo punto: {equation}.',
  ifRight: '¡Correcto! Los dos recorren lo mismo: {equation}.',
  solution: '{equation}.',
};

const CATCH_SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Resolvemos {equation}.',
  ask: '¿Cuánto vale x?',
  hint: 'Quita el paréntesis, junta las x y reparte.',
  ifWrong:
    '{name2} le quita {dkm} a {name1} en cada {time1}, y la ventaja es {headDistance}: {gapWork}. Sale {solved}.',
  ifRight:
    '¡Correcto! {name2} le quita {dkm} en cada {time1} y la ventaja es {headDistance}: {gapWork}.',
  solution: '{solved}.',
};

// With the small problem, the answer was already found in the gap table
const CATCH_SOLVE_SMALL = {
  ...CATCH_SOLVE_CASE,
  ifWrong: `${CATCH_SOLVE_CASE.ifWrong} Es lo mismo que en la tabla.`,
  ifRight: `${CATCH_SOLVE_CASE.ifRight} Es lo mismo que en la tabla.`,
};

const CATCH_ANSWER_CASE = {
  step: 'answer',
  mustBeRight: true,
  prompt: '{statement} Al resolver {equation} salió {solved}.',
  ask: '¿Cuánto tiempo después de salir {name2} lo alcanza?',
  hint: 'La x es el tiempo que viaja {name2}. Responde con la unidad.',
  ifWrong:
    'La x es el tiempo que viaja {name2}: {xTime}. El tiempo de {name1} es {totalTime}, y la distancia no es un tiempo.',
  ifRight:
    '¡Correcto! {name2} alcanza a {name1} {xTime} después de salir. {name1} viajó {totalTime}.',
  solution: '{xTime}.',
};

const CATCH_CHECK_CASE = {
  step: 'check',
  mustBeRight: true,
  prompt: 'Comprobamos con {solved}.<br>{name1}: {sum1}<br>{name2}: {sum2}',
  ask: '¿Cuántos {unit} recorrió cada uno?',
  hint: 'Los dos deben dar lo mismo: están en el mismo punto.',
  ifWrong: 'Calcula {sum1} y {sum2}: los dos dan {sameDistance}.',
  ifRight:
    '¡Correcto! {checkFirst} y {checkSecond}. Los dos recorrieron {sameDistance}: están en el mismo punto.',
  solution: '{checkFirst} y {checkSecond}.',
};

const PRACTICE_CATCH_UP = [
  {
    type: 'catch-up-small',
    sameNumbers: true,
    cases: [
      CATCH_COUNT_HEAD,
      CATCH_COUNT_GAP,
      CATCH_DISCOVER_CASE,
      CATCH_UNKNOWN_CASE,
      CATCH_CASE_SECOND,
      CATCH_CASE_FIRST,
      CATCH_EQUATION_CASE,
      CATCH_SOLVE_SMALL,
    ],
  },
  {
    type: 'catch-up',
    part: 2,
    sameNumbers: true,
    cases: [
      { ...CATCH_EQUATION_CASE, barAt: 'feedback' },
      { ...CATCH_SOLVE_CASE, barAt: 'never' },
      { ...CATCH_ANSWER_CASE, barAt: 'never' },
      { ...CATCH_CHECK_CASE, barAt: 'never' },
    ],
  },
];

// Exercise 2.4 (ADR 0147): two amounts, one letter. The first practice is a
// small problem about lengths, drawn to scale and then with letters; the
// second one has large numbers (lengths or money) and less help. The drawing
// is `compare-bar`. Expressions use hard spaces so they never break.
// Hints are always on screen, so a hint never repeats the question or the
// drawing: it adds the next step, or there is none (ADR 0147). Texts that
// can be lengths or money use neutral words ("la suma"), not "juntas".
const COMPARE_COUNT_CASE = {
  step: 'count',
  mustBeRight: true,
  // Without the total: the drawing is the trial, and its total is "?"
  prompt: '{storyStart}',
  ask: 'Si {theA} midiera {p} cm, ¿cuánto medirían juntas?',
  ifWrong:
    'Si {theA} midiera {p} cm, {theB} mediría {p} + {d}. Hay que sumar las dos: {trialWork}.',
  ifRight:
    '¡Correcto! {trialWork}. Pero el problema dice que juntas miden {total} cm: {theA} mide {trialMore} que {p} cm.',
  solution: '{trialWork}.',
};

// Stage 2 is two small questions, so each one asks for a single calculation:
// first cut, then share
const COMPARE_CUT_CASE = {
  step: 'cut',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'Si a {theB} le cortas los {d} cm de más, quedan dos iguales. Juntas, ¿cuánto miden?',
  ifWrong: 'Se cortan {d} cm de los {total} cm: {cutWork}.',
  ifRight: '¡Correcto! {cutWork}: las dos iguales miden {cut} cm juntas.',
  solution: '{cutWork}.',
};

const COMPARE_DISCOVER_CASE = {
  step: 'discover',
  mustBeRight: true,
  prompt: '{story}',
  ask: 'Sin el pedazo cortado, quedan dos iguales que miden {cut} cm juntas. ¿Cuánto mide cada una?',
  ifWrong:
    'Los {cut} cm son de las dos juntas. Cada una es la mitad: {halfWork}.',
  ifRight: '¡Correcto! Cada una es la mitad: {halfWork}.',
  solution: '{halfWork}.',
};

const COMPARE_UNKNOWN_CASE = {
  step: 'unknown',
  mustBeRight: true,
  prompt: '{story}',
  ask: '¿Qué representa la x?',
  // Adds meaning: the x is a number, not the name of a ribbon
  hint: 'La x es un número: los cm de una de las dos.',
  ifWrong: 'Llamamos x a la más corta: así la otra es x más un pedazo.',
  ifRight: '¡Correcto! La x es lo que mide {theA}, la más corta.',
  solution: 'La x es lo que mide {theA}.',
};

const COMPARE_CASE = {
  step: 'case',
  mustBeRight: true,
  // The whole story, so the total of the drawing is in the text too
  prompt: '{story} La x es lo que mide {theA}.',
  ask: '¿Cuánto mide {theB}?',
  ifWrong:
    '{TheB} es la larga: mide {d} cm más, no {d} veces más. A la x se le suman {d}.',
  ifRight: '¡Correcto! {TheB} mide x + {d}: la x y {d} cm más.',
  solution: 'x + {d}.',
};

const COMPARE_EQUATION_CASE = {
  step: 'equation',
  mustBeRight: true,
  prompt: '{story}',
  ask: '¿Cuál es la ecuación?',
  hint: 'Escribe cada cantidad con x y súmalas.',
  ifWrong:
    'La x es lo que {measures} {theA}, {shorter}. {TheB} es x + {d}. La suma es {total}: {equation}.',
  ifRight:
    '¡Correcto! {TheA} es x y {theB} es x + {d}. La suma es {total}: {equation}.',
  solution: '{equation}.',
};

const COMPARE_SOLVE_CASE = {
  step: 'solve',
  mustBeRight: true,
  prompt: 'Resolvemos {equation}.',
  ask: '¿Cuánto vale x?',
  hint: 'Quita el paréntesis, junta las x y reparte.',
  ifWrong:
    'Al quitar el paréntesis queda 2x + {d} = {total}. Pasa el {d} restando: {cutWork}. Se reparte entre 2: {halfWork}.',
  ifRight: '¡Correcto! 2x + {d} = {total}: {cutWork}, y {halfWork}.',
  solution: '{solved}.',
};

// With the small problem, the answer was already found by cutting
const COMPARE_SOLVE_SMALL = {
  ...COMPARE_SOLVE_CASE,
  ifWrong: `${COMPARE_SOLVE_CASE.ifWrong} Es lo mismo que al cortar.`,
  ifRight: `${COMPARE_SOLVE_CASE.ifRight} Es lo mismo que al cortar.`,
};

const COMPARE_ANSWER_CASE = {
  step: 'answer',
  mustBeRight: true,
  prompt: '{story} Al resolver {equation} salió {solved}.',
  ask: '¿Cuánto {measures} {each}?',
  hint: 'La x es lo que {measures} {theA}. Para la otra, suma {d}.',
  ifWrong:
    'La x es lo que {measures} {theA}: {xText}. {TheB} es x + {d}: {longText}. La mitad de {total} no sirve: {halvedSum}.',
  ifRight: '¡Correcto! {TheA}: {xText}. {TheB}: {longText}.',
  solution: '{TheA}: {xText}. {TheB}: {longText}.',
};

const COMPARE_CHECK_CASE = {
  step: 'check',
  mustBeRight: true,
  prompt: 'Comprobamos con {solved}: {theA} es {xText} y {theB} es {longText}.',
  ask: '¿Cuánto da la suma?',
  ifWrong:
    'Se suman las dos cantidades: {checkSum}. Y {theB} es {d} más: {checkDifference}.',
  ifRight:
    '¡Correcto! {checkSum}, el total del problema. Y {checkDifference}: la diferencia que dice el problema.',
  solution: '{checkSum} y {checkDifference}.',
};

const PRACTICE_COMPARISON = [
  {
    type: 'comparison-small',
    sameNumbers: true,
    cases: [
      COMPARE_COUNT_CASE,
      COMPARE_CUT_CASE,
      COMPARE_DISCOVER_CASE,
      COMPARE_UNKNOWN_CASE,
      COMPARE_CASE,
      COMPARE_EQUATION_CASE,
      COMPARE_SOLVE_SMALL,
    ],
  },
  {
    type: 'comparison',
    part: 2,
    sameNumbers: true,
    cases: [
      { ...COMPARE_EQUATION_CASE, barAt: 'feedback' },
      { ...COMPARE_SOLVE_CASE, barAt: 'never' },
      { ...COMPARE_ANSWER_CASE, barAt: 'never' },
      { ...COMPARE_CHECK_CASE, barAt: 'never' },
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
        keyIdea:
          'La x es el tiempo del que sale después. Cada distancia es rapidez × tiempo. El que salió antes viaja más tiempo: las horas de ventaja más la x. Cuando se alcanzan, están en el mismo punto: los dos recorrieron lo mismo.',
        // Example 2.3 of the guide; not the task
        notebookExample: [
          '<span class="notebook__words">Gloria camina a 50 m/min. 6 minutos después sale su hermano Luis a 80 m/min. ¿Cuánto tiempo después de salir Luis alcanza a Gloria?</span><span class="notebook__label">El problema</span>',
          'Si Luis camina 2 minutos:<span class="notebook__label">1. Probar con un número</span>',
          'Gloria: 50 × (6 + 2) = 400 m<br>Luis: 80 × 2 = 160 m',
          '400 ≠ 160: todavía no la alcanza.',
          'x: los minutos que camina Luis<span class="notebook__label">2. Nombrar con x lo que buscamos</span>',
          `${CHASE_EXAMPLE}<span class="notebook__label">3. Dibujar: llegan al mismo punto</span>`,
          'Luis: 80x<br>Gloria: 50(6 + x)<span class="notebook__label">4. Escribir cada distancia: rapidez × tiempo</span>',
          '80x = 50(6 + x)<span class="notebook__label">5. Igualar: el mismo punto</span>',
          '80x = 300 + 50x<span class="notebook__label">6. Quitar el paréntesis</span>',
          '80x − 50x = 300<span class="notebook__label">7. Juntar las x y los números</span>',
          '30x = 300',
          'x = 300 ÷ 30 = 10<span class="notebook__label">8. Repartir</span>',
          '<span class="notebook__words">Luis alcanza a Gloria 10 minutos después de salir.</span><span class="notebook__label">9. Responder con la unidad</span>',
          '50 × 16 = 800   80 × 10 = 800 ✓<span class="notebook__label">10. Comprobar: la misma distancia</span>',
        ],
        practiceTemplate: PRACTICE_CATCH_UP,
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
        keyIdea:
          'La x es la cantidad menor, la que sirve de comparación. La otra es la x más el pedazo que le sobra. Las dos juntas hacen el total. La respuesta tiene las dos cantidades.',
        // Same kind as the task, with other numbers (the example of the guide,
        // with groups, is not shown: ADR 0147)
        notebookExample: [
          '<span class="notebook__words">Rosa necesita 2 cuerdas, una azul y una roja. La cuerda roja mide 8\u00a0cm más que la azul. Juntas deben medir 62\u00a0cm. ¿Cuánto debe medir cada una?</span><span class="notebook__label">El problema</span>',
          'Si la cuerda azul midiera 20\u00a0cm:<span class="notebook__label">1. Probar con un número</span>',
          'La roja: 20\u00a0+\u00a08\u00a0=\u00a028<br>Juntas: 20\u00a0+\u00a028\u00a0=\u00a048',
          '48\u00a0≠\u00a062: no es 20.',
          'x: lo que mide la cuerda azul<span class="notebook__label">2. Nombrar con x la cantidad menor</span>',
          `${COMPARE_EXAMPLE}<span class="notebook__label">3. Dibujar: la roja es la azul más 8</span>`,
          'Azul: x<br>Roja: x\u00a0+\u00a08<span class="notebook__label">4. Escribir cada cantidad con x</span>',
          'x\u00a0+\u00a0(x\u00a0+\u00a08)\u00a0=\u00a062<span class="notebook__label">5. Escribir la ecuación: azul + roja = total</span>',
          'x\u00a0+\u00a0x\u00a0+\u00a08\u00a0=\u00a062<span class="notebook__label">6. Quitar el paréntesis</span>',
          '2x\u00a0+\u00a08\u00a0=\u00a062<span class="notebook__label">7. Juntar las x</span>',
          '2x\u00a0=\u00a062\u00a0−\u00a08',
          '2x\u00a0=\u00a054',
          'x\u00a0=\u00a054\u00a0÷\u00a02\u00a0=\u00a027<span class="notebook__label">8. Repartir</span>',
          'La roja: 27\u00a0+\u00a08\u00a0=\u00a035<span class="notebook__label">9. Calcular la otra cantidad</span>',
          '<span class="notebook__words">La cuerda azul mide 27\u00a0cm y la roja mide 35\u00a0cm.</span><span class="notebook__label">10. Responder las dos</span>',
          '27\u00a0+\u00a035\u00a0=\u00a062<br>35\u00a0−\u00a027\u00a0=\u00a08<span class="notebook__label">11. Comprobar las dos condiciones</span>',
        ],
        practiceTemplate: PRACTICE_COMPARISON,
      },
    ],
  },
];
