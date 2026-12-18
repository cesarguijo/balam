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
  {
    id: 'g7-c082',
    number: 2,
    shortName: 'Repaso de construcciones',
    objective: 'Confirmar lo aprendido sobre construir con regla y compás.',
    bookPage: 117,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'mediatrix',
            classId: 'g7-c079',
            name: 'Mediatriz',
            prompt: 'Dibuja la mediatriz del lado {first}{second}.',
            ifRight:
              'Los dos arcos tienen la misma abertura: la recta que pasa por sus cortes es la mediatriz.',
            ifWrong:
              'Haz un arco desde {first} y otro desde {second} con la misma abertura. La recta que pasa por sus dos cortes es la mediatriz.',
            ifMistake: {
              'wrong-side':
                'Dibujaste la mediatriz de otro lado. Usa los puntos {first} y {second}.',
              'wrong-opening':
                'Los dos arcos deben tener la misma abertura del compás.',
            },
          },
          {
            topic: 'bisectAngle',
            classId: 'g7-c077',
            name: 'Bisectriz',
            prompt: 'Dibuja la bisectriz del ángulo PQR.',
            ifRight: 'La bisectriz parte el ángulo en dos partes iguales.',
            ifWrong:
              'Pon la punta del compás en el vértice del ángulo y marca los dos lados. Luego, desde esas marcas, dos arcos con la misma abertura. La bisectriz pasa por el vértice y por el cruce de los arcos.',
          },
          {
            topic: 'distance',
            classId: 'g7-c080',
            name: 'Distancia punto-recta',
            prompt: 'Dibuja la distancia del punto P a la recta m.',
            ifRight:
              'La distancia es el segmento más corto: cae en ángulo recto sobre la recta.',
            ifWrong:
              'La distancia es el segmento perpendicular a m que va de P a la recta. Trázalo con el compás y marca el pie.',
            ifMistake: {
              oblique:
                'Ese segmento llega a la recta inclinado. La distancia cae en ángulo recto.',
              'wrong-opening':
                'Los arcos deben tener la misma abertura del compás.',
            },
          },
        ],
      },
    },
  },
];
