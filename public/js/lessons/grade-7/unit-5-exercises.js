// Unit 5, review of the unit: exams on the phone (ADR 0129, ADR 0172). The
// pupil draws or types the answer. The numbers and the checks come from
// progress/js/review-exam.js, here are the texts.

export const CLASSES = [
  {
    id: 'g7-c081',
    number: 1,
    shortName: 'Repaso de ángulos',
    objective: 'Confirmar lo aprendido sobre medir y calcular ángulos.',
    bookPage: 116,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'drawAngle',
            classId: 'g7-c076',
            name: 'Clasificar ángulos',
            prompt: 'Dibuja un ángulo de {degrees}°.',
            ifRight: 'El ángulo mide {degrees}°.',
            ifWrong:
              'Cuenta desde el 0 que está sobre el primer lado, hasta {degrees}°.',
            ifMistake: {
              'wrong-scale':
                'Leíste la otra fila. Usa la que empieza en 0 sobre el primer lado.',
            },
          },
          {
            topic: 'complement',
            classId: 'g7-c076',
            name: 'Clasificar ángulos',
            prompt: '¿Cuánto mide el complemento de {degrees}°?',
            ifRight: 'Juntos suman 90°: x\u00a0=\u00a0{result}°.',
            ifWrong: 'El complemento completa 90°: x\u00a0=\u00a0{result}°.',
            ifMistake: {
              'used-180':
                'Usaste 180°. El complemento completa 90°: x\u00a0=\u00a0{result}°.',
            },
          },
          {
            topic: 'supplement',
            classId: 'g7-c076',
            name: 'Clasificar ángulos',
            prompt: '¿Cuánto mide el suplemento de {degrees}°?',
            ifRight: 'Juntos suman 180°: x\u00a0=\u00a0{result}°.',
            ifWrong: 'El suplemento completa 180°: x\u00a0=\u00a0{result}°.',
            ifMistake: {
              'used-90':
                'Usaste 90°. El suplemento completa 180°: x\u00a0=\u00a0{result}°.',
            },
          },
          {
            topic: 'verticalAngle',
            classId: 'g7-c076',
            name: 'Clasificar ángulos',
            prompt: '¿Cuánto mide x?',
            ifRight:
              'Son opuestos por el vértice: miden igual, x\u00a0=\u00a0{result}°.',
            ifWrong:
              'x es opuesto por el vértice a {first}°: miden igual, x\u00a0=\u00a0{result}°.',
            ifMistake: {
              'added-to-180':
                'Los opuestos por el vértice no suman 180°: miden igual, x\u00a0=\u00a0{result}°.',
            },
          },
          {
            topic: 'straightAngle',
            classId: 'g7-c076',
            name: 'Clasificar ángulos',
            prompt: '¿Cuánto mide x?',
            ifRight:
              'Los tres forman un ángulo llano: x\u00a0=\u00a0{result}°.',
            ifWrong:
              'Los tres forman un ángulo llano (180°): x\u00a0=\u00a0180°\u00a0−\u00a0{first}°\u00a0−\u00a0{second}°\u00a0=\u00a0{result}°.',
          },
        ],
      },
    },
  },
];
