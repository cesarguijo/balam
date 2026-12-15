// Unit 4, Lesson 2: segments, midpoint and collinear points. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c071',
    number: 1,
    shortName: 'Segmentos y rayos',
    objective:
      'Definir y designar segmentos y rayos. Encontrar la longitud de un segmento.',
    bookPage: 88,
    exercises: [
      {
        number: 1,
        page: 90,
        prompt: 'Trace el segmento AB con 8 cm de longitud.',
        items: [],
      },
      // Figure in the book: Segment FH with point G near H.
      {
        number: 2,
        page: 90,
        prompt:
          'El punto G está en el segmento FH, tal como se muestra en la figura. Si FH = 9 y GH = 2, ¿cuál es la longitud del segmento FG?',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c072',
    number: 2,
    shortName: 'Punto medio',
    objective:
      'Definir la congruencia de segmentos. Definir el punto medio de un segmento. Definir y trazar el bisector de un segmento.',
    bookPage: 91,
    exercises: [
      // Figure in the book: Segment AC with midpoint B; AB = 3.
      {
        number: 3,
        page: 93,
        prompt:
          'El punto B es el punto medio del segmento AC. Si AB = 3, encuentre la longitud del segmento AC.',
        items: [],
      },
      // Figure in the book: Segment PT with points Q, R, S; PQ = 1, RS = 2, ST = 3.
      {
        number: 4,
        page: 93,
        prompt:
          'Si PT = 10, identifique cuál de los siguientes puntos es el punto medio del segmento PT. Explique por qué.',
        items: [],
      },
    ],
  },
  {
    id: 'g7-c073',
    number: 3,
    shortName: 'Puntos colineales',
    objective: 'Definir puntos colineales.',
    bookPage: 94,
    exercises: [
      // Figure in the book: Segment FH with midpoint G.
      {
        number: 5,
        page: 94,
        prompt:
          'El punto G es el punto medio del segmento FH. Trace a lo sumo 3 bisectores del segmento FH.',
        items: [],
      },
      // Figure in the book: Two sets of three points: a) A, B, C; b) D, E, F.
      {
        number: 6,
        page: 95,
        prompt:
          '¿En cuál de los siguientes casos los tres puntos presentados son colineales?',
        items: ['A, B y C', 'D, E y F'],
      },
      // Figure in the book: Seven scattered points A to G.
      {
        number: 7,
        page: 96,
        prompt:
          'Encuentre los tres puntos colineales y trace la recta que los contiene.',
        items: [],
      },
    ],
  },
];
