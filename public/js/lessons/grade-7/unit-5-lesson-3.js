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
        illustration: {
          name: 'line-point',
          line: 'm',
          point: 'P',
          outside: true,
        },
        // ADR 0169: one arc from P cuts m twice; then the bisector of those cuts
        practiceTemplate: {
          type: 'perpendicular-point',
          step: {
            question: 'Construya la recta perpendicular a m que pasa por {p}.',
            label: 'Perpendicular',
            solution:
              'El arco desde {p} corta m en {a} y en {b}. Los arcos desde {a} y desde {b}, con la misma abertura, se cruzan: la recta por {p} y ese cruce es perpendicular a m.',
            equation: ['Perpendicular\u00a0a\u00a0m\u00a0por\u00a0{p}'],
            ifMistake: {
              wrong:
                'La recta debe pasar por {p} y por el cruce de los arcos de {a} y de {b}.',
              'wrong-opening':
                'Los dos arcos, desde {a} y desde {b}, necesitan la misma abertura.',
            },
          },
          cases: [
            {
              prompt: 'Construya la perpendicular con el compás.',
              ifRight:
                '¡Bien! La recta pasa por {p} y forma un ángulo recto con m.',
              solution:
                'Un arco desde {p} para cortar m; luego arcos desde {a} y {b} con la misma abertura.',
            },
            {
              prompt: 'Construya la perpendicular con el compás.',
              ifRight:
                '¡Bien! La recta pasa por {p} y forma un ángulo recto con m.',
              solution:
                'Un arco desde {p} para cortar m; luego arcos desde {a} y {b} con la misma abertura.',
            },
          ],
        },
      },
      // Figure in the book: Triangle ABC.
      {
        number: 3,
        page: 112,
        prompt:
          'Utilizando regla y compás trace la mediatriz del segmento BC del triángulo ABC.',
        items: [],
        inClass: true,
        // The book's figure, so the family sees what the homework is about
        illustration: { name: 'triangle', letters: ['A', 'B', 'C'] },
        practiceTemplate: {
          type: 'mediatrix',
          step: {
            question:
              'Construya la mediatriz del lado {side} del triángulo {name}.',
            label: 'Mediatriz',
            solution:
              'Cada cruce está a igual distancia de {a} y de {b}: la recta por los dos cruces es la mediatriz de {side}.',
            equation: ['Mediatriz\u00a0de\u00a0{side}'],
            ifMistake: {
              wrong: 'La recta pasa por los dos cruces de los arcos.',
              'wrong-side':
                'Se pide el lado {side}: la aguja va en {a} y en {b}.',
              'wrong-opening':
                'Los dos arcos necesitan la misma abertura. Así cada cruce está a igual distancia de {a} y de {b}.',
            },
          },
          cases: [
            {
              prompt: 'Construya la mediatriz con el compás.',
              ifRight:
                '¡Bien! La recta pasa por el punto medio de {side} y es perpendicular a {side}.',
              solution:
                'Un arco desde {a}, otro desde {b} con la misma abertura, y la recta por los dos cruces.',
            },
            {
              prompt: 'Construya la mediatriz con el compás.',
              ifRight:
                '¡Bien! La recta pasa por el punto medio de {side} y es perpendicular a {side}.',
              solution:
                'Un arco desde {a}, otro desde {b} con la misma abertura, y la recta por los dos cruces.',
            },
          ],
        },
      },
      // Figure in the book: Three points A, B and C.
      {
        number: 4,
        page: 113,
        prompt:
          'Encuentre el punto O que dista lo mismo de los 3 puntos A, B y C. Sugerencia: Trace los segmentos AB y BC y construya sus mediatrices.',
        items: [],
        // The book's figure; each family draws its own three points
        illustration: { name: 'three-points', letters: ['A', 'B', 'C'] },
        practiceTemplate: {
          type: 'circumcentre',
          step: {
            question:
              'Trace las mediatrices de {a}{b} y de {b}{c}. Donde se cortan está O.',
            label: 'Punto O',
            solution:
              'En la mediatriz de {a}{b}, O está igual de lejos de {a} y de {b}. En la de {b}{c}, de {b} y de {c}. Donde se cortan, está igual de lejos de los tres.',
            equation: ['O{a}\u00a0=\u00a0O{b}\u00a0=\u00a0O{c}'],
            ifMistake: {
              wrong: 'O está donde se cortan las dos mediatrices.',
              'wrong-opening':
                'Los dos arcos de un segmento necesitan la misma abertura. Así cada cruce está a igual distancia de sus extremos.',
            },
          },
          cases: [
            {
              prompt: 'Encuentre el punto O, que está igual de lejos de {a}, {b} y {c}.',
              ifRight: '¡Bien! O está a la misma distancia de {a}, {b} y {c}.',
              solution:
                'La mediatriz de {a}{b}, la mediatriz de {b}{c}, y O donde se cortan.',
            },
            {
              prompt: 'Encuentre el punto O, que está igual de lejos de {a}, {b} y {c}.',
              ifRight: '¡Bien! O está a la misma distancia de {a}, {b} y {c}.',
              solution:
                'La mediatriz de {a}{b}, la mediatriz de {b}{c}, y O donde se cortan.',
            },
          ],
        },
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
        // The book's two cases: a) P above m, b) P below m
        illustration: {
          name: 'line-point',
          line: 'm',
          point: 'P',
          outside: true,
          both: true,
        },
        // The perpendicular of 3.2, then one tap on O
        practiceTemplate: {
          type: 'point-distance',
          step: {
            question:
              'Trace la perpendicular a m por {p} y toque O, donde corta m.',
            label: 'Distancia',
            solution:
              'PO\u00a0es perpendicular a m. Los otros segmentos de {p} a m, como PA y PB, son inclinados y más largos.',
            equation: ['Distancia\u00a0=\u00a0PO'],
            ifMistake: {
              wrong:
                'La recta debe pasar por {p} y por el cruce de los arcos de {a} y de {b}.',
              'wrong-opening':
                'Los dos arcos, desde {a} y desde {b}, necesitan la misma abertura.',
              oblique:
                'Ese segmento es inclinado: es más largo que PO. O está donde la perpendicular corta m.',
            },
          },
          cases: [
            {
              prompt:
                'Busque la distancia de {p} a m: el camino más corto de {p} hasta m.',
              ifRight:
                '¡Bien! PO\u00a0es perpendicular a m: es la distancia de {p} a m.',
              solution:
                'La perpendicular a m por {p}; O donde corta m. PO\u00a0es la distancia.',
            },
            {
              prompt:
                'Busque la distancia de {p} a m: el camino más corto de {p} hasta m.',
              ifRight:
                '¡Bien! PO\u00a0es perpendicular a m: es la distancia de {p} a m.',
              solution:
                'La perpendicular a m por {p}; O donde corta m. PO\u00a0es la distancia.',
            },
          ],
        },
      },
    ],
  },
];
