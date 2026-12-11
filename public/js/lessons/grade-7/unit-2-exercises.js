// Unit 2, review of the unit: two classes that are only an exam on the phone
// (ADR 0128, ADR 0129). No notebook work. The numbers and the options come
// from progress/js/review-exam.js; here are the texts.

export const CLASSES = [
  {
    id: 'g7-c050',
    number: 1,
    shortName: 'Repaso de variables',
    objective: 'Confirmar lo aprendido sobre variables y expresiones.',
    bookPage: 60,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'words',
            classId: 'g7-c031',
            name: 'Problemas con variables',
            prompt: 'Un número es x. Ese número se disminuye en {number}.',
            ask: '¿Cómo se escribe?',
            ifRight: 'Disminuir es restar: al número se le quita.',
            ifWrong: 'Disminuir es restar: al número se le quita.',
          },
          {
            topic: 'convention',
            classId: 'g7-c033',
            name: 'Escribir productos',
            prompt: 'Escribe como se acostumbra: {expression}',
            ask: '¿Cómo queda?',
            ifRight: 'El número va delante del paréntesis y multiplica a todo.',
            ifWrong: 'El número va delante del paréntesis y multiplica a todo.',
          },
          {
            topic: 'value',
            classId: 'g7-c038',
            name: 'Valor numérico',
            prompt: 'Si x = {x}, calcula: {expression}',
            ask: '¿Cuál es el valor?',
            ifRight:
              'Pon el número negativo entre paréntesis: restar un negativo es sumar.',
            ifWrong:
              'Pon el número negativo entre paréntesis: restar un negativo es sumar.',
          },
          {
            topic: 'table',
            classId: 'g7-c039',
            name: 'Valor numérico: potencias',
            prompt: 'Completa la tabla. Para n = {n}, calcula: {expression}',
            ask: '¿Cuál es el valor?',
            ifRight: 'Primero multiplica, con su signo, y después suma 1.',
            ifWrong: 'Primero multiplica, con su signo, y después suma 1.',
          },
        ],
      },
    },
  },
  {
    id: 'g7-c051',
    number: 2,
    shortName: 'Repaso de expresiones',
    objective: 'Confirmar lo aprendido sobre variables y expresiones.',
    bookPage: 61,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'coefficient',
            classId: 'g7-c041',
            name: 'Términos y coeficientes',
            prompt: 'Mira la expresión {expression}',
            ask: '¿Cuál es el coeficiente de x?',
            ifRight: 'Delante de la x hay un menos y un uno escondido: −1.',
            ifWrong: 'Delante de la x hay un menos y un uno escondido: −1.',
          },
          {
            topic: 'like',
            classId: 'g7-c042',
            name: 'Términos semejantes',
            prompt: 'Reduce: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight:
              '−x vale −1x. Suma las x con las x y los números con los números.',
            ifWrong:
              '−x vale −1x. Suma las x con las x y los números con los números.',
          },
          {
            topic: 'minus',
            classId: 'g7-c044',
            name: 'Sumar y restar expresiones',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'El menos delante del paréntesis cambia los dos signos.',
            ifWrong: 'El menos delante del paréntesis cambia los dos signos.',
          },
          {
            topic: 'vertical',
            classId: 'g7-c044',
            name: 'Sumar y restar expresiones',
            prompt: 'Suma en forma vertical {first} y {second}.',
            ask: '¿Cuál es el resultado?',
            ifRight:
              'Pon x debajo de x y número debajo de número, cada uno con su signo.',
            ifWrong:
              'Pon x debajo de x y número debajo de número, cada uno con su signo.',
          },
          {
            topic: 'times',
            classId: 'g7-c045',
            name: 'Expresión por un número',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight:
              'Se multiplican los números, y signos iguales dan +. La letra queda.',
            ifWrong:
              'Se multiplican los números, y signos iguales dan +. La letra queda.',
          },
          {
            topic: 'over',
            classId: 'g7-c046',
            name: 'Expresión entre un número',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Lo que divide queda abajo.',
            ifWrong: 'Lo que divide queda abajo.',
          },
          {
            topic: 'opened',
            classId: 'g7-c047',
            name: 'Binomio por un número',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight:
              'El número de afuera, con su signo, multiplica a los dos términos.',
            ifWrong:
              'El número de afuera, con su signo, multiplica a los dos términos.',
          },
          {
            topic: 'split',
            classId: 'g7-c048',
            name: 'Binomio y un número',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Los dos términos se dividen entre el número.',
            ifWrong: 'Los dos términos se dividen entre el número.',
          },
          {
            topic: 'groups',
            classId: 'g7-c049',
            name: 'Sumar y restar productos',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight:
              'Distribuye en los dos paréntesis, con su signo, y reduce los semejantes.',
            ifWrong:
              'Distribuye en los dos paréntesis, con su signo, y reduce los semejantes.',
          },
        ],
      },
    },
  },
];
