// Unit 4, review of the unit: one class that is only an exam on the phone
// (ADR 0128, ADR 0129, ADR 0164). No notebook work. One question per topic of
// the book's exercises 1 to 12; the numbers, the points and the options come
// from progress/js/review-exam.js, here are the texts. A figure with its name
// in a blank is written with fixed spaces, so it never breaks across lines.

export const CLASSES = [
  {
    id: 'g7-c074',
    number: 1,
    shortName: 'Repaso de geometría',
    objective:
      'Confirmar lo aprendido sobre rectas, rayos, segmentos y puntos colineales.',
    bookPage: 97,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'rayFigure',
            classId: 'g7-c071',
            name: 'Segmentos y rayos',
            prompt: 'Mira la figura del tablero.',
            ask: '¿Qué figura es?',
            ifRight:
              'Empieza en un punto y sigue sin fin hacia un solo lado: es un rayo. Se nombra desde el punto donde empieza.',
            ifWrong:
              'Empieza en un punto y sigue sin fin hacia un solo lado: es un rayo. Un segmento termina en los dos lados.',
          },
          {
            topic: 'endlessFigure',
            classId: 'g7-c070',
            name: 'Punto, recta y plano',
            prompt: 'Una de estas figuras no tiene principio ni fin.',
            ask: '¿Cuál es?',
            ifRight:
              'La recta sigue sin fin hacia los dos lados. El rayo empieza en un punto, y el segmento tiene los dos extremos.',
            ifWrong:
              'La recta sigue sin fin hacia los dos lados. El rayo empieza en un punto, y el segmento tiene los dos extremos.',
          },
          {
            topic: 'figureWithMiddle',
            classId: 'g7-c072',
            name: 'Punto medio',
            prompt: 'Solo una de estas figuras tiene punto medio.',
            ask: '¿Cuál es?',
            ifRight:
              'El segmento tiene largo, y se puede partir en dos partes iguales. La recta y el rayo no terminan: no hay un medio.',
            ifWrong:
              'El segmento tiene largo, y se puede partir en dos partes iguales. La recta y el rayo no terminan: no hay un medio.',
          },
          {
            topic: 'shortestWay',
            classId: 'g7-c071',
            name: 'Segmentos y rayos',
            prompt: 'Hay tres caminos de {a} a {b}.',
            ask: '¿Cuál es el más corto?',
            ifRight:
              'El camino más corto entre dos puntos es el segmento que los une. Su largo es la distancia.',
            ifWrong:
              'El camino más corto entre dos puntos es el segmento que los une. Los otros dan una vuelta y miden más.',
          },
          {
            topic: 'missingPart',
            classId: 'g7-c071',
            name: 'Segmentos y rayos',
            prompt:
              'El punto B está entre A y C. AB = {part} cm y AC = {whole} cm.',
            ask: '¿Cuánto mide BC?',
            ifRight: 'AC es el todo y AB es una parte: BC = {whole} − {part}.',
            ifWrong:
              'AC es el todo y AB es una parte: BC = {whole} − {part}. No se suman: el todo ya los incluye.',
          },
          {
            topic: 'sameLength',
            classId: 'g7-c072',
            name: 'Punto medio',
            prompt: 'Cuenta los cuadritos de cada segmento.',
            ask: '¿Cuál mide lo mismo que AB?',
            ifRight:
              'Los segmentos que miden lo mismo son congruentes. Mide con los cuadritos: aunque esté girado, el largo no cambia.',
            ifWrong:
              'Los segmentos que miden lo mismo son congruentes. Mide con los cuadritos: la dirección no importa, el largo sí.',
          },
          {
            topic: 'wholeFromHalf',
            classId: 'g7-c072',
            name: 'Punto medio',
            prompt: 'O es el punto medio de PQ. PO = {half} cm.',
            ask: '¿Cuánto mide PQ?',
            ifRight:
              'O parte a PQ en dos partes iguales: PQ = {half} + {half}.',
            ifWrong:
              'O parte a PQ en dos partes iguales, y PO es solo una de ellas: PQ = {half} + {half}.',
          },
          {
            topic: 'lineCount',
            classId: 'g7-c073',
            name: 'Puntos colineales',
            prompt: 'Los puntos P, Q, R y S están sobre una misma recta.',
            ask: '¿Cuántas rectas pasan por ellos?',
            ifRight:
              'Por dos puntos pasa una sola recta. Como los cuatro ya están en la misma, no hay otra.',
            ifWrong:
              'Por dos puntos pasa una sola recta. Como los cuatro ya están en la misma, no hay otra.',
          },
          {
            topic: 'pairsCount',
            classId: 'g7-c073',
            name: 'Puntos colineales',
            prompt: 'Hay cuatro puntos y no hay tres en una misma recta.',
            ask: '¿Cuántas rectas se pueden trazar por parejas de A, B, C y D?',
            ifRight:
              'Cada pareja da una recta: AB, AC, AD, BC, BD y CD. Son 3 + 2 + 1 = 6.',
            ifWrong:
              'Cada pareja da una recta: AB, AC, AD, BC, BD y CD. Son 3 + 2 + 1 = 6. La recta BA es la misma que AB.',
          },
          {
            topic: 'groupInLine',
            classId: 'g7-c073',
            name: 'Puntos colineales',
            prompt: 'Hay dos grupos de tres puntos.',
            ask: '¿Cuáles tres puntos son colineales?',
            ifRight:
              'Son colineales los puntos que quedan sobre una misma recta. La regla ayuda a verlo.',
            ifWrong:
              'Son colineales los puntos que quedan sobre una misma recta. Apoya la regla en dos puntos y mira si el tercero la toca.',
          },
        ],
      },
    },
  },
];
