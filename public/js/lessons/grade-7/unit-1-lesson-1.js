// Unit 1, Lesson 1: everything the lesson-block needs.
// Help (skill, worked example, key idea, practice) lives in each exercise.
// "Source" comments point to the example in the teacher guide it comes from.
import {
  DRAW_NUMBER_LINE,
  FRACTION_AS_DIVISION,
  SIMPLIFY_FRACTION,
} from '../warm-ups.js';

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
        // Practice from a template (ADR 0022): one question per case
        practiceTemplate: {
          type: 'sign',
          template: 'Expresa {n} °C {phrase} que 0 °C con un número con signo.',
          cases: [
            {
              phrase: 'más baja',
              sign: '-',
              ifRight: '¡Correcto! Más baja que 0 °C va con signo negativo.',
              solution:
                '{n} °C más baja que 0 °C se escribe <b>-{n}</b>.',
            },
            {
              phrase: 'más alta',
              sign: '+',
              ifRight: '¡Correcto! Más alta que 0 °C va con signo positivo.',
              solution:
                '{n} °C más alta que 0 °C se escribe <b>+{n}</b>.',
            },
          ],
        },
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
        practiceTemplate: [
          {
            type: 'sign',
            template: 'Expresa {n} m {phrase} el nivel del mar con un número con signo.',
            unit: 'm',
            cases: [
              {
                phrase: 'bajo',
                sign: '-',
                ifRight: '¡Correcto! Bajo el nivel del mar va con signo negativo.',
                solution: '{n} m bajo el nivel del mar se escribe <b>-{n} m</b>.',
              },
              {
                phrase: 'sobre',
                sign: '+',
                ifRight: '¡Correcto! Sobre el nivel del mar va con signo positivo.',
                solution: '{n} m sobre el nivel del mar se escribe <b>+{n} m</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un submarino está en {value}. ¿Está sobre o bajo el nivel del mar?',
            unit: 'm',
            cases: [
              {
                sign: '-',
                answer: 'Bajo el nivel del mar',
                other: 'Sobre el nivel del mar',
                ifRight: '¡Correcto! El signo negativo indica bajo el nivel del mar.',
                solution: 'El signo de {value} es negativo, así que el submarino está <b>bajo el nivel del mar</b>.',
              },
            ],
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
        practiceTemplate: [
          {
            type: 'sign',
            template: 'Un punto está {n} km {phrase} de O. Expresa su posición.',
            unit: 'km',
            cases: [
              {
                phrase: 'al Oeste',
                sign: '-',
                ifRight: '¡Correcto! Hacia el Oeste va con signo negativo.',
                solution: '{n} km al Oeste de O se escribe <b>-{n} km</b>.',
              },
              {
                phrase: 'al Este',
                sign: '+',
                ifRight: '¡Correcto! Hacia el Este va con signo positivo.',
                solution: '{n} km al Este de O se escribe <b>+{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un punto está en {value}. ¿Hacia dónde está de O?',
            unit: 'km',
            cases: [
              {
                sign: '-',
                answer: 'Al Oeste',
                other: 'Al Este',
                ifRight: '¡Correcto! El signo negativo indica el Oeste.',
                solution: 'El signo de {value} es negativo, así que el punto está <b>al Oeste</b> de O.',
              },
            ],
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
        practiceTemplate: [
          {
            type: 'sign',
            template: 'Un punto está {n} km {phrase} de O. Expresa su posición.',
            unit: 'km',
            cases: [
              {
                phrase: 'al Sur',
                sign: '-',
                ifRight: '¡Correcto! Hacia el Sur va con signo negativo.',
                solution: '{n} km al Sur de O se escribe <b>-{n} km</b>.',
              },
              {
                phrase: 'al Norte',
                sign: '+',
                ifRight: '¡Correcto! Hacia el Norte va con signo positivo.',
                solution: '{n} km al Norte de O se escribe <b>+{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un punto está en {value}. ¿Hacia dónde está de O?',
            unit: 'km',
            cases: [
              {
                sign: '-',
                answer: 'Al Sur',
                other: 'Al Norte',
                ifRight: '¡Correcto! El signo negativo indica el Sur.',
                solution: 'El signo de {value} es negativo, así que el punto está <b>al Sur</b> de O.',
              },
            ],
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
        // Source: Ejemplo 1.6, moved to North-South to match the exercise
        workedExample: {
          text: 'Si el Norte es positivo, moverse 4 km hacia el Norte se escribe <b>+4 km</b>. Entonces moverse 6 km hacia el Sur se escribe <b>-6 km</b>.',
          illustration: 'road-north-south',
        },
        keyIdea:
          'El signo dice hacia dónde se mueve. El número dice cuántos km.',
        practiceTemplate: [
          {
            type: 'sign',
            template: 'Si el Norte es positivo, ¿cómo se expresa moverse {n} km hacia el {phrase}?',
            unit: 'km',
            cases: [
              {
                phrase: 'Sur',
                sign: '-',
                ifRight: '¡Correcto! Moverse hacia el Sur va con signo negativo.',
                solution: 'Si el Norte es positivo, el Sur es negativo. Moverse {n} km hacia el Sur se escribe <b>-{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Si el Norte es positivo, ¿hacia dónde va un carro que se mueve {value}?',
            unit: 'km',
            cases: [
              {
                sign: '+',
                answer: 'Hacia el Norte',
                other: 'Hacia el Sur',
                ifRight: '¡Correcto! El signo positivo indica el Norte.',
                solution: 'El signo de {value} es positivo, así que el carro va <b>hacia el Norte</b>.',
              },
              {
                sign: '-',
                answer: 'Hacia el Sur',
                other: 'Hacia el Norte',
                ifRight: '¡Correcto! El signo negativo indica el Sur.',
                solution: 'El signo de {value} es negativo, así que el carro va <b>hacia el Sur</b>.',
              },
            ],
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
          type: 'sign',
          template: 'Expresa {n} minutos {phrase} de ahora.',
          cases: [
            {
              phrase: 'antes',
              sign: '-',
              ifRight: '¡Correcto! Antes de ahora va con signo negativo.',
              solution:
                '{n} minutos antes de ahora se escribe <b>-{n}</b>.',
            },
            {
              phrase: 'después',
              sign: '+',
              ifRight: '¡Correcto! Después de ahora va con signo positivo.',
              solution:
                '{n} minutos después de ahora se escribe <b>+{n}</b>.',
            },
          ],
        },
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
        practiceTemplate: {
          type: 'sign',
          template: 'Expresa el número {n} {phrase} cero.',
          cases: [
            {
              phrase: 'menor que',
              sign: '-',
              ifRight: '¡Correcto! Menor que cero va con signo negativo.',
              solution: 'Menor que cero es negativo. El número {n} menor que cero se escribe <b>-{n}</b>.',
            },
            {
              phrase: 'mayor que',
              sign: '+',
              ifRight: '¡Correcto! Mayor que cero va con signo positivo.',
              solution: 'Mayor que cero es positivo. El número {n} mayor que cero se escribe <b>+{n}</b>.',
            },
          ],
        },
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
        practiceTemplate: {
          type: 'integer',
          template: '¿Cuál de estos números {ask}?',
          cases: [
            { ask: 'es entero', sign: '-', kind: 'integer' },
            { ask: 'es entero', sign: '+', kind: 'integer' },
            { ask: 'NO es entero', sign: '-', kind: 'decimal' },
          ],
        },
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
        warmUp: FRACTION_AS_DIVISION,
        practiceTemplate: [
          {
            type: 'rational',
            template: '¿Qué es {fraction}?',
            cases: [{}, {}],
          },
          {
            type: 'pick',
            template: '¿{value} es un número racional?',
            cases: [
              {
                sign: '-',
                answer: 'Sí',
                other: 'No',
                ifRight: '¡Correcto! Todo entero es racional.',
                solution: '{value} se puede escribir como fracción con 1 abajo. <b>Sí</b> es racional.',
              },
            ],
          },
        ],
      },
      {
        number: 10,
        page: 7,
        // Review: simplify before writing the fraction (ADR 0052)
        warmUp: SIMPLIFY_FRACTION,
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
        practiceTemplate: {
          type: 'fraction',
          template: 'Escribe {decimal} como fracción.',
          cases: [{ sign: '+' }, { sign: '-' }, { sign: '+' }],
        },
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
        practiceTemplate: {
          type: 'set',
          template: '¿En qué caja va {value}?',
          cases: [
            {
              kind: 'natural',
              ifRight: '¡Correcto! {value} sirve para contar, así que va en {box}.',
              solution: '{value} sirve para contar: va en <b>{box}</b>.',
            },
            {
              kind: 'integer',
              ifRight: '¡Correcto! Los negativos sin decimales van en {box}.',
              solution: '{value} es negativo y no tiene decimales: va en <b>{box}</b>.',
            },
            {
              kind: 'rational',
              ifRight: '¡Correcto! Los números con decimales van en {box}.',
              solution: '{value} tiene decimales: va en <b>{box}</b>.',
            },
          ],
        },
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
        practiceTemplate: {
          type: 'arrow',
          template: '¿Qué número marca la flecha?',
          cases: [
            {
              sign: '-',
              ifRight: '¡Correcto! A la izquierda del 0 están los negativos.',
              solution:
                'La flecha está {places} a la izquierda del 0: marca <b>{value}</b>.',
            },
            {
              sign: '+',
              ifRight: '¡Correcto! A la derecha del 0 están los positivos.',
              solution:
                'La flecha está {places} a la derecha del 0: marca <b>{value}</b>.',
            },
          ],
        },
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
        warmUp: DRAW_NUMBER_LINE,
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
        practiceTemplate: {
          type: 'point',
          template: 'Mueve el punto hasta {value}.',
          cases: [
            {
              sign: '+',
              ifRight: '¡Correcto! {value} está {where}.',
              solution:
                '{value} es positivo: a la derecha del 0, {where}.',
            },
            {
              sign: '-',
              ifRight: '¡Correcto! {value} está {where}.',
              solution:
                '{value} es negativo: a la izquierda del 0, {where}.',
            },
          ],
        },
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
        practiceTemplate: {
          type: 'compare',
          template: '{left} ___ {right}',
          cases: [
            { left: { sign: '-' }, right: { sign: '+' } },
            { left: { sign: '+' }, right: { sign: '+' } },
            { left: { sign: '-' }, right: { sign: '-' } },
          ],
        },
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
        practiceTemplate: {
          type: 'absolute',
          template: 'Encuentra |{value}|.',
          cases: [{ sign: '-' }, { sign: '+' }, { sign: '-' }],
        },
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
        practiceTemplate: {
          type: 'compare',
          template: '{left} ___ {right}',
          cases: [
            { left: { sign: '-' }, right: { sign: '-' } },
            { left: { sign: '-', abs: true }, right: { sign: '-', abs: true } },
            { left: { sign: '+' }, right: { sign: '+' } },
          ],
        },
      },
    ],
  },
];
