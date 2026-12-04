// Unit 1, Lesson 1: everything the lesson-block needs.
// Help (skill, worked example, key idea, practice) lives in each exercise.
// "Source" comments point to the example in the teacher guide it comes from.
export const CLASSES = [
  {
    id: 'g7-c001',
    number: 1,
    shortName: 'Temperatura con signos',
    objective: 'Expresar la temperatura con números positivos y negativos.',
    bookPage: 2,
    exercises: [
      {
        number: 1,
        page: 3,
        prompt:
          'Exprese las siguientes temperaturas con el signo positivo o el signo negativo',
        items: [
          '5 °C más alta que 0 °C',
          '15 °C más baja que 0 °C',
          '8 °C más baja que 0 °C',
          '28 °C más alta que 0 °C',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+5 °C',
          '-15 °C',
          '-8 °C',
          '+28 °C',
        ],
        skill: 'Usar signos para la temperatura',
        // Source: Ejemplo 1.3
        workedExample: {
          text: '12 °C más baja que 0 °C se escribe <b>-12 °C</b>. 7 °C más alta que 0 °C se escribe <b>+7 °C</b>.',
          illustration: 'thermometer',
        },
        keyIdea:
          'Más alta que 0 °C es positivo (+). Más baja que 0 °C es negativo (-).',
        practice: [
          {
            prompt: 'Expresa 30 °C más baja que 0 °C con un número con signo.',
            hint: 'Más baja que 0 °C → signo negativo',
            options: ['+30', '-30', '30'],
            answer: '-30',
            ifRight: '¡Correcto! Más baja que 0 °C va con signo negativo.',
            ifWrong:
              'Más baja que 0 °C va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt: 'Expresa 10 °C más alta que 0 °C con un número con signo.',
            hint: 'Más alta que 0 °C → signo positivo',
            options: ['+10', '-10'],
            answer: '+10',
            ifRight: '¡Correcto! Más alta que 0 °C va con signo positivo.',
            ifWrong:
              'Más alta que 0 °C va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            // Source: Ejercicios adicionales
            prompt: 'Expresa 19 °C más baja que 0 °C con un número con signo.',
            hint: 'Más baja que 0 °C → signo negativo',
            options: ['+19', '-19', '19'],
            answer: '-19',
            ifRight: '¡Correcto! Más baja que 0 °C va con signo negativo.',
            ifWrong:
              'Más baja que 0 °C va con signo negativo (-). Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c002',
    number: 2,
    shortName: 'Altura y direcciones',
    objective:
      'Expresar con números positivos o negativos la altura y la profundidad, y la posición al Este, al Oeste, al Norte o al Sur.',
    bookPage: 4,
    exercises: [
      {
        number: 2,
        page: 4,
        prompt: 'Tomando como punto de referencia el nivel del mar conteste.',
        items: [
          '¿Cómo se expresa la altura del Monte Everest si está a 8848 m sobre el nivel del mar?',
          'Una fosa abisal tiene una posición de -3122 m. ¿Está sobre o bajo el nivel del mar? ¿cuál es su profundidad?',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+8848 m',
          'Bajo el nivel del mar, 3122 m de profundidad',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: 'El Everest está 8848 m sobre el nivel del mar.',
            steps: [
              'Sobre el nivel del mar es positivo (+).',
              'Entonces es <b>+8848 m</b>.',
            ],
          },
          {
            given: 'La fosa está en -3122 m.',
            steps: [
              'El signo (-) indica que está <b>bajo</b> el nivel del mar.',
              'El 3122 indica la profundidad: <b>3122 m</b>.',
            ],
          },
        ],
        skill: 'Usar signos para la altura y la profundidad',
        // Source: Ejemplo 1.4
        workedExample: {
          text: 'La cumbre de Celaque está a 2849 m sobre el nivel del mar y se escribe <b>+2849 m</b>. Entonces 2000 m bajo el nivel del mar se escribe <b>-2000 m</b>.',
          illustration: 'sea-level',
        },
        keyIdea:
          'Sobre el nivel del mar es positivo (+). Bajo el nivel del mar es negativo (-).',
        practice: [
          {
            prompt:
              'Un buzo está a 15 m bajo el nivel del mar. Expresa su posición.',
            hint: 'Bajo el nivel del mar → signo negativo',
            options: ['+15 m', '-15 m', '15 m'],
            answer: '-15 m',
            ifRight: '¡Correcto! Bajo el nivel del mar va con signo negativo.',
            ifWrong:
              'Bajo el nivel del mar va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt:
              'Un avión vuela a 3000 m sobre el nivel del mar. Expresa su altura.',
            hint: 'Sobre el nivel del mar → signo positivo',
            options: ['+3000 m', '-3000 m'],
            answer: '+3000 m',
            ifRight: '¡Correcto! Sobre el nivel del mar va con signo positivo.',
            ifWrong:
              'Sobre el nivel del mar va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            prompt:
              'Un submarino está en -200 m. ¿Está sobre o bajo el nivel del mar?',
            hint: 'Signo negativo → bajo el nivel del mar',
            options: ['Sobre el nivel del mar', 'Bajo el nivel del mar'],
            answer: 'Bajo el nivel del mar',
            ifRight:
              '¡Correcto! El signo negativo indica bajo el nivel del mar.',
            ifWrong:
              'El signo negativo (-) indica bajo el nivel del mar. Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 3,
        page: 4,
        prompt:
          'Si la dirección se prolonga hacia el Este la dirección es positiva (+). Exprese la cantidad con el signo positivo o negativo tomando como punto de referencia al punto O.',
        items: [
          'Un auto recorre 50 km desde el punto O al punto P con dirección al Este. ¿Cómo se expresa la posición del punto P?',
          'Si los recorre con dirección al Oeste, ¿cuál es la posición del punto P?',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+50 km',
          '-50 km',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: 'El auto va 50 km al Este.',
            steps: [
              'Hacia el Este es positivo (+).',
              'Entonces P está en <b>+50 km</b>.',
            ],
          },
          {
            given: 'El auto va 50 km al Oeste.',
            steps: [
              'Hacia el Oeste es negativo (-).',
              'Entonces P está en <b>-50 km</b>.',
            ],
          },
        ],
        skill: 'Usar signos para la posición al Este y al Oeste',
        // Source: Ejemplo 1.5
        workedExample: {
          text: 'El punto A está 3 km al Este de O y se escribe <b>+3 km</b>. Entonces el punto B, que está 2 km al Oeste de O, se escribe <b>-2 km</b>.',
          illustration: 'road-west-east',
        },
        keyIdea:
          'Hacia el Este es positivo (+). Hacia el Oeste es negativo (-).',
        practice: [
          {
            prompt: 'Un punto está 20 km al Oeste de O. Expresa su posición.',
            hint: 'Oeste → signo negativo',
            options: ['+20 km', '-20 km', '20 km'],
            answer: '-20 km',
            ifRight: '¡Correcto! Hacia el Oeste va con signo negativo.',
            ifWrong:
              'Hacia el Oeste va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt: 'Un punto está 7 km al Este de O. Expresa su posición.',
            hint: 'Este → signo positivo',
            options: ['+7 km', '-7 km'],
            answer: '+7 km',
            ifRight: '¡Correcto! Hacia el Este va con signo positivo.',
            ifWrong:
              'Hacia el Este va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            prompt: 'Un punto está en -12 km. ¿Hacia dónde está de O?',
            hint: 'Signo negativo → Oeste',
            options: ['Al Este', 'Al Oeste'],
            answer: 'Al Oeste',
            ifRight: '¡Correcto! El signo negativo indica el Oeste.',
            ifWrong:
              'El signo negativo (-) indica el Oeste. Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 4,
        page: 4,
        prompt:
          'Si la carretera se prolonga hacia el Norte la dirección es positiva (+) y si es hacia el Sur, la dirección es negativa (-).',
        items: [
          'Si el punto de referencia es O, ¿cómo se expresa la posición del punto A que está a 5 km al Norte de O?',
          'Si decimos que B está a -8 km, ¿en qué dirección está ubicado B respecto de O y a qué distancia?',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '+5 km',
          'Al Sur, a 8 km',
        ],
        // Step by step for the teacher, one per item
        solutions: [
          {
            given: 'A está 5 km al Norte de O.',
            steps: [
              'Hacia el Norte es positivo (+).',
              'Entonces A está en <b>+5 km</b>.',
            ],
          },
          {
            given: 'B está en -8 km.',
            steps: [
              'El signo (-) indica el <b>Sur</b>.',
              'El 8 indica la distancia: <b>8 km</b>.',
            ],
          },
        ],
        skill: 'Usar signos para la posición al Norte y al Sur',
        // Source: Ejemplo 1.5, changed to North and South
        workedExample: {
          text: 'Si 3 km al Norte de O se escribe <b>+3 km</b>, entonces 2 km al Sur de O se escribe <b>-2 km</b>.',
          illustration: 'road-south-north',
        },
        keyIdea:
          'Hacia el Norte es positivo (+). Hacia el Sur es negativo (-).',
        practice: [
          {
            prompt: 'El punto C está 6 km al Sur de O. Expresa su posición.',
            hint: 'Sur → signo negativo',
            options: ['+6 km', '-6 km', '6 km'],
            answer: '-6 km',
            ifRight: '¡Correcto! Hacia el Sur va con signo negativo.',
            ifWrong:
              'Hacia el Sur va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt: 'El punto D está 9 km al Norte de O. Expresa su posición.',
            hint: 'Norte → signo positivo',
            options: ['+9 km', '-9 km'],
            answer: '+9 km',
            ifRight: '¡Correcto! Hacia el Norte va con signo positivo.',
            ifWrong:
              'Hacia el Norte va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            prompt: 'El punto E está en -4 km. ¿Dónde está?',
            hint: 'El signo dice la dirección. El número dice la distancia.',
            options: [
              '4 km al Norte de O',
              '4 km al Sur de O',
              '8 km al Sur de O',
            ],
            answer: '4 km al Sur de O',
            ifRight:
              '¡Correcto! El signo negativo indica el Sur y el 4, la distancia.',
            ifWrong:
              'El signo negativo (-) indica el Sur y el número, la distancia. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c003',
    number: 3,
    shortName: 'Altura y direcciones (2)',
    objective:
      'Expresar con números positivos o negativos el movimiento hacia el Este, el Oeste, el Norte o el Sur, y el tiempo antes o después de ahora.',
    bookPage: 5,
    exercises: [
      {
        number: 5,
        page: 5,
        prompt:
          'Si la carretera se prolonga hacia el Norte la dirección es positiva (+) y si es hacia el Sur la dirección es negativa (-).',
        items: [
          '¿Hacia dónde se dirige un vehículo cuyo movimiento es de +2 km?',
          '¿Cómo se expresa 1 km de movimiento hacia el Sur?',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          'Hacia el Norte',
          '-1 km',
        ],
        skill: 'Usar signos para el movimiento',
        // Source: Ejemplo 1.6
        workedExample: {
          text: 'En una carretera de Oeste a Este, moverse 4 km hacia el Este se escribe <b>+4 km</b>. Entonces moverse 3 km hacia el Oeste se escribe <b>-3 km</b>.',
          illustration: 'road-west-east',
        },
        keyIdea:
          'El signo dice hacia dónde se mueve. El número dice cuántos km.',
        practice: [
          {
            prompt:
              'Si el Norte es positivo, ¿cómo se expresa moverse 3 km hacia el Sur?',
            hint: 'Sur → signo negativo',
            options: ['+3 km', '-3 km', '3 km'],
            answer: '-3 km',
            ifRight: '¡Correcto! Moverse hacia el Sur va con signo negativo.',
            ifWrong:
              'Moverse hacia el Sur va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt:
              'Si el Norte es positivo, ¿hacia dónde va un carro que se mueve +5 km?',
            hint: 'Signo positivo → Norte',
            options: ['Hacia el Norte', 'Hacia el Sur'],
            answer: 'Hacia el Norte',
            ifRight: '¡Correcto! El signo positivo indica el Norte.',
            ifWrong:
              'El signo positivo (+) indica el Norte. Inténtalo otra vez.',
          },
          {
            prompt:
              'Si el Norte es positivo, ¿hacia dónde va un carro que se mueve -2 km?',
            hint: 'Signo negativo → Sur',
            options: ['Hacia el Norte', 'Hacia el Sur'],
            answer: 'Hacia el Sur',
            ifRight: '¡Correcto! El signo negativo indica el Sur.',
            ifWrong: 'El signo negativo (-) indica el Sur. Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 6,
        page: 5,
        prompt:
          'Exprese usando el signo positivo o negativo el cambio del momento en el tiempo.',
        items: [
          '30 minutos antes de ahora',
          '10 minutos después de ahora',
          '45 minutos después de ahora',
          '55 minutos antes de ahora',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '-30 min',
          '+10 min',
          '+45 min',
          '-55 min',
        ],
        skill: 'Usar signos para el tiempo (antes y después)',
        // Source: Ejemplo 1.7
        workedExample: {
          text: 'Si 15 minutos después de ahora se escribe <b>+15 minutos</b>, entonces 20 minutos antes de ahora se escribe <b>-20 minutos</b>.',
          illustration: 'clocks-before-after',
        },
        keyIdea:
          'Después de ahora es positivo (+). Antes de ahora es negativo (-).',
        // Practice from a template (ADR 0022): one question per case
        practiceTemplate: {
          template: 'Expresa {n} minutos {phrase} de ahora.',
          cases: [
            {
              phrase: 'antes',
              sign: '-',
              hint: 'Antes de ahora → signo negativo',
              ifRight: '¡Correcto! Antes de ahora va con signo negativo.',
              ifWrong:
                'Antes de ahora va con signo negativo (-). Inténtalo otra vez.',
            },
            {
              phrase: 'después',
              sign: '+',
              hint: 'Después de ahora → signo positivo',
              ifRight: '¡Correcto! Después de ahora va con signo positivo.',
              ifWrong:
                'Después de ahora va con signo positivo (+). Inténtalo otra vez.',
            },
          ],
        },
        practice: [
          {
            prompt: 'Expresa 25 minutos antes de ahora.',
            hint: 'Antes de ahora → signo negativo',
            options: ['+25', '-25', '25'],
            answer: '-25',
            ifRight: '¡Correcto! Antes de ahora va con signo negativo.',
            ifWrong:
              'Antes de ahora va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt: 'Expresa 40 minutos después de ahora.',
            hint: 'Después de ahora → signo positivo',
            options: ['+40', '-40'],
            answer: '+40',
            ifRight: '¡Correcto! Después de ahora va con signo positivo.',
            ifWrong:
              'Después de ahora va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            prompt: 'Expresa 35 minutos antes de ahora.',
            hint: 'Antes de ahora → signo negativo',
            options: ['+35', '-35', '35'],
            answer: '-35',
            ifRight: '¡Correcto! Antes de ahora va con signo negativo.',
            ifWrong:
              'Antes de ahora va con signo negativo (-). Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c004',
    number: 4,
    shortName: 'Naturales y enteros',
    objective:
      'Definir el conjunto de los números naturales (ℕ) y el conjunto de los números enteros (ℤ).',
    bookPage: 6,
    exercises: [
      {
        number: 7,
        page: 6,
        prompt:
          'Exprese los siguientes números con el signo positivo o negativo.',
        items: [
          'El número 4 menor que cero',
          'El número 7 mayor que cero',
          'El número 8 mayor que cero',
          'El número 2 menor que cero',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '-4',
          '+7',
          '+8',
          '-2',
        ],
        skill: 'Usar signos para números mayores o menores que cero',
        // Source: Ejemplo 1.9
        workedExample: {
          text: 'Si el número 5 mayor que cero se escribe <b>+5</b>, entonces el número 5 menor que cero se escribe <b>-5</b>.',
        },
        keyIdea:
          'Mayor que cero es positivo (+). Menor que cero es negativo (-).',
        practice: [
          {
            prompt: 'Expresa el número 6 menor que cero.',
            hint: 'Menor que cero → signo negativo',
            options: ['+6', '-6', '6'],
            answer: '-6',
            ifRight: '¡Correcto! Menor que cero va con signo negativo.',
            ifWrong:
              'Menor que cero va con signo negativo (-). Inténtalo otra vez.',
          },
          {
            prompt: 'Expresa el número 9 mayor que cero.',
            hint: 'Mayor que cero → signo positivo',
            options: ['+9', '-9'],
            answer: '+9',
            ifRight: '¡Correcto! Mayor que cero va con signo positivo.',
            ifWrong:
              'Mayor que cero va con signo positivo (+). Inténtalo otra vez.',
          },
          {
            prompt: 'Expresa el número 3 menor que cero.',
            hint: 'Menor que cero → signo negativo',
            options: ['+3', '-3', '3'],
            answer: '-3',
            ifRight: '¡Correcto! Menor que cero va con signo negativo.',
            ifWrong:
              'Menor que cero va con signo negativo (-). Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 8,
        page: 7,
        prompt:
          'Diga ¿cuáles de los siguientes números son enteros? +1.3, 0.4, -7, -9, -0.8, 4, <math><mfrac><mn>2</mn><mn>4</mn></mfrac></math>, 0, -<math><mfrac><mn>3</mn><mn>5</mn></mfrac></math>',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: '-7, -9, 4 y 0',
        skill: 'Reconocer los números enteros',
        // Source: Ejemplo 1.11
        workedExample: {
          text: 'De +1.5, 0.3, -4, -7, -0.6, 5, 0 y 8, los enteros son <b>-4, -7, 5, 0 y 8</b>. Los números con decimales, como +1.5 y 0.3, no son enteros.',
        },
        keyIdea:
          'Los enteros son …, -3, -2, -1, 0, +1, +2, +3, … El cero también es entero.',
        practice: [
          {
            prompt: '¿Cuál de estos números es entero?',
            hint: 'Busca el número sin decimales.',
            options: ['-0.8', '-9', '0.4'],
            answer: '-9',
            ifRight: '¡Correcto! -9 es un entero negativo.',
            ifWrong:
              'Los números con decimales no son enteros. Inténtalo otra vez.',
          },
          {
            prompt: '¿Cuál de estos números es entero?',
            hint: 'El cero también cuenta.',
            options: ['0', '+1.3', '0.5'],
            answer: '0',
            ifRight: '¡Correcto! El cero es entero.',
            ifWrong:
              'Los números con decimales no son enteros, pero el cero sí. Inténtalo otra vez.',
          },
          {
            prompt: '¿Cuál de estos números NO es entero?',
            hint: 'Busca el número con decimales.',
            options: ['-7', '4', '-0.6'],
            answer: '-0.6',
            ifRight: '¡Correcto! -0.6 tiene decimales, no es entero.',
            ifWrong:
              'Los negativos y positivos sin decimales sí son enteros. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c005',
    number: 5,
    shortName: 'Números racionales',
    objective: 'Definir el conjunto de los números racionales.',
    bookPage: 7,
    exercises: [
      {
        number: 9,
        page: 7,
        prompt:
          'Los números <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>, -<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>, -<math><mfrac><mn>4</mn><mn>4</mn></mfrac></math> y <math><mfrac><mn>6</mn><mn>3</mn></mfrac></math> ¿son enteros o racionales?',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: 'Los 4 son racionales. -<math><mfrac><mn>4</mn><mn>4</mn></mfrac></math> = -1 y <math><mfrac><mn>6</mn><mn>3</mn></mfrac></math> = 2 también son enteros',
        skill: 'Reconocer los números racionales',
        // Source: Ejemplo 1.12
        workedExample: {
          text: 'Los números -<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>, -<math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>, -<math><mfrac><mn>3</mn><mn>3</mn></mfrac></math> y -<math><mfrac><mn>4</mn><mn>2</mn></mfrac></math> son <b>racionales</b> porque se escriben como fracción. La raya de la fracción significa dividir: el número de arriba entre el de abajo. 3 ÷ 3 = 1, así que -<math><mfrac><mn>3</mn><mn>3</mn></mfrac></math> = -1. 4 ÷ 2 = 2, así que -<math><mfrac><mn>4</mn><mn>2</mn></mfrac></math> = -2. Como la división da un número sin decimales, también son <b>enteros</b>.',
        },
        keyIdea:
          'Todo número que se puede escribir como fracción es racional. Todo entero es racional.',
        practice: [
          {
            prompt: '¿Qué es <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>?',
            hint: 'Divide: 3 ÷ 4. ¿Da un número sin decimales?',
            options: ['Racional, pero no entero', 'Entero y racional'],
            answer: 'Racional, pero no entero',
            ifRight: '¡Correcto! 3 ÷ 4 = 0.75, no es entero.',
            ifWrong:
              'Si la división no da un número sin decimales, no es entero. Inténtalo otra vez.',
          },
          {
            prompt: '¿Qué es <math><mfrac><mn>8</mn><mn>4</mn></mfrac></math>?',
            hint: 'Divide: 8 ÷ 4.',
            options: ['Racional, pero no entero', 'Entero y racional'],
            answer: 'Entero y racional',
            ifRight: '¡Correcto! 8 ÷ 4 = 2, así que también es entero.',
            ifWrong:
              'Si la división da un número sin decimales, también es entero. Inténtalo otra vez.',
          },
          {
            prompt: '¿-5 es un número racional?',
            hint: '¿Se puede escribir como fracción?',
            options: ['Sí', 'No'],
            answer: 'Sí',
            ifRight:
              '¡Correcto! -5 = -<math><mfrac><mn>5</mn><mn>1</mn></mfrac></math>. Todo entero es racional.',
            ifWrong:
              'Todo entero se puede escribir como fracción, así que es racional. Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 10,
        page: 7,
        prompt: 'Escriba como fracción.',
        items: ['0.6', '-0.16'],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '<math><mfrac><mn>3</mn><mn>5</mn></mfrac></math>',
          '-<math><mfrac><mn>4</mn><mn>25</mn></mfrac></math>',
        ],
        skill: 'Escribir decimales como fracción',
        // Source: Ejemplo 1.13
        workedExample: {
          text: '-0.8 tiene una cifra decimal, así que va sobre 10: -<math><mfrac><mn>8</mn><mn>10</mn></mfrac></math>. Para simplificar, divide arriba y abajo entre el mismo número: 8 ÷ 2 = 4 y 10 ÷ 2 = 5, así que queda <b>-<math><mfrac><mn>4</mn><mn>5</mn></mfrac></math></b>. 0.75 tiene dos cifras decimales, así que va sobre 100: <math><mfrac><mn>75</mn><mn>100</mn></mfrac></math>. 75 ÷ 25 = 3 y 100 ÷ 25 = 4, así que queda <b><math><mfrac><mn>3</mn><mn>4</mn></mfrac></math></b>.',
        },
        keyIdea:
          'Una cifra decimal: sobre 10. Dos cifras decimales: sobre 100. Luego se simplifica.',
        practice: [
          {
            prompt: 'Escribe 0.4 como fracción.',
            hint: 'Una cifra decimal → sobre 10, y luego simplifica.',
            options: [
              '<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>',
              '<math><mfrac><mn>4</mn><mn>100</mn></mfrac></math>',
              '<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>',
            ],
            answer: '<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>',
            ifRight:
              '¡Correcto! 0.4 = <math><mfrac><mn>4</mn><mn>10</mn></mfrac></math> = <math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>.',
            ifWrong:
              'Una cifra decimal va sobre 10, y luego se simplifica. Inténtalo otra vez.',
          },
          {
            prompt: 'Escribe -0.5 como fracción.',
            hint: 'Una cifra decimal → sobre 10. No olvides el signo.',
            options: [
              '-<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>',
              '-<math><mfrac><mn>5</mn><mn>100</mn></mfrac></math>',
              '<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>',
            ],
            answer: '-<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>',
            ifRight:
              '¡Correcto! -0.5 = -<math><mfrac><mn>5</mn><mn>10</mn></mfrac></math> = -<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>.',
            ifWrong:
              'Una cifra decimal va sobre 10 y el signo se queda. Inténtalo otra vez.',
          },
          {
            prompt: 'Escribe 0.25 como fracción.',
            hint: 'Dos cifras decimales → sobre 100, y luego simplifica.',
            options: [
              '<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>',
              '<math><mfrac><mn>25</mn><mn>10</mn></mfrac></math>',
              '<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>',
            ],
            answer: '<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>',
            ifRight:
              '¡Correcto! 0.25 = <math><mfrac><mn>25</mn><mn>100</mn></mfrac></math> = <math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>.',
            ifWrong:
              'Dos cifras decimales van sobre 100, y luego se simplifica. Inténtalo otra vez.',
          },
        ],
      },
      // Figure in the book: Three nested boxes: rational numbers, integers, natural numbers.
      {
        number: 11,
        page: 8,
        prompt:
          'Ubique los siguientes números en el conjunto al cual pertenecen: Números Racionales, Números Enteros o Números Naturales. 0.2, -8, -1.4, 0, -5, 9, 13, <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>, -<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>, -7, 10, 5',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: 'Naturales: 9, 13, 10, 5. Enteros: -8, 0, -5, -7. Racionales: 0.2, -1.4, <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>, -<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>',
        skill: 'Ubicar números en naturales, enteros y racionales',
        // Source: Ejemplo 1.14
        workedExample: {
          text: '<b>2 y 6</b> van en Naturales. <b>-13, -7, 0 y -5</b> van en Enteros. <b>1.5, -0.6 y -0.4</b> van en Racionales.',
          illustration: 'nested-sets',
        },
        keyIdea:
          'Cada número va en la caja más pequeña donde cabe. Los naturales están dentro de los enteros, y los enteros dentro de los racionales.',
        practice: [
          {
            prompt: '¿En qué caja va -8?',
            hint: 'Es negativo y no tiene decimales.',
            options: ['Naturales', 'Enteros', 'Racionales'],
            answer: 'Enteros',
            ifRight: '¡Correcto! Los negativos sin decimales van en Enteros.',
            ifWrong:
              'Los negativos no son naturales, pero si no tienen decimales son enteros. Inténtalo otra vez.',
          },
          {
            prompt: '¿En qué caja va 9?',
            hint: '¿Sirve para contar?',
            options: ['Naturales', 'Enteros', 'Racionales'],
            answer: 'Naturales',
            ifRight: '¡Correcto! 9 sirve para contar, así que va en Naturales.',
            ifWrong:
              'Los números que sirven para contar van en la caja más pequeña: Naturales. Inténtalo otra vez.',
          },
          {
            prompt: '¿En qué caja va -1.4?',
            hint: 'Tiene decimales.',
            options: ['Naturales', 'Enteros', 'Racionales'],
            answer: 'Racionales',
            ifRight: '¡Correcto! Los números con decimales van en Racionales.',
            ifWrong:
              'Los números con decimales no son enteros: van en Racionales. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c006',
    number: 6,
    shortName: 'Recta numérica',
    objective:
      'Representar números positivos y negativos en la recta numérica.',
    bookPage: 9,
    exercises: [
      // Figure in the book: Number line from -5 to +6 with arrows A, B, C and D.
      {
        number: 12,
        page: 9,
        prompt: 'Escriba los números que corresponden a las flechas.',
        items: [],
        illustration: {
          name: 'number-line-arrows',
          from: -5,
          to: 6,
          arrows: [
            { label: 'A', at: -5 },
            { label: 'B', at: -3 },
            { label: 'C', at: 1 },
            { label: 'D', at: 5 },
          ],
        },
        // Answer key from the Guía del Docente (no items)
        answer: 'A: -5, B: -3, C: +1, D: +5',
        skill: 'Leer números en la recta numérica',
        // Source: Ejemplo 1.16
        workedExample: {
          text: 'La flecha A está 4 lugares a la izquierda del 0, así que A es <b>-4</b>. La flecha C está 3 lugares a la derecha del 0, así que C es <b>+3</b>.',
          illustration: 'number-line-arrows',
        },
        keyIdea:
          'A la derecha del 0 están los positivos. A la izquierda, los negativos.',
        practice: [
          {
            prompt: '¿Qué número marca la flecha?',
            illustration: {
              name: 'number-line-arrows',
              from: -5,
              to: 5,
              arrows: [{ at: -2 }],
            },
            hint: 'Izquierda del 0 → negativo',
            options: ['+2', '-2', '0'],
            answer: '-2',
            ifRight: '¡Correcto! A la izquierda del 0 están los negativos.',
            ifWrong:
              'A la izquierda del 0 están los negativos (-). Inténtalo otra vez.',
          },
          {
            prompt: '¿Qué número marca la flecha?',
            illustration: {
              name: 'number-line-arrows',
              from: -5,
              to: 5,
              arrows: [{ at: 5 }],
            },
            hint: 'Derecha del 0 → positivo',
            options: ['+5', '-5'],
            answer: '+5',
            ifRight: '¡Correcto! A la derecha del 0 están los positivos.',
            ifWrong:
              'A la derecha del 0 están los positivos (+). Inténtalo otra vez.',
          },
          {
            prompt: '¿Qué número marca la flecha?',
            illustration: {
              name: 'number-line-arrows',
              from: -5,
              to: 5,
              arrows: [{ at: -3 }],
            },
            hint: 'Izquierda del 0 → negativo. Luego cuenta los lugares.',
            options: ['+3', '-3', '-2'],
            answer: '-3',
            ifRight: '¡Correcto! Está 3 lugares a la izquierda del 0: -3.',
            ifWrong:
              'Cuenta los lugares desde el 0 hasta la flecha. Inténtalo otra vez.',
          },
        ],
      },
      // Figure in the book: Empty number line from -6 to +6.
      {
        number: 13,
        page: 9,
        prompt: 'Represente en la recta numérica.',
        items: [
          'A: -2',
          'B: +3',
          'C: +3.5',
          'D: -<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          'En -2',
          'En +3',
          'Entre +3 y +4 (a la mitad)',
          'Entre -2 y -1 (a la mitad)',
        ],
        skill: 'Ubicar números en la recta numérica',
        // Source: Ejemplo 1.17
        workedExample: {
          text: '<b>-2.5</b> está entre -3 y -2, justo a la mitad. <b><math><mfrac><mn>3</mn><mn>2</mn></mfrac></math></b> son tres medios: desde el 0, da 3 saltos de ½ y llegas a <b>1 ½</b>. Por eso está entre 1 y 2.',
          illustration: {
            name: 'number-line-points',
            from: -3,
            to: 3,
            step: 0.5,
            points: [
              { label: '-2.5', at: -2.5 },
              { label: '3/2', at: 1.5 },
            ],
          },
        },
        keyIdea:
          'Primero mira el signo: positivo a la derecha del 0, negativo a la izquierda. Luego cuenta.',
        practice: [
          {
            prompt: 'Mueve el punto hasta +2.5.',
            input: 'number-line',
            illustration: {
              name: 'number-line-points',
              from: -3,
              to: 3,
              step: 0.5,
            },
            hint: 'Positivo → a la derecha del 0',
            answer: 2.5,
            ifRight: '¡Correcto! +2.5 está a la mitad entre +2 y +3.',
            ifWrong:
              'Mira el signo y luego cuenta los saltos de ½ desde el 0. Inténtalo otra vez.',
          },
          {
            prompt: 'Mueve el punto hasta -1.5.',
            input: 'number-line',
            illustration: {
              name: 'number-line-points',
              from: -3,
              to: 3,
              step: 0.5,
            },
            hint: 'Negativo → a la izquierda del 0',
            answer: -1.5,
            ifRight: '¡Correcto! -1.5 está a la mitad entre -2 y -1.',
            ifWrong:
              'Mira el signo y luego cuenta los saltos de ½ desde el 0. Inténtalo otra vez.',
          },
          {
            prompt:
              'Mueve el punto hasta -<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math>.',
            input: 'number-line',
            illustration: {
              name: 'number-line-points',
              from: -3,
              to: 3,
              step: 0.5,
            },
            hint: '<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math> son cinco medios: 5 saltos de ½',
            answer: -2.5,
            ifRight:
              '¡Correcto! -<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math> = -2 ½, entre -3 y -2.',
            ifWrong:
              'Negativo → a la izquierda. Da 5 saltos de ½ desde el 0. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c007',
    number: 7,
    shortName: 'Comparar números',
    objective:
      'Comparar dos números y establecer la relación de orden entre ellos.',
    bookPage: 10,
    exercises: [
      {
        number: 14,
        page: 10,
        prompt:
          'Exprese la relación de orden de los números (escribir signo < ó >) de cada una de las siguientes parejas. Utilice una recta numérica.',
        items: [
          '+3 ___ +8',
          '+5 ___ -6',
          '-4 ___ +2',
          '-8 ___ -10',
          '0 ___ -2',
          '+3 ___ 0',
          '+11 ___ +9',
          '-5 ___ +2',
          '+10 ___ -8',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '<',
          '>',
          '<',
          '>',
          '>',
          '>',
          '>',
          '<',
          '>',
        ],
        skill: 'Comparar números positivos y negativos',
        // Source: Ejemplo 1.19
        workedExample: {
          text: '-4 está a la izquierda de +3, así que <b>-4 < +3</b>. -2 está a la derecha de -6, así que <b>-2 > -6</b>.',
          illustration: 'number-line',
        },
        keyIdea:
          'En la recta numérica, el número que está más a la derecha es el mayor.',
        practice: [
          {
            // Source: Ejercicios adicionales
            prompt: '-5 ___ +3',
            hint: '¿Cuál está más a la derecha?',
            options: ['<', '>'],
            answer: '<',
            ifRight: '¡Correcto! +3 está más a la derecha, así que -5 < +3.',
            ifWrong:
              'El que está más a la derecha en la recta es el mayor. Inténtalo otra vez.',
          },
          {
            // Source: Ejercicios adicionales
            prompt: '-2 ___ +1',
            hint: '¿Cuál está más a la derecha?',
            options: ['<', '>'],
            answer: '<',
            ifRight: '¡Correcto! +1 está más a la derecha, así que -2 < +1.',
            ifWrong:
              'El que está más a la derecha en la recta es el mayor. Inténtalo otra vez.',
          },
          {
            prompt: '-3 ___ -7',
            hint: 'Entre negativos, también gana el de más a la derecha.',
            options: ['<', '>'],
            answer: '>',
            ifRight: '¡Correcto! -3 está más a la derecha, así que -3 > -7.',
            ifWrong:
              'Fíjate en el signo, no solo en el número: -3 está más a la derecha que -7. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
  {
    id: 'g7-c008',
    number: 8,
    shortName: 'Valor absoluto',
    objective:
      'Encontrar el valor absoluto de un número y asociarlo a la relación de orden.',
    bookPage: 11,
    exercises: [
      {
        number: 15,
        page: 11,
        prompt: 'Encuentre los valores absolutos.',
        items: [
          '|+8|',
          '|-5|',
          '|0|',
          '|-11|',
          '|+12|',
          '|-15|',
          '|-19|',
          '|+7|',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '8',
          '5',
          '0',
          '11',
          '12',
          '15',
          '19',
          '7',
        ],
        skill: 'Encontrar el valor absoluto',
        // Source: Ejemplo 1.20
        workedExample: {
          text: '+3 y -3 están a 3 lugares del 0. Por eso <b>|+3| = 3</b> y <b>|-3| = 3</b>.',
          illustration: 'number-line-distance',
        },
        keyIdea:
          'El valor absoluto es la distancia al 0. Nunca es negativo: se quita el signo.',
        practice: [
          {
            // Source: Ejercicios adicionales
            prompt: 'Encuentra |-12|.',
            hint: '¿A cuántos lugares del 0 está -12?',
            options: ['12', '-12', '0'],
            answer: '12',
            ifRight: '¡Correcto! -12 está a 12 lugares del 0.',
            ifWrong:
              'El valor absoluto es la distancia al 0 y nunca es negativo. Inténtalo otra vez.',
          },
          {
            // Source: Ejercicios adicionales
            prompt: 'Encuentra |+4|.',
            hint: '¿A cuántos lugares del 0 está +4?',
            options: ['4', '-4'],
            answer: '4',
            ifRight: '¡Correcto! +4 está a 4 lugares del 0.',
            ifWrong:
              'El valor absoluto es la distancia al 0 y nunca es negativo. Inténtalo otra vez.',
          },
          {
            // Source: Ejercicios adicionales
            prompt: 'Encuentra |-9|.',
            hint: '¿A cuántos lugares del 0 está -9?',
            options: ['9', '-9', '0'],
            answer: '9',
            ifRight: '¡Correcto! -9 está a 9 lugares del 0.',
            ifWrong:
              'El valor absoluto es la distancia al 0 y nunca es negativo. Inténtalo otra vez.',
          },
        ],
      },
      {
        number: 16,
        page: 12,
        prompt:
          'Exprese la relación de orden de los números de cada una de las siguientes parejas. (Escriba el signo < ó > para cada pareja de números.)',
        items: [
          '+8 ___ +3',
          '-5 ___ +10',
          '|-15| ___ |-8|',
          '-9 ___ +6',
          '-7 ___ -10',
          '|-3| ___ |0|',
          '0 ___ +1',
          '|-10| ___ |-3|',
        ],
        // Answer key from the Guía del Docente, one per item
        answers: [
          '>',
          '<',
          '>',
          '<',
          '>',
          '>',
          '<',
          '>',
        ],
        skill: 'Comparar números usando el valor absoluto',
        // Source: Ejemplo 1.21
        workedExample: {
          text: 'Entre -5 y -2: <b>-5 < -2</b>, aunque <b>|-5| > |-2|</b>. Entre negativos, el que tiene mayor valor absoluto es el menor.',
          illustration: 'number-line',
        },
        keyIdea:
          'Entre positivos, es mayor el de mayor valor absoluto. Entre negativos, es menor el de mayor valor absoluto.',
        practice: [
          {
            prompt: '-6 ___ -1',
            hint: 'Entre negativos, el de mayor valor absoluto es el menor.',
            options: ['<', '>'],
            answer: '<',
            ifRight: '¡Correcto! |-6| es mayor, así que -6 es el menor.',
            ifWrong:
              'Entre negativos, el que tiene mayor valor absoluto es el menor. Inténtalo otra vez.',
          },
          {
            prompt: '|-6| ___ |-1|',
            hint: 'Primero quita el signo: compara 6 y 1.',
            options: ['<', '>'],
            answer: '>',
            ifRight: '¡Correcto! |-6| = 6 y |-1| = 1, así que 6 > 1.',
            ifWrong:
              'El valor absoluto quita el signo: compara 6 y 1. Inténtalo otra vez.',
          },
          {
            prompt: '+4 ___ +9',
            hint: 'Entre positivos, el de mayor valor absoluto es el mayor.',
            options: ['<', '>'],
            answer: '<',
            ifRight: '¡Correcto! +9 es mayor, así que +4 < +9.',
            ifWrong:
              'Entre positivos, el que tiene mayor valor absoluto es el mayor. Inténtalo otra vez.',
          },
        ],
      },
    ],
  },
];
