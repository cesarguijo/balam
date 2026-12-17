// Unit 5, Lesson 1: angles. Moved from the catalog as it was (ADR 0021); help,
// answer keys and practice come class by class.

/** The words of the classify practice, shared by its cases (class 76, exercise 3). */
const CLASSIFY = {
  prompt: 'Clasifique ∠A según su medida.',
  ifRight: '¡Bien! ∠A es {kindName}: {definition}.',
  solution: '∠A es {kindName}: {definition}.',
};

export const CLASSES = [
  {
    id: 'g7-c075',
    number: 1,
    shortName: 'Ángulos',
    objective:
      'Definir y designar ángulos. Medir y construir ángulos usando el transportador.',
    bookPage: 100,
    exercises: [
      // Figure in the book: Three angles x, y and z.
      {
        number: 1,
        page: 101,
        prompt:
          'Utilizando el transportador encuentre la medida de los ángulos x, y y z.',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c076',
    number: 2,
    shortName: 'Clasificar ángulos',
    objective:
      'Clasificar ángulos según su medida. Encontrar la medida de los ángulos formados por dos rectas que se cortan en un punto, dada la medida de uno de ellos.',
    bookPage: 102,
    exercises: [
      {
        number: 2,
        page: 102,
        prompt:
          'Con la ayuda del transportador, trace los ángulos cuya medida sea la siguiente:',
        items: ['45°', '140°', '160°'],
      },
      {
        number: 3,
        page: 103,
        prompt: 'Escriba qué tipo de ángulo son ∠A, ∠B y ∠C según su medida:',
        items: ['m∠A = 180°', 'm∠B = 30°', 'm∠C = 150°'],
        // Another angle than the homework's, written in two lines as the pupil
        // will: the claim, then its reason with the measure (ADR 0166)
        notebookExample: {
          statement: 'Escriba qué tipo de ángulo es ∠P: m∠P\u00a0=\u00a0120°.',
          angle: { letters: ['Q', 'P', 'R'], degrees: 120, slant: 0 },
          lines: [
            '<span class="notebook__words">Afirmación:</span> ∠P\u00a0es\u00a0obtuso.',
            '<span class="notebook__words">Razón:</span> 90°\u00a0<\u00a0m∠P\u00a0<\u00a0180°',
          ],
        },
        // Two steps per angle (ADR 0166): the kind, then its definition with the measure
        practiceTemplate: {
          type: 'angle-kind',
          kinds: {
            acute: 'agudo',
            right: 'recto',
            obtuse: 'obtuso',
            straight: 'llano',
          },
          definitions: {
            acute: '0°\u00a0<\u00a0m∠A\u00a0<\u00a090°',
            right: 'm∠A\u00a0=\u00a090°',
            obtuse: '90°\u00a0<\u00a0m∠A\u00a0<\u00a0180°',
            straight: 'm∠A\u00a0=\u00a0180°',
          },
          steps: {
            kind: {
              question:
                '¿Qué tipo de ángulo es ∠A, si m∠A\u00a0=\u00a0{degrees}?',
              label: 'Afirmación',
              solution: '∠A\u00a0es\u00a0{kindName}.',
              ifMistake: {
                acute: 'Agudo es menor que 90°. Este mide {measure}.',
                right: 'Recto es exactamente 90°. Este mide {measure}.',
                obtuse:
                  'Obtuso es más de 90° y menos de 180°. Este mide {measure}.',
                straight: 'Llano es exactamente 180°. Este mide {measure}.',
              },
            },
            reason: {
              question: '¿Qué definición lo explica?',
              label: 'Razón',
              solution: '{kindName}: {definition}.',
              ifMistake: {
                acute:
                  'Esa definición dice que mide menos de 90°. Este mide {measure}.',
                right:
                  'Esa definición dice que mide exactamente 90°. Este mide {measure}.',
                obtuse:
                  'Esa definición dice que mide entre 90° y 180°. Este mide {measure}.',
                straight:
                  'Esa definición dice que mide exactamente 180°. Este mide {measure}.',
              },
            },
          },
          // The same words on every case; only the angle changes
          cases: [
            { kind: 'acute', steps: ['kind', 'reason'], ...CLASSIFY },
            { kind: 'right', steps: ['kind', 'reason'], ...CLASSIFY },
            { kind: 'obtuse', steps: ['kind', 'reason'], ...CLASSIFY },
            { kind: 'straight', steps: ['kind', 'reason'], ...CLASSIFY },
          ],
        },
      },
      {
        number: 4,
        page: 104,
        prompt: 'Encuentre la medida del ∠x si:',
        items: [
          '∠x es el ángulo complementario del ángulo cuya medida es 25°.',
          '∠x es el ángulo suplementario del ángulo cuya medida es 50°.',
        ],
        // Other measures than the homework's (25° and 50°) and than the
        // practice's (multiples of 5), written as the pupil will: three lines
        notebookExample: {
          anglePairs: [
            {
              title: 'Ejemplo 1',
              statement: 'Encuentre ∠x, el complementario de 32°.',
              figure: { given: 32, total: 90, label: '32°' },
              lines: [
                '<span class="notebook__words">Afirmación:</span> m∠x\u00a0+\u00a032°\u00a0=\u00a090°',
                '<span class="notebook__words">Razón:</span> Son complementarios: suman 90°',
                '<span class="notebook__words">Afirmación:</span> m∠x\u00a0=\u00a090°\u00a0−\u00a032°',
                '<span class="notebook__words">Razón:</span> Transponer: el 32 que suma pasa restando',
                '<span class="notebook__words">Resultado:</span> m∠x\u00a0=\u00a058°',
              ],
            },
            {
              title: 'Ejemplo 2',
              statement: 'Encuentre ∠x, el suplementario de 112°.',
              figure: { given: 112, total: 180, label: '112°' },
              lines: [
                '<span class="notebook__words">Afirmación:</span> m∠x\u00a0+\u00a0112°\u00a0=\u00a0180°',
                '<span class="notebook__words">Razón:</span> Son suplementarios: suman 180°',
                '<span class="notebook__words">Afirmación:</span> m∠x\u00a0=\u00a0180°\u00a0−\u00a0112°',
                '<span class="notebook__words">Razón:</span> Transponer: el 112 que suma pasa restando',
                '<span class="notebook__words">Resultado:</span> m∠x\u00a0=\u00a068°',
              ],
            },
          ],
        },
        // Three lines, each with its reason (ADR 0166): the sum, the rest, the result
        practiceTemplate: {
          type: 'angle-pair',
          // What each task is called and what its angles add up to
          tasks: {
            complement: { total: 90, name: 'complementarios' },
            supplement: { total: 180, name: 'suplementarios' },
          },
          steps: {
            total: {
              question: 'Escriba la suma de los dos ángulos.',
              label: 'Afirmación',
              solution: 'm∠x\u00a0+\u00a0{given}°\u00a0=\u00a0{total}°',
              boxLabel: 'Grados que suman',
              equation: ['m∠x\u00a0+\u00a0{given}°', '=', 'result', '°'],
              ifMistake: {
                'used-180':
                  'Mira el dibujo: x y {given}° forman una esquina de escuadra, 90°.',
              },
            },
            'sum-reason': {
              question: '¿Por qué suman {total}°?',
              label: 'Razón',
              solution: 'Son {name}: suman {total}°.',
              options: {
                complement: 'Son complementarios: suman 90°',
                supplement: 'Son suplementarios: suman 180°',
              },
              ifMistake: {
                complement:
                  'Complementarios suman 90°. Aquí los dos ángulos forman una línea recta: 180°.',
                supplement:
                  'Suplementarios suman 180°. Aquí los dos ángulos forman una esquina de escuadra: 90°.',
              },
            },
            rest: {
              question: 'Despeje m∠x.',
              label: 'Afirmación',
              solution: 'm∠x\u00a0=\u00a0{total}°\u00a0−\u00a0{given}°',
              boxLabel: 'Grados que suman',
              equation: ['m∠x', '=', 'result', '°\u00a0−\u00a0{given}°'],
              ifMistake: {
                'used-180':
                  'Mira el dibujo: x y {given}° forman una esquina de escuadra, 90°.',
              },
            },
            'rest-reason': {
              question: '¿Por qué el {given} pasa restando?',
              label: 'Razón',
              solution: 'Transponer: el {given} que suma pasa restando.',
              options: {
                subtract: 'Transponer: el {given} que suma pasa restando',
                add: 'Transponer: el {given} que suma pasa sumando',
                multiply: 'Transponer: el {given} que suma pasa multiplicando',
              },
              ifMistake: {
                add: 'Al pasar al otro lado, la suma se deshace con una resta.',
                multiply:
                  'Al pasar al otro lado, la suma se deshace con una resta, no con una multiplicación.',
              },
            },
            result: {
              question: 'Escriba el resultado.',
              label: 'Resultado',
              solution: 'm∠x\u00a0=\u00a0{result}°',
              boxLabel: 'Grados de x',
              equation: ['m∠x', '=', 'result', '°'],
              ifMistake: {
                'used-180':
                  'Mira el dibujo: x y {given}° forman una esquina de escuadra, 90°.',
              },
            },
          },
          cases: [
            {
              task: 'complement',
              steps: ['total', 'sum-reason', 'rest', 'rest-reason', 'result'],
              prompt:
                'Encuentre la medida del ∠x, el ángulo complementario de {given}°.',
              ifRight: '¡Bien! m∠x\u00a0=\u00a0{result}°.',
              solution:
                'm∠x\u00a0+\u00a0{given}°\u00a0=\u00a090°, así que m∠x\u00a0=\u00a0{result}°.',
            },
            {
              task: 'supplement',
              steps: ['total', 'sum-reason', 'rest', 'rest-reason', 'result'],
              prompt:
                'Encuentre la medida del ∠x, el ángulo suplementario de {given}°.',
              ifRight: '¡Bien! m∠x\u00a0=\u00a0{result}°.',
              solution:
                'm∠x\u00a0+\u00a0{given}°\u00a0=\u00a0180°, así que m∠x\u00a0=\u00a0{result}°.',
            },
          ],
        },
      },
      // Figure in the book: Three lines crossing at one point; angles a, b, c, d, 35° and 80°.
      {
        number: 5,
        page: 105,
        prompt: 'Encuentre las medidas de los ángulos a, b, c y d.',
        items: [],
      },
    ],
  },
];
