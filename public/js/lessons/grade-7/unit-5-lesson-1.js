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
