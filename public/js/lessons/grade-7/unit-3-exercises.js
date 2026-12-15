// Unit 3, review of the unit: two classes that are only an exam on the phone
// (ADR 0128, ADR 0129, ADR 0148). No notebook work. The numbers and the
// options come from progress/js/review-exam.js; here are the texts.

export const CLASSES = [
  {
    id: 'g7-c068',
    number: 1,
    shortName: 'Repaso de ecuaciones',
    objective: 'Confirmar lo aprendido sobre ecuaciones de primer grado.',
    bookPage: 83,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'checkSolution',
            classId: 'g7-c052',
            name: 'Ecuación de primer grado',
            prompt: 'Queremos una ecuación cuya solución sea x = {k}.',
            ask: '¿Cuál de estas ecuaciones la tiene?',
            ifRight:
              'Cambia x por {k} y calcula: los dos lados deben dar lo mismo.',
            ifWrong:
              'Cambia x por {k} y calcula: los dos lados deben dar lo mismo.',
          },
          {
            topic: 'moveNumber',
            classId: 'g7-c055',
            name: 'Propiedades de la igualdad',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Se resta el mismo número a los dos lados: así x queda sola.',
            ifWrong:
              'Se resta el mismo número a los dos lados: así x queda sola.',
          },
          {
            topic: 'negativeFactor',
            classId: 'g7-c056',
            name: 'Propiedades 3 y 4',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Se divide entre el número que acompaña a x, con su signo: positivo entre negativo da negativo.',
            ifWrong:
              'Se divide entre el número que acompaña a x, con su signo: positivo entre negativo da negativo.',
          },
          {
            topic: 'twoSteps',
            classId: 'g7-c057',
            name: 'Propiedades de la igualdad',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Primero se resta el número suelto a los dos lados; después se divide entre el que acompaña a x, con su signo.',
            ifWrong:
              'Primero se resta el número suelto a los dos lados; después se divide entre el que acompaña a x, con su signo.',
          },
          {
            topic: 'moveTerms',
            classId: 'g7-c058',
            name: 'Transponer términos',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Cada término que cruza el signo igual cambia de signo. Luego se juntan y se divide.',
            ifWrong:
              'Cada término que cruza el signo igual cambia de signo. Luego se juntan y se divide.',
          },
        ],
      },
    },
  },
  {
    id: 'g7-c069',
    number: 2,
    shortName: 'Repaso de problemas',
    objective: 'Confirmar lo aprendido sobre ecuaciones de primer grado.',
    bookPage: 83,
    exercises: [],
    introPractice: {
      number: 0,
      practiceTemplate: {
        type: 'exam',
        cases: [
          {
            topic: 'brackets',
            classId: 'g7-c060',
            name: 'Ecuaciones con paréntesis',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Primero el número de afuera multiplica a los dos términos del paréntesis.',
            ifWrong:
              'Primero el número de afuera multiplica a los dos términos del paréntesis.',
          },
          {
            topic: 'decimals',
            classId: 'g7-c061',
            name: 'Ecuaciones con decimales',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Se multiplican por 10 todos los términos, de los dos lados. Al final se divide entre el número que acompaña a x.',
            ifWrong:
              'Se multiplican por 10 todos los términos, de los dos lados. Al final se divide entre el número que acompaña a x.',
          },
          {
            topic: 'sameBottom',
            classId: 'g7-c062',
            name: 'Ecuaciones con fracciones',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Las fracciones con el mismo número abajo se juntan. Dividir entre una fracción es multiplicar por su recíproco.',
            ifWrong:
              'Las fracciones con el mismo número abajo se juntan. Dividir entre una fracción es multiplicar por su recíproco.',
          },
          {
            topic: 'fractionBars',
            classId: 'g7-c063',
            name: 'Ecuaciones fraccionarias',
            prompt: 'Resuelve: {expression}',
            ask: '¿Cuánto vale x?',
            ifRight:
              'Se multiplica por el m.c.m. La raya agrupa lo de arriba, como un paréntesis: el número multiplica a los dos términos.',
            ifWrong:
              'Se multiplica por el m.c.m. La raya agrupa lo de arriba, como un paréntesis: el número multiplica a los dos términos.',
          },
          {
            topic: 'shirts',
            classId: 'g7-c064',
            name: 'Problemas de dinero',
            prompt:
              'Ana compró {shirts} camisas iguales y {pants} pantalones de {price} lempiras cada uno. En total pagó {total} lempiras.',
            ask: '¿Cuánto cuesta una camisa?',
            ifRight:
              'Si una camisa cuesta x: {shirts}x + los pantalones = {total}. Se resta lo de los pantalones y se divide entre las camisas.',
            ifWrong:
              'Si una camisa cuesta x: {shirts}x + los pantalones = {total}. Se resta lo de los pantalones y se divide entre las camisas.',
          },
          {
            topic: 'ages',
            classId: 'g7-c065',
            name: 'Problemas de reparto',
            prompt:
              'La suma de las edades de Carlos y Alicia es {sum} años. Alicia tiene {less} años menos que Carlos.',
            ask: '¿Cuántos años tiene Carlos?',
            ifRight:
              'Si Carlos tiene x años, Alicia tiene x − {less}. La suma es x + (x − {less}) = {sum}.',
            ifWrong:
              'Si Carlos tiene x años, Alicia tiene x − {less}. La suma es x + (x − {less}) = {sum}.',
          },
          {
            topic: 'catchUp',
            classId: 'g7-c066',
            name: 'Distancia y tiempo',
            prompt:
              'Gloria sale {head} minutos antes que su hermano Luis. Gloria camina {slow} m por minuto y Luis {fast} m por minuto.',
            ask: '¿Cuántos minutos después de la salida de Luis la alcanza?',
            ifRight:
              'Los dos recorren la misma distancia: {fast}x = {slow}({head} + x), con x los minutos que camina Luis.',
            ifWrong:
              'Los dos recorren la misma distancia: {fast}x = {slow}({head} + x), con x los minutos que camina Luis.',
          },
          {
            topic: 'rectangle',
            classId: 'g7-c067',
            name: 'Problemas de dinero (2)',
            prompt:
              'El largo de un rectángulo mide {times} veces el ancho. Su perímetro es {perimeter} cm.',
            ask: '¿Cuánto mide el ancho?',
            ifRight:
              'Si el ancho es x, el largo es {times}x. El perímetro suma los cuatro lados: 2(x + {times}x) = {perimeter}.',
            ifWrong:
              'Si el ancho es x, el largo es {times}x. El perímetro suma los cuatro lados: 2(x + {times}x) = {perimeter}.',
          },
        ],
      },
    },
  },
];
