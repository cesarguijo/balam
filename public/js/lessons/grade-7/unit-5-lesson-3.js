// Unit 5, Lesson 3: perpendicularity. Moved from the catalog as it was (ADR 0021); help,
// answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c078',
    number: 1,
    shortName: 'Rectas perpendiculares',
    objective:
      'Definir y designar dos rectas perpendiculares. Construir rectas perpendiculares.',
    bookPage: 108,
    exercises: [
      // Figure in the book: Line m with point F on it.
      {
        number: 1,
        page: 108,
        prompt:
          'Construya la perpendicular a la recta m y que pase por el punto F.',
        items: [],
        inClass: true,
        // The book's figure, so the family sees what the homework is about
        illustration: { name: 'line-point', line: 'm', point: 'F' },
        // It is the bisector of the straight angle at F (class 77)
        practiceTemplate: {
          type: 'perpendicular',
          step: {
            question: 'Construya la perpendicular a la recta m que pasa por F.',
            label: 'Perpendicular',
            solution:
              'La perpendicular pasa por F y por donde se cruzan los arcos: n\u00a0⊥\u00a0m.',
            equation: ['n\u00a0⊥\u00a0m'],
            ifMistake: {
              wrong:
                'La recta sale de F y pasa por donde se cruzan los dos últimos arcos.',
            },
          },
          cases: [
            {
              prompt: 'Construya la perpendicular con el compás.',
              ifRight:
                '¡Bien! La recta n forma ángulos rectos con m: n\u00a0⊥\u00a0m.',
              solution:
                'Arco desde F, arcos desde A y B, y la recta por F y por el cruce.',
            },
            {
              prompt: 'Construya la perpendicular con el compás.',
              ifRight:
                '¡Bien! La recta n forma ángulos rectos con m: n\u00a0⊥\u00a0m.',
              solution:
                'Arco desde F, arcos desde A y B, y la recta por F y por el cruce.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c079',
    number: 2,
    shortName: 'Mediatriz',
    objective:
      'Definir la mediatriz de un segmento. Construir la mediatriz de un segmento. Construir el punto que dista lo mismo de tres puntos no alineados.',
    bookPage: 110,
    exercises: [
      // Figure in the book: Line m with point P above it.
      {
        number: 2,
        page: 110,
        prompt:
          'Construya la recta perpendicular a la recta m que pasa por el punto P fuera de ella.',
        items: [],
      },
      // Figure in the book: Triangle ABC.
      {
        number: 3,
        page: 112,
        prompt:
          'Utilizando regla y compás trace la mediatriz del segmento BC del triángulo ABC.',
        items: [],
      },
      // Figure in the book: Three points A, B and C.
      {
        number: 4,
        page: 113,
        prompt:
          'Encuentre el punto O que dista lo mismo de los 3 puntos A, B y C. Sugerencia: Trace los segmentos AB y BC y construya sus mediatrices.',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c080',
    number: 3,
    shortName: 'Distancia punto-recta',
    objective:
      'Construir la recta que pasa por un punto exterior a una recta dada y es perpendicular a esta, usando la mediatriz. Encontrar la distancia entre un punto exterior a una recta y esta.',
    bookPage: 114,
    exercises: [
      // Figure in the book: Two cases of line m with point P: a) P above m, b) P below m.
      {
        number: 5,
        page: 115,
        prompt:
          'Encuentre el punto O en la recta m tal que la longitud del segmento PO sea la distancia entre el punto P y la recta m.',
        items: [],
      },
    ],
  },
];
