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
        skill: 'Trazar un segmento con la regla',
        // The book's example 2.4, from the 0 of a real ruler (ADR 0150)
        workedExample: {
          text: 'Para trazar FG\u00a0=\u00a04\u00a0cm: pon el <b>0</b> de la regla en F y marca G donde está el 4. De un número al siguiente hay 1\u00a0cm. Las rayitas pequeñas son milímetros.',
        },
        notebookExample: [
          'Marca F y pon ahí el 0 de la regla.',
          'Marca G donde está el 4.',
          'Une F con G: FG\u00a0=\u00a04\u00a0cm',
        ],
        keyIdea:
          'Para medir un segmento, el 0 de la regla va en un extremo y se lee el número del otro.',
        practiceTemplate: {
          type: 'segment-length',
          cases: [
            {
              step: 'place',
              mustBeRight: true,
              prompt: 'Coloca la regla con el 0 en el punto {a}.',
              hint: 'Desliza la regla con el dedo.',
              ifWrong:
                'El número 0 va justo sobre {a}. La orilla de la regla no es el 0.',
              ifRight: '¡Correcto! Siempre se empieza así: el 0 en un extremo.',
              solution:
                'Desliza la regla hasta que el número 0 quede sobre {a}.',
            },
            {
              step: 'guided',
              mustBeRight: true,
              prompt: 'Traza el segmento {a}{b} de {n}\u00a0cm.',
              hint: 'El 0 de la regla ya está en {a}. Toca {a} y después el lugar de {b}.',
              ifWrong:
                'Toca {a} y después el cruce que está junto al {n} de la regla.',
              ifOffByOne:
                'Cuenta de número en número: del 0 al 1 hay 1\u00a0cm. {b} va junto al {n}.',
              ifRight:
                '¡Correcto! Del 0 al {n} hay {n}\u00a0cm: {a}{b}\u00a0=\u00a0{n}\u00a0cm.',
              solution:
                'Toca {a} y después el cruce que está junto al {n} de la regla.',
            },
            {
              step: 'line-up',
              mustBeRight: true,
              prompt: 'Traza el segmento {a}{b} de {n}\u00a0cm.',
              hint: 'Primero desliza la regla hasta que su 0 quede en {a}. Puedes girarla.',
              ifWrong: 'Pon el 0 de la regla en {a} y marca {b} junto al {n}.',
              ifOffByOne:
                'Cuenta de número en número: pon el 0 en {a} y {b} junto al {n}.',
              ifRight: '¡Correcto! Pusiste {a}{b}\u00a0=\u00a0{n}\u00a0cm.',
              solution:
                'Desliza la regla hasta que su 0 quede en {a}. Toca {a} y después el cruce que está junto al {n}.',
            },
            {
              step: 'broken',
              prompt: 'Esta regla no empieza en {a}.',
              ask: '¿Cuánto mide {a}{b}?',
              ifRight:
                '¡Correcto! De {from} a {to} hay {n}\u00a0cm: {to}\u00a0−\u00a0{from}\u00a0=\u00a0{n}.',
              solution:
                '{a} está en {from} y {b} en {to}. Se cuentan los centímetros entre los dos: {to}\u00a0−\u00a0{from}\u00a0=\u00a0{n}\u00a0cm.',
            },
            {
              step: 'review',
              prompt: 'Repaso: mira la recta {a}{b}.',
              ask: '¿Cuánto mide?',
              ifRight:
                '¡Correcto! Una recta no tiene fin. Un segmento sí, por eso se puede medir.',
              solution:
                'La recta no tiene principio ni fin, aunque el dibujo sí se acabe. Por eso no se puede medir.',
            },
          ],
        },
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
        skill: 'Usar el punto medio de un segmento',
        workedExample: {
          text: 'M es el <b>punto medio</b> de AC: está en AC y MA mide lo mismo que MC. Si AM\u00a0=\u00a07\u00a0cm, entonces MC\u00a0=\u00a07\u00a0cm y AC\u00a0=\u00a014\u00a0cm.',
        },
        keyIdea:
          'El punto medio parte el segmento en dos segmentos congruentes (que miden lo mismo).',
        // The idea of the class: midpoint, bisector, then the calculation
        practiceTemplate: {
          type: 'midpoint',
          cases: [
            {
              step: 'middle',
              mustBeRight: true,
              prompt: 'Arrastra P hasta el punto medio de {a}{b}.',
              ifWrong:
                'El punto medio está sobre {a}{b}, y P{a} mide lo mismo que P{b}.',
              ifRight:
                '¡Correcto! P está sobre {a}{b} y lo parte en dos segmentos congruentes: es el punto medio.',
              solution:
                'El punto medio de {a}{b} está sobre el segmento, a la misma distancia de {a} que de {b}.',
            },
            {
              step: 'bisector',
              mustBeRight: true,
              prompt:
                'Arrastra P a un lugar fuera de {a}{b} donde P{a} y P{b} sean congruentes.',
              ifWrong:
                'P{a} y P{b} deben medir lo mismo, y P no puede estar sobre {a}{b}.',
              ifRight:
                '¡Correcto! P{a} y P{b} miden lo mismo. Todos los puntos así forman la recta que cruza {a}{b} por su punto medio: el <b>bisector</b>.',
              solution:
                'Sube o baja (o mueve a un lado) desde el punto medio de {a}{b}: ahí P{a} y P{b} siguen midiendo lo mismo.',
            },
            {
              step: 'length',
              prompt:
                'M es el punto medio de AC y AM\u00a0=\u00a0{half}\u00a0cm.',
              ask: '¿Cuánto mide AC?',
              ifRight:
                '¡Correcto! MC también mide {half}\u00a0cm, así que AC\u00a0=\u00a0{half}\u00a0+\u00a0{half}\u00a0=\u00a0{whole}\u00a0cm.',
              solution:
                'M es el punto medio: MC\u00a0=\u00a0AM\u00a0=\u00a0{half}\u00a0cm. Entonces AC\u00a0=\u00a0{half}\u00a0+\u00a0{half}\u00a0=\u00a0{whole}\u00a0cm.',
            },
          ],
        },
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
