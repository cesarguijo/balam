// Unit 1, Lesson 1: monomials and polynomials, addition and product by a
// number (8th grade, ADR 0173). Moved from the catalog class by class.

export const CLASSES = [
  {
    id: 'g8-c001',
    number: 1,
    shortName: 'Monomios y polinomios',
    objective:
      'Definir monomios y polinomios. Clasificar los polinomios como monomios, binomios y trinomios.',
    bookPage: 2,
    exercises: [
      {
        number: 1,
        page: 2,
        prompt: 'Encuentre los términos de los siguientes polinomios.',
        items: [
          '8<i>x</i>² - 3<i>x</i> - 2',
          '5<i>a</i> + 4<i>b</i>² - 3<i>c</i>',
          '<i>m</i>',
          '5<i>ab</i> - 2',
          '<i>x</i> - 2<i>y</i> + 8',
          '<math><mfrac><mi class="letter">x</mi><mn>4</mn></mfrac></math> - 3<i>y</i>',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">Polinomio 4<i>a</i>² − 6<i>a</i> + 9. Se separa donde hay + o −:</span>',
          '<span class="practice__math">4<i>a</i>², −6<i>a</i>, 9</span>',
          'Tiene 3 términos: es un trinomio.',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'Un término es un número y letras que se multiplican. Los términos se separan en + y −.',
              solved: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>a</i>²', '−{monoB}<i>a</i>', '+{monoC}'],
                title: 'Cada caja es un término',
                captions: ['1', '2', '3'],
                notes: [
                  '1 término: monomio (mono = uno)',
                  '2 términos: binomio (bi = dos, como bicicleta)',
                  '3 términos: trinomio (tri = tres, como triángulo)',
                ],
              },
              solution:
                'Los términos se separan en + y −. El signo va con su término.',
            },
            {
              options: ['{binomial}', '{trinomial}', '{monomial}'],
              bar: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>ab</i>', '−{monoC}'],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>ab</i>', '−{monoC}'],
                captions: ['1', '2'],
              },
              mustBeRight: true,
              prompt: 'Mira este polinomio: {terms2}',
              ask: '¿Qué nombre recibe?',
              ifWrong:
                'Cuenta las cajas, no las letras. Una caja es monomio, dos es binomio, tres es trinomio.',
              ifRight:
                'Es un {binomial}: tiene 2 términos, {monoK}<i>ab</i> y −{monoC}. Las letras <i>a</i> y <i>b</i> se multiplican, así que están en la misma caja.',
              solution:
                'Es un {binomial}: tiene 2 términos, {monoK}<i>ab</i> y −{monoC}. Las letras <i>a</i> y <i>b</i> se multiplican, así que están en la misma caja.',
            },
            {
              options: ['{monomial}', '{trinomial}', '{binomial}'],
              bar: { name: 'term-boxes', boxes: ['{monoB}<i>xy</i>'] },
              solved: {
                name: 'term-boxes',
                boxes: ['{monoB}<i>xy</i>'],
                captions: ['1'],
              },
              prompt: 'Mira este polinomio: {monoB}<i>xy</i>',
              ask: '¿Qué nombre recibe?',
              ifRight:
                'Es un {monomial}: {monoB}, <i>x</i>, <i>y</i> se multiplican y no hay + ni −. Es un solo término.',
              solution:
                'Es un {monomial}: {monoB}, <i>x</i>, <i>y</i> se multiplican y no hay + ni −. Es un solo término.',
            },
            {
              options: [
                '{monoK}<i>x</i>², −{monoB}<i>x</i>, {monoC}',
                '{monoK}<i>x</i>², {monoB}<i>x</i>, {monoC}',
                '{monoK}, −{monoB}, {monoC}',
              ],
              solved: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>x</i>²', '−{monoB}<i>x</i>', '+{monoC}'],
                captions: ['1', '2', '3'],
              },
              mustBeRight: true,
              prompt: 'Mira este polinomio: {terms1}',
              ask: '¿Cuáles son sus términos?',
              ifWrong:
                'Separa donde hay + o −. Cada término lleva su número, sus letras y su signo.',
              ifRight:
                'Se separa donde hay + o −, y el signo va con su término: {monoK}<i>x</i>², −{monoB}<i>x</i>, {monoC}.',
              solution:
                'Se separa donde hay + o −, y el signo va con su término: {monoK}<i>x</i>², −{monoB}<i>x</i>, {monoC}.',
            },
            {
              options: ['{trinomial}', '{binomial}', '{monomial}'],
              solved: {
                name: 'term-boxes',
                boxes: ['<i>a</i>', '−{monoB}<i>b</i>', '+{monoC}'],
                captions: ['1', '2', '3'],
              },
              prompt: 'Mira este polinomio: {terms3}',
              ask: '¿Qué nombre recibe?',
              ifRight:
                'Es un {trinomial}: tiene 3 términos, <i>a</i>, −{monoB}<i>b</i> y {monoC}.',
              solution:
                'Es un {trinomial}: tiene 3 términos, <i>a</i>, −{monoB}<i>b</i> y {monoC}.',
            },
            {
              options: ['{binomial}', '{trinomial}', '{monomial}'],
              solved: {
                name: 'term-boxes',
                boxes: [
                  '<math><mfrac><mi class="letter">x</mi><mn>{monoB}</mn></mfrac></math>',
                  '−{monoC}<i>y</i>',
                ],
                captions: ['1', '2'],
              },
              prompt: 'Mira este polinomio: {terms4}',
              ask: '¿Qué nombre recibe?',
              ifRight:
                'Es un {binomial}: la raya de la fracción divide, no separa términos.',
              solution:
                'Es un {binomial}: la raya de la fracción divide, no separa términos.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g8-c002',
    number: 2,
    shortName: 'Grado de un polinomio',
    objective:
      'Definir el grado de un monomio y un polinomio. Encontrar el grado de un monomio y un polinomio.',
    bookPage: 3,
    exercises: [
      {
        number: 2,
        page: 3,
        prompt: 'Determine el grado de los siguientes monomios.',
        items: ['10<i>m</i>²', '8', '5<i>xy</i>', '10<i>ab</i>²'],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">7<i>m</i>³ es 7 × <i>m</i> × <i>m</i> × <i>m</i>: tres letras multiplicadas.</span>',
          '<span class="practice__math">Grado de 7<i>m</i>³ = 3</span>',
          'El número 4 no tiene letras:',
          '<span class="practice__math">Grado de 4 = 0</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'El grado de un monomio es cuántas letras se multiplican.',
              solved: {
                name: 'term-boxes',
                boxes: ['<i>a</i>', '<i>a</i>', '<i>a</i>'],
                title:
                  '{monoC}<i>a</i>³ = {monoC} × <i>a</i> × <i>a</i> × <i>a</i>',
                captions: ['1', '2', '3'],
                notes: [
                  'Hay 3 letras: el grado es 3.',
                  'El número {monoC} no es letra: no cuenta.',
                ],
              },
              solution:
                'Se cuentan las letras que se multiplican. El número no cuenta.',
            },
            {
              options: ['{degreeMono}', '{monoK}', '{monoSum1}'],
              bar: {
                name: 'term-boxes',
                title: '{monoK}<i>x</i>{pow} = {monoK} × {xProduct}',
                boxes: ['{xBox1}', '{xBox2}', '{xBox3}', '{xBox4}'],
              },
              solved: {
                name: 'term-boxes',
                title: '{monoK}<i>x</i>{pow} = {monoK} × {xProduct}',
                boxes: ['{xBox1}', '{xBox2}', '{xBox3}', '{xBox4}'],
                captions: ['1', '2', '3', '4'],
              },
              mustBeRight: true,
              prompt: 'Mira este monomio: {monoK}<i>x</i>{pow}',
              ask: '¿Cuál es su grado?',
              ifWrong:
                'El número pequeño de arriba dice cuántas veces se multiplica la letra.',
              ifRight:
                '{monoK}<i>x</i>{pow} es {monoK} × {xProduct}: la <i>x</i> se multiplica {monoE} veces, así que el grado es {degreeMono}. El {monoK} no cuenta.',
              solution:
                '{monoK}<i>x</i>{pow} es {monoK} × {xProduct}: la <i>x</i> se multiplica {monoE} veces, así que el grado es {degreeMono}. El {monoK} no cuenta.',
            },
            {
              options: ['{degreeTwo}', '2', '{monoB}'],
              bar: {
                name: 'term-boxes',
                title:
                  '{monoB}<i>xy</i>² = {monoB} × <i>x</i> × <i>y</i> × <i>y</i>',
                boxes: ['<i>x</i>', '<i>y</i>', '<i>y</i>'],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['<i>x</i>', '<i>y</i>', '<i>y</i>'],
                title:
                  '{monoB}<i>xy</i>² = {monoB} × <i>x</i> × <i>y</i> × <i>y</i>',
                captions: ['1', '2', '3'],
              },
              prompt: 'Mira este monomio: {monoB}<i>xy</i>²',
              ask: '¿Cuál es su grado?',
              ifRight:
                'Se multiplican <i>x</i> × <i>y</i> × <i>y</i>: son {degreeTwo} letras. La <i>x</i> sin número arriba cuenta 1.',
              solution:
                'Se multiplican <i>x</i> × <i>y</i> × <i>y</i>: son {degreeTwo} letras. La <i>x</i> sin número arriba cuenta 1.',
            },
            {
              options: ['{degreeNumber}', '1', '{monoC}'],
              solved: {
                name: 'term-boxes',
                boxes: ['{monoC}'],
                captions: ['sin letras'],
              },
              prompt: 'Mira este monomio: {monoC}',
              ask: '¿Cuál es su grado?',
              ifRight:
                '{monoC} no tiene letras, así que su grado es {degreeNumber}.',
              solution:
                '{monoC} no tiene letras, así que su grado es {degreeNumber}.',
            },
            {
              options: ['{degreeAb}', '1', '{monoB}'],
              solved: {
                name: 'term-boxes',
                boxes: ['<i>a</i>', '<i>b</i>'],
                title: '{monoB}<i>ab</i>',
                captions: ['1', '2'],
              },
              prompt: 'Mira este monomio: {monoB}<i>ab</i>',
              ask: '¿Cuál es su grado?',
              ifRight:
                'Se multiplican <i>a</i> × <i>b</i>: son {degreeAb} letras, así que el grado es {degreeAb}.',
              solution:
                'Se multiplican <i>a</i> × <i>b</i>: son {degreeAb} letras, así que el grado es {degreeAb}.',
            },
          ],
        },
      },
      {
        number: 3,
        page: 3,
        prompt: 'Determine el grado de los siguientes polinomios:',
        items: [
          '3<i>a</i> + 4<i>a</i>²',
          '-<i>x</i>² + 6<i>x</i> + 1',
          '2<i>ab</i> + 3',
          '<i>a</i> - <i>b</i> + 5',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">En 5<i>m</i>³ + 2<i>m</i> − 4, el grado de cada término es 3, 1 y 0.</span>',
          'El mayor es 3:',
          '<span class="practice__math">Grado del polinomio = 3</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'El grado de un polinomio es el grado mayor de sus términos.',
              solved: {
                name: 'term-boxes',
                boxes: ['{monoB}<i>m</i>²', '+{monoC}<i>m</i>', '−{monoK}'],
                title: 'Se mira cada término',
                captions: ['grado 2', 'grado 1', 'grado 0'],
                mark: 0,
                notes: [
                  'El mayor es 2: el polinomio es de grado 2.',
                  'Los grados no se suman.',
                ],
              },
              solution:
                'Se busca el grado de cada término y se elige el mayor.',
            },
            {
              options: ['{degree1}', '{monoSum1}', '{monoK}'],
              bar: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>x</i>{pow}', '+{monoB}<i>x</i>', '−{monoC}'],
                captions: ['grado ?', 'grado ?', 'grado ?'],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>x</i>{pow}', '+{monoB}<i>x</i>', '−{monoC}'],
                captions: ['grado {monoE}', 'grado 1', 'grado 0'],
                mark: 0,
              },
              mustBeRight: true,
              prompt: 'Mira este polinomio: {poly1}',
              ask: '¿Cuál es el grado del polinomio?',
              ifWrong:
                'Busca el grado de cada caja y elige el mayor. No se suman.',
              ifRight:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}: los grados no se suman.',
              solution:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}: los grados no se suman.',
            },
            {
              options: ['{degree1}', '{monoSum1}', '{monoK}'],
              bar: {
                name: 'term-boxes',
                boxes: ['−<i>y</i>{pow}', '+{monoK}<i>y</i>', '+{monoC}'],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['−<i>y</i>{pow}', '+{monoK}<i>y</i>', '+{monoC}'],
                captions: ['grado {monoE}', 'grado 1', 'grado 0'],
                mark: 0,
              },
              prompt: 'Mira este polinomio: {poly2}',
              ask: '¿Cuál es el grado del polinomio?',
              ifRight:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}. El menos no cambia el grado.',
              solution:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}. El menos no cambia el grado.',
            },
            {
              options: ['{degree3}', '{monoP}', '{monoSum3}'],
              solved: {
                name: 'term-boxes',
                boxes: ['{monoK}<i>ab</i>{powP}', '+{monoB}<i>a</i>'],
                captions: ['grado {degree3}', 'grado 1'],
                mark: 0,
              },
              prompt: 'Mira este polinomio: {poly3}',
              ask: '¿Cuál es el grado del polinomio?',
              ifRight:
                'En {monoK}<i>ab</i>{powP} la <i>a</i> cuenta 1 y la <i>b</i> cuenta {monoP}: su grado es {degree3}. Es el mayor.',
              solution:
                'En {monoK}<i>ab</i>{powP} la <i>a</i> cuenta 1 y la <i>b</i> cuenta {monoP}: su grado es {degree3}. Es el mayor.',
            },
            {
              options: ['{degree4}', '2', '{monoC}'],
              solved: {
                name: 'term-boxes',
                boxes: ['<i>x</i>', '−<i>y</i>', '+{monoC}'],
                captions: ['grado 1', 'grado 1', 'grado 0'],
              },
              prompt: 'Mira este polinomio: {poly4}',
              ask: '¿Cuál es el grado del polinomio?',
              ifRight: 'Los grados son 1, 1 y 0. El mayor es {degree4}.',
              solution: 'Los grados son 1, 1 y 0. El mayor es {degree4}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g8-c003',
    number: 3,
    shortName: 'Sumar polinomios',
    objective: 'Sumar polinomios.',
    bookPage: 4,
    exercises: [
      {
        number: 4,
        page: 4,
        prompt:
          'Simplifique los términos que son semejantes en los polinomios.',
        items: [
          '3<i>a</i> - 6<i>b</i> + 8<i>a</i> + 3<i>b</i>',
          '3<i>x</i> - 7<i>y</i> - <i>x</i> + 2<i>y</i>',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">Juntar los términos semejantes:</span>',
          '<span class="practice__math">4<i>m</i> + 9<i>n</i> + 3<i>m</i> − <i>n</i></span>',
          '<span class="practice__math">= (4<i>m</i> + 3<i>m</i>) + (9<i>n</i> − <i>n</i>)</span>',
          '<span class="practice__math">= 7<i>m</i> + 8<i>n</i></span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'Términos semejantes: tienen la misma letra y el mismo exponente.',
              solved: {
                name: 'worked-steps',
                expression: '{psLike4}',
                steps: [
                  {
                    title: 'Busca las letras iguales',
                    lines: [
                      '<span class="worked-steps__like">{psA}<i>m</i></span>\u00a0+\u00a0{psB}<i>n</i>\u00a0<span class="worked-steps__like">−\u00a0{psC}<i>m</i></span>',
                    ],
                  },
                  {
                    title: 'Júntalos',
                    lines: [
                      '<span class="worked-steps__like">({psA}<i>m</i>\u00a0−\u00a0{psC}<i>m</i>)</span>\u00a0+\u00a0{psB}<i>n</i>',
                    ],
                  },
                  {
                    title: 'Haz la cuenta y copia la letra',
                    lines: [
                      '{psA}\u00a0−\u00a0{psC}\u00a0=\u00a0{psAMinusC}',
                      '<span class="worked-steps__like">{psAMinusC}<i>m</i></span>\u00a0+\u00a0{psB}<i>n</i>',
                    ],
                    note: '{psB}<i>n</i> no tiene semejante: se copia igual.',
                  },
                ],
              },
              solution: 'Solo se suman o restan los términos semejantes.',
            },
            {
              guided: {
                problem: 'first',
                steps: [
                  {
                    step: 'group',
                    question: 'Toca los términos para juntar los semejantes.',
                    label: 'Agrupa',
                    solution:
                      'En cada paréntesis van los términos con la misma letra.',
                    ifMistake: {
                      incomplete: 'Todavía faltan términos por colocar.',
                      mixed:
                        'Un paréntesis tiene letras distintas. Borra y junta las que son iguales.',
                    },
                  },
                  {
                    step: 'write',
                    question: 'Suma cada grupo y escribe el resultado.',
                    label: 'Escribe la respuesta',
                    solution: 'El resultado es {psFirstRight}.',
                    ifMistake: {
                      sign: 'Los números están bien. Revisa los signos: cada número lleva el signo que tiene delante.',
                      number: 'Revisa la cuenta de cada letra.',
                      letter:
                        'Copia las letras del polinomio: un término con cada una. No se juntan.',
                      unfinished:
                        'Todavía quedan términos semejantes: súmalos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Simplifica este polinomio.',
              ifRight: 'Cada grupo se suma por separado: {psFirstRight}.',
              solution: 'Cada grupo se suma por separado: {psFirstRight}.',
            },
            {
              guided: {
                problem: 'second',
                steps: [
                  {
                    step: 'write',
                    question: 'Suma los semejantes y escribe el resultado.',
                    label: 'Escribe la respuesta',
                    solution: 'El resultado es {psSecondRight}.',
                    ifMistake: {
                      sign: 'Los números están bien. Revisa los signos: cada número lleva el signo que tiene delante.',
                      number: 'Revisa la cuenta de cada letra.',
                      letter:
                        'Copia las letras del polinomio: un término con cada una. No se juntan.',
                      unfinished:
                        'Todavía quedan términos semejantes: súmalos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Ahora sin agrupar: simplifica.',
              ifRight: 'Se suman solo los semejantes: {psSecondRight}.',
              solution: 'Se suman solo los semejantes: {psSecondRight}.',
            },
          ],
        },
      },
      {
        number: 5,
        page: 4,
        prompt: 'Calcule:',
        items: [
          '(4<i>x</i> + 7<i>y</i>) + (<i>x</i> + 5<i>y</i>)',
          '(5<i>a</i> - 2<i>b</i>) + (-<i>a</i> - 3<i>b</i>)',
          '(3<i>a</i> - 4<i>b</i>) + (<i>a</i> - 2<i>b</i>)',
          '(<i>a</i> + 4<i>b</i>) + (5<i>a</i> + <i>b</i>)',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="practice__math">(2<i>m</i> + 9<i>n</i>) + (6<i>m</i> − <i>n</i>)</span>',
          '<span class="notebook__words">Quitar paréntesis:</span>',
          '<span class="practice__math">= 2<i>m</i> + 9<i>n</i> + 6<i>m</i> − <i>n</i></span>',
          '<span class="notebook__words">Sumar los semejantes:</span>',
          '<span class="practice__math">= 8<i>m</i> + 8<i>n</i></span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'Para sumar polinomios se juntan los términos semejantes.',
              solved: {
                name: 'worked-steps',
                expression: '{psAdd5Read}',
                steps: [
                  {
                    title: 'Quita los paréntesis',
                    lines: [
                      '<span class="worked-steps__like">{psA}<i>m</i></span>\u00a0+\u00a0{psB}<i>n</i>\u00a0+\u00a0<span class="worked-steps__like">{psC}<i>m</i></span>\u00a0+\u00a0{psD}<i>n</i>',
                    ],
                    note: 'Con + delante, los signos quedan igual.',
                  },
                  {
                    title: 'Junta los semejantes',
                    lines: [
                      '<span class="worked-steps__like">({psA}<i>m</i>\u00a0+\u00a0{psC}<i>m</i>)</span>\u00a0+\u00a0({psB}<i>n</i>\u00a0+\u00a0{psD}<i>n</i>)',
                    ],
                  },
                  {
                    title: 'Suma y copia la letra',
                    lines: [
                      '{psA}\u00a0+\u00a0{psC}\u00a0=\u00a0{psAPlusC}',
                      '{psB}\u00a0+\u00a0{psD}\u00a0=\u00a0{psBPlusD}',
                      '<span class="worked-steps__like">{psAPlusC}<i>m</i></span>\u00a0+\u00a0{psBPlusD}<i>n</i>',
                    ],
                  },
                ],
              },
              solution:
                'Con + delante del paréntesis, los signos quedan igual.',
            },
            {
              guided: {
                problem: 'sum',
                steps: [
                  {
                    step: 'open',
                    question:
                      'Sin paréntesis, ¿cómo quedan los dos últimos términos?',
                    label: 'Quita los paréntesis',
                    solution:
                      'Hay un + delante del paréntesis: los signos quedan igual.',
                    ifMistake: {
                      incomplete: 'Faltan términos por colocar.',
                      repeated: 'Pusiste el mismo término dos veces.',
                      sign: 'Hay un + delante: cada término conserva su signo.',
                    },
                  },
                  {
                    step: 'group',
                    question: 'Toca los términos para juntar los semejantes.',
                    label: 'Agrupa',
                    solution:
                      'En cada paréntesis van los términos con la misma letra.',
                    ifMistake: {
                      incomplete: 'Todavía faltan términos por colocar.',
                      mixed:
                        'Un paréntesis tiene letras distintas. Borra y junta las que son iguales.',
                    },
                  },
                  {
                    step: 'write',
                    question: 'Suma los semejantes y escribe el resultado.',
                    label: 'Escribe la respuesta',
                    solution: 'El resultado es {psSumRight}.',
                    ifMistake: {
                      sign: 'Los números están bien. Revisa los signos: cada número lleva el signo que tiene delante.',
                      number: 'Revisa la cuenta de cada letra.',
                      letter:
                        'Copia las letras del polinomio: un término con cada una. No se juntan.',
                      unfinished:
                        'Todavía quedan términos semejantes: súmalos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Resuelve esta suma.',
              ifRight:
                'Se quitan los paréntesis y se suman los semejantes: {psSumRight}.',
              solution:
                'Se quitan los paréntesis y se suman los semejantes: {psSumRight}.',
            },
            {
              guided: {
                problem: 'sumSecond',
                steps: [
                  {
                    step: 'write',
                    question: 'Suma los semejantes y escribe el resultado.',
                    label: 'Escribe la respuesta',
                    solution: 'El resultado es {psSumSecondRight}.',
                    ifMistake: {
                      sign: 'Los números están bien. Revisa los signos: cada número lleva el signo que tiene delante.',
                      number: 'Revisa la cuenta de cada letra.',
                      letter:
                        'Copia las letras del polinomio: un término con cada una. No se juntan.',
                      unfinished:
                        'Todavía quedan términos semejantes: súmalos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Ahora sin ayuda: resuelve.',
              ifRight:
                'Se quitan los paréntesis y se suman los semejantes: {psSumSecondRight}.',
              solution:
                'Se quitan los paréntesis y se suman los semejantes: {psSumSecondRight}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g8-c004',
    number: 4,
    shortName: 'Restar polinomios',
    objective: 'Restar polinomios.',
    bookPage: 5,
    exercises: [
      {
        number: 6,
        page: 5,
        prompt: 'Calcule.',
        items: [
          '(5<i>x</i> + 2<i>y</i>) - (3<i>x</i> - <i>y</i>)',
          '(3<i>a</i> - 6<i>b</i>) - (2<i>a</i> + 4<i>b</i>)',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="practice__math">(9<i>m</i> + 4<i>n</i>) − (6<i>m</i> − <i>n</i>)</span>',
          '<span class="notebook__words">Cambiar los signos:</span>',
          '<span class="practice__math">= 9<i>m</i> + 4<i>n</i> − 6<i>m</i> + <i>n</i></span>',
          '<span class="notebook__words">Sumar los semejantes:</span>',
          '<span class="practice__math">= 3<i>m</i> + 5<i>n</i></span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'Para restar (sustraer) polinomios, cambian de signo los términos del paréntesis que se resta.',
              solved: {
                name: 'term-boxes',
                boxes: [
                  '{psA}<i>m</i>',
                  '+{psB}<i>n</i>',
                  '−{psC}<i>m</i>',
                  '+{psD}<i>n</i>',
                ],
                title: '{psSub6Read}',
                captions: ['igual', 'igual', 'cambió', 'cambió'],
                mark: [2, 3],
                notes: [
                  '1. Se cambian los signos: {psSub6ReadOpen}',
                  '2. Se suman los semejantes: {psSub6ReadResult}',
                ],
              },
              solution: 'El − delante del paréntesis cambia todos sus signos.',
            },
            {
              options: ['{psMinusRight}', '{psMinusFirst}', '{psMinusNone}'],
              bar: {
                name: 'term-boxes',
                boxes: ['{psC}<i>a</i>', '−{psD}<i>b</i>'],
                captions: ['cambia', 'cambia'],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['{psC}<i>a</i>', '−{psD}<i>b</i>'],
                captions: ['queda −{psC}<i>a</i>', 'queda +{psD}<i>b</i>'],
              },
              mustBeRight: true,
              prompt: 'Mira: {psMinus}',
              ask: 'Sin paréntesis, ¿cómo queda?',
              ifWrong:
                'El − cambia el signo de cada caja, no solo de la primera.',
              ifRight: 'Cambian los dos signos: {psMinusRight}.',
              solution: 'Cambian los dos signos: {psMinusRight}.',
            },
            {
              options: ['{psSub6Right}', '{psSub6First}', '{psSub6None}'],
              bar: {
                name: 'term-boxes',
                boxes: [
                  '{psA}<i>a</i>',
                  '+{psB}<i>b</i>',
                  '−{psC}<i>a</i>',
                  '+{psD}<i>b</i>',
                ],
                captions: [
                  'con <i>a</i>',
                  'con <i>b</i>',
                  'con <i>a</i>',
                  'con <i>b</i>',
                ],
                mark: [2, 3],
              },
              solved: {
                name: 'term-boxes',
                boxes: [
                  '{psA}<i>a</i>',
                  '+{psB}<i>b</i>',
                  '−{psC}<i>a</i>',
                  '+{psD}<i>b</i>',
                ],
                captions: [
                  'con <i>a</i>',
                  'con <i>b</i>',
                  'con <i>a</i>',
                  'con <i>b</i>',
                ],
                mark: [2, 3],
              },
              mustBeRight: true,
              prompt: 'Calcula: {psSub6}',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Las cajas marcadas ya cambiaron de signo. Suma las semejantes.',
              ifRight:
                'Cambian los signos de lo que se resta. Con <i>a</i>: {psA}\u00a0−\u00a0{psC}\u00a0=\u00a0{psAMinusC}. Con <i>b</i>: {psB}\u00a0+\u00a0{psD}\u00a0=\u00a0{psBPlusD}.',
              solution:
                'Cambian los signos de lo que se resta. Con <i>a</i>: {psA}\u00a0−\u00a0{psC}\u00a0=\u00a0{psAMinusC}. Con <i>b</i>: {psB}\u00a0+\u00a0{psD}\u00a0=\u00a0{psBPlusD}.',
            },
            {
              options: ['{psSub6xRight}', '{psSub6xFirst}', '{psSub6xNone}'],
              solved: {
                name: 'term-boxes',
                boxes: [
                  '{psA}<i>x</i>',
                  '−{psB}<i>y</i>',
                  '−{psC}<i>x</i>',
                  '−{psD}<i>y</i>',
                ],
                captions: [
                  'con <i>x</i>',
                  'con <i>y</i>',
                  'con <i>x</i>',
                  'con <i>y</i>',
                ],
                mark: [2, 3],
              },
              prompt: 'Calcula: {psSub6x}',
              ask: '¿Cuál es el resultado?',
              ifRight:
                'Sin paréntesis, lo que se resta queda −{psC}<i>x</i> − {psD}<i>y</i>. Resultado: {psSub6xRight}.',
              solution:
                'Sin paréntesis, lo que se resta queda −{psC}<i>x</i> − {psD}<i>y</i>. Resultado: {psSub6xRight}.',
            },
          ],
        },
      }, // Figure in the book: Items e) and f) are written in columns, one polynomial under the other.
      {
        number: 7,
        page: 5,
        prompt: 'Calcule.',
        items: [
          '(3<i>a</i> + 5) + (<i>a</i> + 4)',
          '(-2<i>x</i> + 4) - (<i>x</i> + 1)',
          '(3<i>m</i> + 4<i>n</i>) + (2<i>m</i> - 2<i>n</i>)',
          '(7<i>x</i> - 3<i>y</i>) - (2<i>x</i> - 5<i>y</i>)',
          '(2<i>x</i> - 3<i>y</i>) + (4<i>x</i> + 5<i>y</i>)',
          '(5<i>x</i> - 2<i>y</i>) + (-<i>x</i> + 3<i>y</i>)',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">En columnas, semejante bajo semejante:</span>',
          '<span class="practice__math">   6<i>m</i> − 2<i>n</i></span>',
          '<span class="practice__math">+) 3<i>m</i> + 7<i>n</i></span>',
          '<span class="practice__math">   9<i>m</i> + 5<i>n</i></span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'En columnas: cada término va debajo de su semejante y se suma cada columna.',
              solved: {
                name: 'column-sum',
                title: '{psAdd7Read}',
                rows: [
                  ['{psA}<i>m</i>', '+ {psB}'],
                  ['{psC}<i>m</i>', '− {psD}'],
                ],
                result: ['{psAPlusC}<i>m</i>', '+ {psBMinusD}'],
              },
              solution: 'Cada columna se suma por separado.',
            },
            {
              options: ['{psColumnRight}', '{psColumnSigns}', '{psColumnLast}'],
              bar: {
                name: 'column-sum',
                rows: [
                  ['{psA}<i>x</i>', '− {psD}<i>y</i>'],
                  ['−{psC}<i>x</i>', '+ {psB}<i>y</i>'],
                ],
                result: ['?', '?'],
              },
              solved: {
                name: 'column-sum',
                rows: [
                  ['{psA}<i>x</i>', '− {psD}<i>y</i>'],
                  ['−{psC}<i>x</i>', '+ {psB}<i>y</i>'],
                ],
                result: ['{psAMinusC}<i>x</i>', '+ {psBMinusD}<i>y</i>'],
              },
              mustBeRight: true,
              prompt: 'Suma en columnas:',
              ask: '¿Cuál es el resultado?',
              ifWrong: 'Suma cada columna con sus signos.',
              ifRight:
                'Columna de <i>x</i>: {psA}\u00a0−\u00a0{psC}\u00a0=\u00a0{psAMinusC}. Columna de <i>y</i>: −{psD}\u00a0+\u00a0{psB}\u00a0=\u00a0{psBMinusD}.',
              solution:
                'Columna de <i>x</i>: {psA}\u00a0−\u00a0{psC}\u00a0=\u00a0{psAMinusC}. Columna de <i>y</i>: −{psD}\u00a0+\u00a0{psB}\u00a0=\u00a0{psBMinusD}.',
            },
            {
              options: ['{psSub7Right}', '{psSub7X}', '{psSub7Number}'],
              bar: {
                name: 'term-boxes',
                boxes: ['−{psC}<i>x</i>', '+{psA}', '−<i>x</i>', '−{psB}'],
                captions: ['con <i>x</i>', 'número', 'con <i>x</i>', 'número'],
                mark: [2, 3],
              },
              solved: {
                name: 'term-boxes',
                boxes: ['−{psC}<i>x</i>', '+{psA}', '−<i>x</i>', '−{psB}'],
                captions: ['con <i>x</i>', 'número', 'con <i>x</i>', 'número'],
                mark: [2, 3],
              },
              prompt: 'Calcula: {psSub7}',
              ask: '¿Cuál es el resultado?',
              ifWrong:
                'Las cajas marcadas ya cambiaron de signo. La <i>x</i> sola vale 1<i>x</i>.',
              ifRight:
                'Sin paréntesis: {psSub7Open}. La <i>x</i> sola vale 1<i>x</i>. Queda {psSub7Right}.',
              solution:
                'Sin paréntesis: {psSub7Open}. La <i>x</i> sola vale 1<i>x</i>. Queda {psSub7Right}.',
            },
            {
              options: ['{psColumnRight}', '{psColumnSigns}', '{psColumnLast}'],
              solved: {
                name: 'column-sum',
                rows: [
                  ['{psA}<i>x</i>', '− {psD}<i>y</i>'],
                  ['−{psC}<i>x</i>', '+ {psB}<i>y</i>'],
                ],
                result: ['{psAMinusC}<i>x</i>', '+ {psBMinusD}<i>y</i>'],
              },
              prompt: 'Suma en columnas: {psColumn} con {psColumnSecond}',
              ask: '¿Cuál es el resultado?',
              ifRight:
                'Cada columna por separado, con su signo: {psColumnRight}.',
              solution:
                'Cada columna por separado, con su signo: {psColumnRight}.',
            },
          ],
        },
      },
    ],
  },
];
