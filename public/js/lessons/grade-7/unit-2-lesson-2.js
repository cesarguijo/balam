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
          sameNumbers: true,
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
        // A model to copy the form, with expressions that are not in the task
        notebookExample: [
          '6m + 2m = (6 + 2)m = 8m',
          'm − 5m = (1 + (−5))m = −4m',
        ],
        // Piles and holes (ADR 0116): the letter is the height of each block
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            // First the block alone: what x, 4x and −2x look like
            {
              options: ['x', '1', 'x + 1'],
              bar: {
                name: 'piles-and-holes',
                title: 'Un bloque',
                terms: [{ coefficient: 1, letter: 'x' }],
                showSizes: true,
                exampleUnits: 3,
                result: '1 × x = ?',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Un bloque',
                terms: [{ coefficient: 1, letter: 'x' }],
                showSizes: true,
                exampleUnits: 3,
                result: '1 × x = x',
              },
              mustBeRight: true,
              prompt:
                'Mira el ejemplo: con 1 de base y 3 de altura caben 3 cuadritos. El bloque de al lado mide 1 de base y x de altura.',
              hint: 'El área es lo que cubre el rectángulo por dentro: base × altura. Multiplicar por 1 no cambia el número: 1 × 5 = 5. ¿Y 1 × x?',
              ask: '¿Cuál es su área?',
              ifWrong: 'El área de un rectángulo es base × altura.',
              ifRight: '¡Correcto! 1 × x = x. Por eso x es lo mismo que 1x.',
              solution: 'Base × altura: 1 × x = x. El bloque vale x.',
            },
            {
              options: ['{lj}x', 'x<sup>{lj}</sup>', '{lj} + x'],
              bar: {
                name: 'piles-and-holes',
                title: 'Varios bloques',
                terms: [{ coefficient: '{lj}', letter: 'x' }],
                showSizes: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Varios bloques',
                terms: [{ coefficient: '{lj}', letter: 'x' }],
                showSizes: true,
                result: '{lj} × x = {lj}x',
              },
              mustBeRight: true,
              prompt: 'Cada bloque tiene área x. Aquí hay {lj} bloques juntos.',
              ask: '¿Cuál es el área total?',
              ifWrong: 'Ahora la base mide {lj}. El área es base × altura.',
              ifRight:
                '¡Correcto! El área es {lj}x: el coeficiente es la base y la letra es la altura.',
              solution: '{lj} bloques de x: {lj} × x = {lj}x.',
            },
            {
              options: ['−{lk}x', '{lk}x', '−x'],
              bar: {
                name: 'piles-and-holes',
                title: 'Baches',
                terms: [{ coefficient: '-{lk}', letter: 'x' }],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Baches',
                terms: [{ coefficient: '-{lk}', letter: 'x' }],
                result: '{lk} baches = −{lk}x',
              },
              mustBeRight: true,
              prompt:
                'Un área nunca es negativa: dice el tamaño. El lugar dice el signo: debajo de la calle es negativo. Aquí hay {lk} baches de altura x.',
              ask: '¿Qué término es?',
              ifWrong: 'Son baches, no bloques. ¿Qué signo llevan?',
              ifRight: '¡Correcto! {lk} baches de x son −{lk}x.',
              solution:
                'Debajo de la calle es negativo: {lk} baches son −{lk}x.',
            },
            // Join: move the blocks, count them, then name the term (ADR 0117)
            {
              options: ['{laSum} bloques', '{la} bloques', '{lb} bloques'],
              move: 'join',
              bar: {
                name: 'piles-and-holes',
                title: 'Dos grupos de bloques',
                terms: [
                  { coefficient: '{la}', letter: 'x' },
                  { coefficient: '{lb}', letter: 'x' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Un solo grupo',
                terms: [
                  { coefficient: '{la}', letter: 'x' },
                  { coefficient: '{lb}', letter: 'x' },
                ],
                moved: 'all',
                result: '{laSum} bloques',
              },
              mustBeRight: true,
              prompt: 'Junta los bloques de {sumAB} en un solo grupo.',
              ask: '¿Cuántos bloques hay en el grupo?',
              hint: 'Cuenta todos los bloques. Su altura sigue siendo x.',
              ifWrong: 'Toca cada bloque con el dedo y cuenta otra vez.',
              ifRight: '¡Correcto! Hay {laSum} bloques.',
              solution:
                '{la} bloques + {lb} bloques = {laSum} bloques de altura x.',
            },
            {
              options: ['{laSum}x', '{laSum}x<sup>2</sup>', '{laSum}'],
              bar: {
                name: 'piles-and-holes',
                title: 'Un solo grupo',
                terms: [
                  { coefficient: '{la}', letter: 'x' },
                  { coefficient: '{lb}', letter: 'x' },
                ],
                moved: 'all',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Un solo grupo',
                terms: [
                  { coefficient: '{la}', letter: 'x' },
                  { coefficient: '{lb}', letter: 'x' },
                ],
                isSolved: true,
                result: '{sumAB} = {laSum}x',
              },
              mustBeRight: true,
              prompt:
                'Al juntar {sumAB} quedó un grupo de {laSum} bloques de altura x.',
              ask: '¿Qué término es?',
              ifWrong: 'Cuenta los bloques. ¿Cambió su altura?',
              ifRight:
                '¡Correcto! Se suman los bloques y la altura x no cambia.',
              solution: '{sumAB} = {laSum}x.',
            },
            {
              options: [
                'No, se queda {likeXY}',
                'Sí, {lcSum}x',
                'Sí, {lcSum}xy',
              ],
              bar: {
                name: 'piles-and-holes',
                title: 'Bloques de x y bloques de y',
                terms: [
                  { coefficient: '{lc}', letter: 'x' },
                  { coefficient: '{ld}', letter: 'y' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Alturas distintas',
                terms: [
                  { coefficient: '{lc}', letter: 'x' },
                  { coefficient: '{ld}', letter: 'y' },
                ],
                result: '{likeXY} no se junta',
              },
              mustBeRight: true,
              prompt:
                'En {likeXY}, unos bloques tienen altura x y otros altura y.',
              ask: '¿Se pueden juntar en un solo término?',
              ifWrong: 'Mira las alturas. ¿Los bloques son del mismo tamaño?',
              ifRight:
                '¡Correcto! Solo se juntan los términos semejantes: los de la misma letra.',
              solution:
                'Las alturas x e y son distintas, así que no se juntan. {likeXY} se queda así.',
            },
            // Fill: move the block into a hole, see what is left, name the term
            {
              options: ['{leLeft} baches', '{leLeft} bloques', '{le} baches'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'Un bloque y {le} baches',
                terms: [
                  { coefficient: 1, letter: 'x' },
                  { coefficient: '-{le}', letter: 'x' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El bloque tapó un bache',
                terms: [
                  { coefficient: 1, letter: 'x' },
                  { coefficient: '-{le}', letter: 'x' },
                ],
                isSolved: true,
                result: 'Quedan {leLeft} baches',
              },
              mustBeRight: true,
              prompt:
                '{oneLess} = x + (−{le}x). La x es un bloque. Los {le} baches son −{le}x. Tapa un bache con el bloque.',
              ask: '¿Qué quedó?',
              ifWrong: 'Cuenta solo los baches sin tapar.',
              ifRight: '¡Correcto! Quedan {leLeft} baches.',
              solution: 'El bloque tapa 1 bache y quedan {leLeft} baches.',
            },
            {
              options: ['−{leLeft}x', '{leLeft}x', '−{le}x'],
              bar: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  { coefficient: 1, letter: 'x' },
                  { coefficient: '-{le}', letter: 'x' },
                ],
                moved: 'all',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  { coefficient: 1, letter: 'x' },
                  { coefficient: '-{le}', letter: 'x' },
                ],
                isSolved: true,
                result: '{oneLess} = −{leLeft}x',
              },
              mustBeRight: true,
              prompt:
                'En {oneLess}, el bloque tapó un bache. Quedan {leLeft} baches de altura x.',
              ask: '¿Qué término es?',
              ifWrong:
                'Son baches: están debajo de la calle. ¿Qué signo llevan?',
              ifRight: '¡Correcto! Quedan {leLeft} baches: −{leLeft}x.',
              solution: '{oneLess} = −{leLeft}x.',
            },
            {
              options: ['−{lfSum}a', '−{lfDiff}a', '{lfSum}a'],
              bar: {
                name: 'piles-and-holes',
                title: 'Dos grupos de baches',
                terms: [
                  { coefficient: '-{lf}', letter: 'a' },
                  { coefficient: '-{lg}', letter: 'a' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Todo son baches',
                terms: [
                  { coefficient: '-{lf}', letter: 'a' },
                  { coefficient: '-{lg}', letter: 'a' },
                ],
                isSolved: true,
                result: '{twoHoles} = −{lfSum}a',
              },
              prompt: 'En {twoHoles} los dos términos son baches.',
              ask: '¿Cuánto es {twoHoles}?',
              hint: 'Suma los coeficientes: (−{lf}) + (−{lg}).',
              ifWrong:
                'Baches y más baches: no hay ningún bloque que los tape.',
              ifRight:
                '¡Correcto! {lf} baches y {lg} baches son {lfSum} baches.',
              solution:
                '(−{lf}) + (−{lg}) = −{lfSum}. Entonces {twoHoles} = −{lfSum}a.',
            },
            {
              options: ['{lhLeft}y', '−{lhLeft}y', '{lhSum}y'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{holesFirst}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Los bloques taparon los baches',
                terms: [
                  { coefficient: '-{lh}', letter: 'y' },
                  { coefficient: '{li}', letter: 'y' },
                ],
                isSolved: true,
                result: '{holesFirst} = {lhLeft}y',
              },
              prompt: 'Tenemos {holesFirst}.',
              ask: '¿Cuánto es {holesFirst}?',
              ifWrong: '¿Qué hay más, baches o bloques? Eso es lo que queda.',
              ifRight:
                '¡Correcto! Los bloques tapan los baches y sobran {lhLeft}.',
              solution:
                '(−{lh}) + {li} = {lhLeft}. Entonces {holesFirst} = {lhLeft}y.',
            },
          ],
        },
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
        // A model to copy the form, with expressions that are not in the task
        notebookExample: [
          '−7m + 8 + 4m − 6',
          '= −7m + 4m + 8 − 6',
          '= −3m + 2',
        ],
        // Numbers are blocks of height 1 (ADR 0116)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{sn}', '{sn}x', '{snNext}'],
              bar: {
                name: 'piles-and-holes',
                title: 'Un número solo',
                terms: [
                  {
                    coefficient: '{sn}',
                    letter: '',
                  },
                ],
                showSizes: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Un número solo',
                terms: [
                  {
                    coefficient: '{sn}',
                    letter: '',
                  },
                ],
                showSizes: true,
                result: '{sn} × 1 = {sn}',
              },
              mustBeRight: true,
              prompt:
                'Un número solo, sin letra, es un grupo de bloques de altura 1. Aquí hay {sn} bloques: cada uno mide 1 de base y 1 de altura.',
              ask: '¿Cuál es el área total?',
              hint: 'El área es base × altura. La base mide {sn} y la altura 1.',
              ifWrong: 'La altura es 1, no x.',
              ifRight: '¡Correcto! {sn} × 1 = {sn}.',
              solution: '{sn} bloques de área 1: {sn} × 1 = {sn}.',
            },
            {
              options: [
                'No, se queda {twoHeights}',
                'Sí, {saSum}x',
                'Sí, {saSum}',
              ],
              bar: {
                name: 'piles-and-holes',
                title: 'Dos alturas',
                terms: [
                  {
                    coefficient: '{sa}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{sb}',
                    letter: '',
                  },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Alturas distintas',
                terms: [
                  {
                    coefficient: '{sa}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{sb}',
                    letter: '',
                  },
                ],
                result: '{twoHeights} no se junta',
              },
              mustBeRight: true,
              prompt:
                'En {twoHeights}, unos bloques tienen altura x y otros altura 1.',
              ask: '¿Se pueden juntar en un solo término?',
              ifWrong: 'Mira las alturas. ¿Los bloques son del mismo tamaño?',
              ifRight:
                '¡Correcto! Los términos con letra no se juntan con los números.',
              solution:
                'Las alturas x y 1 son distintas. {twoHeights} se queda así.',
            },
            {
              options: ['{mixedAnswer}', '{mixedAll}', '{mixedSwap}'],
              move: 'join',
              bar: {
                name: 'piles-and-holes',
                title: 'Junta cada altura',
                terms: [
                  {
                    coefficient: '{ma}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{mb}',
                    letter: '',
                  },
                  {
                    coefficient: '{mcSize}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{md}',
                    letter: '',
                  },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Cada altura en su grupo',
                terms: [
                  {
                    coefficient: '{ma}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{mb}',
                    letter: '',
                  },
                  {
                    coefficient: '{mcSize}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{md}',
                    letter: '',
                  },
                ],
                moved: 'all',
                result: '{mixedAnswer}',
              },
              mustBeRight: true,
              prompt:
                'En {mixed}, junta los bloques que tienen la misma altura.',
              ask: '¿Qué quedó?',
              hint: 'Cuenta aparte los bloques altos (x) y los bajitos (1).',
              ifWrong: 'Cuenta los bloques altos y después los bajitos.',
              ifRight:
                '¡Correcto! Quedan {mTall} bloques de x y {mShort} de 1.',
              solution: '{mixed} = {mixedAnswer}.',
            },
            {
              options: ['{sorted}', '{sortedPlus}', '{sortedSign}'],
              bar: {
                name: 'slot-expression',
                title: 'La expresión',
                before: '',
                slot: '{unsorted}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Cada altura con la suya',
                terms: [
                  { coefficient: '-{oa}', letter: 'x' },
                  { coefficient: '{oc}', letter: 'x' },
                  { coefficient: '{ob}', letter: '' },
                  { coefficient: '-{od}', letter: '' },
                ],
                result: '{sorted}',
              },
              mustBeRight: true,
              prompt:
                'Para simplificar {unsorted} conviene ordenar. Cada signo viaja con su término.',
              ask: '¿En cuál quedan juntos los términos semejantes?',
              hint: 'Primero los que tienen x y después los números, cada uno con su signo.',
              ifWrong: 'Revisa los signos: ninguno cambia al moverse.',
              ifRight: '¡Correcto! Cada término se movió con su signo.',
              solution: '{unsorted} = {sorted}.',
            },
            {
              options: ['{oAnswer}', '{oPositive}', '{oAdded}'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'Tapa los baches',
                terms: [
                  {
                    coefficient: '-{oa}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{ob}',
                    letter: '',
                  },
                  {
                    coefficient: '{oc}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{od}',
                    letter: '',
                  },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  {
                    coefficient: '-{oa}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{ob}',
                    letter: '',
                  },
                  {
                    coefficient: '{oc}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{od}',
                    letter: '',
                  },
                ],
                isSolved: true,
                result: '{unsorted} = {oAnswer}',
              },
              mustBeRight: true,
              prompt:
                'En {unsorted}, tapa los baches: primero los altos y después los bajitos.',
              ask: '¿Qué quedó?',
              ifWrong: 'Mira cada altura: ¿quedaron bloques o baches?',
              ifRight:
                '¡Correcto! Quedan {oLeft} baches de x y {oRest} de 1 en bloques.',
              solution: '{sorted} = {oAnswer}.',
            },
            {
              options: ['−{zSum}', '{zKept}', '{zZero}'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'Tapa y junta',
                terms: [
                  {
                    coefficient: '-{za}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{zb}',
                    letter: '',
                  },
                  {
                    coefficient: '{za}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{zc}',
                    letter: '',
                  },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'La calle quedó plana en x',
                terms: [
                  {
                    coefficient: '-{za}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{zb}',
                    letter: '',
                  },
                  {
                    coefficient: '{za}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{zc}',
                    letter: '',
                  },
                ],
                isSolved: true,
                result: '{flat} = −{zSum}',
              },
              mustBeRight: true,
              prompt: 'En {flat}, tapa los baches altos y junta los bajitos.',
              ask: '¿Qué quedó?',
              ifWrong: 'Los baches tapados ya no cuentan.',
              ifRight:
                '¡Correcto! Las x se cancelan y queda solo el número: −{zSum}.',
              solution:
                '−{za}x + {za}x = 0 y −{zb} − {zc} = −{zSum}. Queda −{zSum}.',
            },
            {
              options: ['{largeAnswer}', '{largeAll}', '{largeAdded}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{large}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{ga}', letter: 'y' },
                  { coefficient: '-{gb}', letter: '' },
                  { coefficient: '{gc}', letter: 'y' },
                  { coefficient: '{gd}', letter: '' },
                ],
                isSolved: true,
                result: '{large} = {largeAnswer}',
              },
              prompt: 'Simplifica {large}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Junta las y con las y, y los números con los números.',
              ifWrong: 'Revisa el signo de cada número.',
              ifRight: '¡Correcto! Quedan {gTall}y y −{gRest}.',
              solution:
                '{ga}y + {gc}y = {gTall}y y −{gb} + {gd} = −{gRest}. Queda {largeAnswer}.',
            },
            {
              options: ['{leadAnswer}', '{leadSign}', '{leadAdded}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{lead}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '-{ha}', letter: '' },
                  { coefficient: '-1', letter: 'a' },
                  { coefficient: '{hb}', letter: '' },
                  { coefficient: '{hc}', letter: 'a' },
                ],
                isSolved: true,
                result: '{lead} = {leadAnswer}',
              },
              prompt: 'Simplifica {lead}.',
              ask: '¿Cuál es el resultado?',
              hint: '−a es lo mismo que −1a.',
              ifWrong: 'Fíjate en el signo que va antes de cada término.',
              ifRight:
                '¡Correcto! −a + {hc}a deja {hTall}a, y −{ha} + {hb} deja −{hRest}.',
              solution:
                '−a + {hc}a = {hTall}a y −{ha} + {hb} = −{hRest}. Queda {leadAnswer}.',
            },
          ],
        },
      },
      {
        number: 4,
        page: 53,
        prompt: 'Calcule.',
        items: ['2x + (3 - x)', '6y - 2 + (-4y - 2)'],
        // A model to copy the form, with expressions that are not in the task
        notebookExample: ['3a + (5a − 2)', '= 3a + 5a − 2', '= 8a − 2'],
        // The tray is the parenthesis; with + it empties as it is (ADR 0118)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{openP}', '{openPFlip}', '{openPPlus}'],
              bar: {
                name: 'piles-and-holes',
                title: 'La bandeja es el paréntesis',
                terms: [
                  { coefficient: '{pa}', letter: 'x' },
                  { coefficient: '{pb}', letter: '' },
                  { coefficient: '-1', letter: 'x' },
                ],
                trayFrom: 1,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Se vació tal como estaba',
                terms: [
                  { coefficient: '{pa}', letter: 'x' },
                  { coefficient: '{pb}', letter: '' },
                  { coefficient: '-1', letter: 'x' },
                ],
                isApart: true,
                result: '{trayP} = {openP}',
              },
              mustBeRight: true,
              prompt:
                'En {trayP}, el paréntesis es una bandeja. Tiene + delante: se vacía en la calle tal como está.',
              ask: '¿Cómo queda sin paréntesis?',
              ifWrong: 'Mira la bandeja: nada se voltea.',
              ifRight: '¡Correcto! Queda {openP}, con los mismos signos.',
              solution: '{trayP} = {openP}.',
            },
            {
              options: ['{sumP}', '{sumPPlus}', '{sumPSign}'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'Sin paréntesis',
                terms: [
                  { coefficient: '{pa}', letter: 'x' },
                  { coefficient: '{pb}', letter: '' },
                  { coefficient: '-1', letter: 'x' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  { coefficient: '{pa}', letter: 'x' },
                  { coefficient: '{pb}', letter: '' },
                  { coefficient: '-1', letter: 'x' },
                ],
                isSolved: true,
                result: '{trayP} = {sumP}',
              },
              mustBeRight: true,
              prompt: '{trayP} sin paréntesis es {openP}. Tapa el bache.',
              ask: '¿Qué quedó?',
              ifWrong: 'Junta solo los bloques de la misma altura.',
              ifRight: '¡Correcto! Quedan {pLeft}x y {pb} de 1.',
              solution: '{openP} = {sumP}.',
            },
            {
              options: ['{sumY}', '{sumYAdded}', '{sumYSign}'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'Sin paréntesis',
                terms: [
                  { coefficient: '{ya}', letter: 'y' },
                  { coefficient: '-{yb}', letter: '' },
                  { coefficient: '-{yc}', letter: 'y' },
                  { coefficient: '-{yd}', letter: '' },
                ],
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  { coefficient: '{ya}', letter: 'y' },
                  { coefficient: '-{yb}', letter: '' },
                  { coefficient: '-{yc}', letter: 'y' },
                  { coefficient: '-{yd}', letter: '' },
                ],
                isSolved: true,
                result: '{trayY} = {sumY}',
              },
              mustBeRight: true,
              prompt:
                'En {trayY} hay + delante: los signos no cambian. Primero los altos y después los bajitos.',
              ask: '¿Qué quedó?',
              ifWrong: 'Mira cada altura: ¿quedaron bloques o baches?',
              ifRight:
                '¡Correcto! Quedan {yLeft}y en bloques y {yRest} baches de 1.',
              solution: '{trayY} = {sumY}.',
            },
            {
              options: ['{sumQ}', '{sumQAdded}', '{sumQSign}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayQ}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{qa}', letter: 'a' },
                  { coefficient: '{qb}', letter: '' },
                  { coefficient: '-{qc}', letter: 'a' },
                ],
                isSolved: true,
                result: '{trayQ} = {sumQ}',
              },
              prompt: 'Simplifica {trayQ}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Quita el paréntesis sin cambiar signos y junta las a.',
              ifWrong: 'Fíjate en el signo que va antes de cada término.',
              ifRight: '¡Correcto! {qa}a − {qc}a deja a, y queda {sumQ}.',
              solution: '{qa}a − {qc}a = a. Queda {sumQ}.',
            },
            {
              options: ['{sumR}', '{sumRAdded}', '{sumRSign}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayR}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{ra}', letter: 'y' },
                  { coefficient: '-{rb}', letter: '' },
                  { coefficient: '-{rc}', letter: 'y' },
                  { coefficient: '-1', letter: '' },
                ],
                isSolved: true,
                result: '{trayR} = {sumR}',
              },
              prompt: 'Simplifica {trayR}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Junta las y con las y, y los números con los números.',
              ifWrong: 'Revisa el signo de cada término.',
              ifRight: '¡Correcto! Quedan {rLeft}y y −{rRest}.',
              solution:
                '{ra}y − {rc}y = {rLeft}y y −{rb} − 1 = −{rRest}. Queda {sumR}.',
            },
          ],
        },
      },
      {
        number: 5,
        page: 53,
        prompt: 'Calcule.',
        items: ['4x - (x - 1)', '6y - (-5y + 2)'],
        // A model to copy the form, with expressions that are not in the task
        notebookExample: ['3a − (5a − 2)', '= 3a − 5a + 2', '= −2a + 2'],
        // With − in front, the tray is reflected in a mirror (ADR 0118)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{openRef}', '{openRefFirst}', '{insideRef}'],
              bar: {
                name: 'piles-and-holes',
                title: 'El espejo de la bandeja',
                terms: [
                  {
                    coefficient: '-{refA}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{refK}',
                    letter: '',
                  },
                ],
                trayFrom: 0,
                isMirrored: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  {
                    coefficient: '-{refA}',
                    letter: 'x',
                  },
                  {
                    coefficient: '{refK}',
                    letter: '',
                  },
                ],
                trayFrom: 0,
                isMirrored: true,
                result: '{trayRef} = {openRef}',
              },
              mirror: true,
              mustBeRight: true,
              prompt:
                'En {trayRef} hay − delante: toda la bandeja se mira en el espejo. Pon el espejo.',
              ask: '¿Qué dice el reflejo?',
              ifWrong:
                'Mira dentro del espejo: cada bloque se volvió bache y cada bache, bloque.',
              ifRight: '¡Correcto! Cambiaron los dos signos: {openRef}.',
              solution: '{trayRef} = {openRef}.',
            },
            {
              options: ['{sumTake}', '{sumTakeFirst}', '{sumTakeNone}'],
              move: 'fill',
              bar: {
                name: 'piles-and-holes',
                title: 'El − pone un espejo',
                terms: [
                  {
                    coefficient: '{takeA}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-1',
                    letter: 'x',
                  },
                  {
                    coefficient: '{takeK}',
                    letter: '',
                  },
                ],
                trayFrom: 1,
                equation: '{trayTake} = {openTake}',
                isMirrored: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  {
                    coefficient: '{takeA}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-1',
                    letter: 'x',
                  },
                  {
                    coefficient: '{takeK}',
                    letter: '',
                  },
                ],
                isSolved: true,
                equation: '{trayTake} = {openTake}',
                result: '= {sumTake}',
              },
              mustBeRight: true,
              prompt:
                '{trayTake}: pon el espejo, vacíalo en la calle y tapa el bache.',
              ask: '¿Qué quedó?',
              ifWrong: 'Usa lo que se ve en el espejo, no la bandeja.',
              ifRight: '¡Correcto! {openTake} deja {sumTake}.',
              solution: '{trayTake} = {openTake} = {sumTake}.',
            },
            {
              options: ['{sumJoin}', '{sumJoinFirst}', '{sumJoinNone}'],
              move: 'join',
              bar: {
                name: 'piles-and-holes',
                title: 'El − pone un espejo',
                terms: [
                  {
                    coefficient: '{joinB}',
                    letter: 'y',
                  },
                  {
                    coefficient: '{joinC}',
                    letter: 'y',
                  },
                  {
                    coefficient: '-{joinK}',
                    letter: '',
                  },
                ],
                trayFrom: 1,
                equation: '{trayJoin} = {openJoin}',
                isMirrored: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  {
                    coefficient: '{joinB}',
                    letter: 'y',
                  },
                  {
                    coefficient: '{joinC}',
                    letter: 'y',
                  },
                  {
                    coefficient: '-{joinK}',
                    letter: '',
                  },
                ],
                isSolved: true,
                equation: '{trayJoin} = {openJoin}',
                result: '= {sumJoin}',
              },
              mustBeRight: true,
              prompt:
                '{trayJoin}: en el espejo, los baches de la bandeja se vuelven bloques. Vacía el espejo y junta.',
              ask: '¿Qué quedó?',
              ifWrong: 'Usa el reflejo: ¿quedaron bloques o baches?',
              ifRight:
                '¡Correcto! Quedan {joinAll}y en bloques y {joinK} de 1 en baches.',
              solution: '{trayJoin} = {openJoin} = {sumJoin}.',
            },
            {
              options: ['{openOpen}', '{openOpenFirst}', '{openOpenNone}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayOpen}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  {
                    coefficient: '{openD}',
                    letter: 'a',
                  },
                  {
                    coefficient: '-{openE}',
                    letter: 'a',
                  },
                  {
                    coefficient: '{openF}',
                    letter: '',
                  },
                ],
                trayFrom: 1,
                isMirrored: true,
                result: '{trayOpen} = {openOpen}',
              },
              prompt: 'Quita el paréntesis de {trayOpen}.',
              ask: '¿Cómo queda sin paréntesis?',
              hint: 'Hay − delante: piensa en el espejo.',
              ifWrong:
                'El espejo voltea toda la bandeja, no solo el primer término.',
              ifRight: '¡Correcto! Cambiaron los dos signos de adentro.',
              solution: '{trayOpen} = {openOpen}.',
            },
            {
              options: ['{sumLose}', '{sumLoseFirst}', '{sumLoseNone}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayLose}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  {
                    coefficient: '{loseG}',
                    letter: 'x',
                  },
                  {
                    coefficient: '-1',
                    letter: 'x',
                  },
                  {
                    coefficient: '-{loseH}',
                    letter: '',
                  },
                ],
                isSolved: true,
                result: '{trayLose} = {sumLose}',
              },
              prompt: 'Simplifica {trayLose}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Primero quita el paréntesis y después junta.',
              ifWrong: 'Con − delante cambian todos los signos de adentro.',
              ifRight: '¡Correcto! Queda {sumLose}.',
              solution:
                'El − cambia los dos signos: −x y −{loseH}. Queda {sumLose}.',
            },
            {
              options: ['{sumPlus}', '{sumPlusSign}', '{sumPlusMirror}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayPlus}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  {
                    coefficient: '{plusI}',
                    letter: 'a',
                  },
                  {
                    coefficient: '1',
                    letter: 'a',
                  },
                  {
                    coefficient: '-{plusK}',
                    letter: '',
                  },
                ],
                isSolved: true,
                result: '{trayPlus} = {sumPlus}',
              },
              prompt: 'Repaso: simplifica {trayPlus}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Mira el signo que está antes del paréntesis.',
              ifWrong: 'Con + delante no hay espejo: nada cambia.',
              ifRight: '¡Correcto! Con + delante nada cambia: {sumPlus}.',
              solution:
                'Hay + delante: los signos no cambian. Queda {sumPlus}.',
            },
            {
              options: ['{zeroK}', '{sumZeroSign}', '{sumZeroNone}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{trayZero}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  {
                    coefficient: '{zeroM}',
                    letter: 'y',
                  },
                  {
                    coefficient: '-{zeroM}',
                    letter: 'y',
                  },
                  {
                    coefficient: '{zeroK}',
                    letter: '',
                  },
                ],
                isSolved: true,
                result: '{trayZero} = {zeroK}',
              },
              prompt: 'Simplifica {trayZero}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Quita el paréntesis con cuidado y junta las y.',
              ifWrong:
                'Revisa los signos dentro del paréntesis: cambian los dos.',
              ifRight: '¡Correcto! Las y se cancelan y queda {zeroK}.',
              solution:
                '{zeroM}y − {zeroM}y = 0 y −(−{zeroK}) = +{zeroK}. Queda {zeroK}.',
            },
          ],
        },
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
        // The book's example 2.7, not one of the task
        notebookExample: {
          columns: {
            rows: [
              ['3a', '+ 4'],
              ['5a', '− 6'],
            ],
            result: ['8a', '− 2'],
          },
        },
        // One column for each kind of term
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{colX}', '{colXSquare}', '{colXLess}'],
              bar: {
                name: 'column-sum',
                title: 'En columnas',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
              },
              solved: {
                name: 'column-sum',
                title: 'Columna de las x',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
                result: ['{colX}', '?'],
              },
              mustBeRight: true,
              prompt: '{colFirst}. Cada término va en su columna.',
              ask: '¿Cuánto da la columna de las x?',
              ifWrong: 'Suma solo los términos con x. La x no cambia.',
              ifRight: '¡Correcto! La columna de las x da {colX}.',
              solution: '{colA}x + {colC}x = {colX}.',
            },
            {
              options: ['{colNum}', '{colNumAdded}', '{colNumNegative}'],
              bar: {
                name: 'column-sum',
                title: 'Falta una columna',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
                result: ['{colX}', '?'],
              },
              solved: {
                name: 'column-sum',
                title: 'Las dos columnas',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
                result: ['{colX}', '{colNumSpaced}'],
              },
              mustBeRight: true,
              prompt: '{colFirst}. Ahora la columna de los números.',
              ask: '¿Cuánto da?',
              ifWrong: 'Cada número va con su signo: mira el de abajo.',
              ifRight: '¡Correcto! +{colB} y −{colD} dan {colNum}.',
              solution: '+{colB} − {colD} = {colNum}.',
            },
            {
              options: ['{colSum}', '{colSumAdded}', '{colSumSign}'],
              bar: {
                name: 'column-sum',
                title: 'En columnas',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
                result: ['?', '?'],
              },
              solved: {
                name: 'column-sum',
                title: 'Resultado',
                rows: [
                  ['{colA}x', '+ {colB}'],
                  ['{colC}x', '− {colD}'],
                ],
                result: ['{colX}', '{colNumSpaced}'],
              },
              prompt: 'Suma {colFirst} en forma vertical.',
              ask: '¿Cuál es el resultado?',
              hint: 'Suma una columna a la vez.',
              ifWrong: 'Revisa el signo de cada número en su columna.',
              ifRight: '¡Correcto! Queda {colSum}.',
              solution:
                'La columna x da {colX} y la de números {colNum}: {colSum}.',
            },
            {
              options: ['{colOrder}', '{colOrderSame}', '{colOrderSign}'],
              bar: {
                name: 'column-sum',
                title: '¿Qué va abajo?',
                rows: [
                  ['{colE}x', '+ {colF}'],
                  ['?', '?'],
                ],
              },
              solved: {
                name: 'column-sum',
                title: 'Cada término en su columna',
                rows: [
                  ['{colE}x', '+ {colF}'],
                  ['{colH}x', '− {colG}'],
                ],
                result: ['{colOrderX}', '+ {colOrderNum}'],
              },
              prompt: 'Vas a sumar {colSwap}.',
              ask: '¿Qué fila va debajo de {colTop}?',
              hint: 'Las x debajo de las x, y los números debajo de los números.',
              ifWrong:
                'El orden puede cambiar, pero cada término conserva su signo.',
              ifRight:
                '¡Correcto! {colOrder}: las x van primero y cada signo se queda.',
              solution: 'Debajo de {colTop} va {colOrder}.',
            },
            {
              options: ['{colGone}', '{colGoneOne}', '{colGoneAdded}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora tú solo',
                before: '',
                slot: '{colCancel}',
                after: '',
              },
              solved: {
                name: 'column-sum',
                title: 'En columnas',
                rows: [
                  ['{colI}x', '+ {colK}'],
                  ['x', '− {colK}'],
                ],
                result: ['{colGone}', ''],
              },
              prompt: 'Suma en forma vertical en tu cuaderno: {colCancel}.',
              ask: '¿Cuál es el resultado?',
              hint: 'x sola es 1x. ¿Qué pasa con los números?',
              ifWrong:
                'Cuenta la x sola como 1x y mira los signos de los números.',
              ifRight: '¡Correcto! Los números se cancelan y queda {colGone}.',
              solution: '{colI}x + x = {colGone} y +{colK} − {colK} = 0.',
            },
            {
              options: ['{colAlone}', '{colAloneX}', '{colAloneLess}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora tú solo',
                before: '',
                slot: '{colZero}',
                after: '',
              },
              solved: {
                name: 'column-sum',
                title: 'En columnas',
                rows: [
                  ['{colL}x', '− {colM}'],
                  ['−{colL}x', '− {colN}'],
                ],
                result: ['', '{colAlone}'],
              },
              prompt: 'Suma en forma vertical en tu cuaderno: {colZero}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Mira primero la columna de las x.',
              ifWrong:
                'Las x se cancelan: la respuesta no lleva x. Los dos números son negativos.',
              ifRight: '¡Correcto! Las x se cancelan y queda {colAlone}.',
              solution:
                '{colL}x − {colL}x = 0 y −{colM} − {colN} = {colAlone}.',
            },
            {
              options: ['{sumTake}', '{sumTakeFirst}', '{sumTakeNone}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{trayTake}',
                after: '',
              },
              solved: {
                name: 'column-sum',
                title: 'En columnas',
                rows: [
                  ['{takeA}x', ''],
                  ['−x', '+ {takeK}'],
                ],
                result: ['{colTakeX}', '+ {takeK}'],
              },
              prompt: 'Repaso: simplifica {trayTake}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Mira el signo que está antes del paréntesis.',
              ifWrong: 'Con − delante cambian todos los signos de adentro.',
              ifRight: '¡Correcto! Queda {sumTake}.',
              solution: '{trayTake} = {openTake} = {sumTake}.',
            },
          ],
        },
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
        // The book's example 2.9, not one of the task
        notebookExample: [
          '(3a + 4) − (5a − 6)',
          "= 3a + 4 <mark>−</mark> 5a <mark class='notebook__sign'>+</mark> 6",
          '= −2a + 10',
        ],
        // The mirror takes only the second parenthesis (ADR 0118)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['Al segundo', 'Al primero', 'A los dos'],
              bar: {
                name: 'slot-expression',
                title: '¿Dónde va el espejo?',
                before: '',
                slot: '{difTray}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Solo el segundo',
                terms: [
                  { coefficient: '{difA}', letter: 'x' },
                  { coefficient: '{difB}', letter: '' },
                  { coefficient: '-2', letter: 'x' },
                  { coefficient: '{difD}', letter: '' },
                ],
                trayFrom: 2,
                isMirrored: true,
              },
              mustBeRight: true,
              prompt: 'Mira el signo − en {difTray}.',
              ask: '¿A qué paréntesis afecta?',
              ifWrong: 'El − afecta solo a lo que tiene justo después.',
              ifRight: '¡Correcto! Solo el segundo paréntesis va al espejo.',
              solution: 'El − está delante de {difSecond}: solo ese cambia.',
            },
            {
              options: ['{difOpen}', '{difOpenFirst}', '{difOpenBoth}'],
              mirror: true,
              bar: {
                name: 'piles-and-holes',
                title: 'El − pone un espejo',
                terms: [
                  { coefficient: '{difA}', letter: 'x' },
                  { coefficient: '{difB}', letter: '' },
                  { coefficient: '-2', letter: 'x' },
                  { coefficient: '{difD}', letter: '' },
                ],
                isUnnamed: true,
                trayFrom: 2,
                isMirrored: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '{difA}', letter: 'x' },
                  { coefficient: '{difB}', letter: '' },
                  { coefficient: '-2', letter: 'x' },
                  { coefficient: '{difD}', letter: '' },
                ],
                result: '= {difOpenMarked}',
                trayFrom: 2,
                isMirrored: true,
              },
              mustBeRight: true,
              prompt:
                '{difTray}: el segundo paréntesis va al espejo. Pon el espejo.',
              ask: '¿Cómo queda sin paréntesis?',
              ifWrong:
                'El primero se queda igual. En el segundo cambian los dos signos.',
              ifRight: '¡Correcto! Queda {difOpenMarked}.',
              solution: '{difTray} = {difOpenMarked}.',
            },
            {
              options: ['{difSum}', '{difSumSign}', '{difSumAdded}'],
              move: 'join',
              bar: {
                name: 'piles-and-holes',
                title: 'Ahora junta',
                terms: [
                  { coefficient: '{difA}', letter: 'x' },
                  { coefficient: '{difB}', letter: '' },
                  { coefficient: '-2', letter: 'x' },
                  { coefficient: '{difD}', letter: '' },
                ],
                equation: '{difTray} = {difOpenMarked}',
                trayFrom: 2,
                isMirrored: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Lo que quedó',
                terms: [
                  { coefficient: '{difA}', letter: 'x' },
                  { coefficient: '{difB}', letter: '' },
                  { coefficient: '-2', letter: 'x' },
                  { coefficient: '{difD}', letter: '' },
                ],
                isSolved: true,
                equation: '{difTray} = {difOpenMarked}',
                result: '= {difSum}',
              },
              mustBeRight: true,
              prompt: '{difTray}: pon el espejo, vacíalo en la calle y junta.',
              ask: '¿Qué quedó?',
              ifWrong:
                'Junta cada altura por separado y usa lo que se ve en el espejo.',
              ifRight: '¡Correcto! Queda {difSum}.',
              solution: '{difTray} = {difOpenMarked} = {difSum}.',
            },
            {
              options: ['{difTake}', '{difTakeSign}', '{difTakeAdded}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{difTakeTray}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{difE}', letter: 'x' },
                  { coefficient: '{difF}', letter: '' },
                  { coefficient: '-1', letter: 'x' },
                  { coefficient: '2', letter: '' },
                ],
                isSolved: true,
                equation: '{difTakeTray} = {difTakeOpenMarked}',
                result: '= {difTake}',
              },
              prompt: 'Resta en tu cuaderno: {difTakeTray}.',
              ask: '¿Cuál es el resultado?',
              hint: '¿Qué paréntesis va al espejo?',
              ifWrong: 'Cambian los dos signos del segundo paréntesis.',
              ifRight: '¡Correcto! Queda {difTake}.',
              solution: '{difTakeTray} = {difTakeOpenMarked} = {difTake}.',
            },
            {
              options: ['{difNeg}', '{difNegFirst}', '{difNegSecond}'],
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{difNegTray}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{difH}', letter: 'x' },
                  { coefficient: '-{difI}', letter: '' },
                  { coefficient: '3', letter: 'x' },
                  { coefficient: '1', letter: '' },
                ],
                isSolved: true,
                equation: '{difNegTray} = {difNegOpenMarked}',
                result: '= {difNeg}',
              },
              prompt: 'Resta en tu cuaderno: {difNegTray}.',
              ask: '¿Cuál es el resultado?',
              hint: 'En el espejo, los baches se vuelven bloques.',
              ifWrong:
                'Dentro del segundo paréntesis todo es negativo: todo cambia a positivo.',
              ifRight: '¡Correcto! Queda {difNeg}.',
              solution: '{difNegTray} = {difNegOpenMarked} = {difNeg}.',
            },
            {
              options: ['{difPlus}', '{difPlusSign}', '{difPlusMirror}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{difPlusTray}',
                after: '',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Por qué',
                terms: [
                  { coefficient: '{difE}', letter: 'x' },
                  { coefficient: '{difF}', letter: '' },
                  { coefficient: '1', letter: 'x' },
                  { coefficient: '-2', letter: '' },
                ],
                isSolved: true,
                result: '{difPlusTray} = {difPlus}',
              },
              prompt: 'Repaso: simplifica {difPlusTray}.',
              ask: '¿Cuál es el resultado?',
              hint: 'Mira el signo que está entre los paréntesis.',
              ifWrong: 'Con + no hay espejo: nada cambia.',
              ifRight: '¡Correcto! Con + nada cambia: {difPlus}.',
              solution: 'Hay +: los signos no cambian. Queda {difPlus}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: ['3a × (−4)', '= 3 × (−4) × a', '= −12a'],
        // Copies first, then the mirror for a negative number (ADR 0119)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{mulCopies}', '{mulCopiesAdded}', '{mulCopiesNumber}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Tres copias',
                terms: [
                  { coefficient: '{mulA}', letter: 'a' },
                  { coefficient: '{mulA}', letter: 'a' },
                  { coefficient: '{mulA}', letter: 'a' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Juntas',
                terms: [
                  { coefficient: '{mulA}', letter: 'a' },
                  { coefficient: '{mulA}', letter: 'a' },
                  { coefficient: '{mulA}', letter: 'a' },
                ],
                isStacked: true,
                result: '= {mulCopies}',
              },
              prompt: 'Tienes {mulCopiesTray}: son tres copias de {mulA}a.',
              ask: '¿Cuántas a hay en total?',
              ifWrong:
                'Cuenta los bloques de las tres copias. Cada bloque es una a.',
              ifRight: '¡Correcto! Son {mulCopies}.',
              solution: '{mulCopiesTray} = {mulCopies}.',
            },
            {
              options: ['{mulRule}', '{mulRuleAdded}', '{mulRuleNumber}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{mulRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Se multiplican los números',
                before: '',
                slot: '{mulRuleSteps}',
                after: '',
              },
              prompt: 'Calcula {mulRuleTray} sin contar bloques.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Multiplica los números. La letra x se queda.',
              ifRight: '¡Correcto! Queda {mulRule}.',
              solution: '{mulRuleSteps}.',
            },
            {
              options: ['{mulMirror}', '{mulMirrorSign}', '{mulMirrorAdded}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Dos copias y espejo',
                terms: [
                  { coefficient: '-{mulC}', letter: 'a' },
                  { coefficient: '-{mulC}', letter: 'a' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '-{mulC}', letter: 'a' },
                  { coefficient: '-{mulC}', letter: 'a' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                result: '= {mulMirror}',
              },
              prompt: '{mulMirrorTray}: haz dos copias y pon el espejo.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'En el espejo, los bloques se ven como baches.',
              ifRight: '¡Correcto! Queda {mulMirror}.',
              solution: '{mulMirrorTray} = {mulMirror}.',
            },
            {
              options: ['{mulPattern}', '{mulPatternSign}', '{mulPatternDown}'],
              bar: {
                name: 'value-table',
                headers: ['Cuenta', 'Resultado'],
                rows: [
                  ['−{mulD}x × 2', '−{mulTwice}x'],
                  ['−{mulD}x × 1', '−{mulD}x'],
                  ['−{mulD}x × 0', '0'],
                  ['−{mulD}x × (−1)', '?'],
                  ['−{mulD}x × (−2)', '?'],
                ],
              },
              solved: {
                name: 'value-table',
                headers: ['Cuenta', 'Sube {mulD}x'],
                rows: [
                  ['−{mulD}x × 2', '−{mulTwice}x'],
                  ['−{mulD}x × 1', '−{mulD}x'],
                  ['−{mulD}x × 0', '0'],
                  ['−{mulD}x × (−1)', '{mulD}x'],
                  ['−{mulD}x × (−2)', '{mulTwice}x'],
                ],
              },
              mustBeRight: true,
              prompt: 'Cada resultado sube lo mismo. Sigue el patrón.',
              ask: '¿Qué va en los dos espacios?',
              ifWrong: 'De −{mulTwice}x a −{mulD}x subió. Sigue subiendo.',
              ifRight: '¡Correcto! Menos por menos da más.',
              solution: 'Después de 0 sigue {mulD}x y luego {mulTwice}x.',
            },
            {
              options: ['{mulHoles}', '{mulHolesSign}', '{mulHolesAdded}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Baches en el espejo',
                terms: [
                  { coefficient: '{mulD}', letter: 'x' },
                  { coefficient: '{mulD}', letter: 'x' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '{mulD}', letter: 'x' },
                  { coefficient: '{mulD}', letter: 'x' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                result: '= {mulHoles}',
              },
              prompt: '{mulHolesTray}: haz dos copias y pon el espejo.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Mira el espejo: ¿se ven bloques o baches?',
              ifRight: '¡Correcto! Los baches se ven como bloques: {mulHoles}.',
              solution: '{mulHolesTray} = {mulHoles}.',
            },
            {
              options: ['{mulOne}', '{mulOneSign}', '{mulOneNumber}'],
              bar: {
                name: 'slot-expression',
                title: '¿Qué número tiene −a?',
                before: '',
                slot: '{mulOneTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: '−a es −1a',
                before: '',
                slot: '{mulOneSteps}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {mulOneTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                '−a es lo mismo que −1a. Multiplica −1 por el otro número.',
              ifRight: '¡Correcto! Queda {mulOne}.',
              solution: '{mulOneSteps}.',
            },
            {
              options: ['{mulReview}', '{mulReviewTimes}', '{mulReviewNumber}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{mulReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Se juntan',
                before: '',
                slot: '{mulReviewTray} = {mulReview}',
                after: '',
              },
              prompt: 'Repaso: simplifica {mulReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Aquí hay +, no ×. Junta las a.',
              ifRight: '¡Correcto! Queda {mulReview}.',
              solution: '{mulReviewTray} = {mulReview}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: ['12x ÷ (−4)', '= 12 ÷ (−4) × x', '= −3x'],
        // The stack of exercise 2.8, split into layers (ADR 0120)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{divLayer}', '{divLayerSubtract}', '{divLayerNumber}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Reparte en 3 pisos',
                terms: [
                  { coefficient: '{divA}', letter: 'x' },
                  { coefficient: '{divA}', letter: 'x' },
                  { coefficient: '{divA}', letter: 'x' },
                ],
                isStacked: true,
                stackName: '{divTotal}',
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Cada piso',
                terms: [
                  { coefficient: '{divA}', letter: 'x' },
                  { coefficient: '{divA}', letter: 'x' },
                  { coefficient: '{divA}', letter: 'x' },
                ],
                isStacked: true,
                result: '= {divLayer}',
              },
              prompt:
                '{divCheckTray}: la pila de {divTotal} se separa en 3 pisos iguales.',
              ask: '¿Cuánto hay en cada piso?',
              ifWrong:
                'Cuenta los bloques de un solo piso. Cada bloque es una x.',
              ifRight: '¡Correcto! En cada piso hay {divLayer}.',
              solution: '{divCheckTray} = {divLayer}.',
            },
            {
              options: ['{divTimes}', '{divPlus}', '{divTimesTotal}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Comprueba',
                before: '',
                slot: '{divCheckTray} = {divLayer}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Vuelve a salir',
                before: '',
                slot: '{divTimes} = {divTotal}',
                after: '',
              },
              prompt: 'Para comprobar una división, se multiplica.',
              ask: '¿Qué cuenta comprueba que {divCheckTray} = {divLayer}?',
              ifWrong:
                'Junta otra vez los 3 pisos de {divLayer}. Debe salir {divTotal}.',
              ifRight: '¡Correcto! {divTimes} = {divTotal}.',
              solution: '{divTimes} = {divTotal}.',
            },
            {
              options: ['{divRule}', '{divRuleSubtract}', '{divRuleNumber}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{divRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Se dividen los números',
                before: '',
                slot: '{divRuleSteps}',
                after: '',
              },
              prompt: 'Calcula {divRuleTray} sin contar bloques.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Divide los números. La letra a se queda.',
              ifRight: '¡Correcto! Queda {divRule}.',
              solution: '{divRuleSteps}.',
            },
            {
              options: ['{divMirror}', '{divMirrorSign}', '{divMirrorNumber}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Tres pisos y espejo',
                terms: [
                  { coefficient: '-{divC}', letter: 'x' },
                  { coefficient: '-{divC}', letter: 'x' },
                  { coefficient: '-{divC}', letter: 'x' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                stackName: '{divTotalMirror}',
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '-{divC}', letter: 'x' },
                  { coefficient: '-{divC}', letter: 'x' },
                  { coefficient: '-{divC}', letter: 'x' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                stackName: '{divTotalMirror}',
                result: '= {divMirror}',
              },
              prompt: '{divMirrorTray}: separa en 3 pisos y pon el espejo.',
              ask: '¿Cuánto hay en cada piso?',
              ifWrong: 'Mira el espejo: ¿se ven bloques o baches?',
              ifRight: '¡Correcto! Queda {divMirror}.',
              solution: '{divMirrorTray} = {divMirror}.',
            },
            {
              options: [
                '{divNegative}',
                '{divNegativeSign}',
                '{divNegativeSubtract}',
              ],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Menos entre menos',
                before: '',
                slot: '{divNegativeTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Queda positivo',
                before: '',
                slot: '{divNegativeSteps}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {divNegativeTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Los signos son iguales. ¿Qué signo queda?',
              ifRight: '¡Correcto! Queda {divNegative}.',
              solution: '{divNegativeSteps}.',
            },
            {
              options: ['−t', '−1', 't'],
              bar: {
                name: 'slot-expression',
                title: '¿Qué número queda?',
                before: '',
                slot: '{divOneTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El 1 no se escribe',
                before: '',
                slot: '{divOneSteps}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {divOneTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Queda una sola t. La letra no se borra y el signo tampoco.',
              ifRight: '¡Correcto! −1t se escribe −t.',
              solution: '{divOneSteps}.',
            },
            {
              options: ['{divReview}', '{divReviewSign}', '{divReviewAdded}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{divReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Se multiplican',
                before: '',
                slot: '{divReviewTray} = {divReview}',
                after: '',
              },
              prompt: 'Repaso: calcula {divReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Multiplica los números y cuida el signo.',
              ifRight: '¡Correcto! Queda {divReview}.',
              solution: '{divReviewTray} = {divReview}.',
            },
          ],
        },
      },
      {
        number: 10,
        page: 56,
        prompt: 'Calcule.',
        items: [
          '9x ÷ (-<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>)',
          '9y ÷ <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>',
        ],
        // Not one of the task
        notebookExample: [
          '8x ÷ (−<math><mfrac><mn>2</mn><mn>5</mn></mfrac></math>)',
          '= 8x × (−<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math>)',
          '= −20x',
        ],
        // The rule, built from exercise 2.9 (ADR 0121)
        practiceTemplate: {
          type: 'divide-fraction',
          cases: [
            {
              step: 'same',
              mustBeRight: true,
              prompt:
                '{oneTerm} ÷ {k} = {oneResult}.<br>Multiplicando también sale.',
              ask: '{oneTerm} × ¿qué número? = {oneResult}',
              ifWrong: 'Haz la cuenta con cada número: ¿cuál da {oneResult}?',
              ifRight:
                '¡Correcto! Dividir entre {k} es multiplicar por {oneFraction}.',
              solution: '{oneTerm} ÷ {k} = {oneTerm} × {oneFraction}.',
            },
            {
              step: 'bread',
              mustBeRight: true,
              prompt: 'Parte {breads} panes en mitades: {breads} ÷ {half}.',
              ask: '¿Cuántas mitades salen?',
              ifWrong: 'Cuenta los pedazos: de cada pan salen 2.',
              ifRight:
                '¡Correcto! {breads} ÷ {half} = {halves}. Al dividir entre una fracción, el resultado puede crecer.',
              solution: '{breads} ÷ {half} = {breads} × 2 = {halves}.',
            },
            {
              step: 'invert',
              mustBeRight: true,
              prompt: 'Convierte {division} en una multiplicación.',
              ask: 'Cada botón cambia al tocarlo. Toca los que deban cambiar.',
              ifWrong: '',
              ifRight: '¡Correcto! Se multiplica por el recíproco.',
              solution: '{division} = {multiplication}.',
            },
            {
              step: 'product',
              mustBeRight: true,
              sameAsBefore: true,
              prompt: 'Calcula en tu cuaderno: {multiplication}.',
              ask: '¿Cuál es el resultado simplificado?',
              ifWrong:
                'Multiplica por el de arriba y divide entre el de abajo.',
              ifRight: '¡Correcto! Queda {result}.',
              solution: '{division} = {multiplication} = {result}.',
            },
            {
              step: 'invert',
              numbers: 'turnNegative',
              mustBeRight: true,
              prompt: 'Convierte {division} en una multiplicación.',
              ask: 'Cada botón cambia al tocarlo. Toca los que deban cambiar.',
              ifWrong: '',
              ifRight: '¡Correcto! El signo se queda igual.',
              solution: '{division} = {multiplication}.',
            },
            {
              step: 'negative',
              numbers: 'negative',
              sameAsBefore: true,
              prompt: 'Calcula en tu cuaderno: {division}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Voltea la fracción, multiplica y cuida el signo.',
              ifRight: '¡Correcto! Queda {result}.',
              solution: '{division} = {multiplication} = {result}.',
            },
            {
              step: 'review',
              prompt: 'Repaso: calcula {reviewDivision}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Divide los números y cuida el signo.',
              ifRight: '¡Correcto! Queda {reviewResult}.',
              solution: '{reviewDivision} = {reviewResult}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: [
          '<mark>3</mark>(4x − 5)',
          '= <mark>3</mark> × 4x + <mark>3</mark> × (−5)',
          '= 12x − 15',
        ],
        // Copies of the parenthesis, with piles and holes (ADR 0122)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{binPlus}', '{binPlusFirst}', '{binPlusSecond}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Dos copias',
                terms: [
                  { coefficient: '{binA}', letter: 'x' },
                  { coefficient: '{binB}', letter: '' },
                  { coefficient: '{binA}', letter: 'x' },
                  { coefficient: '{binB}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Se copian los dos',
                terms: [
                  { coefficient: '{binA}', letter: 'x' },
                  { coefficient: '{binB}', letter: '' },
                  { coefficient: '{binA}', letter: 'x' },
                  { coefficient: '{binB}', letter: '' },
                ],
                isStacked: true,
                result: '= {binPlus}',
              },
              prompt: '{binPlusTray} son 2 copias del paréntesis.',
              ask: '¿Cuánto hay en total?',
              ifWrong:
                'Cuenta las x de las dos copias y después los bloques de 1.',
              ifRight: '¡Correcto! {binPlusTray} = {binPlus}.',
              solution: '{binPlusTray} = {binPlus}.',
            },
            {
              options: ['{binLess}', '{binLessFirst}', '{binLessSign}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Dos copias con baches',
                terms: [
                  { coefficient: '{binC}', letter: 'x' },
                  { coefficient: '-{binD}', letter: '' },
                  { coefficient: '{binC}', letter: 'x' },
                  { coefficient: '-{binD}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Los baches también',
                terms: [
                  { coefficient: '{binC}', letter: 'x' },
                  { coefficient: '-{binD}', letter: '' },
                  { coefficient: '{binC}', letter: 'x' },
                  { coefficient: '-{binD}', letter: '' },
                ],
                isStacked: true,
                result: '= {binLess}',
              },
              prompt: '{binLessTray} son 2 copias del paréntesis.',
              ask: '¿Cuánto hay en total?',
              ifWrong: 'Cuenta las x y después los baches de las dos copias.',
              ifRight: '¡Correcto! {binLessTray} = {binLess}.',
              solution: '{binLessTray} = {binLess}.',
            },
            {
              options: ['{binRule}', '{binRuleFirst}', '{binRuleSecond}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{binRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El número va con los dos',
                before: '',
                slot: '{binRuleMarked}',
                after: '',
              },
              prompt: 'Calcula {binRuleTray} sin dibujo.',
              ask: '¿Qué cuenta es la correcta?',
              ifWrong:
                'Cada copia lleva los dos términos. ¿Cuántas copias hay?',
              ifRight: '¡Correcto! El número multiplica a los dos términos.',
              solution: '{binRuleTray} = {binRule} = {binRuleResult}.',
            },
            {
              options: ['{binBack}', '{binBackFirst}', '{binBackJoined}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'El número va detrás',
                before: '',
                slot: '{binBackTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Dos multiplicaciones',
                before: '',
                slot: '{binBackTray} = {binBack}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {binBackTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Multiplica los dos términos. Un término con x y un número no se juntan.',
              ifRight: '¡Correcto! Queda {binBack}.',
              solution: '{binBackTray} = {binBack}.',
            },
            {
              options: ['{binTake}', '{binTakeFirst}', '{binTakeSign}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Con resta',
                before: '',
                slot: '{binTakeTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El menos va con su número',
                before: '',
                slot: '{binTakeMarked}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {binTakeTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Multiplica también el segundo número y cuida el signo.',
              ifRight: '¡Correcto! Queda {binTake}.',
              solution: '{binTakeSteps}.',
            },
            {
              options: ['{binLast}', '{binLastFirst}', '{binLastSign}'],
              bar: {
                name: 'slot-expression',
                title: 'Hazlo tú',
                before: '',
                slot: '{binLastTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{binLastTray} = {binLast}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {binLastTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'El número multiplica a los dos términos. El menos se queda.',
              ifRight: '¡Correcto! Queda {binLast}.',
              solution: '{binLastTray} = {binLast}.',
            },
            {
              options: [
                '{binReviewResult}',
                '{binReviewKept}',
                '{binReviewHalf}',
              ],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{binReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Se voltea la fracción',
                before: '',
                slot: '{binReviewTray} = {binReviewResult}',
                after: '',
              },
              prompt: 'Repaso: calcula {binReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Voltea la fracción y multiplica.',
              ifRight: '¡Correcto! Queda {binReviewResult}.',
              solution: '{binReviewTray} = {binReviewResult}.',
            },
          ],
        },
      },
      {
        number: 12,
        page: 57,
        prompt: 'Calcule el producto.',
        items: ['(4x - 1) × (-8)', '(2x - 1) × (-1)', '-2(2x + 4)'],
        // Not one of the task
        notebookExample: [
          '<mark>−3</mark>(2x − 5)',
          '= <mark>(−3)</mark> × 2x + <mark>(−3)</mark> × (−5)',
          '= −6x + 15',
        ],
        // Copies of the parenthesis, then the mirror (ADR 0123)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{oppPlus}', '{oppPlusFirst}', '{oppPlusKept}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Copias en el espejo',
                terms: [
                  { coefficient: '-{oppA}', letter: 'x' },
                  { coefficient: '-{oppB}', letter: '' },
                  { coefficient: '-{oppA}', letter: 'x' },
                  { coefficient: '-{oppB}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '-{oppA}', letter: 'x' },
                  { coefficient: '-{oppB}', letter: '' },
                  { coefficient: '-{oppA}', letter: 'x' },
                  { coefficient: '-{oppB}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                result: '= {oppPlus}',
              },
              prompt: '{oppPlusTray}: haz dos copias y pon el espejo.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Mira el espejo: ¿se ven bloques o baches?',
              ifRight: '¡Correcto! Las dos pilas se ven como baches.',
              solution: '{oppPlusTray} = {oppPlus}.',
            },
            {
              options: ['{oppLess}', '{oppLessFirst}', '{oppLessKept}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Baches en el espejo',
                terms: [
                  { coefficient: '-{oppC}', letter: 'x' },
                  { coefficient: '{oppD}', letter: '' },
                  { coefficient: '-{oppC}', letter: 'x' },
                  { coefficient: '{oppD}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '-{oppC}', letter: 'x' },
                  { coefficient: '{oppD}', letter: '' },
                  { coefficient: '-{oppC}', letter: 'x' },
                  { coefficient: '{oppD}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                result: '= {oppLess}',
              },
              prompt: '{oppLessTray}: haz dos copias y pon el espejo.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Mira el espejo: el espejo voltea los dos términos.',
              ifRight: '¡Correcto! Los baches se ven como bloques: {oppLess}.',
              solution: '{oppLessTray} = {oppLess}.',
            },
            {
              options: ['{oppRule}', '{oppRuleFirst}', '{oppRuleKept}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{oppRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El número va con su menos',
                before: '',
                slot: '{oppRuleMarked}',
                after: '',
              },
              prompt: 'Calcula {oppRuleTray} sin dibujo.',
              ask: '¿Qué cuenta es la correcta?',
              ifWrong:
                'El número de afuera es negativo. Su menos va en las dos multiplicaciones.',
              ifRight:
                '¡Correcto! El número, con su menos, multiplica a los dos términos.',
              solution: '{oppRuleTray} = {oppRule} = {oppRuleResult}.',
            },
            {
              options: ['{oppBack}', '{oppBackFirst}', '{oppBackKept}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'El número va detrás',
                before: '',
                slot: '{oppBackTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Cambian los dos',
                before: '',
                slot: '{oppBackTray} = {oppBack}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {oppBackTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Multiplica los dos términos por el número negativo. Menos por menos da más.',
              ifRight: '¡Correcto! Queda {oppBack}.',
              solution: '{oppBackTray} = {oppBack}.',
            },
            {
              options: ['{oppOne}', '{oppOneFirst}', '{oppOneKept}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Por −1',
                before: '',
                slot: '{oppOneTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Solo el espejo',
                before: '',
                slot: '{oppOneTray} = {oppOne}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {oppOneTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Por −1 es el espejo: cambia el signo de los dos términos.',
              ifRight: '¡Correcto! Cambian los dos signos.',
              solution: '{oppOneTray} = {oppOne}.',
            },
            {
              options: ['{oppLast}', '{oppLastFirst}', '{oppLastKept}'],
              bar: {
                name: 'slot-expression',
                title: 'Hazlo tú',
                before: '',
                slot: '{oppLastTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{oppLastTray} = {oppLast}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {oppLastTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'El número negativo cambia el signo de los dos términos.',
              ifRight: '¡Correcto! Queda {oppLast}.',
              solution: '{oppLastTray} = {oppLast}.',
            },
            {
              options: ['{oppReview}', '{oppReviewTurned}', '{oppReviewSign}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{oppReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Número positivo',
                before: '',
                slot: '{oppReviewTray} = {oppReview}',
                after: '',
              },
              prompt: 'Repaso: calcula {oppReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Mira el signo del número de afuera.',
              ifRight: '¡Correcto! El número es positivo: no se voltea nada.',
              solution: '{oppReviewTray} = {oppReview}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: [
          '<math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>(8x − 20)',
          '= (8x ÷ 4) × 3 − (20 ÷ 4) × 3',
          '= 6x − 15',
        ],
        // Split in layers, then take some (ADR 0124)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{parOne}', '{parOneFirst}', '{parOneWhole}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Partida en tres capas',
                terms: [
                  { coefficient: '{parOneX}', letter: 'x' },
                  { coefficient: '{parOneN}', letter: '' },
                  { coefficient: '{parOneX}', letter: 'x' },
                  { coefficient: '{parOneN}', letter: '' },
                  { coefficient: '{parOneX}', letter: 'x' },
                  { coefficient: '{parOneN}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Una capa',
                terms: [
                  { coefficient: '{parOneX}', letter: 'x' },
                  { coefficient: '{parOneN}', letter: '' },
                ],
                isStacked: true,
                result: '= {parOne}',
              },
              prompt: '{parOneTray}: la pila está partida en tres capas.',
              ask: '¿Cuánto es una capa?',
              ifWrong:
                'Divide entre 3, el número de abajo: mira una sola capa.',
              ifRight:
                '¡Correcto! Se divide entre 3 (tres capas) y se multiplica por 1 (tomas una): {parOne}.',
              solution: '{parOneTray} = {parOne}.',
            },
            {
              options: ['{parTwo}', '{parTwoOne}', '{parTwoFirst}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Tres capas iguales',
                terms: [
                  { coefficient: '{parTwoX}', letter: 'x' },
                  { coefficient: '{parTwoN}', letter: '' },
                  { coefficient: '{parTwoX}', letter: 'x' },
                  { coefficient: '{parTwoN}', letter: '' },
                  { coefficient: '{parTwoX}', letter: 'x' },
                  { coefficient: '{parTwoN}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Tomamos dos capas',
                terms: [
                  { coefficient: '{parTwoX}', letter: 'x' },
                  { coefficient: '{parTwoN}', letter: '' },
                  { coefficient: '{parTwoX}', letter: 'x' },
                  { coefficient: '{parTwoN}', letter: '' },
                ],
                isStacked: true,
                result: '= {parTwo}',
              },
              prompt: '{parTwoTray}: parte en tres y toma dos capas.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide entre 3, el de abajo, y multiplica por 2, el de arriba: son dos capas.',
              ifRight:
                '¡Correcto! Se divide entre 3 (tres capas) y se multiplica por 2 (tomas dos): {parTwo}.',
              solution: '{parTwoTray} = {parTwo}.',
            },
            {
              options: ['{parLess}', '{parLessOne}', '{parLessSign}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Con baches',
                terms: [
                  { coefficient: '{parLessX}', letter: 'x' },
                  { coefficient: '-{parLessN}', letter: '' },
                  { coefficient: '{parLessX}', letter: 'x' },
                  { coefficient: '-{parLessN}', letter: '' },
                  { coefficient: '{parLessX}', letter: 'x' },
                  { coefficient: '-{parLessN}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Tomamos dos capas',
                terms: [
                  { coefficient: '{parLessX}', letter: 'x' },
                  { coefficient: '-{parLessN}', letter: '' },
                  { coefficient: '{parLessX}', letter: 'x' },
                  { coefficient: '-{parLessN}', letter: '' },
                ],
                isStacked: true,
                result: '= {parLess}',
              },
              prompt: '{parLessTray}: parte en tres y toma dos capas.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide entre 3, el de abajo, y multiplica por 2, el de arriba: son dos capas.',
              ifRight:
                '¡Correcto! Se divide entre 3 (tres capas) y se multiplica por 2 (tomas dos): {parLess}.',
              solution: '{parLessTray} = {parLess}.',
            },
            {
              options: ['{parRule}', '{parRuleFirst}', '{parRuleTurned}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{parRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Parte y copia',
                before: '',
                slot: '{parRuleTray} = {parRuleResult}',
                after: '',
              },
              prompt: 'Calcula {parRuleTray} sin dibujo.',
              ask: '¿Qué cuenta es la correcta?',
              ifWrong:
                'Divide cada término entre {parRuleBottom}, el de abajo, y multiplica por {parRuleTop}, el de arriba.',
              ifRight:
                '¡Correcto! Se divide entre {parRuleBottom} porque es el de abajo y se multiplica por {parRuleTop} porque es el de arriba.',
              solution: '{parRuleTray} = {parRule} = {parRuleResult}.',
            },
            {
              options: ['{parBack}', '{parBackFirst}', '{parBackSign}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'La fracción va detrás',
                before: '',
                slot: '{parBackTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El menos va con su número',
                before: '',
                slot: '{parBackTray} = {parBack}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {parBackTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide cada término entre {parBackBottom}, el de abajo, y multiplica por {parBackTop}, el de arriba.',
              ifRight:
                '¡Correcto! Se divide entre {parBackBottom} porque es el de abajo y se multiplica por {parBackTop} porque es el de arriba.',
              solution: '{parBackTray} = {parBack}.',
            },
            {
              options: ['{parLast}', '{parLastFirst}', '{parLastDivided}'],
              bar: {
                name: 'slot-expression',
                title: 'Hazlo tú',
                before: '',
                slot: '{parLastTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{parLastTray} = {parLast}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {parLastTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide cada término entre {parLastBottom}, el de abajo, y multiplica por {parLastTop}, el de arriba.',
              ifRight:
                '¡Correcto! Se divide entre {parLastBottom} porque es el de abajo y se multiplica por {parLastTop} porque es el de arriba.',
              solution: '{parLastTray} = {parLast}.',
            },
            {
              options: ['{parReview}', '{parReviewFirst}', '{parReviewKept}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{parReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Cambian los dos',
                before: '',
                slot: '{parReviewTray} = {parReview}',
                after: '',
              },
              prompt: 'Repaso: calcula {parReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'El número negativo va en las dos multiplicaciones.',
              ifRight: '¡Correcto! Queda {parReview}.',
              solution: '{parReviewTray} = {parReview}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: [
          '(12x − 9) ÷ (−<math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>)',
          '= (12x − 9) × (−<math><mfrac><mn>4</mn><mn>3</mn></mfrac></math>)',
          '= −16x + 12',
        ],
        // Each term is divided, with the sign of the divisor (ADR 0125)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{quoOne}', '{quoOneFirst}', '{quoOneSecond}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Partida en tres capas',
                terms: [
                  { coefficient: '{quoOneX}', letter: 'x' },
                  { coefficient: '{quoOneN}', letter: '' },
                  { coefficient: '{quoOneX}', letter: 'x' },
                  { coefficient: '{quoOneN}', letter: '' },
                  { coefficient: '{quoOneX}', letter: 'x' },
                  { coefficient: '{quoOneN}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'Una capa',
                terms: [
                  { coefficient: '{quoOneX}', letter: 'x' },
                  { coefficient: '{quoOneN}', letter: '' },
                ],
                isStacked: true,
                result: '= {quoOne}',
              },
              prompt: '{quoOneTray}: la pila está partida en tres capas.',
              ask: '¿Cuánto es una capa?',
              ifWrong: 'Los dos términos se dividen entre 3: mira una capa.',
              ifRight:
                '¡Correcto! Se divide entre 3 porque son tres capas, y los dos términos se parten: {quoOne}.',
              solution: '{quoOneTray} = {quoOne}.',
            },
            {
              options: ['{quoTwo}', '{quoTwoFirst}', '{quoTwoKept}'],
              mirror: true,
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Una capa en el espejo',
                terms: [
                  { coefficient: '-{quoTwoX}', letter: 'x' },
                  { coefficient: '{quoTwoN}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                isUnnamed: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'El reflejo',
                terms: [
                  { coefficient: '-{quoTwoX}', letter: 'x' },
                  { coefficient: '{quoTwoN}', letter: '' },
                ],
                trayFrom: 0,
                isMirrored: true,
                isStacked: true,
                result: '= {quoTwo}',
              },
              prompt:
                '{quoTwoTray}: esta es una de las tres capas. Pon el espejo.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'El espejo cambia los dos: los bloques y los baches.',
              ifRight:
                '¡Correcto! Se divide entre 3 (tres capas) y el menos cambia los dos signos.',
              solution: '{quoTwoTray} = {quoTwo}.',
            },
            {
              options: ['{quoRule}', '{quoRuleFirst}', '{quoRuleKept}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora sin dibujo',
                before: '',
                slot: '{quoRuleTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El menos va con su número',
                before: '',
                slot: '{quoRuleTray} = {quoRule}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {quoRuleTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Divide cada término entre −{quoDivisor}, con su signo.',
              ifRight:
                '¡Correcto! Cada término se divide entre −{quoDivisor}: queda {quoRule}.',
              solution: '{quoRuleTray} = {quoRule}.',
            },
            {
              invert: {
                term: '{turnTerm}',
                top: '{turnTop}',
                bottom: '{turnBottom}',
              },
              mustBeRight: true,
              prompt: 'Convierte {turnDivision} en una multiplicación.',
              ask: 'Cada botón cambia al tocarlo. Toca los que deban cambiar.',
              ifRight:
                '¡Correcto! Dividir entre {turnFraction} es multiplicar por {turnReciprocal}.',
              solution:
                '{turnTerm} ÷ {turnFraction} = {turnTerm} × {turnReciprocal}.',
            },
            {
              options: ['{prod}', '{prodFirst}', '{prodSign}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ahora multiplica',
                before: '',
                slot: '{prodTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Parte y copia',
                before: '',
                slot: '{prodTray} = {prod}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {prodTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide cada término entre {prodTop}, el de abajo, y multiplica por {prodBottom}, el de arriba.',
              ifRight:
                '¡Correcto! Se divide entre {prodTop} porque es el de abajo y se multiplica por {prodBottom} porque es el de arriba.',
              solution: '{prodTray} = {prod}.',
            },
            {
              options: ['{quoNeg}', '{negFirst}', '{negKept}'],
              bar: {
                name: 'slot-expression',
                title: 'Hazlo tú',
                before: '',
                slot: '{negTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{negTray} = {quoNeg}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {negTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Voltea la fracción y multiplica los dos términos. El signo se queda con ella.',
              ifRight:
                '¡Correcto! Se multiplica por la fracción volteada, y el menos cambia los dos signos.',
              solution: '{negTray} = {quoNeg}.',
            },
            {
              options: ['{rev}', '{revFirst}', '{revDivided}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{revTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Parte y copia',
                before: '',
                slot: '{revTray} = {rev}',
                after: '',
              },
              prompt: 'Repaso: calcula {revTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide cada término entre {revBottom}, el de abajo, y multiplica por {revTop}, el de arriba.',
              ifRight:
                '¡Correcto! Se divide entre {revBottom} porque es el de abajo y se multiplica por {revTop} porque es el de arriba.',
              solution: '{revTray} = {rev}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: [
          '8 × <math><mfrac><mrow><mn>3</mn><mi>x</mi><mo>+</mo><mn>2</mn></mrow><mn>4</mn></mfrac></math>',
          '= 2(3x + 2)',
          '= 6x + 4',
        ],
        // The fraction bar groups: simplify, then both terms (ADR 0126)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{ovrOne}', '{ovrOneLayer}', '{ovrOneTimes}'],
              mustBeRight: true,
              bar: {
                name: 'piles-and-holes',
                title: 'Tres capas',
                terms: [
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                ],
                isStacked: true,
              },
              solved: {
                name: 'piles-and-holes',
                title: 'La pila completa',
                terms: [
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                  { coefficient: '{ovrOneX}', letter: 'x' },
                  { coefficient: '{ovrOneN}', letter: '' },
                ],
                isStacked: true,
                result: '= {ovrOne}',
              },
              prompt:
                '{ovrOneTray}: cada capa es una tercera parte de la pila.',
              ask: '¿Cuánto son tres capas?',
              ifWrong: 'Tres capas de tres forman la pila completa.',
              ifRight:
                '¡Correcto! Tomas las tres capas, así que vuelve toda la pila: {ovrOne}.',
              solution: '{ovrOneTray} = {ovrOne}.',
            },
            {
              options: ['{ovrTwo}', '{ovrTwoFirst}', '{ovrTwoSecond}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Primero divide',
                before: '',
                slot: '{ovrTwoTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Después multiplica',
                before: '',
                slot: '{ovrTwoTray} = {ovrTwo}',
                after: '',
              },
              prompt:
                'En {ovrTwoTray}, primero divide: {ovrTwoCopies} ÷ 3 = {ovrTwoPiles}.',
              ask: 'Queda {ovrTwoStep}. ¿Cuál es el resultado?',
              ifWrong:
                '{ovrTwoPiles} multiplica a los dos términos del paréntesis.',
              ifRight:
                '¡Correcto! {ovrTwoCopies} ÷ 3 = {ovrTwoPiles}, y el {ovrTwoPiles} multiplica a los dos términos.',
              solution: '{ovrTwoTray} = {ovrTwo}.',
            },
            {
              options: ['{ovrStep}', '{ovrStepWhole}', '{ovrStepKept}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Primero simplifica',
                before: '',
                slot: '{ovrStepTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Simplificado',
                before: '',
                slot: '{ovrStepTray} = {ovrStep}',
                after: '',
              },
              prompt: 'Antes de multiplicar, simplifica {ovrStepTray}.',
              ask: '¿Cómo queda?',
              ifWrong:
                'Divide {ovrStepK} entre {ovrStepBottom}, el número de abajo.',
              ifRight:
                '¡Correcto! {ovrStepK} ÷ {ovrStepBottom} = {ovrStepQuo}, y el paréntesis queda igual.',
              solution: '{ovrStepTray} = {ovrStep}.',
            },
            {
              options: ['{ovrMinus}', '{ovrMinusFirst}', '{ovrMinusWhole}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Simplifica y reparte',
                before: '',
                slot: '{ovrMinusTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{ovrMinusTray} = {ovrMinus}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {ovrMinusTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide {ovrMinusK} entre {ovrMinusBottom} y multiplica los dos términos.',
              ifRight:
                '¡Correcto! {ovrMinusK} ÷ {ovrMinusBottom} = {ovrMinusQuo}, y se multiplica por los dos términos.',
              solution: '{ovrMinusTray} = {ovrMinus}.',
            },
            {
              options: ['{ovrBack}', '{ovrBackSign}', '{ovrBackFirst}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'El número va detrás',
                before: '',
                slot: '{ovrBackTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{ovrBackTray} = {ovrBack}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {ovrBackTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'El orden no cambia nada: divide {ovrBackK} entre {ovrBackBottom} y copia cada signo.',
              ifRight:
                '¡Correcto! {ovrBackK} ÷ {ovrBackBottom} = {ovrBackQuo}, y los dos términos siguen negativos.',
              solution: '{ovrBackTray} = {ovrBack}.',
            },
            {
              options: ['{ovrHalf}', '{ovrHalfGone}', '{ovrHalfKept}'],
              bar: {
                name: 'slot-expression',
                title: 'Hazlo tú, con una pista',
                before: '',
                slot: '{ovrHalfTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Un medio es dividir entre 2',
                before: '',
                slot: '{ovrHalfTray} = {ovrHalfInner} × {ovrHalfPart} = {ovrHalfInner} × {ovrHalfHalf} = {ovrHalf}',
                after: '',
              },
              prompt:
                'Calcula en tu cuaderno: {ovrHalfTray}. Fíjate: {ovrHalfPart} = {ovrHalfHalf}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                '{ovrHalfPart} = {ovrHalfHalf}, y multiplicar por {ovrHalfHalf} es dividir entre 2.',
              ifRight:
                '¡Correcto! {ovrHalfPart} = {ovrHalfHalf}, y multiplicar por {ovrHalfHalf} es dividir entre 2: por eso el 2 queda abajo.',
              solution: '{ovrHalfTray} = {ovrHalf}.',
            },
            {
              options: ['{ovrReview}', '{ovrReviewFirst}', '{ovrReviewKept}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{ovrReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Cada término',
                before: '',
                slot: '{ovrReviewTray} = {ovrReview}',
                after: '',
              },
              prompt: 'Repaso: calcula {ovrReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Divide cada término entre −{ovrDivisor}, con su signo.',
              ifRight:
                '¡Correcto! Cada término se divide entre −{ovrDivisor}: queda {ovrReview}.',
              solution: '{ovrReviewTray} = {ovrReview}.',
            },
          ],
        },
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
        // Not one of the task
        notebookExample: [
          '6(x + 2) − 2(x − 5)',
          '= 6x + 12 − 2x + 10',
          '= 4x + 22',
        ],
        // Open both parentheses, then join like terms (ADR 0127)
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{twoOpen}', '{twoOpenAdded}', '{twoOpenMinus}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Ya está distribuido',
                before: '',
                slot: '{twoOpenTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Reduce los semejantes',
                before: '',
                slot: '{twoOpened} = {twoOpen}',
                after: '',
              },
              prompt:
                'Al aplicar la propiedad distributiva en {twoOpenTray} se obtiene {twoOpened}.',
              ask: '¿Cuál es el resultado al reducir los términos semejantes?',
              ifWrong:
                'Suma x con x y número con número, cada uno con su signo.',
              ifRight:
                '¡Correcto! Las x se suman con las x y los números con los números: {twoOpen}.',
              solution: '{twoOpenTray} = {twoOpen}.',
            },
            {
              options: ['{twoOnly}', '{twoOnlyFirst}', '{twoOnlySecond}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Solo distribuye',
                before: '',
                slot: '{twoOnlyTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Distribuido',
                before: '',
                slot: '{twoOnlyTray} = {twoOnly}',
                after: '',
              },
              prompt:
                'Haz solo el primer paso: aplica la propiedad distributiva en {twoOnlyTray}.',
              ask: '¿Qué se obtiene?',
              ifWrong:
                'Cada número de afuera multiplica a los dos términos de su paréntesis.',
              ifRight:
                '¡Correcto! Cada número de afuera multiplica a los dos términos de su paréntesis.',
              solution: '{twoOnlyTray} = {twoOnly}.',
            },
            {
              options: ['{twoBoth}', '{twoBothShort}', '{twoBothLetter}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Los dos pasos',
                before: '',
                slot: '{twoBothTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Distribuir y reducir',
                before: '',
                slot: '{twoBothTray} = {twoBoth}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {twoBothTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Primero aplica la propiedad distributiva. Después reduce los términos semejantes.',
              ifRight:
                '¡Correcto! Distribuiste y redujiste los términos semejantes: {twoBoth}.',
              solution: '{twoBothTray} = {twoBoth}.',
            },
            {
              options: ['{twoMinus}', '{twoMinusSign}', '{twoMinusAdded}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Menos antes del número',
                before: '',
                slot: '{twoMinusTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Resultado',
                before: '',
                slot: '{twoMinusTray} = {twoMinus}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {twoMinusTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'El menos va con su número: (−{twoMinusN}) × (−{twoMinusQ}) = +{twoMinusProduct}.',
              ifRight:
                '¡Correcto! (−{twoMinusN}) × (−{twoMinusQ}) = +{twoMinusProduct}, y después reduces los términos semejantes.',
              solution: '{twoMinusTray} = {twoMinus}.',
            },
            {
              options: ['{twoHidden}', '{twoHiddenSign}', '{twoHiddenLetter}'],
              mustBeRight: true,
              bar: {
                name: 'slot-expression',
                title: 'Hay un uno escondido',
                before: '',
                slot: '{twoHiddenTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'El menos cambia los dos',
                before: '',
                slot: '{twoHiddenTray} = {twoHidden}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {twoHiddenTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Delante del segundo paréntesis hay un −1: multiplica a la x y al {twoHiddenQ}.',
              ifRight:
                '¡Correcto! El −1 escondido multiplica a la x y al {twoHiddenQ}.',
              solution: '{twoHiddenTray} = {twoHidden}.',
            },
            {
              options: ['{twoGone}', '{twoGoneAdded}', '{twoGoneLeft}'],
              bar: {
                name: 'slot-expression',
                title: 'Mira los números',
                before: '',
                slot: '{twoGoneTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Los números se van',
                before: '',
                slot: '{twoGoneTray} = {twoGone}',
                after: '',
              },
              prompt: 'Calcula en tu cuaderno: {twoGoneTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Revisa los números: uno es +{twoGoneProduct} y el otro −{twoGoneProduct}.',
              ifRight:
                '¡Correcto! +{twoGoneProduct} y −{twoGoneProduct} suman 0, y el 0 no se escribe.',
              solution: '{twoGoneTray} = {twoGone}.',
            },
            {
              options: ['{twoReview}', '{twoReviewFirst}', '{twoReviewWhole}'],
              bar: {
                name: 'slot-expression',
                title: 'Repaso',
                before: '',
                slot: '{twoReviewTray}',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Simplifica y reparte',
                before: '',
                slot: '{twoReviewTray} = {twoReview}',
                after: '',
              },
              prompt: 'Repaso: calcula {twoReviewTray}.',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Divide {twoReviewK} entre {twoReviewBottom} y multiplica los dos términos.',
              ifRight:
                '¡Correcto! {twoReviewK} ÷ {twoReviewBottom} = {twoReviewQuo}, y se multiplica por los dos términos.',
              solution: '{twoReviewTray} = {twoReview}.',
            },
          ],
        },
      },
    ],
  },
];
