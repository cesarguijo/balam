// Unit 2, Lesson 2: operations with algebraic expressions. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c041',
    number: 1,
    shortName: 'Términos y coeficientes',
    objective:
      'Identificar los términos y los coeficientes en las expresiones algebraicas.',
    bookPage: 51,
    exercises: [
      {
        number: 1,
        page: 51,
        prompt:
          '¿Cuáles son los términos y el coeficiente de la variable en cada expresión algebraica?',
        items: [
          '3x + 2',
          'x - 5',
          '<math><mfrac><mi>x</mi><mn>4</mn></mfrac></math> - 3y',
          'x - 2y + 8',
        ],
        // A model to copy the form, with an expression that is not in the task
        notebookExample: [
          '6x − 5y = 6x + (−5y)',
          'Términos: 6x y −5y',
          'Coeficientes: 6 y −5',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              options: ['{ta}x, −{tb}', '{ta}x, {tb}', '{ta}, x'],
              bar: {
                name: 'slot-expression',
                title: 'Mira la resta',
                before: '',
                slot: '{twoTerms}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Escrita como suma',
                before: '',
                slot: '{ta}x + (−{tb})',
                after: '',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'La resta {twoTerms} se escribe como suma así: {twoSum}.',
              ask: '¿Cuáles son los términos?',
              ifWrong:
                'Mira la suma. Los términos son lo que se está sumando, con su signo.',
              ifRight: '¡Correcto! El signo menos va con su número.',
              solution:
                '{twoTerms} = {ta}x + (−{tb}). Los términos son {ta}x y −{tb}.',
            },
            {
              options: ['{ta}', '−{tb}', 'x'],
              bar: {
                name: 'slot-expression',
                title: 'Mira el término con letra',
                before: '',
                slot: '{ta}x',
                after: '− {tb}',
              },
              solved: {
                name: 'slot-expression',
                title: 'El coeficiente de x',
                before: '',
                slot: '{ta}',
                after: 'x − {tb}',
                isNew: true,
              },
              mustBeRight: true,
              prompt:
                'En {twoTerms}, el coeficiente es el número que multiplica a la letra.',
              ask: '¿Cuál es el coeficiente de x?',
              ifWrong: '{ta}x es un número por una letra. ¿Cuál es el número?',
              ifRight: '¡Correcto! {ta}x es {ta} × x.',
              solution: '{ta}x es {ta} × x. El coeficiente de x es {ta}.',
            },
            {
              options: ['1', '0', '−{tc}'],
              bar: {
                name: 'slot-expression',
                title: 'Mira la x',
                before: '',
                slot: 'x',
                after: '− {tc}y',
              },
              solved: {
                name: 'slot-expression',
                title: 'Hay un uno escondido',
                before: '',
                slot: '1 × x',
                after: '− {tc}y',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'En {oneTerm}, no se ve ningún número junto a la x.',
              ask: '¿Cuál es el coeficiente de x?',
              ifWrong:
                'Piensa: ¿cuántas veces está la x? Ese número no se escribe.',
              ifRight: '¡Correcto! x es 1 × x.',
              solution: 'x es 1 × x. El coeficiente de x es 1.',
            },
            {
              options: ['−{tc}', '{tc}', 'y'],
              bar: {
                name: 'slot-expression',
                title: 'Mira el término con y',
                before: 'x',
                slot: '−{tc}y',
                after: '+ {td}',
              },
              solved: {
                name: 'slot-expression',
                title: 'Escrita como suma',
                before: 'x +',
                slot: '(−{tc}y)',
                after: '+ {td}',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Tenemos la expresión {threeTerms}.',
              ask: '¿Cuál es el coeficiente de y?',
              ifWrong:
                'Escribe la resta como suma y mira el número que multiplica a la y, con su signo.',
              ifRight: '¡Correcto! El signo va con el coeficiente.',
              solution:
                '{threeTerms} = x + (−{tc}y) + {td}. El coeficiente de y es −{tc}.',
            },
            {
              options: ['−1', '+1', '0'],
              bar: {
                name: 'slot-expression',
                title: 'Mira la b',
                before: '<math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math>',
                slot: '−b',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Escrita como suma',
                before: '<math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math> +',
                slot: '(−1) × b',
                after: '',
                isNew: true,
              },
              prompt:
                'Tenemos la expresión <math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math> − b.',
              ask: 'Repaso: ¿cuál es el coeficiente de b?',
              ifWrong: 'No se ve el número, pero está. Mira el signo.',
              ifRight: '¡Correcto! −b es (−1) × b.',
              solution: '−b es (−1) × b. El coeficiente de b es −1.',
            },
            {
              options: [
                '<math><mfrac><mn>1</mn><mn>{tn}</mn></mfrac></math>',
                '{tn}',
                'a',
              ],
              bar: {
                name: 'slot-expression',
                title: 'Mira la a',
                before: '',
                slot: '<math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math>',
                after: '− b',
              },
              solved: {
                name: 'slot-expression',
                title: 'La a partida en {tn}',
                before: '',
                slot: '<math><mfrac><mn>1</mn><mn>{tn}</mn></mfrac></math> × a',
                after: '− b',
                isNew: true,
              },
              prompt:
                'Tenemos la expresión <math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math> − b.',
              ask: '¿Cuál es el coeficiente de a?',
              ifWrong:
                'Dividir entre un número es multiplicar por una fracción. ¿Cuál?',
              ifRight: '¡Correcto! Dividir es multiplicar por la fracción.',
              solution:
                '<math><mfrac><mi>a</mi><mn>{tn}</mn></mfrac></math> es <math><mfrac><mn>1</mn><mn>{tn}</mn></mfrac></math> × a. El coeficiente de a es <math><mfrac><mn>1</mn><mn>{tn}</mn></mfrac></math>.',
            },
            {
              options: ['x, −{tc}y, {td}', 'x, {tc}y, {td}', 'x, −{tc}y'],
              bar: {
                name: 'slot-expression',
                title: 'Todos los términos',
                before: '',
                slot: '{threeTerms}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Escrita como suma',
                before: '',
                slot: 'x + (−{tc}y) + {td}',
                after: '',
                isNew: true,
              },
              prompt: 'Tenemos la expresión {threeTerms}.',
              ask: '¿Cuáles son los términos?',
              ifWrong:
                'Escribe la resta como suma. Un número solo también es un término.',
              ifRight: '¡Correcto! Son tres términos.',
              solution:
                '{threeTerms} = x + (−{tc}y) + {td}. Los términos son x, −{tc}y y {td}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c042',
    number: 2,
    shortName: 'Términos semejantes',
    objective:
      'Reducir dos o más términos semejantes en una expresión algebraica.',
    bookPage: 52,
    exercises: [
      {
        number: 2,
        page: 52,
        prompt: 'Simplifique los términos semejantes a un solo término.',
        items: ['4x + 3x', 'x - 6x', '-2y + 9y', '-4a - 7a', 'y + y'],
      },
    ],
  },
  {
    id: 'g7-c043',
    number: 3,
    shortName: 'Sumar expresiones',
    objective: 'Sumar expresiones algebraicas.',
    bookPage: 53,
    exercises: [
      {
        number: 3,
        page: 53,
        prompt: 'Simplifique las siguientes expresiones.',
        items: [
          '5a + 4 + 3a + 1',
          '-5x + 7 + 4x - 3',
          '2x - 8 - 4x + 7',
          '-9x - 5 + 9x - 2',
          '12y - 3 + 5y + 1',
          '-6 - a + 5 + 2a',
        ],
      },
      {
        number: 4,
        page: 53,
        prompt: 'Calcule.',
        items: ['2x + (3 - x)', '6y - 2 + (-4y - 2)'],
      },
      {
        number: 5,
        page: 53,
        prompt: 'Calcule.',
        items: ['4x - (x - 1)', '6y - (-5y + 2)'],
      },
    ],
  },
  {
    id: 'g7-c044',
    number: 4,
    shortName: 'Sumar y restar expresiones',
    objective: 'Sumar y restar expresiones algebraicas.',
    bookPage: 54,
    exercises: [
      {
        number: 6,
        page: 54,
        prompt: 'Calcule de forma vertical.',
        items: [
          '(5x + 3) + (8x - 2)',
          '(4x + 2) + (x - 2)',
          '(-8m + 4) + (m - 9)',
          '(3x - 7) + (-3x - 5)',
        ],
      },
      {
        number: 7,
        page: 54,
        prompt: 'Calcule.',
        items: [
          '(5x + 3) - (8x - 2)',
          '(4x + 2) - (x - 2)',
          '(-8m + 4) - (m - 9)',
          '(3x - 7) - (-3x - 5)',
        ],
      },
    ],
  },
  {
    id: 'g7-c045',
    number: 5,
    shortName: 'Expresión por un número',
    objective: 'Calcular el producto de expresiones algebraicas por un número.',
    bookPage: 55,
    exercises: [
      {
        number: 8,
        page: 55,
        prompt: 'Calcule el producto.',
        items: ['5m × 3', '8t × (-2)', '-a × (-7)', '-5b × 3', '-5x × (-6)'],
      },
    ],
  },
  {
    id: 'g7-c046',
    number: 6,
    shortName: 'Expresión entre un número',
    objective:
      'Calcular la división de una expresión algebraica entre un número.',
    bookPage: 56,
    exercises: [
      {
        number: 9,
        page: 56,
        prompt: 'Calcule.',
        items: ['14x ÷ 7', '18x ÷ (-3)', '(-8a) ÷ (-2)', '-5t ÷ 5'],
      },
      {
        number: 10,
        page: 56,
        prompt: 'Calcule.',
        items: [
          '9x ÷ (-<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>)',
          '9y ÷ <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>',
        ],
      },
    ],
  },
  {
    id: 'g7-c047',
    number: 7,
    shortName: 'Binomio por un número',
    objective:
      'Calcular la multiplicación de una expresión algebraica de dos términos por un número.',
    bookPage: 57,
    exercises: [
      {
        number: 11,
        page: 57,
        prompt: 'Calcule el producto.',
        items: ['(2x + 8) × 10', '(5x + 3) × 7', '2(6x - 4)'],
      },
      {
        number: 12,
        page: 57,
        prompt: 'Calcule el producto.',
        items: ['(4x - 1) × (-8)', '(2x - 1) × (-1)', '-2(2x + 4)'],
      },
    ],
  },
  {
    id: 'g7-c048',
    number: 8,
    shortName: 'Binomio y un número',
    objective:
      'Calcular la multiplicación de un número por una expresión algebraica de dos términos. Calcular la división de una expresión algebraica de dos términos entre un número.',
    bookPage: 58,
    exercises: [
      {
        number: 13,
        page: 58,
        prompt: 'Calcule.',
        items: [
          '<math><mfrac><mn>2</mn><mn>3</mn></mfrac></math>(12x - 6)',
          '(-4x + 6) × <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>',
        ],
      },
      {
        number: 14,
        page: 58,
        prompt: 'Calcule.',
        items: [
          '(8a + 6) ÷ 2',
          '(6x - 9) ÷ (-3)',
          '(27a - 6) ÷ <math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>',
          '(-6x + 8) ÷ (-<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>)',
        ],
      },
    ],
  },
  {
    id: 'g7-c049',
    number: 9,
    shortName: 'Binomios con denominador',
    objective:
      'Calcular la multiplicación de un número por una expresión algebraica de dos términos con denominador. Sumar y restar expresiones algebraicas que implican multiplicación.',
    bookPage: 59,
    exercises: [
      {
        number: 15,
        page: 59,
        prompt: 'Calcule.',
        items: [
          '9 × <math><mfrac><mrow><mn>5</mn><mi>m</mi><mo>+</mo><mn>1</mn></mrow><mn>3</mn></mfrac></math>',
          '15 × <math><mfrac><mrow><mi>a</mi><mo>-</mo><mn>1</mn></mrow><mn>5</mn></mfrac></math>',
          '<math><mfrac><mrow><mo>-</mo><mn>3</mn><mi>x</mi><mo>-</mo><mn>5</mn></mrow><mn>6</mn></mfrac></math> × 3',
        ],
      },
      {
        number: 16,
        page: 59,
        prompt: 'Calcule.',
        items: [
          '8(x - 2) + 4(2x + 6)',
          '6(a + 5) + 3(a - 10)',
          '5(x - 3) - (x + 1)',
          '7(x - 1) - 9(x - 2)',
        ],
      },
    ],
  },
];
