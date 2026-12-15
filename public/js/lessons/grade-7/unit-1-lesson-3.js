// Unit 1, Lesson 3: multiplication and division. Answer keys come from the
// teacher guide; only class 1 has practice yet. Which class has each
// exercise follows the "Hasta aquí Clase" marks of the guide.

export const CLASSES = [
  {
    id: 'g7-c016',
    number: 1,
    shortName: 'Sentido de multiplicar',
    objective:
      'Interpretar el sentido de la multiplicación de dos números en términos de la velocidad, el tiempo y la posición.',
    bookPage: 23,
    exercises: [],
    // No notebook exercises in the book: only this practice (ADR 0080)
    introPractice: {
      number: 0,
      keyIdea:
        'Multiplicar es repetir la misma flecha: una por cada minuto. El Este es +, el Oeste es -.',
      practiceTemplate: {
        type: 'repeat',
        cases: [
          {
            step: 'where',
            numbers: [2, 3],
            mustBeRight: true,
            prompt: 'María camina 2 metros al Este cada minuto.',
            ask: '¿Dónde está después de 3 minutos?',
            ifRight: '¡Correcto! Tres flechas de +2 llegan a +6.',
            solution:
              'Cada flecha es un minuto. Las tres terminan en <b>+6</b>.',
          },
          {
            step: 'choose',
            numbers: [2, 3],
            prompt: '¿Qué multiplicación cuenta lo que hizo María?',
            hint: 'Mira cuánto mide cada flecha y cuántas son.',
            options: [
              '(+2) × (+3) = +6',
              '(+3) × (+3) = +9',
              '(+2) × (+2) = +4',
            ],
            ifRight: '¡Correcto! Es +2, repetido 3 veces.',
            solution: 'Cada flecha es +2 y son 3: <b>(+2) × (+3) = +6</b>.',
          },
          {
            step: 'where',
            numbers: [-2, 3],
            mustBeRight: true,
            prompt: 'José camina 2 metros al Oeste cada minuto.',
            ask: '¿Dónde está después de 3 minutos?',
            ifRight: '¡Correcto! Tres flechas de -2 llegan a -6.',
            solution:
              'Al Oeste cada flecha es -2. Las tres terminan en <b>-6</b>.',
          },
          {
            step: 'product',
            numbers: [-2, 2],
            prompt: '¿Cuánto es (-2) × (+2)?',
            hint: 'Piensa en José: ¿cuántas flechas y hacia dónde?',
            ifRight: '¡Correcto! Dos flechas de -2 llegan a -4.',
            solution: 'Es -2 repetido 2 veces: (-2) + (-2) = <b>-4</b>.',
          },
          {
            step: 'where',
            numbers: [2, -3],
            mustBeRight: true,
            prompt:
              'María caminó 2 metros al Este cada minuto, durante 3 minutos. Ahora está en 0.',
            ask: '¿Dónde estaba hace 3 minutos?',
            ifRight: '¡Correcto! Hace 3 minutos estaba en -6.',
            solution:
              'Empezó en <b>-6</b>, caminó 3 minutos al Este y ahora está en 0.',
          },
          {
            step: 'choose',
            numbers: [2, -3],
            prompt:
              '"Hace 3 minutos" se escribe -3. ¿Qué multiplicación cuenta dónde estaba María?',
            options: [
              '(+2) × (-3) = -6',
              '(+2) × (+3) = +6',
              '(-3) × (-3) = -6',
            ],
            ifRight: '¡Correcto! Al Este es +2 y antes es -3.',
            solution: 'Velocidad +2, tiempo -3: <b>(+2) × (-3) = -6</b>.',
          },
          {
            step: 'product',
            numbers: [2, -2],
            prompt: '¿Cuánto es (+2) × (-2)?',
            hint: '+2 es la velocidad. -2 es "hace 2 minutos".',
            ifRight: '¡Correcto! 2 metros por minuto, 2 minutos antes: -4.',
            solution:
              'Camina al Este y ahora está en 0: hace 2 minutos estaba en <b>-4</b>.',
          },
        ],
      },
    },
  },
  {
    id: 'g7-c017',
    number: 2,
    shortName: 'Multiplicar con signos',
    objective: 'Multiplicar dos números según el signo.',
    bookPage: 24,
    exercises: [
      {
        number: 1,
        skill: 'Multiplicar con igual signo',
        page: 25,
        // The line, the law, then the numbers: only same signs (ADR 0081)
        practiceTemplate: {
          type: 'signs',
          cases: [
            {
              walk: 'east',
              when: 'after',
              prompt: 'María camina al Este cada minuto.',
              ask: '¿Dónde estará después?',
              options: ['En el Oeste (-)', 'En el Este (+)'],
              ifRight: '¡Correcto! Va al Este: después estará en el Este.',
              solution: 'Camina al Este y avanza: queda en el <b>Este (+)</b>.',
            },
            {
              walk: 'west',
              when: 'before',
              mustBeRight: true,
              prompt: 'José camina al Oeste cada minuto.',
              ask: '¿Dónde estaba antes?',
              hint: 'Mira la flecha: ¿de qué lado viene?',
              options: ['En el Oeste (-)', 'En el Este (+)'],
              ifRight: '¡Correcto! Venía del Este.',
              solution:
                'La flecha viene del Este: antes estaba en el <b>Este (+)</b>.',
            },
            {
              prompt:
                'María va al Este (+). Después (+) estará en el Este (+).',
              ask: '¿Qué ley explica esto?',
              options: [
                '(+) × (+) = (+)',
                '(+) × (+) = (-)',
                '(-) × (-) = (+)',
              ],
              ifRight: '¡Correcto! Este por después da Este.',
              optionWords: [
                ['Este', 'después', 'Este'],
                ['Este', 'después', 'Oeste'],
                ['Oeste', 'antes', 'Este'],
              ],
              solution:
                'Este (+) por después (+) da Este (+): <b>(+) × (+) = (+)</b>.',
            },
            {
              mustBeRight: true,
              prompt: 'José va al Oeste (-). Antes (-) estaba en el Este (+).',
              ask: '¿Qué ley explica esto?',
              options: [
                '(-) × (-) = (+)',
                '(-) × (-) = (-)',
                '(+) × (+) = (+)',
              ],
              ifRight: '¡Correcto! Oeste por antes da Este.',
              optionWords: [
                ['Oeste', 'antes', 'Este'],
                ['Oeste', 'antes', 'Oeste'],
                ['Este', 'después', 'Este'],
              ],
              solution:
                'Oeste (-) por antes (-) da Este (+): <b>(-) × (-) = (+)</b>.',
            },
            {
              prompt: 'Completa la ley.',
              illustration: {
                name: 'sign-law',
                signs: ['-', '-', '?'],
                words: ['Oeste', 'antes', '?'],
              },
              solutionIllustration: {
                name: 'sign-law',
                signs: ['-', '-', '+'],
                words: ['Oeste', 'antes', 'Este'],
              },
              options: ['(+)', '(-)'],
              optionWords: [['Este'], ['Oeste']],
              ifRight: '¡Correcto! Igual signo da positivo.',
              solution:
                'Como José: Oeste por antes da Este. <b>(-) × (-) = (+)</b>.',
            },
            {
              numbers: [-4, -3],
              prompt: '¿Cuánto es (-4) × (-3)?',
              hint: 'Ley: (-) × (-) = (+). Tamaño: 4 × 3.',
              ifRight: '¡Correcto! Igual signo: positivo.',
              solution:
                'Signo: (-) × (-) = (+). Tamaño: 4 × 3 = 12. Es <b>+12</b>.',
            },
            {
              numbers: [-5, -3],
              prompt: '¿Cuánto es (-5) × (-3)?',
              ifRight: '¡Correcto!',
              solution:
                'Signo: (-) × (-) = (+). Tamaño: 5 × 3 = 15. Es <b>+15</b>.',
            },
            {
              numbers: [6, 3],
              prompt: '¿Cuánto es (+6) × (+3)?',
              ifRight: '¡Correcto!',
              solution:
                'Signo: (+) × (+) = (+). Tamaño: 6 × 3 = 18. Es <b>+18</b>.',
            },
            {
              numbers: [-8, -4],
              prompt: '¿Cuánto es (-8) × (-4)?',
              ifRight: '¡Correcto!',
              solution:
                'Signo: (-) × (-) = (+). Tamaño: 8 × 4 = 32. Es <b>+32</b>.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: [
          '(+4) × (+2)',
          '(-5) × (-3)',
          '(+6) × (+2)',
          '(-4) × (-3)',
          '(+2) × (+5)',
          '(-6) × (-3)',
          '(+7) × (+3)',
          '(-8) × (-4)',
        ],
        answers: ['+8', '+15', '+12', '+12', '+10', '+18', '+21', '+32'],
      },
      {
        number: 2,
        skill: 'Multiplicar con distinto signo',
        page: 25,
        // Same story as exercise 1, now the mixed cases (ADR 0082). The last
        // product has the same signs on purpose: look at the signs, not at the
        // exercise
        practiceTemplate: {
          type: 'signs',
          cases: [
            {
              walk: 'east',
              when: 'before',
              mustBeRight: true,
              prompt: 'María camina al Este cada minuto.',
              ask: '¿Dónde estaba antes?',
              hint: 'Mira la flecha: ¿de qué lado viene?',
              options: ['En el Oeste (-)', 'En el Este (+)'],
              ifRight: '¡Correcto! Venía del Oeste.',
              solution:
                'La flecha viene del Oeste: antes estaba en el <b>Oeste (-)</b>.',
            },
            {
              walk: 'west',
              when: 'after',
              prompt: 'José camina al Oeste cada minuto.',
              ask: '¿Dónde estará después?',
              options: ['En el Oeste (-)', 'En el Este (+)'],
              ifRight: '¡Correcto! Va al Oeste: después estará en el Oeste.',
              solution:
                'Camina al Oeste y avanza: queda en el <b>Oeste (-)</b>.',
            },
            {
              mustBeRight: true,
              prompt: 'María va al Este (+). Antes (-) estaba en el Oeste (-).',
              ask: '¿Qué ley explica esto?',
              options: [
                '(+) × (-) = (-)',
                '(+) × (-) = (+)',
                '(-) × (-) = (+)',
              ],
              ifRight: '¡Correcto! Este por antes da Oeste.',
              optionWords: [
                ['Este', 'antes', 'Oeste'],
                ['Este', 'antes', 'Este'],
                ['Oeste', 'antes', 'Este'],
              ],
              solution:
                'Este (+) por antes (-) da Oeste (-): <b>(+) × (-) = (-)</b>.',
            },
            {
              prompt: 'Completa la ley.',
              illustration: {
                name: 'sign-law',
                signs: ['-', '+', '?'],
                words: ['Oeste', 'después', '?'],
              },
              solutionIllustration: {
                name: 'sign-law',
                signs: ['-', '+', '-'],
                words: ['Oeste', 'después', 'Oeste'],
              },
              options: ['(-)', '(+)'],
              optionWords: [['Oeste'], ['Este']],
              ifRight: '¡Correcto! Distinto signo da negativo.',
              solution:
                'Como José: Oeste por después da Oeste. <b>(-) × (+) = (-)</b>.',
            },
            {
              numbers: [4, -3],
              prompt: '¿Cuánto es (+4) × (-3)?',
              hint: 'Ley: (+) × (-) = (-). Tamaño: 4 × 3.',
              ifRight: '¡Correcto! Distinto signo: negativo.',
              solution:
                'Signo: (+) × (-) = (-). Tamaño: 4 × 3 = 12. Es <b>-12</b>.',
            },
            {
              numbers: [-5, 2],
              prompt: '¿Cuánto es (-5) × (+2)?',
              ifRight: '¡Correcto!',
              solution:
                'Signo: (-) × (+) = (-). Tamaño: 5 × 2 = 10. Es <b>-10</b>.',
            },
            {
              numbers: [-7, -2],
              prompt: '¿Cuánto es (-7) × (-2)?',
              hint: 'Mira los signos: ¿son iguales o distintos?',
              ifRight: '¡Correcto! Igual signo: positivo.',
              solution:
                'Signos iguales: (-) × (-) = (+). Tamaño: 7 × 2 = 14. Es <b>+14</b>. ' +
                'Igual signo da <b>+</b>; distinto signo da <b>-</b>.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: [
          '(+4) × (-2)',
          '(-5) × (+3)',
          '(+6) × (-2)',
          '(-4) × (+2)',
          '(-2) × (+5)',
          '(+6) × (-3)',
          '(-3) × (+7)',
          '(+8) × (-4)',
        ],
        answers: ['-8', '-15', '-12', '-8', '-10', '-18', '-21', '-32'],
      },
    ],
  },
  {
    id: 'g7-c018',
    number: 3,
    shortName: 'Multiplicar por 1, −1 y 0',
    objective: 'Multiplicar un número por +1, -1 y 0.',
    bookPage: 26,
    exercises: [
      {
        number: 3,
        skill: 'Multiplicar por 1 y -1',
        page: 26,
        // Times (-1) is a mirror on 0 (ADR 0083). The first question is the
        // worked example: its solution draws the flipped arrow
        practiceTemplate: {
          type: 'signs',
          cases: [
            {
              mustBeRight: true,
              mirror: true,
              prompt:
                'Multiplicar por (-1) es poner un espejo en el 0. La flecha está en +3.',
              ask: '¿Dónde quedó su reflejo?',
              illustration: {
                name: 'number-line-mirror',
                from: -5,
                to: 5,
                at: 3,
              },
              solutionIllustration: {
                name: 'number-line-mirror',
                from: -5,
                to: 5,
                at: 3,
              },
              options: ['En -3', 'En +3'],
              ifRight: '¡Correcto! El espejo la pasa al otro lado.',
              solution: 'El espejo cambia el lado: (+3) × (-1) = <b>-3</b>.',
            },
            {
              mirror: true,
              prompt: 'Ahora la flecha está en -4.',
              ask: '¿Dónde quedó su reflejo?',
              illustration: {
                name: 'number-line-mirror',
                from: -5,
                to: 5,
                at: -4,
                placed: false,
              },
              solutionIllustration: {
                name: 'number-line-mirror',
                from: -5,
                to: 5,
                at: -4,
              },
              options: ['En +4', 'En -4'],
              ifRight: '¡Correcto! También funciona al revés.',
              solution:
                'El espejo la pasa al otro lado: (-4) × (-1) = <b>+4</b>.',
            },
            {
              prompt: 'Multiplicar por (-1) da...',
              options: ['el opuesto del número', 'el mismo número'],
              ifRight: '¡Correcto! El opuesto: mismo tamaño, signo cambiado.',
              solution:
                'Mismo tamaño, signo cambiado: <b>el opuesto del número</b>.',
            },
            {
              numbers: [-1, 7],
              prompt: '¿Cuánto es (-1) × (+7)?',
              hint: 'Multiplicar por (-1) da el opuesto.',
              ifRight: '¡Correcto! El opuesto de +7.',
              solution: 'El opuesto de +7 es <b>-7</b>.',
            },
            {
              numbers: [5, 1],
              prompt: '¿Cuánto es (+5) × (+1)?',
              hint: 'Multiplicar por (+1) deja el número igual.',
              ifRight: '¡Correcto! Por (+1) no cambia nada.',
              solution: 'Multiplicar por (+1) deja el número igual: <b>+5</b>.',
            },
            {
              numbers: [-3, 2],
              prompt: '¿Cuánto es (-3) × (+2)?',
              hint: 'Esta no es por 1 ni por -1: mira los signos.',
              ifRight: '¡Correcto!',
              solution:
                'Signo: (-) × (+) = (-). Tamaño: 3 × 2 = 6. Es <b>-6</b>.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: [
          '(+2) × (+1)',
          '(-1) × (+7)',
          '(-5) × (+1)',
          '(-1) × (-8)',
          '(+5) × (-1)',
          '(+1) × (+9)',
          '(-4) × (-1)',
          '(+1) × (-6)',
        ],
        answers: ['+2', '-7', '-5', '+8', '-5', '+9', '+4', '-6'],
      },
      {
        number: 4,
        skill: 'Multiplicar por cero',
        page: 26,
        // Back to the walk of class 1: quiet, or with no minutes (ADR 0084)
        practiceTemplate: {
          type: 'repeat',
          cases: [
            {
              step: 'where',
              numbers: [0, 2],
              mustBeRight: true,
              prompt: 'José está quieto: camina 0 metros cada minuto.',
              ask: '¿Dónde está después de 2 minutos?',
              ifRight: '¡Correcto! Quieto, sigue en 0.',
              solution: 'No camina nada: sigue en <b>0</b>.',
            },
            {
              step: 'where',
              numbers: [3, 0],
              mustBeRight: true,
              prompt:
                'María camina 3 metros al Este cada minuto, pero pasan 0 minutos.',
              ask: '¿Dónde está?',
              ifRight: '¡Correcto! Sin minutos no hay flechas.',
              solution: 'No pasó ningún minuto: sigue en <b>0</b>.',
            },
            {
              step: 'choose',
              numbers: [3, 0],
              prompt: 'Multiplicar por 0 da...',
              options: ['0', 'el mismo número', 'el opuesto del número'],
              ifRight: '¡Correcto! Siempre da 0.',
              solution: 'Quieto o sin tiempo, no se mueve: da <b>0</b>.',
            },
            {
              step: 'product',
              numbers: [-8, 0],
              prompt: '¿Cuánto es (-8) × 0?',
              hint: 'Multiplicar por 0 da 0.',
              ifRight: '¡Correcto! Por 0 siempre da 0.',
              solution: 'Por 0 da <b>0</b>, aunque el otro número sea -8.',
            },
            {
              step: 'product',
              numbers: [0, -6],
              prompt: '¿Cuánto es 0 × (-6)?',
              ifRight: '¡Correcto!',
              solution: 'Quieto, hace 6 minutos estaba en <b>0</b>.',
            },
            {
              step: 'product',
              numbers: [-5, 1],
              prompt: '¿Cuánto es (-5) × (+1)?',
              hint: 'Esta no es por 0: ¿qué hace multiplicar por (+1)?',
              ifRight: '¡Correcto! Por (+1) no cambia nada.',
              solution:
                'Por (+1) el número queda igual: <b>-5</b>. Solo por 0 da 0.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: [
          '(+3) × 0',
          '0 × (+2)',
          '(-8) × 0',
          '0 × (-6)',
          '(-10) × 0',
          '0 × (-7)',
          '(+12) × 0',
          '0 × (-4)',
        ],
        answers: ['0', '0', '0', '0', '0', '0', '0', '0'],
      },
    ],
  },
  {
    id: 'g7-c019',
    number: 4,
    shortName: 'Multiplicar tres números',
    objective:
      'Multiplicar tres números en el orden más conveniente aplicando la propiedad conmutativa y asociativa.',
    bookPage: 27,
    exercises: [
      {
        number: 5,
        skill: 'Multiplicar tres números',
        page: 27,
        // Three numbers, two at a time (ADR 0085). The signs are fixed, the
        // sizes are random. The "first" steps must be right: the "second"
        // step uses their result, so both share the sizes
        practiceTemplate: [
          {
            type: 'chain',
            sameNumbers: true,
            cases: [
              {
                step: 'first',
                signs: ['-', '-', '+'],
                mustBeRight: true,
                prompt:
                  'Para multiplicar tres números, se hace de dos en dos:<br>{marked}',
                ask: 'Primero el par marcado. ¿Cuánto es {pair}?',
                ifRight: '¡Correcto! Queda {halfway}.',
                solution: 'Primero el par: {pair} = <b>{first}</b>.',
              },
              {
                step: 'second',
                signs: ['-', '-', '+'],
                prompt: 'Ya tenemos que:<br>{given}<br>= {markedHalf}',
                ask: '¿Cuánto es {halfway}?',
                ifRight: '¡Correcto! {given} = {result}.',
                solution: '{halfway} = <b>{result}</b>.',
              },
            ],
          },
          {
            type: 'chain',
            sameNumbers: true,
            cases: [
              {
                step: 'first',
                signs: ['+', '-', '+'],
                mustBeRight: true,
                prompt: 'Ahora tú, de dos en dos:<br>{marked}',
                ask: 'Primero el par marcado. ¿Cuánto es {pair}?',
                ifRight: '¡Correcto! Queda {halfway}.',
                solution: 'Primero el par: {pair} = <b>{first}</b>.',
              },
              {
                step: 'second',
                signs: ['+', '-', '+'],
                prompt: 'Ya tenemos que:<br>{given}<br>= {markedHalf}',
                ask: '¿Cuánto es {halfway}?',
                ifRight: '¡Correcto! {given} = {result}.',
                solution: '{halfway} = <b>{result}</b>.',
              },
            ],
          },
          {
            type: 'chain',
            cases: [
              {
                step: 'whole',
                signs: ['-', '+', '-'],
                prompt: 'Ahora sin ayuda:<br>{given}',
                ask: '¿Cuánto es?',
                hint: 'Hazlo en dos pasos: primero {pair}.',
                ifRight: '¡Correcto! Dos pasos y listo.',
                solution:
                  '{pair} = {first}. Luego {halfway} = <b>{result}</b>.',
              },
              {
                // Mixed in (Rohrer): a times 1 inside, like in exercise 3.3
                step: 'whole',
                signs: ['-', '+', '+'],
                one: true,
                prompt: '¿Y este?<br>{given}',
                ask: '¿Cuánto es?',
                ifRight: '¡Correcto! Multiplicar por (+1) no cambia nada.',
                solution:
                  '{pair} = {first}. Luego {halfway} = <b>{result}</b>.',
              },
            ],
          },
        ],
        prompt: 'Encuentre los siguientes productos.',
        items: [
          '(-2) × (-5) × (+4)',
          '(+3) × (-4) × (+2)',
          '(+5) × (+3) × (-6)',
          '(-5) × (+4) × (-3)',
        ],
        answers: ['+40', '-24', '-90', '+60'],
      },
    ],
  },
  {
    id: 'g7-c020',
    number: 5,
    shortName: 'De multiplicar a dividir',
    objective: 'Escribir un PO de multiplicación como un PO de división.',
    bookPage: 28,
    exercises: [],
    // No notebook exercises in the book: only this practice (ADR 0086)
    introPractice: {
      number: 0,
      keyIdea:
        'Dividir deshace multiplicar: si (-3) × (+4) = -12, entonces (-12) ÷ (+4) = -3.',
      practiceTemplate: {
        type: 'inverse',
        cases: [
          {
            step: 'complete',
            signs: ['+', '+'],
            by: 'second',
            mustBeRight: true,
            prompt: 'Sabemos que {given}.',
            ask: 'Entonces, ¿cuánto es {division}?',
            ifRight: '¡Correcto! Dividir deshace lo que hizo multiplicar.',
            solution:
              'Dividir deshace multiplicar: {division} = <b>{answer}</b>.',
          },
          {
            step: 'complete',
            signs: ['-', '+'],
            by: 'second',
            mustBeRight: true,
            prompt: 'Sabemos que {given}.',
            ask: 'Entonces, ¿cuánto es {division}?',
            hint: 'Dividir entre {divisor} deshace la multiplicación por {divisor}.',
            ifRight: '¡Correcto! Volvemos al primer número, con su signo.',
            solution:
              'Dividir deshace multiplicar: {division} = <b>{answer}</b>.',
          },
          {
            step: 'choose',
            signs: ['-', '+'],
            by: 'second',
            prompt: 'Sabemos que {given}.',
            ask: '¿Cuál es la división que deshace esta multiplicación?',
            hint: 'Empieza en el resultado y divide entre uno de los factores.',
            ifRight:
              '¡Correcto! Se parte del resultado y se divide entre un factor.',
            solution:
              'Se parte del resultado y se divide entre un factor: <b>{division} = {answer}</b>.',
          },
          {
            step: 'complete',
            signs: ['+', '-'],
            by: 'first',
            mustBeRight: true,
            prompt: 'Sabemos que {given}.',
            ask: 'Entonces, ¿cuánto es {division}?',
            hint: 'Ahora se divide entre el primer factor.',
            ifRight:
              '¡Correcto! Dividiendo entre el primer factor sale el segundo.',
            solution:
              'Dividir deshace multiplicar: {division} = <b>{answer}</b>.',
          },
          {
            step: 'choose',
            signs: ['-', '-'],
            by: 'first',
            prompt: 'Sabemos que {given}.',
            ask: '¿Cuál es la división que deshace esta multiplicación?',
            hint: 'Empieza en el resultado y divide entre uno de los factores.',
            ifRight:
              '¡Correcto! Se parte del resultado y se divide entre un factor.',
            solution:
              'Se parte del resultado y se divide entre un factor: <b>{division} = {answer}</b>.',
          },
        ],
      },
    },
  },
  {
    id: 'g7-c021',
    number: 6,
    shortName: 'Dividir con signos',
    objective: 'Dividir dos números según el signo.',
    bookPage: 29,
    exercises: [
      {
        number: 6,
        skill: 'Dividir con igual signo',
        page: 29,
        // Dividing is undoing a multiplication, so each answer can be checked
        // by multiplying (ADR 0087). The signs are fixed, the sizes are random
        practiceTemplate: {
          type: 'quotient',
          cases: [
            {
              step: 'complete',
              signs: ['+', '+'],
              mustBeRight: true,
              prompt:
                'Dividir deshace multiplicar. {division} es el número que, multiplicado por {divisor}, da {dividend}.',
              ask: '¿Cuánto es {division}?',
              ifRight: '¡Correcto! {operation} = {dividend}.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['-', '-'],
              mustBeRight: true,
              prompt: 'Ahora con negativos:<br>{division}',
              ask: '¿Qué número, multiplicado por {divisor}, da {dividend}?',
              hint: 'Para que el producto sea negativo, el otro número tiene que ser positivo.',
              ifRight:
                '¡Correcto! {operation} = {dividend}. Negativo ÷ negativo da positivo.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['-', '-'],
              prompt: 'Ahora tú:<br>{division}',
              ask: '¿Cuánto es?',
              hint: 'Comprueba multiplicando: el resultado × {divisor} tiene que dar {dividend}.',
              ifRight:
                '¡Correcto! Con signos iguales, el resultado es positivo.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              // Mixed in (Rohrer): a multiplication of the same signs
              step: 'multiply',
              signs: ['-', '-'],
              prompt: '¿Y esta multiplicación?<br>{operation}',
              ask: '¿Cuánto es?',
              ifRight:
                '¡Correcto! Con signos iguales, el producto es positivo.',
              solution: '{operation} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['-', '-'],
              prompt: 'Ahora sin ayuda:<br>{division}',
              ask: '¿Cuánto es?',
              hint: 'Multiplica para comprobar: ¿qué número × {divisor} da {dividend}?',
              ifRight: '¡Correcto! Y se puede comprobar multiplicando.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: ['(+15) ÷ (+3)', '(-15) ÷ (-3)', '(+18) ÷ (+6)', '(-18) ÷ (-6)'],
        answers: ['+5', '+5', '+3', '+3'],
      },
      {
        number: 7,
        skill: 'Dividir con distinto signo',
        page: 29,
        // Same template as 3.6, now with different signs (ADR 0088)
        practiceTemplate: {
          type: 'quotient',
          cases: [
            {
              step: 'complete',
              signs: ['+', '-'],
              mustBeRight: true,
              prompt:
                'Dividir deshace multiplicar. {division} es el número que, multiplicado por {divisor}, da {dividend}.',
              ask: '¿Cuánto es {division}?',
              ifRight: '¡Correcto! {operation} = {dividend}.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['-', '+'],
              mustBeRight: true,
              prompt: 'Ahora al revés:<br>{division}',
              ask: '¿Qué número, multiplicado por {divisor}, da {dividend}?',
              hint: 'El producto es negativo y {divisor} es positivo: el otro número tiene que ser negativo.',
              ifRight:
                '¡Correcto! {operation} = {dividend}. Con signos distintos, el resultado es negativo.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['+', '-'],
              prompt: 'Ahora tú:<br>{division}',
              ask: '¿Cuánto es?',
              hint: 'Comprueba multiplicando: el resultado × {divisor} tiene que dar {dividend}.',
              ifRight:
                '¡Correcto! Con signos distintos, el resultado es negativo.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
            {
              // Mixed in (Rohrer): a multiplication of different signs
              step: 'multiply',
              signs: ['-', '+'],
              prompt: '¿Y esta multiplicación?<br>{operation}',
              ask: '¿Cuánto es?',
              ifRight:
                '¡Correcto! Con signos distintos, el producto es negativo.',
              solution: '{operation} = <b>{answer}</b>.',
            },
            {
              step: 'complete',
              signs: ['-', '+'],
              prompt: 'Ahora sin ayuda:<br>{division}',
              ask: '¿Cuánto es?',
              hint: 'Multiplica para comprobar: ¿qué número × {divisor} da {dividend}?',
              ifRight: '¡Correcto! Y se puede comprobar multiplicando.',
              solution:
                '{operation} = {dividend}, entonces {division} = <b>{answer}</b>.',
            },
          ],
        },
        prompt: 'Calcule.',
        items: ['(+15) ÷ (-3)', '(-15) ÷ (+3)', '(+18) ÷ (-6)', '(-18) ÷ (+6)'],
        answers: ['-5', '-5', '-3', '-3'],
      },
    ],
  },
  {
    id: 'g7-c022',
    number: 7,
    shortName: 'Fracción a decimal',
    objective: 'Convertir una fracción a su equivalente decimal.',
    bookPage: 30,
    exercises: [
      {
        number: 8,
        skill: 'Pasar fracción a decimal',
        page: 30,
        // Long division first, step by step, with the divisor on the left as
        // the CNB asks (ADR 0089, 0090)
        // Each `part` is a practice of its own, done alone (ADR 0089): one
        // idea each. The exercise opens after the last one
        practiceTemplate: [
          {
            type: 'long-division',
            part: 1,
            sameNumbers: true,
            cases: [
              {
                step: 'fits',
                mustBeRight: true,
                prompt:
                  'Así se escribe {division} en el cuaderno: el divisor a la izquierda y el número que se divide dentro.',
                ask: '¿Cuántas veces cabe {divisor} en {dividend}?',
                hint: 'Busca en la tabla del {divisor} el número más cercano a {dividend} sin pasarse.',
                ifRight:
                  '¡Correcto! El {divisor} cabe {digit} veces. Se escribe {digit} arriba.',
                solution:
                  '{digit} × {divisor} = {product}, y {product} no se pasa de {dividend}. Entonces cabe <b>{digit}</b> veces.',
              },
              {
                step: 'multiply',
                mustBeRight: true,
                prompt:
                  'Ahora se multiplica ese número por el divisor: {digit} por {divisor}.',
                ask: '¿Cuánto es {digit} × {divisor}?',
                hint: 'Usa la tabla del {divisor}.',
                ifRight:
                  '¡Correcto! Se escribe {product} debajo de {dividend}.',
                solution: '{digit} × {divisor} = <b>{product}</b>.',
              },
              {
                step: 'subtract',
                mustBeRight: true,
                prompt: 'Ahora se resta: {dividend} menos {product}.',
                ask: '¿Cuánto es {dividend} − {product}?',
                ifRight:
                  '¡Correcto! Sobran {remainder}. Es el residuo: lo que ya no alcanza para otro {divisor}.',
                solution: '{dividend} − {product} = <b>{remainder}</b>.',
              },
              {
                step: 'check',
                prompt:
                  'Se comprueba multiplicando: el cociente por el divisor, más el residuo.',
                ask: '¿Cuánto es {digit} × {divisor} + {remainder}?',
                hint: 'Primero {digit} × {divisor}; a eso súmale {remainder}.',
                ifRight: '¡Correcto! Da {dividend}, el número que se dividió.',
                solution:
                  '{digit} × {divisor} = {product}, y {product} + {remainder} = <b>{dividend}</b>.',
              },
            ],
          },
          {
            type: 'long-division-bring-down',
            part: 2,
            sameNumbers: true,
            cases: [
              {
                step: 'fits',
                mustBeRight: true,
                prompt:
                  'Ahora con dos cifras: {division}. Se empieza con la primera cifra, el {first}.',
                ask: '¿Cuántas veces cabe {divisor} en {first}?',
                hint: 'Busca en la tabla del {divisor}.',
                ifRight: '¡Correcto! Se escribe {digit} arriba.',
                solution:
                  '{digit} × {divisor} = {product}, y {product} no se pasa de {first}. Entonces cabe <b>{digit}</b>.',
              },
              {
                step: 'multiply',
                mustBeRight: true,
                prompt: 'Se multiplica igual que antes: {digit} por {divisor}.',
                ask: '¿Cuánto es {digit} × {divisor}?',
                hint: 'Usa la tabla del {divisor}.',
                ifRight: '¡Correcto! Se escribe {product} debajo de {first}.',
                solution: '{digit} × {divisor} = <b>{product}</b>.',
              },
              {
                step: 'subtract',
                mustBeRight: true,
                prompt: 'Y se resta: {first} menos {product}.',
                ask: '¿Cuánto es {first} − {product}?',
                ifRight: '¡Correcto! Sobran {remainder}.',
                solution: '{first} − {product} = <b>{remainder}</b>.',
              },
              {
                step: 'bring-down',
                mustBeRight: true,
                prompt:
                  'Ahora se baja la siguiente cifra, el {second}, y se escribe al lado de {remainder}.',
                ask: '¿Qué número queda?',
                hint: 'No se suman: el {second} se escribe pegado al {remainder}.',
                ifRight: '¡Correcto! Queda {rest}.',
                solution:
                  'Pegado al {remainder}, el {second} forma <b>{rest}</b>.',
              },
              {
                step: 'next-fits',
                mustBeRight: true,
                prompt: 'Se repite lo mismo con {rest}.',
                ask: '¿Cuántas veces cabe {divisor} en {rest}?',
                hint: 'Busca en la tabla del {divisor}.',
                ifRight:
                  '¡Correcto! Se escribe {next} arriba, junto al {digit}.',
                solution:
                  '{next} × {divisor} = {nextProduct}, y {nextProduct} no se pasa de {rest}. Entonces cabe <b>{next}</b>.',
              },
              {
                step: 'next-multiply',
                mustBeRight: true,
                prompt: 'Se multiplica otra vez: {next} por {divisor}.',
                ask: '¿Cuánto es {next} × {divisor}?',
                hint: 'Usa la tabla del {divisor}.',
                ifRight:
                  '¡Correcto! Es {nextProduct}, igual que {rest}: al restar no sobra nada. El cociente es {quotient}.',
                solution: '{next} × {divisor} = <b>{nextProduct}</b>.',
              },
            ],
          },
          {
            type: 'long-division-bring-down',
            part: 2,
            cases: [
              {
                step: 'whole',
                prompt: 'Ahora tú:<br>{division}',
                ask: '¿Cuánto es?',
                hint: 'Primero, cuántas veces cabe {divisor} en {first}; después baja la siguiente cifra.',
                ifRight:
                  '¡Correcto! Y se puede comprobar: {quotient} × {divisor} = {dividend}.',
                solution: '{division} = <b>{quotient}</b>.',
              },
            ],
          },
          {
            type: 'long-division-point',
            part: 3,
            sameNumbers: true,
            cases: [
              {
                step: 'bring-down',
                mustBeRight: true,
                prompt:
                  'Hasta aquí: {division} da {digit} y sobra {remainder}. Pero se puede seguir dividiendo: se escribe un punto arriba y se baja un 0 al lado de {remainder}.',
                ask: '¿Qué número queda?',
                hint: 'El 0 se escribe pegado al {remainder}.',
                ifRight:
                  '¡Correcto! Queda {rest}. Poner un 0 después del punto no cambia el número: {dividend} es lo mismo que {dividend}.0.',
                solution: 'Pegado al {remainder}, el 0 forma <b>{rest}</b>.',
              },
              {
                step: 'next-fits',
                mustBeRight: true,
                prompt: 'Se repite lo mismo con {rest}.',
                ask: '¿Cuántas veces cabe {divisor} en {rest}?',
                hint: 'Busca en la tabla del {divisor}.',
                ifRight:
                  '¡Correcto! Se escribe {next} arriba, después del punto.',
                solution:
                  '{next} × {divisor} = {nextProduct}, y {nextProduct} no se pasa de {rest}. Entonces cabe <b>{next}</b>.',
              },
              {
                step: 'next-multiply',
                mustBeRight: true,
                prompt: 'Se multiplica: {next} por {divisor}.',
                ask: '¿Cuánto es {next} × {divisor}?',
                hint: 'Usa la tabla del {divisor}.',
                ifRight:
                  '¡Correcto! Es {nextProduct}, igual que {rest}: al restar no sobra nada. El cociente es {quotient}.',
                solution: '{next} × {divisor} = <b>{nextProduct}</b>.',
              },
              {
                step: 'check',
                prompt:
                  'Se comprueba multiplicando: el cociente por el divisor.',
                ask: '¿Cuánto es {quotient} × {divisor}?',
                hint: 'Multiplica por separado la parte entera y la parte decimal, y suma.',
                ifRight: '¡Correcto! Da {dividend}, el número que se dividió.',
                solution: '{quotient} × {divisor} = <b>{dividend}</b>.',
              },
            ],
          },
          {
            type: 'long-division-decimals',
            part: 3,
            cases: [
              {
                step: 'whole',
                prompt: 'Ahora tú:<br>{division}',
                ask: '¿Cuánto es?',
                hint: 'Sigue dividiendo, bajando un 0 cada vez, hasta que no sobre nada.',
                ifRight:
                  '¡Correcto! Y se puede comprobar: {quotient} × {divisor} = {dividend}.',
                solution: '{division} = <b>{quotient}</b>.',
              },
            ],
          },
          {
            // The exercise itself: a fraction is a division, the sign, and
            // the period (ADR 0089, practice 4)
            type: 'fraction-decimal',
            part: 4,
            cases: [
              {
                step: 'as-division',
                fraction: 'exact',
                mustBeRight: true,
                prompt:
                  'Una fracción también es una división: el número de arriba entre el de abajo.',
                ask: '¿Qué división es {fraction}?',
                ifRight: '¡Correcto! {fraction} = {division}.',
                solution: 'Arriba entre abajo: {fraction} = <b>{division}</b>.',
              },
              {
                step: 'decimal',
                fraction: 'exact',
                drawing: 3,
                mustBeRight: true,
                sameAsBefore: true,
                prompt:
                  '{division}: el {bottom} no cabe en {top}. Se escribe 0 arriba, el punto, y se baja un 0, como antes.',
                ask: '¿Cuánto es {fraction} en decimal?',
                hint: 'Sigue dividiendo hasta que no sobre nada.',
                ifRight: '¡Correcto! {fraction} = {decimal}.',
                solution: '{division} = <b>{decimal}</b>.',
              },
              {
                step: 'sign',
                fraction: 'exact',
                sameAsBefore: true,
                prompt:
                  'Con signo menos: primero se divide sin el signo, y después se copia el signo.',
                ask: '¿Cuánto es -{fraction} en decimal?',
                hint: '{fraction} = {decimal}. ¿Y con el signo?',
                ifRight: '¡Correcto! -{fraction} = -{decimal}.',
                solution:
                  '{fraction} = {decimal}, entonces -{fraction} = <b>-{decimal}</b>.',
              },
              {
                step: 'repeats',
                fraction: 'repeating',
                mustBeRight: true,
                prompt:
                  'Ahora {division}. Mira el último residuo: el {remainder} volvió a salir, como al principio.',
                ask: '¿Qué pasa si se sigue dividiendo?',
                options: [
                  'El {period} se repite sin fin',
                  'Se termina la división',
                  'Sale un número distinto',
                ],
                hint: 'Con el mismo residuo, ¿qué número sale arriba?',
                ifRight:
                  '¡Correcto! Cada vez sobra {remainder} y sale otro {period}. Nunca termina.',
                solution:
                  'El residuo {remainder} se repite, así que el {period} se repite <b>sin fin</b>.',
              },
              {
                step: 'decimal',
                fraction: 'repeating',
                drawing: 0,
                sameAsBefore: true,
                prompt:
                  'Lo que se repite sin fin se escribe tres veces, y después "…".',
                ask: '¿Cómo se escribe {fraction} en decimal?',
                ifRight: '¡Correcto! {fraction} = {decimal}.',
                solution:
                  'El {period} se repite: {fraction} = <b>{decimal}</b>.',
              },
              {
                step: 'decimal',
                fraction: 'twoDigits',
                drawing: 0,
                prompt: 'Ahora tú:<br>{fraction}',
                ask: '¿Cuánto es en decimal?',
                hint: 'Divide hasta que un residuo vuelva a salir.',
                ifRight:
                  '¡Correcto! Se repiten dos cifras, {period}: {decimal}.',
                solution: '{division} = <b>{decimal}</b>.',
              },
            ],
          },
        ],
        prompt:
          'Convierta a su equivalente decimal. Si no es exacta, entonces hasta encontrar el período.',
        items: [
          '-<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>',
          '<math><mfrac><mn>3</mn><mn>5</mn></mfrac></math>',
          '-<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>',
          '<math><mfrac><mn>4</mn><mn>33</mn></mfrac></math>',
        ],
        answers: ['-0.5', '0.6', '-0.333…', '0.121212…'],
      },
    ],
  },
  {
    id: 'g7-c023',
    number: 8,
    shortName: 'Recíproco',
    objective: 'Encontrar el recíproco de una fracción.',
    bookPage: 31,
    exercises: [
      {
        number: 9,
        skill: 'Encontrar el recíproco',
        page: 31,
        practiceTemplate: {
          type: 'reciprocal',
          cases: [
            {
              step: 'example',
              prompt:
                'El recíproco de {given} es el número que, multiplicado por {given}, da 1.',
              ask: '¿Cuál es el recíproco de {given}?',
              ifRight: '¡Correcto! {check}.',
              solution:
                'Volteamos {given} y queda {answer}. Se comprueba multiplicando: {check}.',
            },
            {
              step: 'alone',
              prompt: 'Ahora tú:<br>{given}',
              ask: '¿Cuál es el recíproco?',
              hint: 'Voltea la fracción: el de arriba pasa abajo.',
              ifRight: '¡Correcto! {check}.',
              solution:
                'Volteamos {given} y queda {answer}. Se comprueba: {check}.',
            },
            {
              step: 'whole',
              kind: 'whole',
              prompt:
                'Un número entero esconde un 1 abajo: {given} = {given}/1.<br>¿Y su recíproco?',
              ask: '¿Cuál es el recíproco de {given}?',
              hint: 'Escribe {given}/1 y voltea la fracción.',
              ifRight: '¡Correcto! {check}.',
              solution:
                '{given} = {given}/1. Volteamos y queda {answer}. Se comprueba: {check}.',
            },
            {
              step: 'one-below',
              kind: 'unit',
              prompt: 'Ahora al revés:<br>{given}',
              ask: '¿Cuál es el recíproco?',
              hint: 'Voltea la fracción. Si abajo queda 1, se escribe solo el número.',
              ifRight: '¡Correcto! {check}.',
              solution:
                'Volteamos {given} y queda {answer}/1, que es {answer}. Se comprueba: {check}.',
            },
            {
              step: 'sign',
              sign: '-',
              prompt: 'Y si es negativo:<br>{given}',
              ask: '¿Cuál es el recíproco?',
              hint: 'Voltea la fracción. El signo se queda igual: negativo × negativo da +1.',
              ifRight: '¡Correcto! El signo se queda igual: {check}.',
              solution:
                'Volteamos {given} y queda {answer}. Se comprueba: {check}. Con otro signo, el producto no daría 1.',
            },
            {
              step: 'alone-mixed',
              kind: 'whole',
              sign: '-',
              prompt: 'Ahora sin ayuda:<br>{given}',
              ask: '¿Cuál es el recíproco?',
              hint: 'Un entero es una fracción sobre 1. Voltea y deja el signo igual.',
              ifRight: '¡Correcto! {check}.',
              solution:
                'Volteamos {given} y queda {answer}. Se comprueba: {check}.',
            },
          ],
        },
        prompt: 'Encuentre el recíproco de los siguientes números.',
        items: [
          '<math><mfrac><mn>3</mn><mn>10</mn></mfrac></math>',
          '<math><mfrac><mn>1</mn><mn>9</mn></mfrac></math>',
          '7',
          '-<math><mfrac><mn>4</mn><mn>3</mn></mfrac></math>',
          '-<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>',
          '-6',
        ],
        answers: [
          '<math><mfrac><mn>10</mn><mn>3</mn></mfrac></math>',
          '9',
          '<math><mfrac><mn>1</mn><mn>7</mn></mfrac></math>',
          '-<math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>',
          '-4',
          '-<math><mfrac><mn>1</mn><mn>6</mn></mfrac></math>',
        ],
      },
    ],
  },
  {
    id: 'g7-c024',
    number: 9,
    shortName: 'Potencias',
    objective: 'Calcular potencias de 2 y 3.',
    bookPage: 32,
    exercises: [
      {
        number: 10,
        skill: 'Escribir potencias',
        page: 32,
        practiceTemplate: {
          type: 'power',
          cases: [
            {
              prompt:
                'Cuando un número se multiplica por sí mismo, se cuentan los factores.<br>{product}: el {base} aparece {factors} veces.',
              ask: '¿Cómo se escribe {product} en forma de potencia?',
              ifRight:
                '¡Correcto! {power}: la base es {base} y el exponente es {factors}. Se lee "{base} {name}".',
              solution:
                'El {base} aparece {factors} veces, así que se escribe {power}. La base es {base} y el exponente es {factors}.',
              factors: 2,
            },
            {
              prompt: 'Ahora tú:<br>{product}',
              ask: '¿Cómo se escribe en forma de potencia?',
              hint: 'Cuenta cuántas veces aparece el {base}. Ese número es el exponente.',
              ifRight: '¡Correcto! {power}: el {base} aparece {factors} veces.',
              solution:
                'El {base} aparece {factors} veces, así que se escribe {power}.',
              factors: 2,
            },
            {
              prompt:
                'Con tres factores:<br>{product}: el {base} aparece {factors} veces.',
              ask: '¿Cómo se escribe {product} en forma de potencia?',
              ifRight:
                '¡Correcto! {power}: el exponente es {factors}. Se lee "{base} {name}".',
              solution:
                'El {base} aparece {factors} veces, así que se escribe {power}. Se lee "{base} {name}".',
              factors: 3,
            },
            {
              prompt: 'Otra vez con tres factores:<br>{product}',
              ask: '¿Cómo se escribe en forma de potencia?',
              hint: 'Cuenta cuántas veces aparece el {base}. Ese número es el exponente.',
              ifRight: '¡Correcto! {power}: el {base} aparece {factors} veces.',
              solution:
                'El {base} aparece {factors} veces, así que se escribe {power}.',
              factors: 3,
            },
            {
              prompt: 'Ahora al revés:<br>{power}',
              ask: '¿Cuál es el producto que representa {power}?',
              hint: 'El exponente dice cuántas veces se escribe la base: {factors} veces el {base}.',
              ifRight: '¡Correcto! {power} = {product}.',
              solution:
                'El exponente es {factors}, así que el {base} se escribe {factors} veces: {product}.',
              factors: 3,
              expand: true,
            },
            {
              prompt: 'Ahora sin ayuda:<br>{product}',
              ask: '¿Cómo se escribe en forma de potencia?',
              ifRight: '¡Correcto! {power}.',
              solution:
                'El {base} aparece {factors} veces, así que se escribe {power}.',
            },
          ],
        },
        prompt: 'Escriba en forma de potencia.',
        items: ['7 × 7', '2 × 2 × 2', '5 × 5 × 5'],
        answers: ['7²', '2³', '5³'],
      },
      {
        number: 11,
        skill: 'Calcular potencias',
        page: 32,
        // Ejemplo 3.21: a model to copy the form, not the answers
        notebookExample: ['(-2)⁴', '= (-2) × (-2) × (-2) × (-2)', '= +16'],
        practiceTemplate: {
          type: 'signed-power',
          cases: [
            {
              factors: 3,
              step: 'expand',
              prompt:
                'Para calcular una potencia, primero se escribe como multiplicación.<br>{power} = {expanded}',
              ask: '¿Cómo se escribe {power} como multiplicación?',
              ifRight: '¡Correcto! {power} = {expanded} = {result}.',
              solution:
                'El exponente es {factors}, así que el {size} se escribe {factors} veces: {expanded}.',
            },
            {
              factors: 3,
              step: 'result',
              sameAsBefore: true,
              prompt: 'Ahora tú:<br>{power} = {expanded}',
              ask: '¿Cuánto es {power}?',
              hint: 'Multiplica el {size} {factors} veces, no {size} por {factors}.',
              ifRight: '¡Correcto! {power} = {result}.',
              solution: '{expanded} = {result}.',
            },
            {
              factors: 3,
              negative: true,
              parens: true,
              step: 'expand',
              prompt:
                'Con paréntesis, el signo menos es parte de la base: se repite con el número.<br>{power}',
              ask: '¿Cómo se escribe {power} como multiplicación?',
              ifRight:
                '¡Correcto! {power} = {expanded} = {result}. Tres factores negativos dan un resultado negativo.',
              solution:
                'La base es -{size}, con su signo, así que se escribe {factors} veces: {expanded}.',
            },
            {
              factors: 2,
              negative: true,
              parens: true,
              step: 'expand',
              prompt: 'Ahora tú:<br>{power}',
              ask: '¿Cómo se escribe {power} como multiplicación?',
              hint: 'La base es -{size}, con su signo. Escríbela {factors} veces.',
              ifRight:
                '¡Correcto! {power} = {expanded} = {result}. Dos factores negativos dan un resultado positivo.',
              solution:
                'La base es -{size}, así que se escribe {factors} veces: {expanded}.',
            },
            {
              factors: 2,
              negative: true,
              parens: false,
              step: 'expand',
              prompt:
                'Sin paréntesis, el exponente es solo del {size}: el signo menos se queda afuera.<br>{power}',
              ask: '¿Cómo se escribe {power} como multiplicación?',
              hint: 'Primero se repite el {size}. El signo menos se pone al final, afuera.',
              ifRight:
                '¡Correcto! {power} = {expanded} = {result}. Sin paréntesis, el resultado es negativo.',
              solution:
                'El exponente es solo del {size}, así que se escribe {size} × {size} y el menos queda afuera: {expanded}.',
            },
            {
              factors: 2,
              negative: true,
              step: 'result',
              prompt: 'Ahora sin ayuda:<br>{power}',
              ask: '¿Cuánto es {power}?',
              ifRight: '¡Correcto! {power} = {result}.',
              solution: '{power} = {expanded} = {result}.',
            },
          ],
        },
        prompt: 'Calcule las siguientes potencias.',
        items: ['(-8)²', '-8²', '5³', '(-5)³'],
        answers: ['64', '-64', '125', '-125'],
      },
    ],
  },
  {
    id: 'g7-c025',
    number: 10,
    shortName: 'Operaciones combinadas',
    objective:
      'Calcular las operaciones combinadas siguiendo la jerarquía de las operaciones.',
    bookPage: 33,
    exercises: [
      {
        number: 12,
        skill: 'Dividir multiplicando',
        page: 33,
        // Ejemplo 3.23: a model to copy the form, not the answers
        notebookExample: [
          '(-2) ÷ (-<math><mfrac><mn>4</mn><mn>7</mn></mfrac></math>) × 6',
          '= (-2) × (-<math><mfrac><mn>7</mn><mn>4</mn></mfrac></math>) × 6',
          '= +21',
        ],
        practiceTemplate: [
          {
            type: 'divide-chain',
            cases: [
              {
                step: 'times',
                prompt:
                  'Multiplicar por una fracción es multiplicar por el número de arriba y dividir entre el de abajo.<br>{given}: {y} × {bottom} = {times}, y {times} ÷ {top} = {timesValue}.',
                ask: '¿Cuánto es {given}?',
                ifRight:
                  '¡Correcto! {y} × {bottom} = {times}, y {times} ÷ {top} = {timesValue}.',
                solution:
                  'Se multiplica por {bottom}: {y} × {bottom} = {times}. Luego se divide entre {top}: {times} ÷ {top} = {timesValue}.',
              },
              {
                step: 'convert',
                form: 'end',
                prompt:
                  'Dividir entre una fracción es multiplicar por su recíproco. Cambian dos cosas: el ÷ pasa a ×, y la fracción se voltea.<br>{given}',
                ask: '¿Cómo se escribe {given} sin dividir?',
                ifRight: '¡Correcto! {markedGiven} = {markedConverted}.',
                solution:
                  'El ÷ pasa a ×, y la fracción se voltea: {markedGiven} = {markedConverted}.',
              },
            ],
          },
          {
            type: 'divide-chain',
            sameNumbers: true,
            cases: [
              {
                step: 'convert',
                signs: ['-', '-', '+'],
                prompt: 'Ahora con signos:<br>{given}',
                ask: '¿Cómo se escribe {given} sin dividir?',
                hint: 'El ÷ pasa a ×, y la fracción se voltea. El recíproco de un número negativo sigue siendo negativo.',
                ifRight: '¡Correcto! {markedGiven} = {markedConverted}.',
                solution:
                  'El ÷ pasa a ×, y la fracción se voltea sin cambiar su signo: {markedGiven} = {markedConverted}.',
              },
              {
                step: 'sign',
                signs: ['-', '-', '+'],
                prompt:
                  'Ya tenemos que: {given} = {converted}<br>Ahora el signo: con dos negativos el resultado es positivo, y con un negativo el resultado es negativo.',
                ask: '¿Qué signo tiene el resultado?',
                hint: 'Cuenta cuántos números negativos hay.',
                ifRight:
                  '¡Correcto! Hay dos números negativos, así que el resultado es positivo.',
                solution:
                  'Hay dos números negativos, así que el resultado es positivo.',
              },
              {
                step: 'value',
                signs: ['-', '-', '+'],
                prompt:
                  'Ahora el número, sin el signo: se multiplica todo lo de arriba y al final se divide entre el de abajo.<br>{converted}',
                ask: '¿Cuánto vale sin tener en cuenta el signo?',
                hint: 'Todo lo de arriba da {product}. Después se divide entre {top}.',
                ifRight: '¡Correcto! {product} ÷ {top} = {value}.',
                solution:
                  'Todo lo de arriba da {product}, y {product} ÷ {top} = {value}.',
              },
            ],
          },
          {
            type: 'divide-chain',
            cases: [
              {
                step: 'whole',
                signs: ['+', '-', '+'],
                prompt: 'Ahora sin ayuda:<br>{given}',
                ask: '¿Cuánto es?',
                ifRight: '¡Correcto! {given} = {result}.',
                solution:
                  '{given} = {converted}. Hay un número negativo, así que el resultado es negativo: {result}.',
              },
            ],
          },
        ],
        prompt: 'Calcule convirtiendo a un PO solo con multiplicación.',
        items: [
          '(-3) ÷ (-<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>) × 4',
          '6 × (-10) ÷ <math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>',
        ],
        answers: ['30', '-90'],
      },
      {
        number: 13,
        skill: 'Operaciones combinadas',
        page: 33,
        // Ejemplo 3.24: a model to copy the form, not the answers; drawn with
        // its V (ADR 0096): 18 ÷ (7 - 4) + 3 × 5 = 21
        notebookExample: {
          vee: {
            tokens: ['18', '÷', '(', '7', '-', '4', ')', '+', '3', '×', '5'],
            steps: [
              [{ op: 4, wrap: 1, result: '3' }],
              [
                { op: 1, result: '6' },
                { op: 5, result: '15' },
              ],
              [{ op: 1, result: '21' }],
            ],
          },
        },
        practiceTemplate: [
          {
            type: 'order',
            cases: [
              {
                shape: 'times-first',
                op: '+',
                kind: 'whole',
                show: 'all',
                prompt:
                  'Se multiplica antes de sumar. Se unen con una V los números que se operan.',
                ask: '¿Cuánto da {given}?',
                ifRight:
                  '¡Correcto! Primero la multiplicación, después la suma: {given} = {result}.',
                solution:
                  'Primero la multiplicación, después la suma: {given} = {result}. De izquierda a derecha da otro número.',
              },
              {
                shape: 'times-first',
                op: '-',
                kind: 'which',
                prompt: 'Ahora tú:<br>{given}',
                ask: '¿Qué operación se hace primero en {given}?',
                hint: '× y ÷ van antes que + y -, estén donde estén.',
                ifRight: '¡Correcto! Primero {answer}, y después la resta.',
                solution:
                  '× y ÷ van antes que + y -, así que primero {answer}.',
              },
              {
                shape: 'parens-end',
                kind: 'whole',
                show: 'all',
                prompt:
                  'Primero va lo que está entre paréntesis, esté donde esté.',
                ask: '¿Cuánto da {given}?',
                ifRight:
                  '¡Correcto! Primero el paréntesis: {given} = {result}.',
                solution:
                  'Primero el paréntesis, después la multiplicación: {given} = {result}.',
              },
            ],
          },
          {
            type: 'order',
            sameNumbers: true,
            cases: [
              {
                shape: 'layers',
                kind: 'step',
                step: 0,
                prompt:
                  'Paso a paso: primero los paréntesis, después × y ÷, al final + y -.',
                ask: '¿Qué va en la punta de la V?',
                hint: 'Primero va lo que está entre paréntesis.',
                ifRight: '¡Correcto! El paréntesis da {answer}.',
                solution: 'El paréntesis va primero, y da {answer}.',
              },
              {
                shape: 'layers',
                kind: 'step',
                step: 1,
                prompt: 'Ahora la división y la multiplicación a la vez.',
                ask: '¿Qué queda en las puntas de las V?',
                hint: 'Haz cada operación por separado. La suma va al final.',
                ifRight: '¡Correcto! Queda {answer}.',
                solution:
                  'Cada operación por separado, y la suma espera: queda {answer}.',
              },
              {
                shape: 'layers',
                kind: 'step',
                step: 2,
                prompt: 'Al final, la suma.',
                ask: '¿Qué va en la punta de la V?',
                ifRight: '¡Correcto! {given} = {result}.',
                solution: '{answer}. Así, {given} = {result}.',
              },
            ],
          },
          {
            type: 'order',
            cases: [
              {
                shape: 'brackets',
                kind: 'whole',
                prompt: 'Ahora con corchetes y un negativo:<br>{given}',
                ask: '¿Cuánto da?',
                hint: 'Une con una V lo que se opera, paso a paso: primero el corchete, después × y ÷, al final + y -.',
                ifRight: '¡Correcto! {given} = {result}.',
                solution:
                  'Primero el corchete, después × y ÷, al final + y -: {given} = {result}.',
              },
            ],
          },
        ],
        prompt: 'Calcule.',
        items: [
          '(12 ÷ 3) × 4 - 2 × 6',
          '15 ÷ (5 - 2) + 4 × 3',
          '[60 ÷ (-12)] + 5 × 3 - 16 ÷ 2',
        ],
        answers: ['4', '17', '2'],
      },
    ],
  },
  {
    id: 'g7-c026',
    number: 11,
    shortName: 'Propiedad distributiva',
    objective: 'Aplicar la propiedad distributiva.',
    bookPage: 34,
    exercises: [
      {
        number: 14,
        skill: 'Propiedad distributiva',
        page: 34,
        // Ejemplo 3.25: a model to copy the form, not the answers; the
        // repeated number in blue
        notebookExample: [
          '<mark class="notebook__sign">4</mark> × 7 + <mark class="notebook__sign">4</mark> × 3',
          '= <mark class="notebook__sign">4</mark> × (7 + 3)',
          '= 4 × 10',
          '= 40',
        ],
        practiceTemplate: {
          type: 'group',
          cases: [
            {
              step: 'group',
              side: 'front',
              op: '+',
              dots: true,
              prompt:
                '{repeated} filas de {first} y {repeated} filas de {second} son {repeated} filas de {inside}. Por eso el número que se repite se escribe una vez, y lo demás va entre paréntesis:<br>{marked} = {markedGrouped}',
              ask: '¿Cómo se agrupa {given}?',
              ifRight: '¡Correcto! {markedGrouped}.',
              solution:
                'El {mark} se repite: se escribe una vez, y lo demás va entre paréntesis: {markedGrouped}.',
            },
            {
              step: 'which',
              side: 'front',
              op: '+',
              prompt: 'Ahora tú:<br>{given}',
              ask: '¿Qué número se repite en {given}?',
              hint: 'Busca el número que está en las dos multiplicaciones.',
              ifRight: '¡Correcto! El {mark} se repite: {marked}.',
              solution: 'El {mark} está en las dos multiplicaciones: {marked}.',
            },
            {
              step: 'group',
              side: 'front',
              op: '+',
              prompt: 'Ahora tú:<br>{marked}',
              ask: '¿Cómo se agrupa {given}?',
              hint: 'El {mark} se escribe una vez. Lo demás va entre paréntesis.',
              ifRight: '¡Correcto! {markedGrouped}.',
              solution:
                'El {mark} se escribe una vez, y lo demás entre paréntesis: {markedGrouped}.',
            },
            {
              step: 'group',
              side: 'back',
              op: '-',
              prompt:
                'El número que se repite puede estar al final, y la resta se queda dentro del paréntesis:<br>{marked}',
              ask: '¿Cómo se agrupa {given}?',
              hint: 'El {mark} va una vez, al final. La resta no cambia.',
              ifRight: '¡Correcto! {markedGrouped}.',
              solution:
                'El {mark} va una vez, al final, y la resta se queda: {markedGrouped}.',
            },
            {
              step: 'value',
              side: 'back',
              op: '+',
              decimals: true,
              prompt:
                'Con decimales, agrupar ayuda: la suma del paréntesis da un número entero.<br>{marked}',
              ask: '¿Cuánto da?',
              hint: 'Agrupa: {markedGrouped}. Después, primero el paréntesis.',
              ifRight: '¡Correcto! {marked} = {markedGrouped} = {result}.',
              solution:
                '{marked} = {markedGrouped}. El paréntesis da {inside}, y {inside} × {mark} = {result}.',
            },
            {
              step: 'value',
              side: 'front',
              op: '-',
              prompt: 'Ahora sin ayuda:<br>{given}',
              ask: '¿Cuánto da?',
              ifRight: '¡Correcto! {marked} = {markedGrouped} = {result}.',
              solution:
                '{marked} = {markedGrouped}. El paréntesis da {inside}, y {mark} × {inside} = {result}.',
            },
          ],
        },
        prompt: 'Calcule aplicando la propiedad distributiva.',
        items: [
          '5 × 2 + 5 × 3',
          '8 × 4 - 3 × 4',
          '1.8 × 10 + 1.2 × 10',
          '2.5 × 6 + 0.5 × 6',
        ],
        answers: ['25', '20', '30', '18'],
      },
    ],
  },
  {
    id: 'g7-c027',
    number: 12,
    shortName: 'Problemas con negativos',
    objective:
      'Resolver problemas de la vida real utilizando el concepto de número negativo.',
    bookPage: 35,
    exercises: [
      {
        number: 15,
        skill: 'Calcular un promedio',
        page: 35,
        // A model to copy the form, not the answers: other grades
        notebookExample: [
          'Referencia: 70%',
          '63% → -7',
          '77% → +7',
          '70% → 0',
          '65% → -5',
          '-7 + 7 + 0 - 5 = -5',
          'La suma es menor que 0: no aprobó',
        ],
        practiceTemplate: [
          {
            type: 'reference',
            part: 1,
            reference: 70,
            cases: [
              {
                step: 'diff',
                shape: 'low',
                prompt:
                  'Se aprueba con {reference}%. Un estudiante tiene {firstGrade}%. Le faltan {size} puntos.<br>El {reference} es como el nivel del mar: lo que queda abajo es negativo, y lo que queda arriba es positivo.',
                ask: '¿Qué número representa los puntos que le faltan?',
                ifRight:
                  '¡Correcto! Le faltan {size} puntos, por eso es negativo: {firstDiff}.',
                solution:
                  'Le faltan {size} puntos para llegar a {reference}%. Lo que falta es negativo: {firstDiff}.',
              },
              {
                step: 'diff',
                shape: 'high',
                prompt:
                  'Se aprueba con {reference}%. Un estudiante tiene {firstGrade}%.',
                ask: '¿Qué número representa los puntos que le faltan o le sobran?',
                hint: '¿Le falta o le sobra? Si le sobra es positivo; si le falta, negativo.',
                ifRight:
                  '¡Correcto! Le sobran {size} puntos, por eso es positivo: {firstDiff}.',
                solution:
                  'Le sobran {size} puntos sobre {reference}%. Lo que sobra es positivo: {firstDiff}.',
              },
              {
                step: 'diff',
                shape: 'level',
                prompt:
                  'Se aprueba con {reference}%. Un estudiante tiene {firstGrade}%.',
                ask: '¿Qué número representa los puntos que le faltan o le sobran?',
                hint: 'Si no le falta ni le sobra, el número es 0.',
                ifRight: '¡Correcto! No le falta ni le sobra nada: es 0.',
                solution:
                  '{firstGrade}% es justo {reference}%: no le falta ni le sobra nada. Por eso es 0.',
              },
              {
                step: 'diff',
                shape: 'low',
                prompt:
                  'Se aprueba con {reference}%. Un estudiante tiene {firstGrade}%.',
                ask: '¿Qué número representa los puntos que le faltan o le sobran?',
                ifRight:
                  '¡Correcto! Le faltan {size} puntos, por eso es negativo: {firstDiff}.',
                solution:
                  'Le faltan {size} puntos para llegar a {reference}%. Lo que falta es negativo: {firstDiff}.',
              },
              {
                step: 'grade',
                shape: 'low',
                prompt:
                  'Se aprueba con {reference}%. Un estudiante tiene {firstDiff} respecto a {reference}%.',
                ask: '¿Qué nota tiene?',
                hint: 'Es negativo: le faltan {size} puntos para {reference}%.',
                ifRight:
                  '¡Correcto! Le faltan {size} puntos para {reference}%: tiene {firstGrade}%.',
                solution:
                  '{firstDiff} es negativo: le faltan {size} puntos. {reference} menos {size} es {firstGrade}%.',
              },
              {
                step: 'diff',
                shape: 'high',
                prompt:
                  'Ahora sin ayuda.<br>Se aprueba con {reference}%. Un estudiante tiene {firstGrade}%.',
                ask: '¿Qué número representa los puntos que le faltan o le sobran?',
                ifRight:
                  '¡Correcto! Le sobran {size} puntos, por eso es positivo: {firstDiff}.',
                solution:
                  'Le sobran {size} puntos sobre {reference}%. Lo que sobra es positivo: {firstDiff}.',
              },
            ],
          },
          {
            type: 'reference',
            part: 2,
            reference: 70,
            passed: 'Sí aprobó',
            failed: 'No aprobó',
            cases: [
              {
                step: 'pass',
                shape: 'two',
                prompt:
                  'Si un estudiante tiene {grades} y aprueba con un promedio de {reference}%, ¿aprobó?',
                ifRight:
                  '¡Correcto! Se compara cada nota con {reference}%: {diffs}. {expression} = {sum}. Lo que sobra tapa lo que falta: tiene justo el mínimo y aprobó.',
                solution:
                  'Se compara cada nota con {reference}%: {diffs}. {expression} = {sum}. Lo que sobra tapa lo que falta: tiene justo el mínimo y aprobó.',
              },
              {
                step: 'diff',
                shape: 'two',
                prompt: 'Ahora tú. Un estudiante tiene {grades}.',
                ask: '¿Cuánto es {firstGrade}% respecto a {reference}%?',
                hint: 'Mira la barra: queda abajo de la línea, así que le falta.',
                ifRight:
                  '¡Correcto! {firstGrade}% es {firstDiff} respecto a {reference}%.',
                solution:
                  'La barra de {firstGrade}% queda abajo de la línea: le faltan puntos para {reference}%, entonces es {firstDiff}.',
              },
              {
                step: 'sum',
                shape: 'over',
                sameAsBefore: true,
                prompt:
                  'Un estudiante tiene {grades}.<br>Respecto a {reference}%: {diffs}.',
                ask: '¿Cuánto da {expression}?',
                hint: 'Suma lo que sobra y resta lo que falta.',
                ifRight: '¡Correcto! {expression} = {sum}.',
                solution:
                  'Lo que sobra tapa lo que falta: {expression} = {sum}.',
              },
              {
                step: 'pass',
                shape: 'zero',
                prompt:
                  'Si un estudiante tiene {grades} y aprueba con un promedio de {reference}%, ¿aprobó?',
                hint: 'Si la suma da 0, el promedio es justo el mínimo, y el mínimo sí aprueba.',
                ifRight:
                  '¡Correcto! {expression} = {sum}: tiene justo el mínimo, y el mínimo sí aprueba.',
                solution:
                  '{expression} = {sum}: tiene justo el mínimo, y el mínimo sí aprueba.',
              },
              {
                step: 'pass',
                shape: 'under',
                prompt:
                  'Si un estudiante tiene {grades} y aprueba con un promedio de {reference}%, ¿aprobó?',
                hint: 'Compara cada nota con {reference}% y suma. Si da menos que 0, no llega al mínimo.',
                ifRight:
                  '¡Correcto! La suma es {sum}: le falta para el mínimo, no aprobó.',
                solution:
                  '{expression} = {sum}. Es menor que 0: le falta para llegar a {reference}%, no aprobó.',
              },
              {
                step: 'pass',
                shape: 'zero',
                prompt:
                  'Si un estudiante tiene {grades} y aprueba con un promedio de {reference}%, ¿aprobó?',
                ifRight: '¡Correcto! {expression} = {sum}: aprobó.',
                solution:
                  'Diferencias: {diffs}. {expression} = {sum}. Con 0 tiene justo el mínimo, así que aprobó.',
              },
            ],
          },
        ],
        prompt:
          'Para que un alumno apruebe la asignatura necesita un promedio mínimo de 70%. Un alumno obtuvo las cuatro calificaciones siguientes: 64%, 80%, 70% y 66%. ¿Aprobó la asignatura?',
        items: [],
        // Average: (64 + 80 + 70 + 66) ÷ 4 = 70
        answer: 'Sí aprobó: su promedio es 70%',
      },
    ],
  },
];
