// Unit 1, Lesson 2: everything the lesson-block needs.
// Help (skill, worked example, key idea) lives in each exercise; some still
// have no practice. Which class has each exercise follows the "Hasta aquí Clase"
// marks of the teacher guide.
// "Source" comments point to the example in the teacher guide it comes from.

export const CLASSES = [
  {
    id: 'g7-c009',
    number: 1,
    shortName: 'Suma con igual signo',
    objective:
      'Comprender el sentido de la suma de dos números con igual signo en la recta numérica. Sumar dos números con igual signo.',
    bookPage: 13,
    exercises: [
      // Figure in the book: Number line to add with arrows.
      {
        number: 1,
        page: 14,
        prompt:
          'Calcule (+3) + (+2) usando la gráfica.',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: '+5',
        skill: 'Sumar positivos en la recta',
        // Source: Ejemplo 2.4
        workedExample: {
          text: 'Para (+1) + (+3), empieza en el 0 y avanza 1 a la derecha. Desde ahí avanza 3 más y llegas a <b>+4</b>.',
          // ADR 0067
          illustration: { name: 'number-line-jumps', from: -6, to: 6, jumps: [1, 3] },
        },
        keyIdea:
          'Sumar un positivo es avanzar a la derecha. La segunda flecha empieza donde termina la primera.',
        practiceTemplate: {
          type: 'jumps',
          cases: [
            {
              step: 'read',
              signs: ['+', '+'],
              prompt: '¿Qué número muestra la flecha?',
              hint: 'Cuenta los pasos desde el 0. A la derecha es +, a la izquierda es -.',
              ifRight: '¡Correcto! La flecha muestra {first}.',
              solution: 'La flecha sale del 0 y termina en <b>{first}</b>.',
            },
            {
              step: 'second',
              signs: ['+', '+'],
              prompt: '¿Qué número es la flecha de arriba?',
              hint: 'Cuenta solo los pasos de esa flecha, de donde sale hasta su punta.',
              ifRight: '¡Correcto! Esa flecha avanza {second}.',
              solution: 'La flecha de arriba sale de {first} y llega a {result}: ella sola es <b>{second}</b>.',
            },
            {
              step: 'sum',
              signs: ['+', '+'],
              prompt: '¿Cuánto es {operation}?',
              hint: 'El punto marca dónde terminan las dos flechas.',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Las flechas terminan en <b>{result}</b>. Por eso {operation} = {result}.',
            },
            {
              step: 'finish',
              signs: ['+', '+'],
              prompt: 'Dibuja la segunda flecha de {operation}.',
              ifRight: '¡Correcto! Llegas a {result}.',
              solution: 'Desde la punta de {first}, la flecha {second} llega a <b>{result}</b>.',
            },
            {
              step: 'draw',
              signs: ['+', '+'],
              prompt: 'Dibuja las flechas de {operation}.',
              ifRight: '¡Correcto! Las flechas llegan a {result}.',
              solution: 'Primero {first} desde el 0. Desde su punta, {second}. Llegas a <b>{result}</b>.',
            },
          ],
        },
      },
      // Figure in the book: Number line to add with arrows.
      {
        number: 2,
        page: 14,
        prompt:
          'Calcule (-2) + (-3) usando la gráfica.',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: '-5',
        skill: 'Sumar negativos en la recta',
        // Source: Ejemplo 2.5
        workedExample: {
          text: 'Para (-3) + (-1), empieza en el 0 y avanza 3 a la izquierda. Desde ahí avanza 1 más a la izquierda y llegas a <b>-4</b>.',
          // ADR 0067
          illustration: { name: 'number-line-jumps', from: -6, to: 6, jumps: [-3, -1] },
        },
        keyIdea:
          'Sumar un negativo es avanzar a la izquierda. La segunda flecha empieza donde termina la primera.',
        practiceTemplate: {
          type: 'jumps',
          cases: [
            {
              step: 'read',
              signs: ['-', '-'],
              prompt: '¿Qué número muestra la flecha?',
              hint: 'Cuenta los pasos desde el 0. A la derecha es +, a la izquierda es -.',
              ifRight: '¡Correcto! La flecha muestra {first}.',
              solution: 'La flecha sale del 0 y termina en <b>{first}</b>.',
            },
            {
              step: 'finish',
              signs: ['-', '-'],
              prompt: 'Dibuja la segunda flecha de {operation}.',
              ifRight: '¡Correcto! Llegas a {result}.',
              solution: 'Desde la punta de {first}, la flecha {second} llega a <b>{result}</b>.',
            },
            {
              step: 'draw',
              signs: ['-', '-'],
              prompt: 'Dibuja las flechas de {operation}.',
              ifRight: '¡Correcto! Las flechas llegan a {result}.',
              solution: 'Primero {first} desde el 0. Desde su punta, {second}. Llegas a <b>{result}</b>.',
            },
          ],
        },
      },
      {
        number: 3,
        page: 14,
        prompt:
          'Calcule.',
        items: [
          '(+6) + (+2)',
          '(+3) + (+4)',
          '(-4) + (-1)',
          '(-2) + (-5)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+8',
          '+7',
          '-5',
          '-7',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(+6) + (+2)',
            steps: [
              'Tienen el mismo signo, así que se deja el (+).',
              'Se suman los valores absolutos: 6 + 2 = 8.',
              'Entonces es <b>+8</b>.',
            ],
          },
          {
            given: '(+3) + (+4)',
            steps: [
              'Tienen el mismo signo, así que se deja el (+).',
              'Se suman los valores absolutos: 3 + 4 = 7.',
              'Entonces es <b>+7</b>.',
            ],
          },
          {
            given: '(-4) + (-1)',
            steps: [
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 4 + 1 = 5.',
              'Entonces es <b>-5</b>.',
            ],
          },
          {
            given: '(-2) + (-5)',
            steps: [
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 2 + 5 = 7.',
              'Entonces es <b>-7</b>.',
            ],
          },
        ],
        skill: 'Sumar números con igual signo',
        // Ejemplo 2.6: other numbers than the homework
        notebookExample: [
          '(+5) + (+4)',
          '= +(5 + 4)',
          '= +9',
        ],
        // Source: Ejemplo 2.6
        workedExample: {
          text: 'En (+5) + (+4) los dos son positivos: se suma 5 + 4 y se deja el (+). Da <b>+9</b>. En (-2) + (-6) los dos son negativos: se suma 2 + 6 y se deja el (-). Da <b>-8</b>.',
        },
        keyIdea:
          'Si tienen el mismo signo, se suman y se deja ese signo.',
        practiceTemplate: {
          type: 'add',
          cases: [
            {
              signs: ['+', '+'],
              prompt: '¿Cuánto es {operation}?',
              hint: 'Los dos tienen el mismo signo.',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los dos son positivos: se suma {big} + {small} = {total} y se deja el (+). Da <b>{result}</b>.',
            },
            {
              signs: ['-', '-'],
              prompt: '¿Cuánto es {operation}?',
              hint: 'Los dos tienen el mismo signo.',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los dos son negativos: se suma {big} + {small} = {total} y se deja el (-). Da <b>{result}</b>.',
            },
            {
              signs: ['+', '+'],
              prompt: '¿Cuánto es {operation}?',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los dos son positivos: se suma {big} + {small} = {total} y se deja el (+). Da <b>{result}</b>.',
            },
            {
              signs: ['-', '-'],
              prompt: '¿Cuánto es {operation}?',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los dos son negativos: se suma {big} + {small} = {total} y se deja el (-). Da <b>{result}</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c010',
    number: 2,
    shortName: 'Suma con distinto signo',
    objective:
      'Comprender el sentido de la suma de dos números con diferente signo en la recta numérica. Sumar dos números enteros con diferente signo.',
    bookPage: 15,
    exercises: [
      // Figure in the book: Number line to add with arrows.
      {
        number: 4,
        page: 15,
        prompt:
          'Calcule usando la gráfica.',
        items: [
          '(-2) + (+6)',
          '(+2) + (-6)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+4',
          '-4',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(-2) + (+6)',
            steps: [
              'Tienen distinto signo. +6 tiene mayor valor absoluto, así que va el (+).',
              'Se restan los valores absolutos: 6 - 2 = 4.',
              'Entonces es <b>+4</b>.',
            ],
          },
          {
            given: '(+2) + (-6)',
            steps: [
              'Tienen distinto signo. -6 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 6 - 2 = 4.',
              'Entonces es <b>-4</b>.',
            ],
          },
        ],
        skill: 'Sumar distinto signo en la recta',
        // Source: Ejemplo 2.7
        workedExample: {
          text: 'Para (-3) + (+5), empieza en el 0 y avanza 3 a la izquierda. Desde ahí avanza 5 a la derecha y llegas a <b>+2</b>.',
          // ADR 0067
          illustration: { name: 'number-line-jumps', from: -6, to: 6, jumps: [-3, 5] },
        },
        keyIdea:
          'Positivo es a la derecha y negativo es a la izquierda. La segunda flecha empieza donde termina la primera.',
        practiceTemplate: {
          type: 'jumps',
          cases: [
            {
              step: 'finish',
              signs: ['-', '+'],
              prompt: 'Dibuja la segunda flecha de {operation}.',
              ifRight: '¡Correcto! Llegas a {result}.',
              solution: 'Desde la punta de {first}, la flecha {second} llega a <b>{result}</b>.',
            },
            {
              step: 'finish',
              signs: ['+', '-'],
              prompt: 'Dibuja la segunda flecha de {operation}.',
              ifRight: '¡Correcto! Llegas a {result}.',
              solution: 'Desde la punta de {first}, la flecha {second} llega a <b>{result}</b>.',
            },
            {
              step: 'draw',
              signs: ['-', '+'],
              prompt: 'Dibuja las flechas de {operation}.',
              ifRight: '¡Correcto! Las flechas llegan a {result}.',
              solution: 'Primero {first} desde el 0. Desde su punta, {second}. Llegas a <b>{result}</b>.',
            },
          ],
        },
      },
      {
        number: 5,
        page: 16,
        prompt:
          'Calcule.',
        items: [
          '(-3) + (+7)',
          '(+2) + (-3)',
          '(-6) + (+4)',
          '(-4) + (+6)',
          '(+3) + (-7)',
          '(-10) + (+3)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+4',
          '-1',
          '-2',
          '+2',
          '-4',
          '-7',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(-3) + (+7)',
            steps: [
              'Tienen distinto signo. +7 tiene mayor valor absoluto, así que va el (+).',
              'Se restan los valores absolutos: 7 - 3 = 4.',
              'Entonces es <b>+4</b>.',
            ],
          },
          {
            given: '(+2) + (-3)',
            steps: [
              'Tienen distinto signo. -3 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 3 - 2 = 1.',
              'Entonces es <b>-1</b>.',
            ],
          },
          {
            given: '(-6) + (+4)',
            steps: [
              'Tienen distinto signo. -6 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 6 - 4 = 2.',
              'Entonces es <b>-2</b>.',
            ],
          },
          {
            given: '(-4) + (+6)',
            steps: [
              'Tienen distinto signo. +6 tiene mayor valor absoluto, así que va el (+).',
              'Se restan los valores absolutos: 6 - 4 = 2.',
              'Entonces es <b>+2</b>.',
            ],
          },
          {
            given: '(+3) + (-7)',
            steps: [
              'Tienen distinto signo. -7 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 7 - 3 = 4.',
              'Entonces es <b>-4</b>.',
            ],
          },
          {
            given: '(-10) + (+3)',
            steps: [
              'Tienen distinto signo. -10 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 10 - 3 = 7.',
              'Entonces es <b>-7</b>.',
            ],
          },
        ],
        skill: 'Sumar números con distinto signo',
        // Ejemplo 2.9: other numbers than the homework
        notebookExample: [
          '(-5) + (+3)',
          '= -(5 - 3)',
          '= -2',
        ],
        // Source: Ejemplo 2.9
        workedExample: {
          text: 'En (-5) + (+3), el 5 es más grande que el 3 y es negativo, así que va el (-). Se resta 5 - 3 = 2. Da <b>-2</b>.',
        },
        keyIdea:
          'Si tienen distinto signo, se restan y va el signo del que tiene mayor valor absoluto.',
        practiceTemplate: {
          type: 'add',
          cases: [
            {
              signs: ['-', '+'],
              prompt: '¿Cuánto es {operation}?',
              hint: 'Los signos son distintos: se restan los números.',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los signos son distintos: se restan {big} - {small} = {difference}. Va el signo del número más lejos de 0: <b>{result}</b>.',
            },
            {
              signs: ['+', '-'],
              prompt: '¿Cuánto es {operation}?',
              hint: 'Los signos son distintos: se restan los números.',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los signos son distintos: se restan {big} - {small} = {difference}. Va el signo del número más lejos de 0: <b>{result}</b>.',
            },
            {
              signs: ['-', '+'],
              prompt: '¿Cuánto es {operation}?',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los signos son distintos: se restan {big} - {small} = {difference}. Va el signo del número más lejos de 0: <b>{result}</b>.',
            },
            {
              signs: ['+', '-'],
              prompt: '¿Cuánto es {operation}?',
              ifRight: '¡Correcto! {operation} = {result}.',
              solution: 'Los signos son distintos: se restan {big} - {small} = {difference}. Va el signo del número más lejos de 0: <b>{result}</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c011',
    number: 3,
    shortName: 'Propiedades de la suma',
    objective:
      'Sumar números positivos y negativos aplicando la propiedad conmutativa y asociativa.',
    bookPage: 17,
    exercises: [
      {
        number: 6,
        page: 17,
        prompt:
          'Calcule lo siguiente empleando las propiedades conmutativa y asociativa.',
        items: [
          '(-2) + (+5) + (+7) + (-6)',
          '(+3) + (-8) + (+2) + (-1)',
          '(-3) + (+6) + (-2) + (+8)',
          '(-5) + (+7) + (+3) + (-6)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+4',
          '-4',
          '+9',
          '-1',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(-2) + (+5) + (+7) + (-6)',
            steps: [
              'Positivos: (+5) + (+7) = +12.',
              'Negativos: (-2) + (-6) = -8.',
              '(+12) + (-8) = <b>+4</b>.',
            ],
          },
          {
            given: '(+3) + (-8) + (+2) + (-1)',
            steps: [
              'Positivos: (+3) + (+2) = +5.',
              'Negativos: (-8) + (-1) = -9.',
              '(+5) + (-9) = <b>-4</b>.',
            ],
          },
          {
            given: '(-3) + (+6) + (-2) + (+8)',
            steps: [
              'Positivos: (+6) + (+8) = +14.',
              'Negativos: (-3) + (-2) = -5.',
              '(+14) + (-5) = <b>+9</b>.',
            ],
          },
          {
            given: '(-5) + (+7) + (+3) + (-6)',
            steps: [
              'Positivos: (+7) + (+3) = +10.',
              'Negativos: (-5) + (-6) = -11.',
              '(+10) + (-11) = <b>-1</b>.',
            ],
          },
        ],
        skill: 'Agrupar positivos y negativos',
        // Source: Ejemplo 2.12
        workedExample: {
          text: 'En (-4) + (+7) + (+5) + (-3), los positivos suman 7 + 5 = <b>+12</b> y los negativos suman <b>-7</b>. Al final, (+12) + (-7) = <b>+5</b>.',
        },
        keyIdea:
          'El orden no cambia la suma: junta los positivos, junta los negativos y luego súmalos.',
        // Ejemplo 2.12: a model to copy the form, not the answers
        notebookExample: [
          '(-4) + (+7) + (+5) + (-3)',
          '= [(+7) + (+5)] + [(-4) + (-3)]',
          '= (+12) + (-7)',
          '= +5',
        ],
        practiceTemplate: {
          type: 'boxes',
          sameNumbers: true,
          cases: [
            {
              step: 'count-positive',
              signs: ['-', '+', '+', '-'],
              prompt: '¿Cuántos números positivos hay?<br />{operation}',
              hint: 'Positivos son los que tienen el signo (+).',
              ifRight: '¡Correcto! Son {positives}.',
              solution: 'Positivos son los que tienen (+): <b>{positives}</b>.',
            },
            {
              step: 'count-negative',
              signs: ['-', '+', '+', '-'],
              prompt: '¿Cuántos números negativos hay?<br />{operation}',
              hint: 'Negativos son los que tienen el signo (-).',
              ifRight: '¡Correcto! Son {negatives}.',
              solution: 'Negativos son los que tienen (-): <b>{negatives}</b>.',
            },
            {
              step: 'move-positive',
              signs: ['-', '+', '+', '-'],
              prompt: 'Pasa los positivos a su caja.',
              hint: 'Arrastra el número, o tócalo y después toca la caja.',
              ifRight: '¡Correcto! Los positivos quedaron juntos.',
              solution: 'En la caja + van los que tienen (+): <b>{positives}</b>.',
            },
            {
              step: 'move-negative',
              signs: ['-', '+', '+', '-'],
              prompt: 'Ahora pasa los negativos a su caja.',
              ifRight: '¡Correcto! Cada signo tiene su caja.',
              solution: 'En la caja - van los que tienen (-): <b>{negatives}</b>.',
            },
            {
              step: 'add',
              signs: ['-', '+', '+', '-'],
              prompt: 'Suma lo que hay en cada caja.',
              hint: 'Mismo signo: se suman y se deja el signo.',
              ifRight: '¡Correcto! Caja +: {positive}. Caja -: {negative}.',
              solution: 'En cada caja el signo es el mismo: se suman. Caja +: <b>{positive}</b>. Caja -: <b>{negative}</b>.',
            },
            {
              step: 'total',
              signs: ['-', '+', '+', '-'],
              prompt: 'Ahora junta las dos cajas.',
              hint: 'Signos distintos: se restan.',
              ifRight: '¡Correcto! {last} = {result}.',
              solution: 'Caja +: {positive}. Caja -: {negative}. Al final, {last} = <b>{result}</b>.',
            },
            {
              step: 'all',
              signs: ['+', '-', '-', '+'],
              prompt: 'Ahora haz todo el camino.',
              ifRight: '¡Correcto! {last} = {result}.',
              solution: 'Caja +: {positive}. Caja -: {negative}. Al final, {last} = <b>{result}</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c012',
    number: 4,
    shortName: 'Resta en la recta',
    objective:
      'Comprender el sentido de la sustracción en la recta numérica. Restar dos números convirtiendo la sustracción en una adición.',
    bookPage: 18,
    exercises: [
      {
        number: 7,
        page: 19,
        prompt:
          'Convierta las siguientes sustracciones en adiciones y calcule.',
        items: [
          '(+5) - (+2)',
          '(+2) - (+7)',
          '(+7) - (+3)',
          '(+3) - (+8)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+3',
          '-5',
          '+4',
          '-5',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(+5) - (+2)',
            steps: [
              'Restar es sumar el opuesto: (+5) + (-2).',
              'Entonces es <b>+3</b>.',
            ],
          },
          {
            given: '(+2) - (+7)',
            steps: [
              'Restar es sumar el opuesto: (+2) + (-7).',
              'Entonces es <b>-5</b>.',
            ],
          },
          {
            given: '(+7) - (+3)',
            steps: [
              'Restar es sumar el opuesto: (+7) + (-3).',
              'Entonces es <b>+4</b>.',
            ],
          },
          {
            given: '(+3) - (+8)',
            steps: [
              'Restar es sumar el opuesto: (+3) + (-8).',
              'Entonces es <b>-5</b>.',
            ],
          },
        ],
        skill: 'Cambiar una resta por una suma',
        // Ejemplo 2.14: other numbers than the homework
        notebookExample: [
          '(+3) <mark>-</mark> (<mark class="notebook__sign">+</mark>5)',
          '= (+3) <mark>+</mark> (<mark class="notebook__sign">-</mark>5)',
          '= -2',
        ],
        // Source: Ejemplo 2.14
        workedExample: {
          text: 'En (+3) - (+5), la resta se cambia por suma y el +5 por su opuesto, -5. Queda (+3) + (-5) = <b>-2</b>.',
        },
        keyIdea:
          'Restar es deshacer: por eso restar un número es sumar su opuesto.',
        // ADR 0071
        practiceTemplate: {
          type: 'undo',
          sameNumbers: true,
          cases: [
            {
              arrows: 'there',
              prompt: 'Estás en {start} y sumas ({step}). ¿A dónde llegas?',
              options: [
                '{end}',
                '{minusEnd}',
                '{back}',
              ],
              ifRight: '¡Correcto! Sumar ({step}) te lleva a {end}.',
              ifWrong: 'Mira dónde termina la segunda flecha.',
              solution: 'Desde {start} avanzas {size} a la derecha y llegas a <b>{end}</b>.',
            },
            {
              prompt: 'Restar ({step}) es deshacer ese paso. Dibuja la flecha de regreso.',
              hint: 'Estás en {end}. Vuelve a {start}.',
              ifRight: '¡Correcto! Volviste a {start}, donde empezaste.',
              ifWrong: 'Al sumar avanzaste {size} a la derecha. Para deshacerlo, ve hacia el otro lado.',
              solution: 'Desde {end} regresas {size} a la izquierda, hasta <b>{start}</b>.',
            },
            {
              arrows: 'asked',
              prompt: '¿Qué número es la flecha de regreso?',
              hint: 'A la derecha es +, a la izquierda es -.',
              options: [
                '{back}',
                '{step}',
                '{minusEnd}',
              ],
              ifRight: '¡Correcto! {size} a la izquierda es {back}.',
              ifWrong: 'Cuenta sus pasos y mira hacia dónde apunta.',
              solution: 'La flecha va {size} a la izquierda: es <b>{back}</b>.',
            },
            {
              arrows: 'back',
              prompt: 'Entonces, restar ({step}) es lo mismo que…',
              options: [
                'Sumar ({back})',
                'Sumar ({step})',
                'Restar ({back})',
              ],
              ifRight: '¡Correcto! Las dos te llevan al mismo lugar.',
              ifWrong: 'Mira la flecha de regreso: ¿qué número es?',
              solution: 'La flecha de regreso es {back}. Por eso es lo mismo que <b>sumar ({back})</b>.',
            },
            {
              prompt: 'Completa:<br />({end}) - ({step}) = ({end}) + ___',
              options: [
                '({back})',
                '({step})',
                '({minusEnd})',
              ],
              ifRight: '¡Correcto! Restar {step} es sumar su opuesto, {back}.',
              ifWrong: 'Restar es deshacer: ¿qué flecha deshace ({step})?',
              solution: 'Restar ({step}) es sumar su opuesto: <b>({back})</b>.',
            },
            {
              arrows: 'back',
              prompt: '¿Por qué ({end}) - ({step}) es igual a ({end}) + ({back})?',
              options: [
                'Deshacer {size} a la derecha es ir {size} a la izquierda.',
                'En una operación siempre se cambian todos los signos.',
                'Restar y sumar siempre dan lo mismo.',
              ],
              ifRight: '¡Correcto! Restar es deshacer.',
              ifWrong: 'Piensa en las flechas: ¿qué hiciste para regresar?',
              solution: 'Sumar ({step}) va a la derecha. <b>Deshacerlo es ir a la izquierda</b>, y eso es sumar ({back}).',
            },
            {
              prompt: 'Ahora otra. ¿Cómo se escribe como suma?<br />({start}) - ({end})',
              options: [
                '({start}) + ({minusEnd})',
                '({start}) + ({end})',
                '({back}) + ({end})',
              ],
              ifRight: '¡Correcto! Se suma el opuesto de {end}.',
              ifWrong: 'El primer número no cambia: ahí estás parado. Cambia lo que restas.',
              solution: 'El primer número queda igual y se suma el opuesto de {end}: <b>({start}) + ({minusEnd})</b>.',
            },
            {
              prompt: 'Calcula:<br />({start}) + ({minusEnd})',
              options: [
                '{back}',
                '{step}',
                '{minusEnd}',
              ],
              notebook: [
                // Only what changes is marked: one color for the operation,
                // another for the sign. The number stays the same
                '({start}) <mark>-</mark> (<mark class="notebook__sign">+</mark>{total})',
                '= ({start}) <mark>+</mark> (<mark class="notebook__sign">-</mark>{total})',
                '= {back}',
              ],
              ifRight: '¡Correcto! Por eso ({start}) - ({end}) = {back}.',
              ifWrong: 'Signos distintos: se restan y va el signo del que está más lejos de 0.',
              solution: 'Signos distintos: se restan y va el (-). Da <b>{back}</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c013',
    number: 5,
    shortName: 'Resta en la recta (2)',
    objective:
      'Comprender el sentido de la sustracción en la recta numérica. Restar dos números convirtiendo la sustracción en una adición.',
    bookPage: 19,
    exercises: [
      {
        number: 8,
        page: 19,
        prompt:
          'Convierta las siguientes sustracciones en adiciones y calcule.',
        items: [
          '(+6) - (-3)',
          '(+4) - (-7)',
          '(+5) - (-2)',
          '(+3) - (-6)',
          '(-7) - (+2)',
          '(-2) - (-6)',
          '(-7) - (+3)',
          '(-1) - (-4)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+9',
          '+11',
          '+7',
          '+9',
          '-9',
          '+4',
          '-10',
          '+3',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(+6) - (-3)',
            steps: [
              'Restar es sumar el opuesto: (+6) + (+3).',
              'Entonces es <b>+9</b>.',
            ],
          },
          {
            given: '(+4) - (-7)',
            steps: [
              'Restar es sumar el opuesto: (+4) + (+7).',
              'Entonces es <b>+11</b>.',
            ],
          },
          {
            given: '(+5) - (-2)',
            steps: [
              'Restar es sumar el opuesto: (+5) + (+2).',
              'Entonces es <b>+7</b>.',
            ],
          },
          {
            given: '(+3) - (-6)',
            steps: [
              'Restar es sumar el opuesto: (+3) + (+6).',
              'Entonces es <b>+9</b>.',
            ],
          },
          {
            given: '(-7) - (+2)',
            steps: [
              'Restar es sumar el opuesto: (-7) + (-2).',
              'Entonces es <b>-9</b>.',
            ],
          },
          {
            given: '(-2) - (-6)',
            steps: [
              'Restar es sumar el opuesto: (-2) + (+6).',
              'Entonces es <b>+4</b>.',
            ],
          },
          {
            given: '(-7) - (+3)',
            steps: [
              'Restar es sumar el opuesto: (-7) + (-3).',
              'Entonces es <b>-10</b>.',
            ],
          },
          {
            given: '(-1) - (-4)',
            steps: [
              'Restar es sumar el opuesto: (-1) + (+4).',
              'Entonces es <b>+3</b>.',
            ],
          },
        ],
        skill: 'Restar números negativos',
        // Ejemplo 2.15: other numbers than the homework
        notebookExample: [
          '(+2) <mark>-</mark> (<mark class="notebook__sign">-</mark>3)',
          '= (+2) <mark>+</mark> (<mark class="notebook__sign">+</mark>3)',
          '= +5',
        ],
        // Source: Ejemplo 2.15
        workedExample: {
          text: 'En (+2) - (-3), la resta se cambia por suma y el -3 por su opuesto, +3. Queda (+2) + (+3) = <b>+5</b>.',
        },
        keyIdea:
          'El primer número no cambia. Cambian la resta por suma y el segundo número por su opuesto.',
        // ADR 0072
        practiceTemplate: {
          type: 'subtract',
          sameNumbers: true,
          cases: [
            {
              signs: ['+', '-'],
              prompt: 'Completa:<br />({first}) - ({second}) = ({first}) + ___',
              options: ['({opposite})', '({second})', '({otherFirst})'],
              ifRight: '¡Correcto! Se suma el opuesto de {second}.',
              ifWrong: 'Restar es deshacer: ¿qué número deshace ({second})?',
              solution: 'Se suma el opuesto de {second}: <b>({opposite})</b>.',
            },
            {
              signs: ['-', '-'],
              prompt: 'Escribe como suma:<br />({first}) - ({second})',
              options: [
                '({first}) + ({opposite})',
                '({otherFirst}) + ({opposite})',
                '({first}) + ({second})',
              ],
              ifRight: '¡Correcto! El primer número no cambia.',
              ifWrong: 'El primer número es donde estás parado. Cambia lo que restas.',
              solution: 'El primer número queda igual: <b>({first}) + ({opposite})</b>.',
            },
            {
              signs: ['-', '+'],
              prompt: 'Escribe como suma:<br />({first}) - ({second})',
              options: [
                '({first}) + ({opposite})',
                '({first}) + ({second})',
                '({otherFirst}) + ({second})',
              ],
              ifRight: '¡Correcto! El opuesto de {second} es {opposite}.',
              ifWrong: 'Restar es deshacer: ¿qué número deshace ({second})?',
              solution: 'Se suma el opuesto de {second}: <b>({first}) + ({opposite})</b>.',
            },
            {
              signs: ['-', '+'],
              compare: [
                ['+', '-'],
                ['-', '-'],
                ['-', '+'],
              ],
              compareTitle: 'Lo que cambiaste',
              prompt: '¿Qué cambió en las tres?',
              options: [
                'La resta pasa a suma y el segundo número a su opuesto.',
                'Cambian todos los signos.',
                'Todos los números se vuelven positivos.',
              ],
              ifRight: '¡Correcto! Esa es la regla para cualquier resta.',
              ifWrong: 'Mira cada cuadro: ¿qué está marcado con color?',
              solution: 'Siempre cambian dos cosas: <b>la resta pasa a suma y el segundo número a su opuesto</b>.',
            },
            {
              signs: ['-', '-'],
              swap: true,
              prompt: 'Calcula:<br />({first}) - ({second})',
              options: ['{result}', '{sum}', '{minusResult}'],
              ifRight: '¡Correcto! ({first}) + ({opposite}) = {result}.',
              ifWrong: 'Primero escríbela como suma.',
              solution: 'Es ({first}) + ({opposite}). Da <b>{result}</b>.',
            },
            {
              signs: ['-', '+'],
              swap: true,
              prompt: 'Calcula:<br />({first}) - ({second})',
              options: ['{result}', '{sum}', '{minusResult}'],
              ifRight: '¡Correcto! ({first}) + ({opposite}) = {result}.',
              ifWrong: 'Primero escríbela como suma.',
              solution: 'Es ({first}) + ({opposite}). Da <b>{result}</b>.',
            },
          ],
        },
      },
      {
        number: 9,
        page: 20,
        prompt:
          'Calcule.',
        items: [
          '(+6) - 0',
          '0 - (+8)',
          '0 - (+4)',
          '(-7) - 0',
          '0 - (-5)',
          '0 - (-10)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+6',
          '-8',
          '-4',
          '-7',
          '+5',
          '+10',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(+6) - 0',
            steps: [
              'Restar 0 no cambia el número.',
              'Entonces es <b>+6</b>.',
            ],
          },
          {
            given: '0 - (+8)',
            steps: [
              'Restar es sumar el opuesto: 0 + (-8).',
              'Entonces es <b>-8</b>.',
            ],
          },
          {
            given: '0 - (+4)',
            steps: [
              'Restar es sumar el opuesto: 0 + (-4).',
              'Entonces es <b>-4</b>.',
            ],
          },
          {
            given: '(-7) - 0',
            steps: [
              'Restar 0 no cambia el número.',
              'Entonces es <b>-7</b>.',
            ],
          },
          {
            given: '0 - (-5)',
            steps: [
              'Restar es sumar el opuesto: 0 + (+5).',
              'Entonces es <b>+5</b>.',
            ],
          },
          {
            given: '0 - (-10)',
            steps: [
              'Restar es sumar el opuesto: 0 + (+10).',
              'Entonces es <b>+10</b>.',
            ],
          },
        ],
        skill: 'Restar con el cero',
        // Ejemplo 2.16: other numbers than the homework
        notebookExample: [
          ['<b>Si el 0 va después:</b>', '(-3) - 0', '= -3'],
          ['<b>Si el 0 va primero:</b>', '0 - (+3)', '= 0 + (-3)', '= -3'],
        ],
        // Source: Ejemplo 2.16
        workedExample: {
          text: 'En (-3) - 0 no se quita nada: da <b>-3</b>. En 0 - (+3) se suma el opuesto: 0 + (-3) = <b>-3</b>.',
        },
        keyIdea:
          'Restar 0 no cambia el número. Restarle un número al 0 da su opuesto.',
        // ADR 0072
        practiceTemplate: {
          type: 'subtract',
          sameNumbers: true,
          cases: [
            {
              signs: ['+', '0'],
              prompt: 'Calcula:<br />({first}) - 0',
              options: ['{first}', '0', '{otherFirst}'],
              ifRight: '¡Correcto! No quitaste nada.',
              ifWrong: 'Restar 0 es no quitar nada.',
              solution: 'Restar 0 no cambia el número: <b>{first}</b>.',
            },
            {
              signs: ['0', '+'],
              prompt: 'Escribe como suma:<br />0 - ({second})',
              options: ['0 + ({opposite})', '0 + ({second})', '({second}) + 0'],
              ifRight: '¡Correcto! Se suma el opuesto de {second}.',
              ifWrong: 'El 0 se queda primero. Cambia lo que restas.',
              solution: 'Se suma el opuesto de {second}: <b>0 + ({opposite})</b>.',
            },
            {
              signs: ['0', '+'],
              prompt: 'Calcula:<br />0 + ({opposite})',
              options: ['{result}', '{second}', '0'],
              ifRight: '¡Correcto! Entonces 0 - ({second}) = {result}.',
              ifWrong: 'Sumar 0 no cambia al otro número.',
              solution: 'Sumar 0 no cambia el número: <b>{result}</b>.',
            },
            {
              signs: ['0', '-'],
              swap: true,
              prompt: 'Calcula:<br />0 - ({second})',
              options: ['{result}', '{second}', '0'],
              ifRight: '¡Correcto! 0 + ({opposite}) = {result}.',
              ifWrong: 'Primero escríbela como suma.',
              solution: 'Es 0 + ({opposite}). Da <b>{result}</b>.',
            },
            {
              signs: ['+', '0'],
              compare: [['+', '0']],
              compareTitle: 'Lo que calculaste',
              prompt: '¿Qué pasa al restar 0?',
              options: [
                'El número queda igual.',
                'Da su opuesto.',
                'Da 0.',
              ],
              ifRight: '¡Correcto! No se quita nada.',
              ifWrong: 'Compara el número de antes con el resultado.',
              solution: 'Al restar 0, <b>el número queda igual</b>.',
            },
            {
              signs: ['0', '+'],
              compare: [['0', '+']],
              compareTitle: 'Lo que calculaste',
              prompt: '¿Qué pasa al restar un número al 0?',
              options: [
                'Da su opuesto.',
                'El número queda igual.',
                'Siempre da un número negativo.',
              ],
              ifRight: '¡Correcto! Por eso el orden importa.',
              ifWrong: 'Compara el número que restas con el resultado. Recuerda también cuando restaste un negativo.',
              solution: 'Restarle un número al 0 <b>da su opuesto</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c014',
    number: 6,
    shortName: 'PO solo con sumas',
    objective:
      'Convertir un PO con adiciones y sustracciones en un PO solo con adición y calcularlo.',
    bookPage: 20,
    exercises: [
      {
        number: 10,
        page: 21,
        prompt:
          'Convierta en adición y escriba los términos de los siguientes PO.',
        items: [
          '(-2) + (+7) - (-5)',
          '(-5) - (-1) - (+2)',
          '(-6) + (+4) - (+5) - (-3)',
          '(+7) - (-8) - (+4) - (+3)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '-2, +7, +5',
          '-5, +1, -2',
          '-6, +4, -5, +3',
          '+7, +8, -4, -3',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(-2) + (+7) - (-5)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-2) + (+7) + (+5).',
              'Los términos son <b>-2, +7 y +5</b>.',
            ],
          },
          {
            given: '(-5) - (-1) - (+2)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-5) + (+1) + (-2).',
              'Los términos son <b>-5, +1 y -2</b>.',
            ],
          },
          {
            given: '(-6) + (+4) - (+5) - (-3)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-6) + (+4) + (-5) + (+3).',
              'Los términos son <b>-6, +4, -5 y +3</b>.',
            ],
          },
          {
            given: '(+7) - (-8) - (+4) - (+3)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (+7) + (+8) + (-4) + (-3).',
              'Los términos son <b>+7, +8, -4 y -3</b>.',
            ],
          },
        ],
        skill: 'Encontrar los términos',
        // Source: Ejemplo 2.17
        workedExample: {
          text: 'En (+3) - (+5) + (-8) - (-9), se cambia cada resta por suma del opuesto: (+3) + (-5) + (-8) + (+9). Los términos son <b>+3, -5, -8 y +9</b>.',
        },
        keyIdea:
          'Cuando todo es suma, cada número es un término.',
        // Ejemplo 2.17: other numbers than the homework
        notebookExample: [
          '(+4) <mark>-</mark> (<mark class="notebook__sign">+</mark>6) <mark>-</mark> (<mark class="notebook__sign">-</mark>2)',
          '= (+4) <mark>+</mark> (<mark class="notebook__sign">-</mark>6) <mark>+</mark> (<mark class="notebook__sign">+</mark>2)',
          'Términos: +4, -6, +2',
        ],
        // ADR 0073
        practiceTemplate: {
          type: 'flip',
          sameNumbers: true,
          cases: [
            {
              step: 'flip',
              signs: ['+', '-', '+'],
              operations: ['+', '-'],
              mustBeRight: true,
              prompt: 'En este PO, ¿qué hay que cambiar para que sea solo suma?<br />{operation}',
              hint: 'Restar es sumar el opuesto. Toca abajo lo que cambia.',
              ifRight: '¡Correcto! Cambiaste la resta y el signo del número que sigue.',
              solution: '{operation} se escribe como suma: <b>{addition}</b>.',
            },
            {
              step: 'terms',
              signs: ['+', '-', '+'],
              operations: ['+', '-'],
              prompt: 'Ya todo es suma:<br />{addition}<br />¿Cuáles son los términos?',
              ifRight: '¡Correcto! Cada término lleva su signo.',
              ifWrong: 'Mira la suma: cada número se escribe con el signo que tiene ahí.',
              solution: 'Los términos de {addition} son <b>{terms}</b>.',
            },
            {
              step: 'flip',
              signs: ['+', '+', '-'],
              operations: ['-', '-'],
              prompt: 'Ahora con dos restas. ¿Qué hay que cambiar?<br />{operation}',
              hint: 'Toca abajo lo que cambia.',
              ifRight: '¡Correcto! Dos cambios en cada resta.',
              solution: '{operation} se escribe como suma: <b>{addition}</b>.',
            },
            {
              step: 'terms',
              signs: ['-', '+', '-'],
              operations: ['-', '+'],
              prompt: '¿Cuáles son los términos?<br />{operation}',
              hint: 'Primero piénsalo como suma.',
              ifRight: '¡Correcto! Lo pensaste como suma: {addition}.',
              ifWrong: 'Primero cambia la resta por suma del opuesto. Después mira los signos.',
              solution: 'Como suma es {addition}. Los términos son <b>{terms}</b>.',
            },
          ],
        },
      },
      {
        number: 11,
        page: 21,
        prompt:
          'Convierta a un PO solo con adición y calcule.',
        items: [
          '(-2) + (+7) - (-5)',
          '(-5) - (-1) - (+2)',
          '(-6) + (+4) - (+7) - (-3)',
          '(+7) - (-8) - (+4) + (+3)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+10',
          '-6',
          '-6',
          '+14',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(-2) + (+7) - (-5)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-2) + (+7) + (+5).',
              'Positivos: (+7) + (+5) = +12.',
              'Negativos: -2.',
              '(+12) + (-2) = <b>+10</b>.',
            ],
          },
          {
            given: '(-5) - (-1) - (+2)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-5) + (+1) + (-2).',
              'Positivos: +1.',
              'Negativos: (-5) + (-2) = -7.',
              '(+1) + (-7) = <b>-6</b>.',
            ],
          },
          {
            given: '(-6) + (+4) - (+7) - (-3)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (-6) + (+4) + (-7) + (+3).',
              'Positivos: (+4) + (+3) = +7.',
              'Negativos: (-6) + (-7) = -13.',
              '(+7) + (-13) = <b>-6</b>.',
            ],
          },
          {
            given: '(+7) - (-8) - (+4) + (+3)',
            steps: [
              'Cada resta se cambia por la suma del opuesto: (+7) + (+8) + (-4) + (+3).',
              'Positivos: (+7) + (+8) + (+3) = +18.',
              'Negativos: -4.',
              '(+18) + (-4) = <b>+14</b>.',
            ],
          },
        ],
        skill: 'Calcular sumas y restas',
        // Source: Ejemplo 2.18
        workedExample: {
          text: '(+3) - (+5) + (-8) - (-9) se convierte en (+3) + (-5) + (-8) + (+9). Los positivos suman +12 y los negativos -13. Da <b>-1</b>.',
        },
        keyIdea:
          'Tres pasos: cambia las restas, junta cada signo y suma las dos cajas.',
        // Ejemplo 2.18: other numbers than the homework
        notebookExample: [
          '(+3) <mark>-</mark> (<mark class="notebook__sign">+</mark>5) + (-8) <mark>-</mark> (<mark class="notebook__sign">-</mark>9)',
          '= (+3) <mark>+</mark> (<mark class="notebook__sign">-</mark>5) + (-8) <mark>+</mark> (<mark class="notebook__sign">+</mark>9)',
          '= [(+3) + (+9)] + [(-5) + (-8)]',
          '= (+12) + (-13)',
          '= -1',
        ],
        // ADR 0074
        practiceTemplate: {
          type: 'convert',
          sameNumbers: true,
          cases: [
            {
              step: 'flip',
              signs: ['-', '+', '-'],
              operations: ['+', '-'],
              prompt: 'Paso 1: cambia las restas.<br />{operation}',
              hint: 'Restar es sumar el opuesto. Toca abajo lo que cambia.',
              ifRight: '¡Correcto! Ya todo es suma.',
              solution: '{operation} se escribe como suma: <b>{addition}</b>.',
            },
            {
              step: 'move',
              signs: ['-', '+', '-'],
              operations: ['+', '-'],
              prompt: 'Paso 2: junta cada signo. Pasa los números a su caja.<br />Antes era {given}',
              hint: 'Arrastra el número, o tócalo y después toca la caja.',
              ifRight: '¡Correcto! Cada signo tiene su caja.',
              solution: 'Caja +: <b>{positives}</b>. Caja -: <b>{negatives}</b>.',
            },
            {
              step: 'sums',
              signs: ['-', '+', '-'],
              operations: ['+', '-'],
              prompt: 'Paso 3: suma cada caja y después las dos.<br />Antes era {given}',
              ifRight: '¡Correcto! {last} = {result}.',
              solution: 'Caja +: {positive}. Caja -: {negative}. Al final, {last} = <b>{result}</b>.',
            },
            {
              step: 'flip',
              signs: ['+', '+', '-', '-'],
              operations: ['-', '+', '-'],
              prompt: 'Ahora con cuatro números. Cambia las restas.<br />{operation}',
              ifRight: '¡Correcto! Ya todo es suma.',
              solution: '{operation} se escribe como suma: <b>{addition}</b>.',
            },
            {
              step: 'all',
              signs: ['+', '+', '-', '-'],
              operations: ['-', '+', '-'],
              prompt: 'Junta y suma.<br />Antes era {given}',
              ifRight: '¡Correcto! {last} = {result}.',
              solution: 'Caja +: {positive}. Caja -: {negative}. Al final, {last} = <b>{result}</b>.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c015',
    number: 7,
    shortName: 'Quitar paréntesis',
    objective:
      'Eliminar los paréntesis en adición y sustracción combinadas y calcularlo.',
    bookPage: 21,
    exercises: [
      {
        number: 12,
        page: 22,
        prompt:
          'Calcule.',
        items: [
          '(+6) + (+4)',
          '(+8) - (+3)',
          '(+5) - (+9)',
          '(+6) + (+3) + (-7)',
          '(+3) + (+4) - (-3)',
          '(-4) + (-8) + (+6)',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+10',
          '+5',
          '-4',
          '+2',
          '+10',
          '-6',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '(+6) + (+4)',
            steps: [
              'Sin paréntesis: 6 + 4.',
              'Entonces es <b>+10</b>.',
            ],
          },
          {
            given: '(+8) - (+3)',
            steps: [
              'Sin paréntesis: 8 - 3.',
              'Entonces es <b>+5</b>.',
            ],
          },
          {
            given: '(+5) - (+9)',
            steps: [
              'Sin paréntesis: 5 - 9.',
              'Entonces es <b>-4</b>.',
            ],
          },
          {
            given: '(+6) + (+3) + (-7)',
            steps: [
              'Sin paréntesis: 6 + 3 - 7.',
              'Entonces es <b>+2</b>.',
            ],
          },
          {
            given: '(+3) + (+4) - (-3)',
            steps: [
              'Sin paréntesis: 3 + 4 + 3.',
              'Entonces es <b>+10</b>.',
            ],
          },
          {
            given: '(-4) + (-8) + (+6)',
            steps: [
              'Sin paréntesis: -4 - 8 + 6.',
              'Entonces es <b>-6</b>.',
            ],
          },
        ],
        skill: 'Quitar paréntesis',
        // Source: Ejemplo 2.19
        workedExample: {
          text: '(+3) - (+5) se escribe sin paréntesis como 3 - 5. Da <b>-2</b>.',
        },
        keyIdea:
          'Si antes del paréntesis hay un (+), el número queda igual. Si hay un (-), cambia de signo.',
        // Other numbers than the homework
        notebookExample: [
          ['<b>Con dos números:</b>', '(+2) - (+7)', '= 2 - 7', '= -5'],
          ['<b>Con tres números:</b>', '(-5) + (+9) - (-2)', '= -5 + 9 + 2', '= 4 + 2', '= +6'],
        ],
        // ADR 0075
        practiceTemplate: {
          type: 'unparen',
          sameNumbers: true,
          cases: [
            {
              step: 'flip',
              signs: ['+', '+'],
              operations: ['-'],
              prompt: '¿Cómo se escribe esta resta como una suma?<br />{operation}',
              hint: 'Restar es sumar el opuesto. Toca abajo lo que cambia.',
              ifRight: '¡Correcto! Ya es una suma.',
              solution: '{operation} se escribe como suma: <b>{addition}</b>.',
              mustBeRight: true,
            },
            {
              step: 'remove',
              signs: ['+', '+'],
              operations: ['-'],
              prompt: '¿Cómo se escribe esta suma sin paréntesis?<br />{addition}',
              ifRight: '¡Correcto! Se escribe más corto.',
              ifWrong: 'Cada número se queda con el signo que tiene en la suma.',
              solution: '{addition} se escribe <b>{short}</b>.',
              mustBeRight: true,
            },
            {
              step: 'result',
              signs: ['+', '+'],
              operations: ['-'],
              prompt: '¿Cuál es el resultado de esta operación?<br />{short}',
              ifRight: '¡Correcto! Entonces {given} = {result}.',
              ifWrong: 'Piensa en la recta: avanza con + y regresa con -.',
              solution: '{short} = <b>{result}</b>.',
            },
            {
              step: 'remove',
              signs: ['-', '-'],
              operations: ['-'],
              prompt: '¿Cómo se escribe esta resta sin paréntesis?<br />{given}',
              hint: 'Signos iguales dan +. Signos distintos dan -.',
              ifRight: '¡Correcto! - (-) se escribe +.',
              ifWrong: 'Mira el signo de afuera y el de adentro: ¿son iguales o distintos?',
              solution: '{given} se escribe <b>{short}</b>.',
              mustBeRight: true,
            },
            {
              step: 'remove',
              signs: ['-', '+', '-'],
              operations: ['+', '-'],
              prompt: 'Ahora hay tres números. ¿Cómo se escribe sin paréntesis?<br />{given}',
              hint: 'El primer número conserva su signo.',
              ifRight: '¡Correcto! Ya no hay paréntesis.',
              ifWrong: 'Mira el signo de afuera y el de adentro: ¿son iguales o distintos?',
              solution: '{given} se escribe <b>{short}</b>.',
              mustBeRight: true,
            },
            {
              step: 'result',
              signs: ['-', '+', '-'],
              operations: ['+', '-'],
              prompt: 'Calcula de izquierda a derecha. ¿Cuál es el resultado?<br />{short}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: 'Junta primero los dos primeros números.',
              solution: '{short} = <b>{result}</b>.',
            },
            {
              step: 'result',
              signs: ['+', '-', '+'],
              operations: ['-', '+'],
              prompt: 'Ahora tú: en tu cuaderno, quita los paréntesis y calcula. ¿Cuánto da?<br />{given}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: 'Primero quita los paréntesis. Después calcula de izquierda a derecha.',
              solution: 'Es {short}. Da <b>{result}</b>.',
            },
          ],
        },
      },
      {
        number: 13,
        page: 22,
        prompt:
          'Calcule.',
        items: [
          '-6 + 3',
          '-2 + 5',
          '-8 + 4',
          '-1 + 7',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '-3',
          '+3',
          '-4',
          '+6',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '-6 + 3',
            steps: [
              '-6 + 3 significa (-6) + (+3).',
              'Tienen distinto signo. -6 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 6 - 3 = 3.',
              'Entonces es <b>-3</b>.',
            ],
          },
          {
            given: '-2 + 5',
            steps: [
              '-2 + 5 significa (-2) + (+5).',
              'Tienen distinto signo. +5 tiene mayor valor absoluto, así que va el (+).',
              'Se restan los valores absolutos: 5 - 2 = 3.',
              'Entonces es <b>+3</b>.',
            ],
          },
          {
            given: '-8 + 4',
            steps: [
              '-8 + 4 significa (-8) + (+4).',
              'Tienen distinto signo. -8 tiene mayor valor absoluto, así que va el (-).',
              'Se restan los valores absolutos: 8 - 4 = 4.',
              'Entonces es <b>-4</b>.',
            ],
          },
          {
            given: '-1 + 7',
            steps: [
              '-1 + 7 significa (-1) + (+7).',
              'Tienen distinto signo. +7 tiene mayor valor absoluto, así que va el (+).',
              'Se restan los valores absolutos: 7 - 1 = 6.',
              'Entonces es <b>+6</b>.',
            ],
          },
        ],
        skill: 'Sumar sin paréntesis',
        // Source: Ejemplo 2.20
        workedExample: {
          text: '-5 + 2 significa (-5) + (+2). Tienen distinto signo: se resta 5 - 2 y va el (-). Da <b>-3</b>.',
        },
        keyIdea:
          'El signo que está antes de cada número es de ese número.',
        // Other numbers than the homework
        notebookExample: [
          ['<b>Si no pasas el 0:</b>', '-5 + 2', '= -3'],
          ['<b>Si pasas el 0:</b>', '-4 + 6', '= +2'],
        ],
        // ADR 0076
        practiceTemplate: {
          type: 'crossing',
          cases: [
            {
              step: 'end',
              numbers: [-5, 2],
              prompt: '¿En qué número termina la segunda flecha?<br />{operation}',
              hint: 'La primera flecha es {first}. La segunda avanza {second}.',
              ifRight: '¡Correcto! {operation} = {result}.',
              ifWrong: 'Mira la punta de la segunda flecha.',
              solution: 'La segunda flecha termina en <b>{result}</b>.',
              mustBeRight: true,
            },
            {
              step: 'arrow',
              numbers: [-4, 1],
              prompt: 'Dibuja la flecha de {second}. ¿A dónde llegas?<br />{operation}',
              ifRight: '¡Correcto! Llegas a {result}: avanzaste, pero no pasaste el 0.',
              ifWrong: 'Con + se avanza a la derecha. Cuenta los pasos.',
              solution: 'Desde {first}, avanzas {second} y llegas a <b>{result}</b>.',
              mustBeRight: true,
            },
            {
              step: 'arrow',
              numbers: [-4, 6],
              prompt: 'Dibuja la flecha de {second}. ¿A dónde llegas?<br />{operation}',
              ifRight: '¡Correcto! Llegas a {result}: esta vez sí pasaste el 0.',
              ifWrong: 'Con + se avanza a la derecha. Cuenta los pasos.',
              solution: 'Desde {first}, avanzas {second} y llegas a <b>{result}</b>.',
            },
            {
              step: 'choose',
              numbers: [-7, 3],
              prompt: 'Sin la recta: ¿el resultado es positivo o negativo? ¿Por qué?<br />{operation}',
              options: [
                'Negativo: 3 pasos no alcanzan para pasar el 0.',
                'Positivo: al avanzar siempre se pasa el 0.',
                'Positivo: el último número es positivo.',
              ],
              ifRight: '¡Correcto! Te faltan pasos para llegar al 0.',
              ifWrong: 'Empiezas en -7. ¿Cuántos pasos hay hasta el 0?',
              solution: 'Es <b>negativo</b>: de -7 al 0 hay 7 pasos y solo avanzas 3.',
              mustBeRight: true,
            },
            {
              step: 'result',
              numbers: [-7, 3],
              prompt: '¿Cuál es el resultado?<br />{operation}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: '¿Cuántos pasos te faltaron para llegar al 0?',
              solution: 'De 7 pasos avanzas 3 y faltan 4: <b>{result}</b>.',
            },
            {
              step: 'result',
              numbers: [-3, 8],
              prompt: 'Ahora tú: calcula en tu cuaderno. ¿Cuánto da?<br />{operation}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: 'Primero piensa: ¿los pasos alcanzan para pasar el 0?',
              solution: 'Con 3 pasos llegas al 0 y sobran 5: <b>{result}</b>.',
            },
          ],
        },
      },
      {
        number: 14,
        page: 22,
        prompt:
          'Calcule.',
        items: [
          '-3 - 4',
          '-6 - 3',
          '-2 - 6',
          '-7 - 3',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '-7',
          '-9',
          '-8',
          '-10',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: '-3 - 4',
            steps: [
              '-3 - 4 significa (-3) + (-4).',
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 3 + 4 = 7.',
              'Entonces es <b>-7</b>.',
            ],
          },
          {
            given: '-6 - 3',
            steps: [
              '-6 - 3 significa (-6) + (-3).',
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 6 + 3 = 9.',
              'Entonces es <b>-9</b>.',
            ],
          },
          {
            given: '-2 - 6',
            steps: [
              '-2 - 6 significa (-2) + (-6).',
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 2 + 6 = 8.',
              'Entonces es <b>-8</b>.',
            ],
          },
          {
            given: '-7 - 3',
            steps: [
              '-7 - 3 significa (-7) + (-3).',
              'Tienen el mismo signo, así que se deja el (-).',
              'Se suman los valores absolutos: 7 + 3 = 10.',
              'Entonces es <b>-10</b>.',
            ],
          },
        ],
        skill: 'Sumar dos negativos sin paréntesis',
        // Source: like Ejemplo 2.21, which is also item c)
        workedExample: {
          text: '-4 - 5 significa (-4) + (-5). Los dos son negativos: se suman y se deja el (-). Da <b>-9</b>.',
        },
        keyIdea:
          'Si empiezas en un negativo y retrocedes, te alejas más del 0.',
        // Other numbers than the homework
        notebookExample: [
          ['<b>Retrocedes:</b>', '-5 - 2', '= -7'],
          ['<b>Avanzas:</b>', '-5 + 2', '= -3'],
        ],
        // ADR 0077
        practiceTemplate: {
          type: 'crossing',
          cases: [
            {
              step: 'end',
              numbers: [-2, -3],
              prompt: '¿En qué número termina la segunda flecha?<br />{operation}',
              hint: 'La primera flecha es {first}. La segunda retrocede: {second}.',
              ifRight: '¡Correcto! {operation} = {result}.',
              ifWrong: 'Mira la punta de la segunda flecha.',
              solution: 'La segunda flecha termina en <b>{result}</b>.',
              mustBeRight: true,
            },
            {
              step: 'arrow',
              numbers: [-4, -2],
              prompt: 'Dibuja la flecha de {second}. ¿A dónde llegas?<br />{operation}',
              ifRight: '¡Correcto! Llegas a {result}: te alejaste más del 0.',
              ifWrong: 'Con - se retrocede a la izquierda. Cuenta los pasos.',
              solution: 'Desde {first}, retrocedes 2 pasos y llegas a <b>{result}</b>.',
              mustBeRight: true,
            },
            {
              step: 'choose',
              numbers: [-8, -5],
              prompt: 'Sin la recta: ¿el resultado es positivo o negativo? ¿Por qué?<br />{operation}',
              options: [
                'Negativo: empiezas en un negativo y retrocedes todavía más.',
                'Positivo: menos con menos da más.',
                'Positivo: 8 es mayor que 5.',
              ],
              ifRight: '¡Correcto! Nunca te acercas al 0.',
              ifWrong: 'Empiezas en -8. ¿Hacia dónde caminas?',
              solution: 'Es <b>negativo</b>: empiezas en -8 y retrocedes 5 pasos más.',
              mustBeRight: true,
            },
            {
              step: 'result',
              numbers: [-8, -5],
              prompt: '¿Cuál es el resultado?<br />{operation}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: '¿A cuántos pasos del 0 terminas?',
              solution: 'Son 8 pasos y 5 más, a la izquierda del 0: <b>{result}</b>.',
            },
            {
              step: 'result',
              numbers: [-8, 5],
              prompt: 'Mira bien el signo. ¿Cuánto da?<br />{operation}',
              ifRight: '¡Correcto! Esta vez avanzaste hacia el 0: da {result}.',
              ifWrong: 'Ahora hay un +. ¿Hacia dónde caminas?',
              solution: 'De -8 avanzas 5 pasos: <b>{result}</b>.',
            },
            {
              step: 'result',
              numbers: [-4, -8],
              prompt: 'Ahora tú: calcula en tu cuaderno. ¿Cuánto da?<br />{operation}',
              ifRight: '¡Correcto! Da {result}.',
              ifWrong: 'Primero piensa: ¿avanzas o retrocedes?',
              solution: 'Son 4 pasos y 8 más, a la izquierda del 0: <b>{result}</b>.',
            },
          ],
        },
      },
    ],
  },
];
