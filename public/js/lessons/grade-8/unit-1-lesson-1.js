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
              prompt: 'Así se reconocen los términos de un polinomio.',
              solved: {
                name: 'worked-steps',
                examples: [
                  {
                    expression:
                      '{monoK}<i>{monoLetter}</i>²\u00a0−\u00a0{monoB}<i>{monoLetter}</i>\u00a0+\u00a0{monoC}',
                    steps: [
                      {
                        title: 'Busca los signos + y −',
                        lines: [
                          '{monoK}<i>{monoLetter}</i>²\u00a0<span class="worked-steps__like">−</span>\u00a0{monoB}<i>{monoLetter}</i>\u00a0<span class="worked-steps__like">+</span>\u00a0{monoC}',
                        ],
                      },
                      {
                        title: 'Separa los términos',
                        lines: [
                          '<span class="worked-steps__like">{monoK}<i>{monoLetter}</i>²</span>\u00a0<span class="worked-steps__like">−{monoB}<i>{monoLetter}</i></span>\u00a0<span class="worked-steps__like">+{monoC}</span>',
                        ],
                        note: 'El signo va con su término.',
                      },
                      {
                        title: 'Cuenta los términos',
                        lines: ['Son 3 términos: es un trinomio.'],
                        note: 'tri = tres, como triángulo.',
                      },
                    ],
                  },
                  {
                    expression:
                      '{monoB}<i>{monoLetter}</i>\u00a0+\u00a0{monoK}',
                    steps: [
                      {
                        title: 'Busca los signos + y −',
                        lines: [
                          '{monoB}<i>{monoLetter}</i>\u00a0<span class="worked-steps__like">+</span>\u00a0{monoK}',
                        ],
                      },
                      {
                        title: 'Separa los términos',
                        lines: [
                          '<span class="worked-steps__like">{monoB}<i>{monoLetter}</i></span>\u00a0<span class="worked-steps__like">+{monoK}</span>',
                        ],
                        note: 'El signo va con su término.',
                      },
                      {
                        title: 'Cuenta los términos',
                        lines: ['Son 2 términos: es un binomio.'],
                        note: 'bi = dos, como bicicleta.',
                      },
                    ],
                  },
                  {
                    expression: '{monoC}<i>{monoLetter}</i>²',
                    steps: [
                      {
                        title: 'Busca los signos + y −',
                        lines: ['{monoC}<i>{monoLetter}</i>²'],
                        note: 'No hay + ni −: no se separa.',
                      },
                      {
                        title: 'Separa los términos',
                        lines: [
                          '<span class="worked-steps__like">{monoC}<i>{monoLetter}</i>²</span>',
                        ],
                      },
                      {
                        title: 'Cuenta los términos',
                        lines: ['Es 1 término: es un monomio.'],
                        note: 'mono = uno.',
                      },
                    ],
                  },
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
                'Es un {binomial}: la línea de la fracción divide, no separa términos.',
              solution:
                'Es un {binomial}: la línea de la fracción divide, no separa términos.',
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
                name: 'worked-steps',
                examples: [
                  {
                    expression: '{monoK}<i>{monoLetter}</i>{pow}',
                    steps: [
                      {
                        title: 'Mira la letra y su número pequeño',
                        lines: [
                          '{monoK}<span class="worked-steps__like"><i>{monoLetter}</i>{pow}</span>',
                        ],
                      },
                      {
                        title: 'Escríbelo como multiplicación',
                        lines: [
                          '{monoK}\u00a0×\u00a0<span class="worked-steps__like">{monoProduct}</span>',
                        ],
                      },
                      {
                        title: 'Cuenta solo las letras',
                        lines: ['Son {monoE} letras: el grado es {monoE}.'],
                        note: 'El {monoK} no es letra: no cuenta.',
                      },
                    ],
                  },
                  {
                    expression: '{monoB}<i>{monoLetter}</i><i>n</i>²',
                    steps: [
                      {
                        title: 'Mira las letras y sus números',
                        lines: [
                          '{monoB}<span class="worked-steps__like"><i>{monoLetter}</i></span><span class="worked-steps__like"><i>n</i>²</span>',
                        ],
                        note: 'Una letra sin número pequeño cuenta 1.',
                      },
                      {
                        title: 'Escríbelo como multiplicación',
                        lines: [
                          '{monoB}\u00a0×\u00a0<span class="worked-steps__like"><i>{monoLetter}</i>\u00a0×\u00a0<i>n</i>\u00a0×\u00a0<i>n</i></span>',
                        ],
                      },
                      {
                        title: 'Cuenta solo las letras',
                        lines: ['Son 3 letras: el grado es 3.'],
                      },
                    ],
                  },
                  {
                    expression: '{monoC}',
                    steps: [
                      {
                        title: 'Mira las letras',
                        lines: ['{monoC}'],
                        note: 'Es un número solo: no tiene letras.',
                      },
                      {
                        title: 'Cuenta solo las letras',
                        lines: ['Son 0 letras: el grado es 0.'],
                      },
                    ],
                  },
                ],
              },
              solution:
                'Se cuentan las letras que se multiplican. El número no cuenta.',
            },
            {
              guided: {
                monomial: 'power',
                steps: [
                  {
                    step: 'factors',
                    question:
                      'Toca las letras que se multiplican, una por una.',
                    label: 'Escribe las letras',
                    solution: 'Se escribe la <i>x</i> {monoE} veces.',
                    ifMistake: {
                      letter: 'Usa solo las letras de este monomio.',
                      count:
                        'El número pequeño de arriba dice cuántas veces va la letra. Sin número, va 1 vez.',
                    },
                  },
                  {
                    step: 'degree',
                    question: '¿Cuál es el grado? Escribe el número.',
                    label: 'Escribe el grado',
                    solution:
                      'La <i>x</i> se multiplica {monoE} veces: el grado es {degreeMono}.',
                    ifMistake: {
                      coefficient:
                        'Ese es el número del monomio: no es letra, no cuenta.',
                      exponent:
                        'Cuenta todas las letras, también las que no tienen número pequeño.',
                      count: 'Cuenta las letras que se multiplican.',
                    },
                  },
                ],
              },
              prompt: '¿Cuál es el grado de este monomio?',
              ifRight:
                'La <i>x</i> se multiplica {monoE} veces: el grado es {degreeMono}.',
              solution:
                'La <i>x</i> se multiplica {monoE} veces: el grado es {degreeMono}.',
            },
            {
              guided: {
                monomial: 'two',
                steps: [
                  {
                    step: 'factors',
                    question:
                      'Toca las letras que se multiplican, una por una.',
                    label: 'Escribe las letras',
                    solution:
                      'La <i>x</i> va 1 vez y la <i>y</i> va {monoP} veces.',
                    ifMistake: {
                      letter: 'Usa solo las letras de este monomio.',
                      count:
                        'El número pequeño de arriba dice cuántas veces va la letra. Sin número, va 1 vez.',
                    },
                  },
                  {
                    step: 'degree',
                    question: '¿Cuál es el grado? Escribe el número.',
                    label: 'Escribe el grado',
                    solution:
                      'La <i>x</i> cuenta 1 y la <i>y</i> cuenta {monoP}: el grado es {degree3}.',
                    ifMistake: {
                      coefficient:
                        'Ese es el número del monomio: no es letra, no cuenta.',
                      exponent:
                        'Cuenta todas las letras, también las que no tienen número pequeño.',
                      count: 'Cuenta las letras que se multiplican.',
                    },
                  },
                ],
              },
              prompt: '¿Cuál es el grado de este monomio?',
              ifRight:
                'La <i>x</i> cuenta 1 y la <i>y</i> cuenta {monoP}: el grado es {degree3}.',
              solution:
                'La <i>x</i> cuenta 1 y la <i>y</i> cuenta {monoP}: el grado es {degree3}.',
            },
            {
              guided: {
                monomial: 'number',
                steps: [
                  {
                    step: 'degree',
                    question: '¿Cuál es el grado? Escribe el número.',
                    label: 'Escribe el grado',
                    solution: 'No tiene letras: el grado es 0.',
                    ifMistake: {
                      coefficient:
                        'Ese es el número del monomio: no es letra, no cuenta.',
                      exponent:
                        'Cuenta todas las letras, también las que no tienen número pequeño.',
                      count: 'Cuenta las letras que se multiplican.',
                    },
                  },
                ],
              },
              prompt: '¿Cuál es el grado de este monomio?',
              ifRight: 'No tiene letras: el grado es 0.',
              solution: 'No tiene letras: el grado es 0.',
            },
            {
              guided: {
                monomial: 'pair',
                steps: [
                  {
                    step: 'degree',
                    question: '¿Cuál es el grado? Escribe el número.',
                    label: 'Escribe el grado',
                    solution:
                      'La <i>a</i> cuenta {monoP} y la <i>b</i> cuenta 1: el grado es {degree3}.',
                    ifMistake: {
                      coefficient:
                        'Ese es el número del monomio: no es letra, no cuenta.',
                      exponent:
                        'Cuenta todas las letras, también las que no tienen número pequeño.',
                      count: 'Cuenta las letras que se multiplican.',
                    },
                  },
                ],
              },
              prompt: '¿Cuál es el grado de este monomio?',
              ifRight:
                'La <i>a</i> cuenta {monoP} y la <i>b</i> cuenta 1: el grado es {degree3}.',
              solution:
                'La <i>a</i> cuenta {monoP} y la <i>b</i> cuenta 1: el grado es {degree3}.',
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
                steps: [
                  { mark: 0, notes: ['El número pequeño es 2.'] },
                  { mark: 1, notes: ['<i>m</i> sola es <i>m</i>¹.'] },
                  { mark: 2, notes: ['No tiene letra.'] },
                  {
                    mark: 0,
                    notes: [
                      'El mayor es 2: el polinomio es de grado 2.',
                      'Los grados no se suman.',
                    ],
                  },
                ],
              },
              solution:
                'Se busca el grado de cada término y se elige el mayor.',
            },
            {
              options: ['{degree1}', '{monoSum1}', '{monoK}'],
              bar: {
                name: 'term-boxes',
                card: true,
                boxes: ['{monoK}<i>x</i>{pow}', '+{monoB}<i>x</i>', '−{monoC}'],
                captions: ['grado ?', 'grado ?', 'grado ?'],
              },
              solved: {
                name: 'term-boxes',
                card: true,
                boxes: ['{monoK}<i>x</i>{pow}', '+{monoB}<i>x</i>', '−{monoC}'],
                captions: ['grado {monoE}', 'grado 1', 'grado 0'],
                mark: 0,
              },
              mustBeRight: true,
              prompt: '¿Cuál es el grado de este polinomio?',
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
                card: true,
                boxes: ['−<i>y</i>{pow}', '+{monoK}<i>y</i>', '+{monoC}'],
              },
              solved: {
                name: 'term-boxes',
                card: true,
                boxes: ['−<i>y</i>{pow}', '+{monoK}<i>y</i>', '+{monoC}'],
                captions: ['grado {monoE}', 'grado 1', 'grado 0'],
                mark: 0,
              },
              prompt: '¿Cuál es el grado de este polinomio?',
              ifRight:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}. El menos no cambia el grado.',
              solution:
                'Los grados son {monoE}, 1 y 0. El mayor es {degree1}. El menos no cambia el grado.',
            },
            {
              options: ['{degree3}', '{monoP}', '{monoSum3}'],
              solved: {
                name: 'term-boxes',
                card: true,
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
                card: true,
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
                    question: 'Reduce los semejantes y escribe el resultado.',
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
          '<span class="notebook__words">Reducir los semejantes:</span>',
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
                    question: 'Reduce los semejantes y escribe el resultado.',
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
                'Se quitan los paréntesis y se reducen los semejantes: {psSumRight}.',
              solution:
                'Se quitan los paréntesis y se reducen los semejantes: {psSumRight}.',
            },
            {
              guided: {
                problem: 'sumSecond',
                steps: [
                  {
                    step: 'write',
                    question: 'Reduce los semejantes y escribe el resultado.',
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
                'Se quitan los paréntesis y se reducen los semejantes: {psSumSecondRight}.',
              solution:
                'Se quitan los paréntesis y se reducen los semejantes: {psSumSecondRight}.',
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
          '<span class="notebook__words">Reducir los semejantes:</span>',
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
                  '+{psC}<i>m</i>',
                  '−{psD}<i>n</i>',
                ],
                after: ['', '', '−{psC}<i>m</i>', '+{psD}<i>n</i>'],
                captions: [
                  'igual',
                  'igual',
                  'era<br>+{psC}<i>m</i>',
                  'era<br>−{psD}<i>n</i>',
                ],
                steps: [
                  {
                    mark: [0, 1],
                    title:
                      '<span class="term-boxes__like">({psA}<i>m</i>\u00a0+\u00a0{psB}<i>n</i>)</span>\u00a0−\u00a0({psC}<i>m</i>\u00a0−\u00a0{psD}<i>n</i>)',
                    notes: ['El primer paréntesis queda igual.'],
                  },
                  {
                    mark: [2, 3],
                    title:
                      '({psA}<i>m</i>\u00a0+\u00a0{psB}<i>n</i>)\u00a0<span class="term-boxes__like">−\u00a0({psC}<i>m</i>\u00a0−\u00a0{psD}<i>n</i>)</span>',
                    notes: ['Se resta: el segundo cambia de signos.'],
                  },
                  {
                    mark: [0, 2],
                    title:
                      '(<span class="term-boxes__like">{psA}<i>m</i></span>\u00a0+\u00a0{psB}<i>n</i>)\u00a0−\u00a0(<span class="term-boxes__like">{psC}<i>m</i></span>\u00a0−\u00a0{psD}<i>n</i>)',
                    notes: [
                      'Signos diferentes, se restan:',
                      '{psSub6ReadM}\u00a0=\u00a0{psSub6ReadMResult}',
                    ],
                  },
                  {
                    mark: [1, 3],
                    title:
                      '({psA}<i>m</i>\u00a0+\u00a0<span class="term-boxes__like">{psB}<i>n</i></span>)\u00a0−\u00a0({psC}<i>m</i>\u00a0−\u00a0<span class="term-boxes__like">{psD}<i>n</i></span>)',
                    // The m stays on screen: nobody has to remember it
                    notes: [
                      '{psSub6ReadM}\u00a0=\u00a0{psSub6ReadMResult}',
                      '{psSub6ReadN}\u00a0=\u00a0{psSub6ReadNResult}',
                    ],
                    answer: 'Resultado: {psSub6ReadResult}',
                  },
                ],
              },
              solution: 'El − delante del paréntesis cambia todos sus signos.',
            },
            {
              guided: {
                typed: 'opposite',
                steps: [
                  {
                    step: 'first',
                    question:
                      'Cambia el signo de {stC}<i>{stOne}</i> y escríbelo.',
                    label: 'Primer término',
                    solution:
                      '{stC}<i>{stOne}</i> era positivo: queda −{stC}<i>{stOne}</i>.',
                    ifMistake: {
                      sign: '{stC}<i>{stOne}</i> era positivo: queda −{stC}<i>{stOne}</i>.',
                      number: 'El número no cambia: solo el signo.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el signo, el número y la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      'Cambia el signo de −{stD}<i>{stTwo}</i> y escríbelo.',
                    label: 'Segundo término',
                    solution:
                      '−{stD}<i>{stTwo}</i> era negativo: queda +{stD}<i>{stTwo}</i>.',
                    ifMistake: {
                      sign: '−{stD}<i>{stTwo}</i> era negativo: queda +{stD}<i>{stTwo}</i>.',
                      number: 'El número no cambia: solo el signo.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el signo, el número y la letra.',
                    },
                  },
                ],
              },
              prompt: 'Quita el paréntesis, un término a la vez.',
              ifRight: 'Cambian los dos signos: {stMinusRight}.',
              solution: 'Cambian los dos signos: {stMinusRight}.',
            },
            {
              guided: {
                typed: 'subtraction',
                steps: [
                  {
                    step: 'remove',
                    question: 'Escríbelo sin paréntesis.',
                    label: 'Quita los paréntesis',
                    solution: 'Queda {stOpen}.',
                    ifMistake: {
                      sign: 'El primer paréntesis queda igual. Al segundo se le cambian los signos.',
                      number:
                        'Los números y las letras no cambian: solo los signos del segundo.',
                      incomplete: 'Escribe los cuatro términos.',
                      form: 'Escribe cada término con su signo, número y letra.',
                    },
                  },
                  {
                    step: 'first',
                    question:
                      '<span>Reduce los términos con <i>{stOne}</i>.</span>',
                    label: 'Términos con {stOne}',
                    solution:
                      '{stA}<i>{stOne}</i>\u00a0−\u00a0{stC}<i>{stOne}</i>: se restan los números.',
                    ifMistake: {
                      sign: 'Signos diferentes: se restan y queda el signo del mayor.',
                      number:
                        '−{stC}<i>{stOne}</i> tiene signo menos: se resta.',
                      letter: 'Solo esta letra: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Reduce los términos con <i>{stTwo}</i>.</span>',
                    label: 'Términos con {stTwo}',
                    solution:
                      '{stB}<i>{stTwo}</i>\u00a0+\u00a0{stD}<i>{stTwo}</i>: se suman los números.',
                    ifMistake: {
                      sign: 'Los dos quedan positivos: se suman.',
                      number:
                        '−{stD}<i>{stTwo}</i> se resta y queda +{stD}<i>{stTwo}</i>: se suman.',
                      letter: 'Solo esta letra: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y la letra.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {stRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number: 'Copia los números que ya calculaste.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished:
                        'Escribe los términos ya reducidos: uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Calcula, paso a paso.',
              ifRight: 'El resultado es {stRight}.',
              solution: 'El resultado es {stRight}.',
            },
            {
              guided: {
                typed: 'difference',
                steps: [
                  {
                    step: 'remove',
                    question: 'Escríbelo sin paréntesis.',
                    label: 'Quita los paréntesis',
                    solution: 'Queda {stOtherOpen}.',
                    ifMistake: {
                      sign: 'El primer paréntesis queda igual. Al segundo se le cambian los signos.',
                      number:
                        'Los números y las letras no cambian: solo los signos del segundo.',
                      incomplete: 'Escribe los cuatro términos.',
                      form: 'Escribe cada término con su signo, número y letra.',
                    },
                  },
                  {
                    step: 'first',
                    question:
                      '<span>Reduce los términos con <i>{stOne}</i>.</span>',
                    label: 'Términos con {stOne}',
                    solution:
                      '{stA}<i>{stOne}</i>\u00a0−\u00a0{stC}<i>{stOne}</i>: se restan los números.',
                    ifMistake: {
                      sign: 'Signos diferentes: se restan y queda el signo del mayor.',
                      number:
                        '−{stC}<i>{stOne}</i> tiene signo menos: se resta.',
                      letter: 'Solo esta letra: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Reduce los términos con <i>{stTwo}</i>.</span>',
                    label: 'Términos con {stTwo}',
                    solution:
                      'Los dos son negativos: se suman {stB} y {stD}, y queda el signo menos.',
                    ifMistake: {
                      sign: 'Los dos son negativos: el resultado lleva menos.',
                      number: 'Tienen el mismo signo: se suman los números.',
                      letter: 'Solo esta letra: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y la letra.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {stOtherRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number: 'Copia los números que ya calculaste.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished:
                        'Escribe los términos ya reducidos: uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Calcula, paso a paso.',
              ifRight: 'El resultado es {stOtherRight}.',
              solution: 'El resultado es {stOtherRight}.',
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
          '(−2<i>x</i> + 4) − (<i>x</i> + 1)',
          '(3<i>m</i> + 4<i>n</i>) + (2<i>m</i> − 2<i>n</i>)',
          '(7<i>x</i> − 3<i>y</i>) − (2<i>x</i> − 5<i>y</i>)',
          // e) and f) are written in columns, as in the book
          '',
          '',
        ],
        itemIllustrations: [
          '',
          '',
          '',
          '',
          {
            name: 'column-sum',
            rows: [
              ['2<i>x</i>', '− 3<i>y</i>'],
              ['4<i>x</i>', '+ 5<i>y</i>'],
            ],
            // Empty: it only draws the line to add under
            result: ['', ''],
          },
          {
            name: 'column-sum',
            rows: [
              ['5<i>x</i>', '− 2<i>y</i>'],
              ['−<i>x</i>', '+ 3<i>y</i>'],
            ],
            // Empty: it only draws the line to add under
            result: ['', ''],
          },
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          '<span class="notebook__words">Suma en columnas:</span>',
          '<span class="notebook__row"><span></span><span>6<i>m</i></span><span>− 2<i>n</i></span></span>',
          '<span class="notebook__row"><span>+)</span><span>3<i>m</i></span><span>+ 7<i>n</i></span></span>',
          '<span class="notebook__row notebook__row--total"><span></span><span>9<i>m</i></span><span>+ 5<i>n</i></span></span>',
          '<span class="notebook__words">Resta en horizontal:</span>',
          '<span class="practice__math">(8<i>m</i> + 5<i>n</i>) − (3<i>m</i> + 2<i>n</i>)</span>',
          '<span class="practice__math">= 8<i>m</i> + 5<i>n</i> − 3<i>m</i> − 2<i>n</i></span>',
          '<span class="practice__math">= 5<i>m</i> + 3<i>n</i></span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'En columnas: cada término va debajo de su semejante y se reduce cada columna.',
              solved: {
                name: 'column-sum',
                rows: [
                  ['{psA}<i>m</i>', '+ {psB}'],
                  ['{psC}<i>m</i>', '− {psD}'],
                ],
                result: ['{psAPlusC}<i>m</i>', '+ {psBMinusD}'],
                headers: ['Con <i>m</i>', 'Números'],
                steps: [
                  {
                    mark: 'row0',
                    name: 'Primer polinomio',
                    title:
                      '<span class="term-boxes__like">({psA}<i>m</i>\u00a0+\u00a0{psB})</span>\u00a0+\u00a0({psC}<i>m</i>\u00a0−\u00a0{psD})',
                    notes: ['El primer polinomio va arriba.'],
                  },
                  {
                    mark: 'row1',
                    name: 'Alinear semejantes',
                    title:
                      '({psA}<i>m</i>\u00a0+\u00a0{psB})\u00a0+\u00a0<span class="term-boxes__like">({psC}<i>m</i>\u00a0−\u00a0{psD})</span>',
                    notes: ['Cada término, debajo de su semejante.'],
                  },
                  {
                    mark: 'col0',
                    name: 'Columna de <i>m</i>',
                    title:
                      '(<span class="term-boxes__like">{psA}<i>m</i></span>\u00a0+\u00a0{psB})\u00a0+\u00a0(<span class="term-boxes__like">{psC}<i>m</i></span>\u00a0−\u00a0{psD})',
                    notes: [
                      'Columna de <i>m</i>:',
                      '{psA}<i>m</i>\u00a0+\u00a0{psC}<i>m</i>\u00a0=\u00a0{psAPlusC}<i>m</i>',
                    ],
                  },
                  {
                    mark: 'col1',
                    name: 'Columna de números',
                    title:
                      '({psA}<i>m</i>\u00a0+\u00a0<span class="term-boxes__like">{psB}</span>)\u00a0+\u00a0({psC}<i>m</i>\u00a0−\u00a0<span class="term-boxes__like">{psD}</span>)',
                    notes: [
                      '{psA}<i>m</i>\u00a0+\u00a0{psC}<i>m</i>\u00a0=\u00a0{psAPlusC}<i>m</i>',
                      'Signos diferentes, se restan:',
                      '{psB}\u00a0−\u00a0{psD}\u00a0=\u00a0{psBMinusD}',
                    ],
                    answer:
                      'Resultado: {psAPlusC}<i>m</i>\u00a0+\u00a0{psBMinusD}',
                  },
                ],
              },
              solution: 'Cada columna se reduce por separado.',
            },
            {
              guided: {
                typed: 'column',
                steps: [
                  {
                    step: 'first',
                    question:
                      '<span>Reduce la columna de <i>{stOne}</i>.</span>',
                    label: 'Columna de {stOne}',
                    solution:
                      'Se reduce de arriba hacia abajo, con sus signos.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Reduce la columna de <i>{stTwo}</i>.</span>',
                    label: 'Columna de {stTwo}',
                    solution:
                      'Se reduce de arriba hacia abajo, con sus signos.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {stColumnRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number: 'Copia los números que ya calculaste.',
                      letter: 'Escribe los dos términos.',
                      unfinished: 'Escribe los términos ya reducidos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Suma en columnas.',
              ifRight: 'El resultado es {stColumnRight}.',
              solution: 'El resultado es {stColumnRight}.',
            },
            {
              guided: {
                typed: 'mixed',
                steps: [
                  {
                    step: 'remove',
                    question: 'Escríbelo sin paréntesis.',
                    label: 'Quita los paréntesis',
                    solution: 'Queda {stMixedOpen}.',
                    ifMistake: {
                      sign: 'El primer paréntesis queda igual. Al segundo se le cambian los signos.',
                      number:
                        'Los números y las letras no cambian: solo los signos del segundo.',
                      incomplete: 'Escribe los cuatro términos.',
                      form: 'Escribe cada término con su signo.',
                    },
                  },
                  {
                    step: 'first',
                    question:
                      '<span>Reduce los términos con <i>{stOne}</i>.</span>',
                    label: 'Términos con {stOne}',
                    solution: 'La <i>{stOne}</i> sola vale 1<i>{stOne}</i>.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question: 'Reduce los números.',
                    label: 'Números',
                    solution: 'Se reducen los dos números que no tienen letra.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {stMixedRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number: 'Copia los números que ya calculaste.',
                      letter: 'Escribe los dos términos.',
                      unfinished: 'Escribe los términos ya reducidos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Calcula, paso a paso.',
              ifRight: 'El resultado es {stMixedRight}.',
              solution: 'El resultado es {stMixedRight}.',
            },
            {
              guided: {
                typed: 'otherColumn',
                steps: [
                  {
                    step: 'first',
                    question:
                      '<span>Reduce la columna de <i>{stOne}</i>.</span>',
                    label: 'Columna de {stOne}',
                    solution:
                      'Se reduce de arriba hacia abajo, con sus signos.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Reduce la columna de <i>{stTwo}</i>.</span>',
                    label: 'Columna de {stTwo}',
                    solution:
                      'Se reduce de arriba hacia abajo, con sus signos.',
                    ifMistake: {
                      sign: 'Mira los signos: si son diferentes se restan y queda el del mayor.',
                      number:
                        'Signos iguales se suman; signos diferentes se restan.',
                      letter: 'Solo esta columna: escribe un término.',
                      unfinished: 'Reduce los dos en un solo término.',
                      form: 'Escribe el número y, si tiene, la letra.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {stOtherColumnRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number: 'Copia los números que ya calculaste.',
                      letter: 'Escribe los dos términos.',
                      unfinished: 'Escribe los términos ya reducidos.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                ],
              },
              prompt: 'Suma en columnas.',
              ifRight: 'El resultado es {stOtherColumnRight}.',
              solution: 'El resultado es {stOtherColumnRight}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g8-c005',
    number: 5,
    shortName: 'Polinomio y un número',
    objective:
      'Multiplicar un polinomio por un número. Dividir un polinomio entre un número.',
    bookPage: 6,
    exercises: [
      {
        number: 8,
        page: 6,
        prompt: 'Calcule.',
        items: [
          '7(5<i>x</i> + 4<i>y</i>)',
          '−4(2<i>a</i> − 3<i>b</i>)',
          '(12<i>x</i> − 16<i>y</i>) × (−<math><mfrac><mn>1</mn><mn>4</mn></mfrac></math>)',
          '(14<i>a</i> − 7<i>b</i>) × (−<math><mfrac><mn>1</mn><mn>7</mn></mfrac></math>)',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          // Each list is one example, drawn in its own box
          [
            '<span class="notebook__words"><strong>Ejemplo 1: número entero</strong></span>',
            '<span class="practice__math">4(3<i>m</i> − 2<i>n</i>)</span>',
            '<span class="practice__math">= 4 × 3<i>m</i> + 4 × (−2<i>n</i>)</span>',
            '<span class="practice__math">= 12<i>m</i> − 8<i>n</i></span>',
          ],
          [
            '<span class="notebook__words"><strong>Ejemplo 2: fracción</strong></span>',
            '<span class="practice__math">(9<i>a</i> − 6<i>b</i>) × (−<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>)</span>',
            '<span class="practice__math">= 9<i>a</i> × (−<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>) + (−6<i>b</i>) × (−<math><mfrac><mn>1</mn><mn>3</mn></mfrac></math>)</span>',
            '<span class="practice__math">= −3<i>a</i> + 2<i>b</i></span>',
          ],
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                'El número de afuera multiplica a cada término del paréntesis.',
              solved: {
                name: 'distribution',
                factor: '{ppExFactor}',
                note: 'Son {ppExFactor} copias de {ppExPolynomial}',
                result: '{ppExRight}',
                terms: [
                  {
                    term: '{ppExOne}',
                    times: '{ppExTimesOne}',
                    product: '{ppExFirst}',
                  },
                  {
                    term: '{ppExTwo}',
                    times: '{ppExTimesTwo}',
                    product: '{ppExSecond}',
                  },
                ],
              },
              solution: 'Se multiplican los dos términos.',
            },
            {
              guided: {
                product: 'positive',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {ppPosTimesOne}.</span>',
                    label: 'Primer producto',
                    solution:
                      '<span>{ppPosTimesOne}\u00a0=\u00a0{ppPosFirst}</span>',
                    ifMistake: {
                      sign: 'Los dos son positivos: da positivo.',
                      number:
                        'Es una multiplicación: multiplica los dos números.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {ppPosTimesTwo}.</span>',
                    label: 'Segundo producto',
                    solution:
                      '<span>{ppPosTimesTwo}\u00a0=\u00a0{ppPosSecond}</span>',
                    ifMistake: {
                      sign: 'Los dos son positivos: da positivo.',
                      number:
                        'Es una multiplicación: multiplica los dos números.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {ppPosRight}.',
                    ifMistake: {
                      sign: 'Copia cada producto con su signo.',
                      number:
                        'El número multiplica a los dos términos: escribe los dos productos.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Multiplica, un término a la vez.',
              ifRight: 'El resultado es {ppPosRight}.',
              solution: 'El resultado es {ppPosRight}.',
            },
            {
              guided: {
                product: 'negative',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {ppNegTimesOne}.</span>',
                    label: 'Primer producto',
                    solution:
                      '<span>{ppNegTimesOne}\u00a0=\u00a0{ppNegFirst}</span>',
                    ifMistake: {
                      sign: 'Signos diferentes: da menos.',
                      number:
                        'Es una multiplicación: multiplica los dos números.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {ppNegTimesTwo}.</span>',
                    label: 'Segundo producto',
                    solution:
                      '<span>{ppNegTimesTwo}\u00a0=\u00a0{ppNegSecond}</span>',
                    ifMistake: {
                      sign: 'El menos va con su número: menos por menos da más.',
                      number:
                        'Es una multiplicación: multiplica los dos números.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {ppNegRight}.',
                    ifMistake: {
                      sign: 'Copia cada producto con su signo.',
                      number:
                        'El número multiplica a los dos términos: escribe los dos productos.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Multiplica, un término a la vez.',
              ifRight: 'El resultado es {ppNegRight}.',
              solution: 'El resultado es {ppNegRight}.',
            },
            {
              read: true,
              prompt:
                'Ahora con una fracción: también multiplica a cada término.',
              solved: {
                name: 'distribution',
                bottom: '{ppHalfBottom}',
                note: 'Se multiplica por el número de arriba y se divide entre el de abajo.',
                result: '{ppHalfRight}',
                terms: [
                  {
                    term: '{ppHalfOne}',
                    times: '{ppHalfTimesOne}',
                    product: '{ppHalfFirst}',
                    why: [
                      'Arriba:\u00a0{ppHalfOneSize}\u00a0×\u00a01\u00a0=\u00a0{ppHalfOneSize}',
                      'Abajo:\u00a0{ppHalfOneSize}\u00a0÷\u00a0{ppHalfBottom}\u00a0=\u00a0{ppHalfFirstSize}',
                      'Signos diferentes: da menos.',
                    ],
                  },
                  {
                    term: '{ppHalfTwo}',
                    times: '{ppHalfTimesTwo}',
                    product: '{ppHalfSecond}',
                    why: [
                      'Arriba:\u00a0{ppHalfTwoSize}\u00a0×\u00a01\u00a0=\u00a0{ppHalfTwoSize}',
                      'Abajo:\u00a0{ppHalfTwoSize}\u00a0÷\u00a0{ppHalfBottom}\u00a0=\u00a0{ppHalfSecondSize}',
                      'Signos iguales: da más.',
                    ],
                  },
                ],
              },
              solution: 'Se multiplican los dos términos.',
            },
            {
              guided: {
                product: 'fraction',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {ppFracTimesOne}.</span>',
                    label: 'Primer producto',
                    solution:
                      '<span>{ppFracTimesOne}\u00a0=\u00a0{ppFracFirst}</span>',
                    ifMistake: {
                      sign: 'Signos diferentes: da menos.',
                      number:
                        'Multiplica por el número de arriba y divide entre el de abajo, {ppFracBottom}.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {ppFracTimesTwo}.</span>',
                    label: 'Segundo producto',
                    solution:
                      '<span>{ppFracTimesTwo}\u00a0=\u00a0{ppFracSecond}</span>',
                    ifMistake: {
                      sign: 'El menos va con su número: menos por menos da más.',
                      number:
                        'Multiplica por el número de arriba y divide entre el de abajo, {ppFracBottom}.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {ppFracRight}.',
                    ifMistake: {
                      sign: 'Copia cada producto con su signo.',
                      number:
                        'El número multiplica a los dos términos: escribe los dos productos.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Multiplica, un término a la vez.',
              ifRight: 'El resultado es {ppFracRight}.',
              solution: 'El resultado es {ppFracRight}.',
            },
            {
              guided: {
                product: 'alone',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {ppAloneRight}.',
                    ifMistake: {
                      sign: 'El número de afuera es negativo: cambia el signo de los dos.',
                      number:
                        'El número multiplica a los dos términos: revisa cada producto.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Calcula.',
              ifRight: 'El resultado es {ppAloneRight}.',
              solution: 'El resultado es {ppAloneRight}.',
            },
            {
              guided: {
                product: 'review',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {ppReviewRight}.',
                    ifMistake: {
                      sign: 'El − delante del paréntesis cambia todos sus signos.',
                      number:
                        'Reduce solo los semejantes: los de la misma letra.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Repaso: calcula.',
              ifRight: 'El resultado es {ppReviewRight}.',
              solution: 'El resultado es {ppReviewRight}.',
            },
          ],
        },
      },
      {
        number: 9,
        page: 6,
        prompt: 'Calcule.',
        items: [
          '(−8<i>x</i> + 6<i>y</i>) ÷ 2',
          '(5<i>a</i> − 15<i>b</i>) ÷ (−5)',
          '(12<i>x</i> − 9<i>y</i>) ÷ <math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>',
        ],
        // As in the book: divide = multiply by the number flipped
        notebookExample: [
          [
            '<span class="notebook__words"><strong>Ejemplo 1: número entero</strong></span>',
            '<span class="practice__math">(9<i>m</i> − 6<i>n</i>) ÷ 3</span>',
            '<span class="practice__math">= (9<i>m</i> − 6<i>n</i>) × <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math></span>',
            '<span class="practice__math">= 9<i>m</i> × <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math> + (−6<i>n</i>) × <math><mfrac><mn>1</mn><mn>3</mn></mfrac></math></span>',
            '<span class="practice__math">= 3<i>m</i> − 2<i>n</i></span>',
          ],
          [
            '<span class="notebook__words"><strong>Ejemplo 2: fracción</strong></span>',
            '<span class="practice__math">(8<i>a</i> − 4<i>b</i>) ÷ <math><mfrac><mn>4</mn><mn>3</mn></mfrac></math></span>',
            '<span class="practice__math">= (8<i>a</i> − 4<i>b</i>) × <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math></span>',
            '<span class="practice__math">= 8<i>a</i> × <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math> + (−4<i>b</i>) × <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math></span>',
            '<span class="practice__math">= 6<i>a</i> − 3<i>b</i></span>',
          ],
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt:
                '<span>{pdExDivision}: dividir entre {pdExDivisor} es multiplicar por {pdExFactor}.</span>',
              solved: {
                name: 'distribution',
                bottom: '{pdExBottom}',
                sign: '',
                note: '<span>Se multiplica cada término por {pdExFactor}.</span>',
                result: '{pdExRight}',
                terms: [
                  {
                    term: '{pdExOne}',
                    times: '{pdExTimesOne}',
                    product: '{pdExFirst}',
                    why: [
                      'Es\u00a0dividir:\u00a0{pdExOneSize}\u00a0÷\u00a0{pdExBottom}\u00a0=\u00a0{pdExFirstSize}',
                    ],
                  },
                  {
                    term: '{pdExTwo}',
                    times: '{pdExTimesTwo}',
                    product: '{pdExSecond}',
                    why: [
                      'Es\u00a0dividir:\u00a0{pdExTwoSize}\u00a0÷\u00a0{pdExBottom}\u00a0=\u00a0{pdExSecondSize}',
                    ],
                  },
                ],
              },
              solution: 'Se dividen los dos términos.',
            },
            {
              guided: {
                division: 'positive',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {pdPosTimesOne}.</span>',
                    label: 'Primer resultado',
                    solution:
                      '<span>{pdPosTimesOne}\u00a0=\u00a0{pdPosFirst}</span>',
                    ifMistake: {
                      sign: 'Signos diferentes: da menos.',
                      number:
                        '<span>Por {pdPosFactor} es dividir entre {pdPosBottom}.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: −1<i>a</i> es −<i>a</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {pdPosTimesTwo}.</span>',
                    label: 'Segundo resultado',
                    solution:
                      '<span>{pdPosTimesTwo}\u00a0=\u00a0{pdPosSecond}</span>',
                    ifMistake: {
                      sign: 'Los dos son positivos: da positivo.',
                      number:
                        '<span>Por {pdPosFactor} es dividir entre {pdPosBottom}.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pdPosRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number:
                        'Se dividen los dos términos: escribe los dos resultados.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt:
                '<span>Dividir entre {pdPosDivisor} es multiplicar por {pdPosFactor}.</span>',
              ifRight: 'El resultado es {pdPosRight}.',
              solution: 'El resultado es {pdPosRight}.',
            },
            {
              guided: {
                division: 'negative',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {pdNegTimesOne}.</span>',
                    label: 'Primer resultado',
                    solution:
                      '<span>{pdNegTimesOne}\u00a0=\u00a0{pdNegFirst}</span>',
                    ifMistake: {
                      sign: '<span>Signos diferentes: da menos. El signo de {pdNegFactor} se queda.</span>',
                      number:
                        '<span>Por {pdNegFactor} es dividir entre {pdNegBottom}.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: −1<i>a</i> es −<i>a</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {pdNegTimesTwo}.</span>',
                    label: 'Segundo resultado',
                    solution:
                      '<span>{pdNegTimesTwo}\u00a0=\u00a0{pdNegSecond}</span>',
                    ifMistake: {
                      sign: 'El menos va con su número: menos por menos da más.',
                      number:
                        '<span>Por {pdNegFactor} es dividir entre {pdNegBottom}.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pdNegRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number:
                        'Se dividen los dos términos: escribe los dos resultados.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: −1<i>a</i> es −<i>a</i>.</span>',
                    },
                  },
                ],
              },
              prompt:
                '<span>Dividir entre {pdNegDivisor} es multiplicar por {pdNegFactor}.</span>',
              ifRight: 'El resultado es {pdNegRight}.',
              solution: 'El resultado es {pdNegRight}.',
            },
            {
              read: true,
              prompt:
                '<span>{pdHalfDivision}: entre una fracción, se voltea y se multiplica.</span>',
              solved: {
                name: 'distribution',
                bottom: '{pdHalfBottom}',
                top: '{pdHalfTop}',
                sign: '',
                note: '<span>Dividir entre {pdHalfDivisor} es multiplicar por {pdHalfFactor}.</span>',
                result: '{pdHalfRight}',
                terms: [
                  {
                    term: '{pdHalfOne}',
                    times: '{pdHalfTimesOne}',
                    product: '{pdHalfFirst}',
                    why: [
                      'Arriba:\u00a0{pdHalfOneSize}\u00a0×\u00a0{pdHalfTop}\u00a0=\u00a0{pdHalfOneUp}',
                      'Abajo:\u00a0{pdHalfOneUp}\u00a0÷\u00a0{pdHalfBottom}\u00a0=\u00a0{pdHalfFirstSize}',
                      'Los dos son positivos: da positivo.',
                    ],
                  },
                  {
                    term: '{pdHalfTwo}',
                    times: '{pdHalfTimesTwo}',
                    product: '{pdHalfSecond}',
                    why: [
                      'Arriba:\u00a0{pdHalfTwoSize}\u00a0×\u00a0{pdHalfTop}\u00a0=\u00a0{pdHalfTwoUp}',
                      'Abajo:\u00a0{pdHalfTwoUp}\u00a0÷\u00a0{pdHalfBottom}\u00a0=\u00a0{pdHalfSecondSize}',
                      'Signos diferentes: da menos.',
                    ],
                  },
                ],
              },
              solution: 'Se dividen los dos términos.',
            },
            {
              guided: {
                division: 'fraction',
                steps: [
                  {
                    step: 'first',
                    question: '<span>Multiplica {pdFracTimesOne}.</span>',
                    label: 'Primer resultado',
                    solution:
                      '<span>{pdFracTimesOne}\u00a0=\u00a0{pdFracFirst}</span>',
                    ifMistake: {
                      sign: 'Los dos son positivos: da positivo.',
                      number:
                        'Multiplica por {pdFracTop} y divide entre {pdFracBottom}: la fracción se voltea.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question: '<span>Multiplica {pdFracTimesTwo}.</span>',
                    label: 'Segundo resultado',
                    solution:
                      '<span>{pdFracTimesTwo}\u00a0=\u00a0{pdFracSecond}</span>',
                    ifMistake: {
                      sign: 'Signos diferentes: da menos.',
                      number:
                        'Multiplica por {pdFracTop} y divide entre {pdFracBottom}: la fracción se voltea.',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished: 'Escribe solo este término.',
                      form: 'Escribe el número y la letra.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Escribe la respuesta completa.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pdFracRight}.',
                    ifMistake: {
                      sign: 'Copia cada resultado con su signo.',
                      number:
                        'Se dividen los dos términos: escribe los dos resultados.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt:
                '<span>Dividir entre {pdFracDivisor} es multiplicar por {pdFracFactor}.</span>',
              ifRight: 'El resultado es {pdFracRight}.',
              solution: 'El resultado es {pdFracRight}.',
            },
            {
              guided: {
                division: 'alone',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pdAloneRight}.',
                    ifMistake: {
                      sign: 'Dividir entre un negativo cambia el signo de los dos.',
                      number:
                        'Se dividen los dos términos: revisa cada resultado.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Calcula.',
              ifRight: 'El resultado es {pdAloneRight}.',
              solution: 'El resultado es {pdAloneRight}.',
            },
            {
              guided: {
                division: 'review',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pdReviewRight}.',
                    ifMistake: {
                      sign: 'El menos va con su número: revisa el signo de cada producto.',
                      number:
                        'El número multiplica a los dos términos: revisa cada producto.',
                      letter: 'Escribe los dos términos, uno de cada letra.',
                      unfinished: 'Escribe un solo término de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Repaso: calcula.',
              ifRight: 'El resultado es {pdReviewRight}.',
              solution: 'El resultado es {pdReviewRight}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g8-c006',
    number: 6,
    shortName: 'Sumas con productos',
    objective: 'Sumar y restar productos de un número por polinomio.',
    bookPage: 7,
    exercises: [
      {
        number: 10,
        page: 7,
        prompt: 'Calcule.',
        items: [
          '4(<i>a</i> + <i>b</i>) + 2(2<i>a</i> + <i>b</i>)',
          '2(3<i>x</i> − <i>y</i>) + 3(<i>x</i> + 2<i>y</i>)',
          '6(4<i>x</i> + <i>y</i>) − 7(<i>x</i> − 2<i>y</i>)',
          '3(5<i>a</i> − <i>b</i>) − 2(2<i>a</i> − 2<i>b</i>)',
        ],
        notebookExample: [
          [
            '<span class="notebook__words"><strong>Ejemplo 1: se suman</strong></span>',
            '<span class="practice__math">5(2<i>m</i> + <i>n</i>) + 2(<i>m</i> + 3<i>n</i>)</span>',
            '<span class="practice__math">= 10<i>m</i> + 5<i>n</i> + 2<i>m</i> + 6<i>n</i></span>',
            '<span class="practice__math">= 10<i>m</i> + 2<i>m</i> + 5<i>n</i> + 6<i>n</i></span>',
            '<span class="practice__math">= 12<i>m</i> + 11<i>n</i></span>',
          ],
          [
            '<span class="notebook__words"><strong>Ejemplo 2: se restan</strong></span>',
            '<span class="practice__math">3(4<i>a</i> − <i>b</i>) − 4(<i>a</i> − 2<i>b</i>)</span>',
            '<span class="practice__math">= 12<i>a</i> − 3<i>b</i> − 4<i>a</i> + 8<i>b</i></span>',
            '<span class="practice__math">= 12<i>a</i> − 4<i>a</i> − 3<i>b</i> + 8<i>b</i></span>',
            '<span class="practice__math">= 8<i>a</i> + 5<i>b</i></span>',
          ],
        ],
        practiceTemplate: {
          type: 'substitute',
          cases: [
            {
              read: true,
              prompt: 'Primero se quitan los paréntesis y después se junta.',
              solved: {
                name: 'worked-steps',
                isFocus: true,
                expression: '{pcExTitle}',
                steps: [
                  {
                    title: 'Quita el primer paréntesis',
                    lines: [
                      '<span class="worked-steps__calc"><span>{pcExCalc1}</span><span>{pcExCalc2}</span></span>',
                      '<span class="worked-steps__like">{pcExFirst}</span>\u00a0{pcExSecondProduct}',
                    ],
                  },
                  {
                    title: 'Quita el segundo paréntesis',
                    lines: [
                      '<span class="worked-steps__calc"><span>{pcExCalc3}</span><span>{pcExCalc4}</span></span>',
                      '{pcExFirst}\u00a0<span class="worked-steps__like">{pcExSecondSigned}</span>',
                    ],
                    note: '<span>El − va con el {pcExSize2}: se multiplica por {pcExFactor2}.</span>',
                  },
                  {
                    title: 'Junta los semejantes',
                    lines: [
                      'Con\u00a0<i>{pcExLetterA}</i>:\u00a0<span class="worked-steps__like">{pcExOneA}</span>\u00a0<span class="worked-steps__like">{pcExTwoA}</span>',
                      'Con\u00a0<i>{pcExLetterB}</i>:\u00a0<span class="worked-steps__like worked-steps__like--second">+\u00a0{pcExOneB}</span>\u00a0<span class="worked-steps__like worked-steps__like--second">{pcExTwoB}</span>',
                    ],
                    note: 'Cada término se mueve con su signo.',
                  },
                  {
                    title: 'Reduce cada grupo',
                    lines: [
                      '<span class="worked-steps__calc"><span>Con\u00a0<i>{pcExLetterA}</i>:\u00a0{pcExOneA}\u00a0{pcExTwoA}\u00a0=\u00a0{pcExResultA}</span><span>Con\u00a0<i>{pcExLetterB}</i>:\u00a0{pcExOneB}\u00a0{pcExTwoB}\u00a0=\u00a0{pcExResultB}</span></span>',
                      'Resultado:\u00a0<span class="worked-steps__like">{pcExRight}</span>',
                    ],
                  },
                ],
              },
              solution: 'La respuesta es {pcExRight}.',
            },
            {
              guided: {
                combined: 'plus',
                steps: [
                  {
                    step: 'first',
                    question:
                      '<span>Quita el primer paréntesis: {pcPlusFirstProduct}.</span>',
                    label: 'Primer paréntesis',
                    solution:
                      '<span>{pcPlusFirstProduct}\u00a0=\u00a0{pcPlusFirst}</span>',
                    ifMistake: {
                      sign: 'Revisa el signo de cada término.',
                      number:
                        '<span>{pcPlusFactor1} multiplica a los dos términos.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished:
                        'Escribe los dos términos, uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Quita el segundo paréntesis: {pcPlusSecondProduct}.</span>',
                    label: 'Segundo paréntesis',
                    solution: '<span>Segundo:\u00a0{pcPlusOpen}</span>',
                    ifMistake: {
                      sign: 'Los dos son positivos: da positivo.',
                      number:
                        '<span>{pcPlusFactor2} multiplica a los dos términos.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished:
                        'Escribe los dos términos, uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Junta los semejantes y escribe la respuesta.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pcPlusRight}.',
                    ifMistake: {
                      sign: 'Cada término se junta con su signo: el de la izquierda.',
                      number: 'Suma o resta los números de la misma letra.',
                      letter:
                        'Solo se juntan los de la misma letra: quedan dos términos.',
                      unfinished: 'Todavía hay semejantes: júntalos.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Un paréntesis a la vez y después se junta.',
              ifRight: 'El resultado es {pcPlusRight}.',
              solution: 'El resultado es {pcPlusRight}.',
            },
            {
              guided: {
                combined: 'minus',
                steps: [
                  {
                    step: 'first',
                    question:
                      '<span>Quita el primer paréntesis: {pcMinusFirstProduct}.</span>',
                    label: 'Primer paréntesis',
                    solution:
                      '<span>{pcMinusFirstProduct}\u00a0=\u00a0{pcMinusFirst}</span>',
                    ifMistake: {
                      sign: 'Revisa el signo de cada término.',
                      number:
                        '<span>{pcMinusFactor1} multiplica a los dos términos.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished:
                        'Escribe los dos términos, uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'second',
                    question:
                      '<span>Multiplica por {pcMinusFactor2} el segundo paréntesis.</span>',
                    label: 'Segundo paréntesis',
                    solution: '<span>Segundo:\u00a0{pcMinusOpen}</span>',
                    ifMistake: {
                      sign: 'El menos va con su número: menos por menos da más.',
                      number:
                        '<span>{pcMinusFactor2} multiplica a los dos términos.</span>',
                      letter: 'La letra no cambia: copia la del término.',
                      unfinished:
                        'Escribe los dos términos, uno de cada letra.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Junta los semejantes y escribe la respuesta.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pcMinusRight}.',
                    ifMistake: {
                      sign: 'Cada término se junta con su signo: el de la izquierda.',
                      number: 'Suma o resta los números de la misma letra.',
                      letter:
                        'Solo se juntan los de la misma letra: quedan dos términos.',
                      unfinished: 'Todavía hay semejantes: júntalos.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt:
                '<span>El − va con el {pcMinusSize2}: se multiplica por {pcMinusFactor2}.</span>',
              ifRight: 'El resultado es {pcMinusRight}.',
              solution: 'El resultado es {pcMinusRight}.',
            },
            {
              guided: {
                combined: 'guided',
                steps: [
                  {
                    step: 'remove',
                    question: 'Quita los dos paréntesis.',
                    label: 'Sin paréntesis',
                    solution: '<span>{pcGuideOpen}</span>',
                    ifMistake: {
                      sign: '<span>El − va con su número: multiplica por {pcGuideFactor2}.</span>',
                      number:
                        'Cada número multiplica a los dos términos de su paréntesis.',
                      incomplete:
                        'Van cuatro términos: dos de cada paréntesis, sin juntar.',
                      form: 'Falta algo: después de + o − va un término.',
                    },
                  },
                  {
                    step: 'conclusion',
                    question: 'Junta los semejantes y escribe la respuesta.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pcGuideRight}.',
                    ifMistake: {
                      sign: 'Cada término se junta con su signo: el de la izquierda.',
                      number: 'Suma o resta los números de la misma letra.',
                      letter:
                        'Solo se juntan los de la misma letra: quedan dos términos.',
                      unfinished: 'Todavía hay semejantes: júntalos.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Primero sin paréntesis y después se junta.',
              ifRight: 'El resultado es {pcGuideRight}.',
              solution: 'El resultado es {pcGuideRight}.',
            },
            {
              guided: {
                combined: 'alone',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pcAloneRight}.',
                    ifMistake: {
                      sign: 'Revisa el segundo paréntesis: su número es negativo.',
                      number:
                        'Multiplica los dos paréntesis y junta los de la misma letra.',
                      letter:
                        'Solo se juntan los de la misma letra: quedan dos términos.',
                      unfinished: 'Todavía hay semejantes: júntalos.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Calcula.',
              ifRight: 'El resultado es {pcAloneRight}.',
              solution: 'El resultado es {pcAloneRight}.',
            },
            {
              guided: {
                combined: 'review',
                steps: [
                  {
                    step: 'conclusion',
                    question: 'Escribe el resultado.',
                    label: 'Respuesta',
                    solution: 'La respuesta es {pcReviewRight}.',
                    ifMistake: {
                      sign: 'El divisor es negativo: cambia el signo de los dos.',
                      number: 'Se dividen los dos términos entre el número.',
                      letter:
                        'Solo se juntan los de la misma letra: quedan dos términos.',
                      unfinished: 'Todavía hay semejantes: júntalos.',
                      form: 'Falta algo: después de + o − va un término.',
                      one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                    },
                  },
                ],
              },
              prompt: 'Repaso: calcula.',
              ifRight: 'El resultado es {pcReviewRight}.',
              solution: 'El resultado es {pcReviewRight}.',
            },
          ],
        },
      },
      {
        number: 11,
        page: 7,
        prompt: 'Calcule.',
        items: [
          '<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>5</mn><mi>y</mi></mrow><mn>2</mn></mfrac></math> + <math><mfrac><mrow><mn>4</mn><mi>x</mi><mo>-</mo><mn>3</mn><mi>y</mi></mrow><mn>5</mn></mfrac></math>',
          '<math><mfrac><mrow><mi>x</mi><mo>+</mo><mn>2</mn><mi>y</mi></mrow><mn>3</mn></mfrac></math> − <math><mfrac><mrow><mn>2</mn><mi>x</mi><mo>-</mo><mi>y</mi></mrow><mn>2</mn></mfrac></math>',
        ],
        notebookExample: [
          [
            '<span class="notebook__words"><strong>Ejemplo 1: se suman</strong></span>',
            '<span class="practice__math"><math><mfrac><mrow><mn>2</mn><mi class="letter">a</mi><mo>+</mo><mi class="letter">b</mi></mrow><mn>2</mn></mfrac></math>\u00a0+\u00a0<math><mfrac><mrow><mi class="letter">a</mi><mo>−</mo><mi class="letter">b</mi></mrow><mn>3</mn></mfrac></math></span>',
            '<span class="notebook__words">2: 2, 4, <mark>6</mark>, 8, 10, <mark>12</mark></span>',
            '<span class="notebook__words">3: 3, <mark>6</mark>, 9, <mark>12</mark>, 15, 18</span>',
            '<span class="notebook__words">El más pequeño: m.c.m. = 6.</span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>3</mn><mo>(</mo><mn>2</mn><mi class="letter">a</mi><mo>+</mo><mi class="letter">b</mi><mo>)</mo></mrow><mn>6</mn></mfrac></math>\u00a0+\u00a0<math><mfrac><mrow><mn>2</mn><mo>(</mo><mi class="letter">a</mi><mo>−</mo><mi class="letter">b</mi><mo>)</mo></mrow><mn>6</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>3</mn><mo>(</mo><mn>2</mn><mi class="letter">a</mi><mo>+</mo><mi class="letter">b</mi><mo>)</mo><mo>+</mo><mn>2</mn><mo>(</mo><mi class="letter">a</mi><mo>−</mo><mi class="letter">b</mi><mo>)</mo></mrow><mn>6</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>6</mn><mi class="letter">a</mi><mo>+</mo><mn>3</mn><mi class="letter">b</mi><mo>+</mo><mn>2</mn><mi class="letter">a</mi><mo>−</mo><mn>2</mn><mi class="letter">b</mi></mrow><mn>6</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>8</mn><mi class="letter">a</mi><mo>+</mo><mi class="letter">b</mi></mrow><mn>6</mn></mfrac></math></span>',
          ],
          [
            '<span class="notebook__words"><strong>Ejemplo 2: se restan</strong></span>',
            '<span class="practice__math"><math><mfrac><mrow><mn>3</mn><mi class="letter">x</mi><mo>+</mo><mi class="letter">y</mi></mrow><mn>2</mn></mfrac></math>\u00a0−\u00a0<math><mfrac><mrow><mi class="letter">x</mi><mo>−</mo><mn>2</mn><mi class="letter">y</mi></mrow><mn>5</mn></mfrac></math></span>',
            '<span class="notebook__words">2: 2, 4, 6, 8, <mark>10</mark>, 12</span>',
            '<span class="notebook__words">5: 5, <mark>10</mark>, 15, 20, 25, 30</span>',
            '<span class="notebook__words">El más pequeño: m.c.m. = 10.</span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>5</mn><mo>(</mo><mn>3</mn><mi class="letter">x</mi><mo>+</mo><mi class="letter">y</mi><mo>)</mo></mrow><mn>10</mn></mfrac></math>\u00a0−\u00a0<math><mfrac><mrow><mn>2</mn><mo>(</mo><mi class="letter">x</mi><mo>−</mo><mn>2</mn><mi class="letter">y</mi><mo>)</mo></mrow><mn>10</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>5</mn><mo>(</mo><mn>3</mn><mi class="letter">x</mi><mo>+</mo><mi class="letter">y</mi><mo>)</mo><mo>−</mo><mn>2</mn><mo>(</mo><mi class="letter">x</mi><mo>−</mo><mn>2</mn><mi class="letter">y</mi><mo>)</mo></mrow><mn>10</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>15</mn><mi class="letter">x</mi><mo>+</mo><mn>5</mn><mi class="letter">y</mi><mo>−</mo><mn>2</mn><mi class="letter">x</mi><mo>+</mo><mn>4</mn><mi class="letter">y</mi></mrow><mn>10</mn></mfrac></math></span>',
            '<span class="practice__math">=\u00a0<math><mfrac><mrow><mn>13</mn><mi class="letter">x</mi><mo>+</mo><mn>9</mn><mi class="letter">y</mi></mrow><mn>10</mn></mfrac></math></span>',
          ],
        ],
        // Two practices (ADR 0176): the pieces first, then all together
        practiceTemplate: [
          {
            type: 'substitute',
            cases: [
              {
                read: true,
                prompt: 'Primero, las dos fracciones con el mismo denominador.',
                solved: {
                  name: 'worked-steps',
                  isFocus: true,
                  isPaged: true,
                  steps: [
                    {
                      expression: '{pfExMarkBottoms}',
                      title: 'Busca el m.c.m. de {pfExBottom1} y {pfExBottom2}',
                      done: 'm.c.m.\u00a0=\u00a0{pfExCommon}',
                      lines: ['{pfExList1}', '{pfExList2}'],
                      note: '<span>El primer número que está en las dos listas es {pfExCommon}. Ese es el m.c.m.</span>',
                    },
                    {
                      expression: '{pfExMark1}',
                      title: 'La primera fracción',
                      done: '1.ª\u00a0fracción\u00a0×\u00a0{pfExTimes1}',
                      badge: '{pfExDivide1}',
                      lines: ['{pfExWider1}'],
                      note: '<span>El {pfExTimes1} multiplica a todo el numerador. Abajo queda {pfExCommon}.</span>',
                    },
                    {
                      expression: '{pfExMark2}',
                      title: 'La segunda fracción',
                      done: '2.ª\u00a0fracción\u00a0×\u00a0{pfExTimes2}',
                      badge: '{pfExDivide2}',
                      lines: ['{pfExWider2}'],
                      note: '<span>El {pfExTimes2} multiplica a todo el numerador. Abajo queda {pfExCommon}.</span>',
                    },
                  ],
                },
                solution:
                  '<span>Las dos fracciones quedan sobre {pfExCommon}.</span>',
              },
              {
                guided: {
                  fraction: 'convert',
                  steps: [
                    {
                      step: 'first',
                      question:
                        '<span>{pfConvertCommon}\u00a0÷\u00a0{pfConvertBottom}\u00a0=\u00a0{pfConvertTimes}: multiplica todo el numerador por {pfConvertTimes}.</span>',
                      label: 'Numerador',
                      solution:
                        '<span>Arriba queda {pfConvertRightTop}.</span>',
                      ifMistake: {
                        sign: 'Revisa el signo de cada término.',
                        number:
                          '<span>El {pfConvertTimes} multiplica a los dos términos del numerador.</span>',
                        letter: 'La letra no cambia: copia la del término.',
                        unfinished:
                          'Escribe los dos términos, uno de cada letra.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt:
                  '<span>Escríbela con denominador {pfConvertCommon}.</span>',
                ifRight: 'Queda {pfConvertRight}.',
                solution: 'Queda {pfConvertRight}.',
              },
              {
                guided: {
                  fraction: 'same',
                  steps: [
                    {
                      step: 'remove',
                      question:
                        '<span>Es lo mismo que {pfSameOne}. Escribe el numerador sin paréntesis.</span>',
                      label: 'Sin paréntesis',
                      solution: '<span>{pfSameOpenTop}</span>',
                      ifMistake: {
                        sign: 'El − va con todo el numerador: cambia el signo de sus dos términos.',
                        number: 'Copia los números: aquí no se multiplica.',
                        incomplete:
                          'Van cuatro términos: dos de cada numerador, sin juntar.',
                        form: 'Falta algo: después de + o − va un término.',
                      },
                    },
                    {
                      step: 'conclusion',
                      question:
                        '<span>Reduce el numerador. El {pfSameCommon} se queda abajo.</span>',
                      label: 'Numerador',
                      solution: 'Queda {pfSameRight}.',
                      ifMistake: {
                        sign: 'Cada término se junta con su signo: el de la izquierda.',
                        number: 'Suma o resta los números de la misma letra.',
                        letter:
                          'Solo se juntan los de la misma letra: quedan dos términos.',
                        unfinished: 'Todavía hay semejantes: júntalos.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt: 'Mismo denominador: se resta solo arriba.',
                ifRight: 'El resultado es {pfSameRight}.',
                solution: 'El resultado es {pfSameRight}.',
              },
              {
                guided: {
                  fraction: 'review',
                  steps: [
                    {
                      step: 'conclusion',
                      question: 'Escribe el resultado.',
                      label: 'Respuesta',
                      solution: 'La respuesta es {pfReviewRight}.',
                      ifMistake: {
                        sign: 'Revisa el segundo paréntesis: su número es negativo.',
                        number:
                          'Multiplica los dos paréntesis y junta los de la misma letra.',
                        letter:
                          'Solo se juntan los de la misma letra: quedan dos términos.',
                        unfinished: 'Todavía hay semejantes: júntalos.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt: 'Repaso: calcula.',
                ifRight: 'El resultado es {pfReviewRight}.',
                solution: 'El resultado es {pfReviewRight}.',
              },
            ],
          },
          {
            type: 'substitute',
            part: 2,
            cases: [
              {
                read: true,
                prompt: 'Un paso a la vez: primero el m.c.m.',
                solved: {
                  name: 'worked-steps',
                  isFocus: true,
                  isPaged: true,
                  steps: [
                    {
                      expression: '{pfExMarkBottoms}',
                      title: 'Busca el m.c.m. de {pfExBottom1} y {pfExBottom2}',
                      done: 'm.c.m.\u00a0=\u00a0{pfExCommon}',
                      lines: ['{pfExList1}', '{pfExList2}'],
                      note: '<span>El primer número que está en las dos listas es {pfExCommon}. Ese es el m.c.m.</span>',
                    },
                    {
                      expression: '{pfExMark1}',
                      title: 'La primera fracción',
                      done: '1.ª\u00a0fracción\u00a0×\u00a0{pfExTimes1}',
                      badge: '{pfExDivide1}',
                      lines: ['{pfExWider1}'],
                      note: '<span>El {pfExTimes1} multiplica a todo el numerador. Abajo queda {pfExCommon}.</span>',
                    },
                    {
                      expression: '{pfExMark2}',
                      title: 'La segunda fracción',
                      done: '2.ª\u00a0fracción\u00a0×\u00a0{pfExTimes2}',
                      badge: '{pfExDivide2}',
                      lines: ['{pfExWider2}'],
                      note: '<span>El {pfExTimes2} multiplica a todo el numerador. Abajo queda {pfExCommon}.</span>',
                    },
                    {
                      expression: '{pfExWide}',
                      title: 'Junta en una sola fracción',
                      done: 'Una sola línea',
                      lines: ['{pfExOne}'],
                      note: '<span>Las dos tienen {pfExCommon} abajo: va una sola línea y el {pfExCommon} no cambia.</span>',
                    },
                    {
                      expression: '{pfExOne}',
                      title: 'Quita los paréntesis',
                      done: 'Sin paréntesis',
                      lines: [
                        '<span class="worked-steps__calc"><span>{pfExProduct1}</span><span>{pfExProduct2}</span></span>',
                        '{pfExOpen}',
                      ],
                      note: '<span>El − va con el {pfExTimes2}: se multiplica por {pfExFactor2}.</span>',
                    },
                    {
                      expression: '{pfExOpen}',
                      title: 'Reduce el numerador',
                      lines: [
                        'Con\u00a0<i>{pfExTopLetterA}</i>:\u00a0{pfExTopOneA}\u00a0{pfExTopTwoA}\u00a0=\u00a0{pfExTopResultA}',
                        'Con\u00a0<i>{pfExTopLetterB}</i>:\u00a0+\u00a0{pfExTopOneB}\u00a0{pfExTopTwoB}\u00a0=\u00a0{pfExTopResultB}',
                      ],
                      note: '<span>El {pfExCommon} se queda abajo: no se tacha ni se quita.</span>',
                      result: 'Resultado:\u00a0{pfExRight}',
                    },
                  ],
                },
                solution: 'La respuesta es {pfExRight}.',
              },
              {
                guided: {
                  fraction: 'plus',
                  steps: [
                    {
                      step: 'common',
                      question:
                        '<span>{pfPlusLists}<br>¿Qué número está en las dos listas? Escribe el más pequeño.</span>',
                      label: 'Denominador',
                      solution: '<span>El m.c.m. es {pfPlusCommon}.</span>',
                      ifMistake: {
                        added: 'Los denominadores no se suman: busca el m.c.m.',
                        number:
                          'Toma el número que está en las dos listas, el más pequeño.',
                        letter: 'Aquí va solo un número, sin letra.',
                        sign: 'El denominador es positivo.',
                        form: 'Escribe solo un número.',
                      },
                    },
                    {
                      step: 'first',
                      question:
                        '<span>{pfPlusFraction1}: {pfPlusDivide1}. Multiplica por {pfPlusTimes1} todo el numerador.</span>',
                      label: 'Primer numerador',
                      solution: '<span>Primero:\u00a0{pfPlusFirstTop}</span>',
                      ifMistake: {
                        sign: 'Revisa el signo de cada término.',
                        number:
                          '<span>El {pfPlusTimes1} multiplica a los dos términos.</span>',
                        letter: 'La letra no cambia: copia la del término.',
                        unfinished:
                          'Escribe los dos términos, uno de cada letra.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                    {
                      step: 'second',
                      question:
                        '<span>{pfPlusFraction2}: {pfPlusDivide2}. Multiplica por {pfPlusTimes2} todo el numerador.</span>',
                      label: 'Segundo numerador',
                      solution: '<span>Segundo:\u00a0{pfPlusSecondTop}</span>',
                      ifMistake: {
                        sign: 'Revisa el signo de cada término.',
                        number:
                          '<span>El {pfPlusTimes2} multiplica a los dos términos.</span>',
                        letter: 'La letra no cambia: copia la del término.',
                        unfinished:
                          'Escribe los dos términos, uno de cada letra.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                    {
                      step: 'conclusion',
                      question:
                        '<span>Junta los semejantes. El {pfPlusCommon} se queda abajo.</span>',
                      label: 'Numerador',
                      solution: 'Queda {pfPlusRight}.',
                      ifMistake: {
                        sign: 'Cada término se junta con su signo: el de la izquierda.',
                        number: 'Suma o resta los números de la misma letra.',
                        letter:
                          'Solo se juntan los de la misma letra: quedan dos términos.',
                        unfinished: 'Todavía hay semejantes: júntalos.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt:
                  'Primero el mismo denominador; después, un numerador a la vez.',
                ifRight: 'El resultado es {pfPlusRight}.',
                solution: 'El resultado es {pfPlusRight}.',
              },
              {
                guided: {
                  fraction: 'minus',
                  steps: [
                    {
                      step: 'common',
                      question:
                        '<span>{pfMinusLists}<br>¿Qué número está en las dos listas? Escribe el más pequeño.</span>',
                      label: 'Denominador',
                      solution: '<span>El m.c.m. es {pfMinusCommon}.</span>',
                      ifMistake: {
                        added: 'Los denominadores no se suman: busca el m.c.m.',
                        number:
                          'Toma el número que está en las dos listas, el más pequeño.',
                        letter: 'Aquí va solo un número, sin letra.',
                        sign: 'El denominador es positivo.',
                        form: 'Escribe solo un número.',
                      },
                    },
                    {
                      step: 'first',
                      question:
                        '<span>{pfMinusFraction1}: {pfMinusDivide1}. Multiplica por {pfMinusTimes1} todo el numerador.</span>',
                      label: 'Primer numerador',
                      solution: '<span>Primero:\u00a0{pfMinusFirstTop}</span>',
                      ifMistake: {
                        sign: 'Revisa el signo de cada término.',
                        number:
                          '<span>El {pfMinusTimes1} multiplica a los dos términos.</span>',
                        letter: 'La letra no cambia: copia la del término.',
                        unfinished:
                          'Escribe los dos términos, uno de cada letra.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                    {
                      step: 'second',
                      question:
                        '<span>{pfMinusFraction2}: {pfMinusDivide2}. El − va con el {pfMinusTimes2}: multiplica por {pfMinusFactor2}.</span>',
                      label: 'Segundo numerador',
                      solution: '<span>Segundo:\u00a0{pfMinusSecondTop}</span>',
                      ifMistake: {
                        sign: 'El menos va con su número: menos por menos da más.',
                        number:
                          '<span>{pfMinusFactor2} multiplica a los dos términos.</span>',
                        letter: 'La letra no cambia: copia la del término.',
                        unfinished:
                          'Escribe los dos términos, uno de cada letra.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                    {
                      step: 'conclusion',
                      question:
                        '<span>Junta los semejantes. El {pfMinusCommon} se queda abajo.</span>',
                      label: 'Numerador',
                      solution: 'Queda {pfMinusRight}.',
                      ifMistake: {
                        sign: 'Cada término se junta con su signo: el de la izquierda.',
                        number: 'Suma o resta los números de la misma letra.',
                        letter:
                          'Solo se juntan los de la misma letra: quedan dos términos.',
                        unfinished: 'Todavía hay semejantes: júntalos.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt:
                  '<span>El − va con el {pfMinusTimes2}: se multiplica por {pfMinusFactor2}.</span>',
                ifRight: 'El resultado es {pfMinusRight}.',
                solution: 'El resultado es {pfMinusRight}.',
              },
              {
                guided: {
                  fraction: 'less',
                  steps: [
                    {
                      step: 'common',
                      question: 'Escribe el denominador común.',
                      label: 'Denominador',
                      solution: '<span>El m.c.m. es {pfLessCommon}.</span>',
                      ifMistake: {
                        added: 'Los denominadores no se suman: busca el m.c.m.',
                        number:
                          '<span>{pfLessLists}<br>Toma el número que está en las dos listas, el más pequeño.</span>',
                        letter: 'Aquí va solo un número, sin letra.',
                        sign: 'El denominador es positivo.',
                        form: 'Escribe solo un número.',
                      },
                    },
                    {
                      step: 'remove',
                      question:
                        'Escribe el numerador de la fracción sin paréntesis.',
                      label: 'Sin paréntesis',
                      solution: '<span>{pfLessOpenTop}</span>',
                      ifMistake: {
                        sign: '<span>El − va con su número: multiplica por {pfLessFactor2}.</span>',
                        number:
                          'Cada número multiplica a todo su numerador: arriba y abajo por el mismo.',
                        incomplete:
                          'Van cuatro términos: dos de cada numerador, sin juntar.',
                        form: 'Falta algo: después de + o − va un término.',
                      },
                    },
                    {
                      step: 'conclusion',
                      question:
                        '<span>Junta los semejantes. El {pfLessCommon} se queda abajo.</span>',
                      label: 'Numerador',
                      solution: 'Queda {pfLessRight}.',
                      ifMistake: {
                        sign: 'Cada término se junta con su signo: el de la izquierda.',
                        number: 'Suma o resta los números de la misma letra.',
                        letter:
                          'Solo se juntan los de la misma letra: quedan dos términos.',
                        unfinished: 'Todavía hay semejantes: júntalos.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt: 'Denominador, numerador sin paréntesis y reducir.',
                ifRight: 'El resultado es {pfLessRight}.',
                solution: 'El resultado es {pfLessRight}.',
              },
              {
                guided: {
                  fraction: 'alone',
                  steps: [
                    {
                      step: 'whole',
                      question:
                        'Escribe el numerador arriba. Toca «Abajo ↓» y escribe el denominador.',
                      label: 'Respuesta',
                      solution: 'La respuesta es {pfAloneRight}.',
                      ifMistake: {
                        noBottom:
                          'Falta el denominador: toca «Abajo ↓» y escríbelo.',
                        added:
                          'El numerador está bien. Los denominadores no se suman: busca el m.c.m.',
                        bottom:
                          '<span>El numerador está bien. Revisa el denominador: es el m.c.m. de {pfAloneBottom1} y {pfAloneBottom2}.</span>',
                        sign: 'Revisa el numerador: el − cambia el signo de los dos términos del segundo.',
                        number:
                          'Revisa el numerador: multiplica cada numerador completo y junta los de la misma letra.',
                        letter:
                          'Revisa el numerador: solo se juntan los de la misma letra.',
                        unfinished:
                          'Revisa el numerador: todavía hay semejantes.',
                        form: 'Falta algo: después de + o − va un término.',
                        one: '<span>El 1 no se escribe: 1<i>b</i> es <i>b</i>.</span>',
                      },
                    },
                  ],
                },
                prompt: 'Resuélvelo en tu cuaderno y escribe la respuesta.',
                ifRight: 'El resultado es {pfAloneRight}.',
                solution: 'El resultado es {pfAloneRight}.',
              },
            ],
          },
        ],
      },
    ],
  },
];
