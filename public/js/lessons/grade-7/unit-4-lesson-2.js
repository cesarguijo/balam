// Unit 4, Lesson 2: segments, midpoint and collinear points. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

import { CONGRUENT_SEGMENTS } from '../warm-ups.js';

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
          '<span class="notebook__words">Marca F y pon ahí el 0 de la regla.</span>',
          'Marca G donde está el 4.',
          'Une F con G: FG\u00a0=\u00a04\u00a0cm',
        ],
        keyIdea:
          'Para medir un segmento, el 0 de la regla va en un extremo y se lee el número del otro.',
        practiceTemplate: {
          type: 'segment-length',
          cases: [
            // The book's example 2.1 (ADR 0158): a ray starts at a point
            {
              step: 'ray',
              mustBeRight: true,
              prompt: 'Traza el rayo {a}{b}.',
              hint: 'Un rayo empieza en un punto y sigue sin fin hacia un solo lado.',
              ifMistake: {
                backwards:
                  'Ese rayo empieza en {b}: es el rayo {b}{a}. El rayo {a}{b} empieza en {a}. Toca {a} primero y después {b}.',
                other:
                  'El rayo {a}{b} empieza en {a} y pasa por {b}. Toca {a} primero y después {b}.',
              },
              ifRight:
                '¡Correcto! El rayo {a}{b} empieza en {a}, pasa por {b} y sigue sin fin.',
              solution: 'Toca {a} primero, donde empieza, y después {b}.',
            },
            {
              step: 'ray-name',
              prompt: 'Mira este rayo.',
              ask: '¿Cómo se llama?',
              ifRight: '¡Correcto! Primero va el punto donde empieza: {a}.',
              solution:
                'Empieza en {a}, el extremo sin flecha. Primero se escribe el punto donde empieza: rayo\u00a0{a}{b}.',
            },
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
            // The book's example 2.3 (ADR 0158): distance
            {
              step: 'shortest',
              prompt: 'Hay tres caminos de {a} a {b}.',
              ask: '¿Cuál es el más corto?',
              ifRight:
                '¡Correcto! El camino más corto entre dos puntos es el segmento que los une. Su longitud es la distancia: {a}{b}\u00a0=\u00a0{n}\u00a0cm.',
              solution:
                'El segmento {a}{b} mide {n}\u00a0cm, menos que los otros dos caminos. Su longitud es la distancia de {a} a {b}.',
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
        workedExample: {
          text: 'El punto K está en el segmento JL. Si JL\u00a0=\u00a014 y KL\u00a0=\u00a06, ¿cuál es la longitud del segmento JK? Las dos partes forman el todo: JK\u00a0+\u00a0KL\u00a0=\u00a0JL. Entonces JK\u00a0=\u00a014\u00a0−\u00a06\u00a0=\u00a0<b>8</b>.',
        },
        // Another segment than the homework's, with its figure
        notebookExample: {
          statement:
            'El punto K está en el segmento JL. Si JL\u00a0=\u00a014 y KL\u00a0=\u00a06, ¿cuál es la longitud del segmento JK?',
          segment: { points: ['J', 'K', 'L'], whole: 14, known: 6 },
          lines: [
            'JK\u00a0+\u00a0KL\u00a0=\u00a0JL',
            'JK\u00a0+\u00a06\u00a0=\u00a014',
            'JK\u00a0=\u00a014\u00a0−\u00a06',
            'JK\u00a0=\u00a08',
          ],
        },
        keyIdea:
          'Las dos partes de un segmento, juntas, miden lo mismo que el segmento completo.',
        // Guided steps with help that fades (ADR 0151). {whole} is FH,
        // {known} is GH and {unknown} is FG, with the letters drawn.
        practiceTemplate: {
          type: 'segment-steps',
          // The five steps of the whole problem (ADR 0151). Each one is
          // practiced alone (ADR 0152); the whole problem comes later.
          steps: [
            {
              step: 'labels',
              input: 'label',
              question: 'Pon en la figura los datos que conoces.',
              label: 'Datos',
              solution:
                '{wholeLength} va en {whole} y {knownLength} va en {known}.',
              ifMistake: {
                'whole-misplaced':
                  '{wholeLength} es todo {whole}, de {first} a {last}.',
                'known-misplaced':
                  '{knownLength} es {known}, de {middle} a {last}.',
                missing: 'Falta un número: ponlo en el segmento que mide.',
              },
            },
            {
              step: 'relation',
              input: 'tiles',
              question: '¿Qué relación hay entre las tres longitudes?',
              label: 'Relación',
              solution: '{unknown}\u00a0+\u00a0{known}\u00a0=\u00a0{whole}',
              ifMistake: {
                'whole-as-part':
                  '{whole} contiene a los otros dos: es el segmento completo.',
              },
            },
            {
              step: 'values',
              input: 'number',
              question: 'Cambia las longitudes que ya conoces.',
              label: 'Sustituir',
              solution:
                '{unknown}\u00a0+\u00a0{knownLength}\u00a0=\u00a0{wholeLength}',
              ifMistake: {
                swapped:
                  'Revisa en la figura cuánto mide {whole} y cuánto mide {known}.',
              },
            },
            {
              step: 'isolate',
              input: 'tiles',
              question: 'Deja {unknown} sola en un lado.',
              label: 'Despejar',
              solution:
                '{unknown}\u00a0=\u00a0{wholeLength}\u00a0−\u00a0{knownLength}',
              ifMistake: {
                'kept-plus': 'El {knownLength} sumaba: pasa restando.',
              },
            },
            {
              step: 'answer',
              input: 'number',
              question: '¿Cuánto mide {unknown}? Comprueba con la figura.',
              label: 'Respuesta',
              solution: '{unknown}\u00a0=\u00a0{unknownLength}',
              ifMistake: {
                'too-long':
                  '{unknown} es parte de {whole}: no puede pasar de {wholeLength}.',
              },
            },
          ],
          cases: [
            // First only the figure (ADR 0151): drawing it is a skill of its own
            {
              step: 'draw',
              prompt:
                'Dibuja el segmento {whole} con el punto {middle} sobre él, entre {first} y {last}.',
              ifRight:
                '¡Correcto! {middle} está sobre {whole}, entre {first} y {last}.',
              solution:
                'Traza un segmento horizontal y pon un punto sobre él. Arrastra {first} y {last} a los extremos y {middle} al punto de en medio.',
              ifMistake: {
                slanted: 'Dibuja el segmento en horizontal.',
                short: 'Hazlo más largo: en medio debe caber un punto.',
                'point-off':
                  'El punto va sobre el segmento, entre sus extremos.',
                'letters-swapped':
                  'Revisa las letras marcadas: {middle} va entre {first} y {last}.',
              },
            },
            // Each step alone, one question each (ADR 0152): the data on top,
            // without the final question, the figure with what the steps before give
            {
              step: 'labels',
              prompt:
                'El punto {middle} está en el segmento {whole}. Además, {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              ifRight:
                '¡Correcto! {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              solution:
                '{wholeLength} va en {whole}, de {first} a {last}, y {knownLength} va en {known}, de {middle} a {last}.',
            },
            {
              step: 'relation',
              prompt:
                'El punto {middle} está en el segmento {whole}. Además, {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              ifRight:
                '¡Correcto! {unknown}\u00a0+\u00a0{known}\u00a0=\u00a0{whole}.',
              solution:
                'Las dos partes, {unknown} y {known}, forman {whole}: {unknown}\u00a0+\u00a0{known}\u00a0=\u00a0{whole}.',
            },
            {
              step: 'values',
              prompt:
                'El punto {middle} está en el segmento {whole}. Además, {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              ifRight:
                '¡Correcto! {unknown}\u00a0+\u00a0{knownLength}\u00a0=\u00a0{wholeLength}.',
              solution:
                '{knownLength} va en lugar de {known} y {wholeLength} en lugar de {whole}: {unknown}\u00a0+\u00a0{knownLength}\u00a0=\u00a0{wholeLength}.',
            },
            {
              step: 'isolate',
              prompt:
                'El punto {middle} está en el segmento {whole}. Además, {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              ifRight:
                '¡Correcto! {unknown}\u00a0=\u00a0{wholeLength}\u00a0−\u00a0{knownLength}.',
              solution:
                'El {knownLength} estaba sumando, así que pasa restando: {unknown}\u00a0=\u00a0{wholeLength}\u00a0−\u00a0{knownLength}.',
            },
            {
              step: 'answer',
              prompt:
                'El punto {middle} está en el segmento {whole}. Además, {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}.',
              ifRight: '¡Correcto! {unknown}\u00a0=\u00a0{unknownLength}.',
              solution:
                'A {whole} se le quita la parte {known} y queda {unknown}: {unknown}\u00a0=\u00a0{wholeLength}\u00a0−\u00a0{knownLength}, o sea, {unknown}\u00a0=\u00a0{unknownLength}.',
            },
            // Last, the whole problem from scratch, the drawing included
            {
              step: 'whole',
              prompt:
                'El punto {middle} está en el segmento {whole}. Si {whole}\u00a0=\u00a0{wholeLength} y {known}\u00a0=\u00a0{knownLength}, ¿cuál es la longitud del segmento {unknown}?',
              ifRight: '¡Correcto! {unknown}\u00a0=\u00a0{unknownLength}.',
              solution: '{unknown}\u00a0=\u00a0{unknownLength}.',
              draw: {
                question: 'Dibuja la figura. Cada cuadrito es 1\u00a0cm.',
                label: 'Figura',
              },
            },
          ],
        },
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
        // The midpoint makes two congruent segments: first, what congruent is
        // (the guide's example 2.6, ADR 0161)
        warmUp: CONGRUENT_SEGMENTS,
        workedExample: {
          text: 'M es el <b>punto medio</b> de AC: está en AC y MA mide lo mismo que MC. Si AM\u00a0=\u00a07\u00a0cm, entonces MC\u00a0=\u00a07\u00a0cm y AC\u00a0=\u00a014\u00a0cm.',
        },
        keyIdea:
          'El punto medio parte el segmento en dos segmentos congruentes (que miden lo mismo).',
        // Shown under the homework as a guide: other letters and numbers
        notebookExample: {
          statement:
            'M es el punto medio de DF. Si DM\u00a0=\u00a04\u00a0cm, ¿cuánto mide\u00a0DF?',
          segment: {
            points: ['D', 'M', 'F'],
            whole: 8,
            known: 4,
            isMidpoint: true,
          },
          lines: [
            'MF\u00a0=\u00a0DM\u00a0=\u00a04',
            'DF\u00a0=\u00a0DM\u00a0+\u00a0MF',
            'DF\u00a0=\u00a04\u00a0+\u00a04',
            'DF\u00a0=\u00a08\u00a0cm',
          ],
        },
        // The idea of the class: the midpoint, then the calculation. The
        // bisector is exercise 5 (ADR 0155)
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
                'Cuenta los cuadritos de {a} a {b} y toma la mitad. Pon P ahí, sobre {a}{b}: queda a la misma distancia de {a} que de {b}.',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: '¿Es M el punto medio de {a}{b}?',
              hint: 'Las rayitas iguales dicen que dos partes miden lo mismo.',
              ifWrong:
                'Revisa dos cosas: ¿M está sobre {a}{b}? ¿M{a} y M{b} miden igual? Cuenta los cuadritos.',
              kinds: {
                yes: {
                  ifRight:
                    '¡Correcto! M está sobre {a}{b} <b>y</b> M{a} y M{b} miden igual: M es el punto medio.',
                  solution:
                    'M está sobre {a}{b}. M{a} y M{b} miden igual. Cumple las dos cosas: <b>sí</b> es el punto medio.',
                },
                off: {
                  ifRight:
                    '¡Correcto! M{a} y M{b} miden igual, pero M <b>no</b> está sobre {a}{b}: no es punto medio.',
                  solution:
                    'M{a} y M{b} miden igual, pero M no está sobre {a}{b}. Falta una cosa: <b>no</b> es punto medio.',
                },
                uneven: {
                  ifRight:
                    '¡Correcto! M está sobre {a}{b}, pero M{a} mide {left} y M{b} mide {right}: <b>no</b> es punto medio.',
                  solution:
                    'Cuenta los cuadritos: M{a} mide {left} y M{b} mide {right}. No miden igual: <b>no</b> es punto medio.',
                },
              },
            },
            // A step alone (ADR 0152): the data on the figure
            {
              step: 'data',
              prompt:
                'M es el punto medio de {a}{b} y {a}M\u00a0=\u00a0{half}\u00a0cm.',
              question: 'Pon en la figura todo lo que sabes.',
              label: 'Los datos',
              ifRight: '¡Correcto! {a}M y M{b} miden {half}\u00a0cm.',
              solution:
                'El punto medio parte {a}{b} en dos mitades iguales. Si {a}M mide {half}\u00a0cm, M{b} también: el {half} va en las <b>dos</b> mitades.',
              ifMistake: {
                'one-half':
                  'Revisa las dos mitades. M es el punto medio: {a}M y M{b} miden lo mismo.',
                'whole-misplaced':
                  '{a}{b} es todo el segmento, de {a} a {b}. Todavía no sabes cuánto mide.',
              },
            },
            // A step alone (ADR 0152): the data is on the figure, build the sum
            {
              step: 'relation',
              prompt:
                'M es el punto medio de {a}{b} y {a}M\u00a0=\u00a0{half}\u00a0cm.',
              question: '¿Qué relación hay entre las tres longitudes?',
              label: 'Relación',
              ifRight:
                '¡Correcto! {a}{b} es la suma de sus dos partes: {a}M y M{b}.',
              solution: '{a}{b}\u00a0=\u00a0{a}M\u00a0+\u00a0M{b}',
              ifMistake: {
                'whole-as-part':
                  '{a}{b} contiene a los otros dos: es el segmento completo.',
              },
            },
            {
              step: 'substitute',
              prompt:
                'M es el punto medio de {a}{b} y {a}M\u00a0=\u00a0{half}\u00a0cm.',
              question: 'Cambia cada parte por su longitud.',
              label: 'Sustituir',
              solution: '{a}{b}\u00a0=\u00a0{half}\u00a0+\u00a0{half}',
              ifRight:
                '¡Correcto! {a}{b}\u00a0=\u00a0{half}\u00a0+\u00a0{half}: las dos mitades miden lo mismo.',
              ifMistake: {
                'whole-as-part':
                  '{whole} no va en una casilla: es todo {a}{b}. En cada casilla va lo que mide una mitad.',
                'not-equal':
                  '{a}M y M{b} miden lo mismo. Mira el número de cada mitad en la figura.',
              },
            },
            {
              step: 'total',
              prompt:
                'M es el punto medio de {a}{b} y {a}M\u00a0=\u00a0{half}\u00a0cm.',
              question: '¿Cuánto mide {a}{b}?',
              label: 'Respuesta',
              solution: '{a}{b}\u00a0=\u00a0{whole}',
              ifRight:
                '¡Correcto! {a}{b}\u00a0=\u00a0{half}\u00a0+\u00a0{half}\u00a0=\u00a0{whole}\u00a0cm.',
              ifMistake: {
                half: '{half} es solo una mitad. {a}{b} tiene las dos: {half}\u00a0+\u00a0{half}.',
                'added-two':
                  'Son dos mitades, pero no se suma 2: se suma la otra mitad, {half}\u00a0+\u00a0{half}.',
              },
            },
            // Last, the whole problem from scratch, the drawing included
            {
              step: 'whole',
              prompt:
                'M es el punto medio de {a}{b}. Si {a}M\u00a0=\u00a0{half}\u00a0cm, ¿cuánto mide\u00a0{a}{b}?',
              ifRight: '¡Correcto! {a}{b}\u00a0=\u00a0{whole}\u00a0cm.',
              solution: '{a}{b}\u00a0=\u00a0{whole}\u00a0cm.',
              draw: {
                question: 'Dibuja la figura.',
                label: 'Figura',
                ifMistake: {
                  slanted: 'Traza el segmento acostado, sin inclinarlo.',
                  short: 'Hazlo más largo: en medio debe caber un punto.',
                  'wrong-length':
                    'Cada cuadrito es 1\u00a0cm: {a}M mide {half}\u00a0cm y M{b}, lo mismo. Cuenta los cuadritos.',
                  'point-off': 'El punto medio está sobre el segmento.',
                  'not-middle':
                    'Está sobre el segmento, pero las partes no miden igual. Cuenta los cuadritos.',
                  'letters-swapped':
                    'M va en el punto de en medio; {a} y {b}, en los extremos.',
                },
              },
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
        notebookExample: {
          statement:
            'Si AE\u00a0=\u00a012, ¿cuál punto es el punto medio de\u00a0AE? Explique por qué.',
          segment: {
            places: [
              ['A', 0],
              ['B', 6],
              ['C', 7],
              ['D', 10],
              ['E', 12],
            ],
            // AB has no number, as QR in the book: the short way never needs it
            hidden: 0,
            whole: true,
          },
          lines: [
            'La mitad de AE: 12\u00a0÷\u00a02\u00a0=\u00a06',
            'BE\u00a0=\u00a01\u00a0+\u00a03\u00a0+\u00a02\u00a0=\u00a06',
            'AB\u00a0=\u00a012\u00a0−\u00a06\u00a0=\u00a06',
            '<span class="notebook__words">B es el punto medio: está sobre\u00a0AE y AB\u00a0=\u00a0BE.</span>',
          ],
        },
        skill: 'Elegir el punto medio y explicar por qué',
        // Always the same three steps (ADR 0154): half of the whole, the side
        // with all its numbers, then the other side
        practiceTemplate: {
          type: 'midpoint-choice',
          steps: {
            point: {
              question: '¿Cuál punto es el punto medio de\u00a0{whole}?',
              label: 'El punto medio',
              solution: '{point}',
              ifMistake: {
                counted:
                  '{segment}\u00a0=\u00a0{length}, pero la mitad de {whole} es {half}.',
                hidden:
                  'Para medir hasta {letter} hace falta {hiddenPart}, que no tiene número. Suma desde el otro extremo las partes que sí tienen número.',
              },
            },
            half: {
              question: '¿Cuánto mide cada mitad de\u00a0{whole}?',
              label: 'La mitad',
              boxLabel: 'La mitad de {whole}',
              solution: '{whole}\u00a0÷\u00a02\u00a0=\u00a0{half}',
              ifMistake: {
                whole:
                  '{total} es todo {whole}. Cada mitad es {whole}\u00a0÷\u00a02.',
                'shown-sum':
                  'Usa {whole}\u00a0=\u00a0{total}. Los números de las partes no son todo: {hiddenPart} no tiene número.',
              },
            },
            'side-sum': {
              question:
                '¿Qué partes forman {side}? Escribe {side} como una suma.',
              label: 'Las partes de\u00a0{side}',
              solution: '{side}\u00a0=\u00a0{sideSum}',
              ifMistake: {
                'one-part': '{side} tiene {count} partes: {sideParts}.',
              },
            },
            side: {
              question: '¿Cuánto mide {side}? Suma sus partes.',
              label: '{side}',
              solution: '{side}\u00a0=\u00a0{sideNumbers}\u00a0=\u00a0{half}',
              ifMistake: {
                'one-part':
                  '{side} tiene {count} partes: {sideParts}. Suma todas.',
              },
            },
            other: {
              question: '¿Cuánto mide {other}? Es lo que queda de {whole}.',
              label: '{other}',
              solution:
                '{other}\u00a0=\u00a0{total}\u00a0−\u00a0{half}\u00a0=\u00a0{half}',
              ifMistake: {
                'shown-only':
                  '{other} también tiene a {hiddenPart}, que no tiene número. Réstale {side} a todo {whole}.',
                whole: '{total} es todo {whole}. A {whole} réstale {side}.',
              },
            },
            reason: {
              question: '¿Por qué {point} es el punto medio?',
              label: 'Por qué',
              solution: 'Está sobre {whole} y {other}\u00a0=\u00a0{side}.',
              options: {
                both: 'Está sobre {whole} y {other}\u00a0=\u00a0{side}',
                on: 'Está sobre {whole}',
                eye: 'Se ve en medio',
              },
              ifMistake: {
                on: 'Estar sobre {whole} no basta: las dos mitades deben medir igual.',
                eye: 'A simple vista no se sabe: un punto puede estar a 1 de la mitad. Mira las medidas.',
              },
            },
          },
          cases: [
            // Each step alone first (ADR 0152)
            {
              steps: ['half'],
              prompt: 'En la figura, {whole}\u00a0=\u00a0{total}.',
              ifRight:
                '¡Correcto! {whole}\u00a0÷\u00a02\u00a0=\u00a0{half}: cada mitad mide {half}.',
              solution: '{whole}\u00a0÷\u00a02\u00a0=\u00a0{half}',
            },
            {
              steps: ['side-sum', 'side'],
              prompt: 'En la figura, {whole}\u00a0=\u00a0{total}.',
              ifRight:
                '¡Correcto! {side}\u00a0=\u00a0{sideNumbers}\u00a0=\u00a0{half}: es la mitad de {whole}.',
              solution: '{side}\u00a0=\u00a0{sideNumbers}\u00a0=\u00a0{half}',
            },
            {
              steps: ['other'],
              prompt:
                'En la figura, {whole}\u00a0=\u00a0{total} y {side}\u00a0=\u00a0{half}.',
              ifRight:
                '¡Correcto! {other}\u00a0=\u00a0{total}\u00a0−\u00a0{half}\u00a0=\u00a0{half}. No hizo falta saber cuánto mide {hiddenPart}.',
              solution:
                '{other}\u00a0=\u00a0{total}\u00a0−\u00a0{half}\u00a0=\u00a0{half}',
            },
            {
              step: 'check',
              mustBeRight: true,
              prompt: '¿Es {checked} el punto medio de\u00a0{whole}?',
              ifWrong:
                'Revisa dos cosas: ¿{checked} está sobre {whole}? ¿{checkedLeft} y {checkedRight} miden igual?',
              options: [
                'Sí: está sobre {whole} y {checkedLeft}\u00a0=\u00a0{checkedRight}',
                'Sí: está sobre {whole}',
                'No: {checkedLeft} y {checkedRight} no miden igual',
              ],
              kinds: {
                yes: {
                  ifRight:
                    '¡Correcto! {checked} está sobre {whole} <b>y</b> {checkedLeft}\u00a0=\u00a0{checkedRight}\u00a0=\u00a0{half}.',
                  solution:
                    '{checked} está sobre {whole} y {checkedLeft}\u00a0=\u00a0{checkedRight}. Cumple las dos cosas: <b>sí</b> es el punto medio.',
                },
                uneven: {
                  ifRight:
                    '¡Correcto! {checked} está sobre {whole}, pero {checkedLeft} mide {left} y {checkedRight} mide {right}: <b>no</b> es punto medio.',
                  solution:
                    '{checkedLeft} mide {left} y {checkedRight} mide {right}. No miden igual: <b>no</b> es punto medio.',
                },
              },
            },
            // Last, the whole problem, as in the homework
            {
              steps: ['point', 'half', 'side', 'other', 'reason'],
              prompt:
                'Si {whole}\u00a0=\u00a0{total}, ¿cuál punto es el punto medio de\u00a0{whole}? Explique por qué.',
              ifRight:
                '¡Correcto! {point} es el punto medio: está sobre {whole} y {other}\u00a0=\u00a0{side}\u00a0=\u00a0{half}.',
              solution:
                '{point} es el punto medio: {other}\u00a0=\u00a0{side}\u00a0=\u00a0{half}.',
            },
          ],
        },
      },
      // Figure in the book: Segment FH with midpoint G.
      // In the guide it closes class 72 («Hasta aquí Clase 2»), ADR 0155
      {
        number: 5,
        page: 94,
        prompt:
          'El punto G es el punto medio del segmento FH. Trace a lo sumo 3 bisectores del segmento FH.',
        items: [],
        // The figure of the book: segment FH with its midpoint G
        illustration: { name: 'segment-letters', points: ['F', 'G', 'H'] },
        // No notebook example: the homework screen shows the definition
        // (keyIdea) instead, like exercises 6 and 7
        keyIdea:
          'Un bisector de un segmento es una recta que pasa por su punto medio. Hay muchos: cualquier recta por ese punto sirve.',
        skill: 'Trazar bisectores de un segmento',
        // A bisector is any line through the midpoint (ADR 0155): one, then
        // a slanted ℓ to judge, then three, as in the homework
        practiceTemplate: {
          type: 'bisectors',
          cases: [
            {
              step: 'one',
              mustBeRight: true,
              prompt:
                '{b} es el punto medio de {a}{c}. Traza una recta que pase por\u00a0{b}.',
              ifRight:
                '¡Correcto! La recta pasa por {b}, el punto medio: <b>biseca</b> a {a}{c}. Es un <b>bisector</b> de\u00a0{a}{c}.',
              solution:
                'Toca {b} y luego cualquier cruce que no esté sobre {a}{c}.',
              ifMistake: {
                misses:
                  'Tu recta no pasa por {b}. Un bisector pasa por el punto medio: empieza tocando\u00a0{b}.',
                'segment-line':
                  'Esa recta contiene todo {a}{c}: lo cubre, no lo corta en {b}. Usa un cruce que no esté sobre\u00a0{a}{c}.',
              },
            },
            {
              step: 'which',
              mustBeRight: true,
              prompt: '¿Es la recta ℓ un bisector de\u00a0{a}{c}?',
              options: ['Sí', 'No: no pasa por\u00a0{b}'],
              ifWrong:
                'Mira solo una cosa: ¿ℓ pasa justo por {b}, el punto medio? Inclinada o no, da igual.',
              kinds: {
                yes: {
                  ifRight:
                    '¡Correcto! ℓ pasa por {b}, el punto medio de {a}{c}: es un bisector, aunque esté inclinada.',
                  solution:
                    'ℓ pasa por {b}: <b>sí</b> es un bisector. No importa hacia dónde vaya.',
                },
                end: {
                  ifRight:
                    '¡Correcto! ℓ pasa por {end}, un extremo, y no por el punto medio {b}: no es bisector.',
                  solution:
                    'ℓ pasa por {end}, que es un extremo. Un bisector pasa por {b}: <b>no</b> lo es.',
                },
                beside: {
                  ifRight:
                    '¡Correcto! ℓ corta a {a}{c} cerca de {b}, pero no en {b}: no es bisector.',
                  solution:
                    'ℓ pasa al lado de {b}, no por {b}: <b>no</b> es un bisector.',
                },
              },
            },
            {
              step: 'three',
              mustBeRight: true,
              prompt:
                '{b} es el punto medio de {a}{c}. Traza 3 bisectores distintos de\u00a0{a}{c}.',
              ifRight:
                '¡Correcto! Las tres rectas pasan por {b}: las tres son bisectores de {a}{c}. Y podrías trazar muchas más.',
              solution:
                'Toca {b} y otro cruce: una recta. Repite dos veces con cruces en otras direcciones.',
              ifMistake: {
                misses:
                  'Una recta no pasa por {b}. Cada bisector pasa por el punto medio: empieza cada recta en\u00a0{b}.',
                'segment-line':
                  'Una recta contiene todo {a}{c}: lo cubre, no lo corta en {b}. Usa cruces que no estén sobre\u00a0{a}{c}.',
                repeated:
                  'Dos rectas son la misma: pasan por los mismos puntos. Traza otra que vaya en otra dirección.',
              },
            },
          ],
        },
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
      // Figure in the book: Two sets of three points: a) A, B, C; b) D, E, F.
      {
        number: 6,
        page: 95,
        prompt:
          '¿En cuál de los siguientes casos los tres puntos presentados son colineales?',
        items: ['A, B y C', 'D, E y F'],
        // Placed as in the book: only D, E and F are on one line
        itemIllustrations: [
          {
            name: 'loose-points',
            points: [
              ['A', 80, 98],
              ['B', 144, 90],
              ['C', 161, 27],
            ],
          },
          {
            name: 'loose-points',
            points: [
              ['D', 89, 104],
              ['E', 120, 62],
              ['F', 151, 20],
            ],
          },
        ],
        skill: 'Reconocer puntos colineales',
        workedExample: {
          text: 'Los puntos son <b>colineales</b> si una sola recta pasa por todos. Para saberlo, traza una recta por dos de ellos y mira si pasa por el tercero.<br>Por cada pareja de puntos pasa una recta. Con 4 puntos A, B, C y\u00a0D, sin tres en línea: desde A salen AB, AC y\u00a0AD (3); desde B, BC y\u00a0BD (2); desde C, CD (1). Total: 3\u00a0+\u00a02\u00a0+\u00a01\u00a0=\u00a06\u00a0rectas.',
        },
        // No notebook example: there is nothing to write out step by step, so
        // the homework screen shows the definition (keyIdea) instead
        keyIdea:
          'Por dos puntos pasa una sola recta. Tres o más puntos son colineales si están en una misma recta.',
        // ADR 0156: one line through two points, then check three
        practiceTemplate: {
          type: 'collinear',
          cases: [
            {
              step: 'two',
              mustBeRight: true,
              prompt: '¿Cuántas rectas pasan por {a} y\u00a0{b}?',
              options: ['1', '2', 'Muchas'],
              ifWrong:
                'Por <b>un</b> punto pasan muchas rectas. Por dos puntos, una sola: la que ves.',
              ifRight:
                '¡Correcto! Solo una recta pasa por {a} y {b}. Por eso dos puntos siempre son colineales.',
              solution:
                'Por {a} y {b} pasa <b>1</b> sola recta. Otra recta distinta ya no toca los dos.',
            },
            {
              step: 'three',
              mustBeRight: true,
              prompt: '¿Son colineales {a}, {b} y\u00a0{c}?',
              options: ['Sí', 'No'],
              ifWrong:
                'Traza una recta por dos de ellos y mira si pasa por el tercero.',
              kinds: {
                yes: {
                  ifRight:
                    '¡Correcto! Una sola recta pasa por {a}, {b} y {c}: son colineales.',
                  solution:
                    'Una sola recta pasa por los tres: <b>sí</b> son colineales.',
                },
                almost: {
                  ifRight:
                    '¡Correcto! La recta por dos de ellos deja fuera al otro: no son colineales.',
                  solution:
                    'La recta por dos de ellos no pasa por el otro: <b>no</b> son colineales.',
                },
              },
            },
            // ADR 0162: one line per pair; BA is the same line as AB
            {
              step: 'pairs',
              mustBeRight: true,
              prompt:
                '¿Cuántas rectas se pueden trazar por parejas de {a}, {b}, {c} y\u00a0{d}?',
              options: ['4', '6', '12'],
              ifWrong:
                'Cada pareja da <b>una</b> recta, y BA es la misma recta que AB. Cuenta las parejas sin repetir: AB, AC, AD, BC, BD, CD.',
              ifRight:
                '¡Correcto! Son 6 parejas, y cada una da una recta: AB, AC, AD, BC, BD, CD.',
              solution:
                'Hay <b>6</b> rectas, una por pareja: AB, AC, AD, BC, BD, CD. BA es la misma recta que AB.',
            },
            // ADR 0163: two groups of three, as the book's «a) y b)»
            {
              step: 'groups',
              mustBeRight: true,
              prompt: '¿Cuáles tres puntos son colineales?',
              ifWrong:
                'Apoya la regla en dos puntos de un grupo y mira si pasa por el tercero.',
              ifRight:
                '¡Correcto! Una sola recta pasa por {a}, {b} y\u00a0{c}: son colineales.',
              solution:
                'Una sola recta pasa por <b>{a}, {b} y\u00a0{c}</b>. Por el otro grupo no pasa una sola recta.',
            },
          ],
        },
      },
      // Figure in the book: Seven scattered points A to G.
      {
        number: 7,
        page: 96,
        prompt:
          'Encuentre los tres puntos colineales y trace la recta que los contiene.',
        items: [],
        // Placed as in the book (same scale in both ways, so the slant is the
        // same): C, D and E are the three on one line. The highest point is
        // low enough for its letter, which is drawn above it
        illustration: {
          name: 'loose-points',
          points: [
            ['A', 65, 76],
            ['B', 100, 111],
            ['C', 100, 42],
            ['D', 135, 77],
            ['E', 169, 111],
            ['F', 156, 26],
            ['G', 175, 49],
          ],
        },
        skill: 'Encontrar puntos colineales',
        workedExample: {
          text: 'Busca tres puntos que parezcan seguir una misma recta. Traza la recta por dos de ellos: si pasa por el tercero, son <b>colineales</b>.',
        },
        // No notebook example: like exercise 6, the homework screen shows the
        // key idea (keyIdea) instead
        keyIdea:
          'Para comprobar que tres puntos son colineales, traza la recta: el ojo solo puede engañar.',
        practiceTemplate: {
          type: 'collinear',
          cases: [
            {
              step: 'find',
              mustBeRight: true,
              prompt:
                'Toca 2 puntos para apoyar la regla. Si toca un tercero, toca «Trazar recta».',
              ifRight:
                '¡Correcto! Una sola recta pasa por los tres: son colineales.',
              solution:
                'Toca uno de los tres puntos colineales y luego otro: la regla toca también el tercero. Luego traza la recta.',
              ifMistake: {
                two: 'Tu recta pasa por 2 puntos, y dos siempre son colineales. Apoya la regla en otros 2 y mira si toca un tercero.',
                few: 'Traza la recta de un punto a otro y mira si pasa por un tercero.',
              },
            },
          ],
        },
      },
    ],
  },
];
