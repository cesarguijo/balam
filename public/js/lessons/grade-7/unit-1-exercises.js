// Unit 1, review of the unit: two classes that are only an exam on the phone
// (ADR 0128, ADR 0129). No notebook work. The numbers and the options come
// from progress/js/review-exam.js; here are the texts.

export const CLASSES = [
  {
    id: 'g7-c028',
    number: 1,
    shortName: 'Repaso de la unidad 1',
    objective: 'Confirmar lo aprendido sobre números positivos y negativos.',
    bookPage: 36,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'situation',
            classId: 'g7-c002',
            name: 'Situaciones con signo',
            prompt:
              'Si ir {west} km al Oeste desde el punto O se escribe −{west} km,',
            ask: '¿cómo se escribe ir {east} km al Este?',
            ifRight: 'El Este es lo contrario del Oeste: lleva el signo +.',
            ifWrong: 'El Este es lo contrario del Oeste: lleva el signo +.',
          },
          {
            topic: 'zero',
            classId: 'g7-c004',
            name: 'Números respecto al cero',
            prompt: 'Un número es {number} menor que cero.',
            ask: '¿Cómo se escribe?',
            ifRight: 'Menor que cero lleva el signo −, y el número no cambia.',
            ifWrong: 'Menor que cero lleva el signo −, y el número no cambia.',
          },
          {
            topic: 'point',
            classId: 'g7-c006',
            name: 'Recta numérica',
            prompt: 'Mira el punto marcado en la recta.',
            ask: '¿Qué número es?',
            ifRight:
              'El lado del 0 da el signo, y las marcas pequeñas son mitades.',
            ifWrong:
              'A la izquierda del 0 son negativos. Las marcas pequeñas son mitades.',
          },
          {
            topic: 'place',
            classId: 'g7-c006',
            name: 'Ubicar fracciones en la recta',
            prompt: 'Vas a ubicar {number} en la recta numérica.',
            ask: '¿Entre qué dos enteros queda?',
            ifRight: 'Es negativo: queda a la izquierda del 0.',
            ifWrong:
              'Es negativo: queda a la izquierda del 0. Divide para saber cuántos enteros tiene.',
          },
        ],
      },
    },
  },
  {
    id: 'g7-c029',
    number: 2,
    shortName: 'Repaso de operaciones',
    objective: 'Confirmar lo aprendido sobre números positivos y negativos.',
    bookPage: 37,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'compare',
            classId: 'g7-c007',
            name: 'Comparar números',
            prompt: 'Compara: {expression}',
            ask: '¿Qué signo va en la raya?',
            ifRight:
              'Entre dos negativos es mayor el que está más cerca del 0.',
            ifWrong:
              'Entre dos negativos es mayor el que está más cerca del 0.',
          },
          {
            topic: 'parentheses',
            classId: 'g7-c012',
            name: 'Suma y resta con paréntesis',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Restar un negativo es sumar su positivo.',
            ifWrong: 'Restar un negativo es sumar su positivo.',
          },
          {
            topic: 'plain',
            classId: 'g7-c015',
            name: 'Suma y resta sin paréntesis',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Se quita más de lo que hay: el resultado es negativo.',
            ifWrong: 'Se quita más de lo que hay: el resultado es negativo.',
          },
          {
            topic: 'sums',
            classId: 'g7-c014',
            name: 'Escribir solo con sumas',
            prompt: 'Escribe solo con sumas: {expression}',
            ask: '¿Cómo queda?',
            ifRight:
              'Cada resta se cambia por la suma del número con el signo contrario.',
            ifWrong:
              'Cada resta se cambia por la suma del número con el signo contrario.',
          },
          {
            topic: 'multiply',
            classId: 'g7-c017',
            name: 'Multiplicación con signos',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Signos iguales dan +.',
            ifWrong: 'Signos iguales dan +, y los números se multiplican.',
          },
          {
            topic: 'divide',
            classId: 'g7-c021',
            name: 'División con signos',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Signos diferentes dan −.',
            ifWrong: 'Signos diferentes dan −, y los números se dividen.',
          },
          {
            topic: 'reciprocal',
            classId: 'g7-c023',
            name: 'Recíproco',
            prompt: 'El número es {number}.',
            ask: '¿Cuál es su recíproco?',
            ifRight: 'Se voltea la fracción y el signo se queda.',
            ifWrong: 'Se voltea la fracción y el signo se queda.',
          },
          {
            topic: 'power',
            classId: 'g7-c024',
            name: 'Potencias',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight:
              'Sin paréntesis, solo el {base} está al cuadrado: el − queda afuera.',
            ifWrong:
              'Sin paréntesis, solo el {base} está al cuadrado: el − queda afuera.',
          },
          {
            topic: 'flip',
            classId: 'g7-c023',
            name: 'Dividir es multiplicar',
            prompt: 'Escribe solo con multiplicación: {expression}',
            ask: '¿Cómo queda?',
            ifRight:
              'Dividir es multiplicar por el recíproco, con el mismo signo.',
            ifWrong:
              'Dividir es multiplicar por el recíproco, con el mismo signo.',
          },
          {
            topic: 'order',
            classId: 'g7-c025',
            name: 'Orden de las operaciones',
            prompt: 'Calcula: {expression}',
            ask: '¿Cuál es el resultado?',
            ifRight: 'Primero se multiplica y después se suma.',
            ifWrong: 'Primero se multiplica y después se suma.',
          },
          {
            topic: 'car',
            classId: 'g7-c027',
            name: 'Problemas con negativos',
            prompt:
              'Un carro va al Este {east} horas y regresa al Oeste {west} horas, a {speed} km por hora. El Este es positivo.',
            ask: '¿En qué posición queda?',
            ifRight: 'Anduvo más hacia el Oeste: la posición es negativa.',
            ifWrong:
              'Resta las horas, multiplica por la velocidad y mira hacia qué lado anduvo más.',
          },
        ],
      },
    },
  },
];
