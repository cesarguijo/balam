// Unit 2, Lesson 1: variables and expressions. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c030',
    number: 1,
    shortName: 'Variables',
    objective: 'Definir el concepto de variable y expresión algebraica.',
    bookPage: 40,
    exercises: [
      // Figure in the book: Table: number of tables 1 to 6 and people seated (4 × 1 + 2 = 6, 4 × 2 + 2 = 10, 4 × 3 + 2 = 14).
      {
        number: 1,
        page: 40,
        prompt:
          'Complete la tabla y responda ¿Cuántas personas se pueden sentar en 4, 5 y 6 mesas? Con 1 mesa: 4 × 1 + 2 = 6 personas; con 2 mesas: 4 × 2 + 2 = 10 personas; con 3 mesas: 4 × 3 + 2 = 14 personas.',
        items: [],
        // A model to copy the form, with a number that is not in the task
        // The table to copy into the notebook: the first three rows are the
        // book's example, the last three are the task
        notebookExample: {
          table: {
            headers: ['Nº de mesas', 'PO', 'Respuesta'],
            rows: [
              ['1', '4 × 1 + 2', '6 personas'],
              ['2', '4 × 2 + 2', '10 personas'],
              ['3', '4 × 3 + 2', '14 personas'],
              ['4', 'Llénalo tú', 'Llénalo tú'],
              ['5', 'Llénalo tú', 'Llénalo tú'],
              ['6', 'Llénalo tú', 'Llénalo tú'],
            ],
          },
        },
        practiceTemplate: {
          type: 'seats',
          cases: [
            {
              tables: 1,
              draw: true,
              prompt:
                'En los dos extremos de la mesa se sientan 2 personas (en verde). A cada lado se sientan 4 (en negro).<br>{expression}',
              ask: '¿Cuántas personas se sientan en 1 mesa?',
              ifRight:
                '¡Correcto! 4 a los lados y 2 en las puntas: {seats} personas.',
              solution:
                '4 a los lados y 2 en las puntas: {expression} = {seats}.',
            },
            {
              tables: 2,
              draw: true,
              prompt:
                'Se une otra mesa. Las personas de las puntas se mueven a la nueva punta.',
              ask: '¿Cuántas personas se sientan en 2 mesas?',
              hint: '¿Cuántas personas hay en las puntas?',
              ifRight:
                '¡Correcto! Cada mesa nueva trae 4 personas. Las puntas siguen siendo 2: {expression} = {seats}.',
              solution:
                'Cada mesa trae 4 personas y las puntas siguen siendo 2: {expression} = {seats}.',
            },
            {
              tables: 2,
              draw: true,
              prompt:
                'Una mesa sienta 6 personas. Se une otra mesa.<br>¿Se sientan 12 en 2 mesas?',
              ask: '¿Cuántas personas se sientan en 2 mesas?',
              hint: 'Las 2 personas de las puntas no se duplican: se mueven.',
              ifRight:
                '¡Correcto! No son 12: las puntas siguen siendo 2. {expression} = {seats}.',
              solution:
                'Las puntas no se duplican. Cada mesa trae 4 y las puntas son 2: {expression} = {seats}.',
            },
            {
              tables: 3,
              draw: true,
              prompt: 'Se une una tercera mesa.',
              ask: '¿Cuántas personas se sientan en 3 mesas?',
              hint: '4 por cada mesa, y las 2 de las puntas.',
              ifRight: '¡Correcto! {expression} = {seats} personas.',
              solution:
                '4 por cada una de las 3 mesas, y 2 en las puntas: {expression} = {seats}.',
            },
            {
              tables: 'first',
              prompt: 'Ahora sin dibujo.',
              ask: '¿Cuántas personas se sientan en {tables} mesas?',
              hint: '4 por cada mesa, y las 2 de las puntas.',
              ifRight: '¡Correcto! {expression} = {seats} personas.',
              solution:
                '4 por cada una de las {tables} mesas, y 2 en las puntas: {expression} = {seats}.',
            },
            {
              tables: 'second',
              prompt: 'Ahora sin ayuda.',
              ask: '¿Cuántas personas se sientan en {tables} mesas?',
              ifRight:
                '¡Correcto! {expression} = {seats} personas.<br>Lo que cambia es el número de mesas. Se puede escribir con una letra: 4 × <var>a</var> + 2.',
              solution:
                '4 por cada una de las {tables} mesas, y 2 en las puntas: {expression} = {seats}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c031',
    number: 2,
    shortName: 'Problemas con variables',
    objective:
      'Expresar con variables problemas verbales sobre situaciones de la vida real.',
    bookPage: 41,
    exercises: [
      {
        number: 2,
        page: 41,
        prompt:
          '¿Cuál es el precio de <var>y</var> camisetas si cada una cuesta 90 lempiras?',
        items: [],
        notebookExample: [
          'Precio de 1 cuaderno: 20 × 1',
          'Precio de 2 cuadernos: 20 × 2',
          'Precio de <var>n</var> cuadernos: 20 × <var>n</var>',
        ],
        practiceTemplate: {
          type: 'expression',
          cases: [
            {
              price: 'first',
              letter: 'first',
              table: { headers: ['Cuadernos', 'Precio en lempiras'] },
              prompt:
                'Cada cuaderno cuesta {price} lempiras. Con la tabla se ve cómo cambia el precio.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> cuadernos?',
              ifRight:
                '¡Correcto! Cada cuaderno cuesta {price}, así que se multiplica {price} por la cantidad: {expression}.',
              solution:
                'Cada cuaderno cuesta {price}, así que se multiplica {price} por la cantidad: {expression}.',
            },
            {
              price: 'second',
              amount: 2,
              prompt:
                'Una camiseta cuesta {price} lempiras: {price} × 1.<br>¿Y si se compran 2?',
              ask: '¿Qué operación da el precio de 2 camisetas?',
              hint: 'Cada camiseta cuesta {price}. ¿Cuántas camisetas hay?',
              ifRight:
                '¡Correcto! {price} por cada una de las 2 camisetas: {expression}.',
              solution:
                '{price} por cada una de las 2 camisetas: {expression}.',
            },
            {
              price: 'second',
              amount: 3,
              sameAsBefore: true,
              prompt:
                'Cada camiseta cuesta {price} lempiras: {price} × 1.<br>Ahora se compran 3.',
              ask: '¿Qué operación da el precio de 3 camisetas?',
              hint: 'Cada camiseta cuesta {price}. ¿Cuántas camisetas hay?',
              ifRight:
                '¡Correcto! {price} por cada una de las 3 camisetas: {expression}.',
              solution:
                '{price} por cada una de las 3 camisetas: {expression}.',
            },
            {
              price: 'second',
              letter: 'second',
              sameAsBefore: true,
              prompt:
                'Cada camiseta cuesta {price} lempiras, pero no sabemos cuántas se compran. La cajita guarda el lugar de ese número.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> camisetas?',
              hint: 'La cajita ocupa el lugar del número de camisetas.',
              ifRight:
                '¡Correcto! {expression}.<br>La <var>{letter}</var> en la cajita es una letra que guarda un número que no sabemos. Se llama variable.',
              solution:
                'La cajita ocupa el lugar del número de camisetas: {expression}.',
            },
            {
              price: 'third',
              letter: 'third',
              prompt: 'Otro problema: cada libro cuesta {price} lempiras.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> libros?',
              hint: 'El precio de uno, multiplicado por la cantidad.',
              ifRight: '¡Correcto! {price} por cada libro: {expression}.',
              solution: '{price} por cada libro: {expression}.',
            },
            {
              price: 'fourth',
              letter: 'fourth',
              prompt: 'Ahora sin ayuda. Cada lápiz cuesta {price} lempiras.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> lápices?',
              ifRight: '¡Correcto! {price} por cada lápiz: {expression}.',
              solution: '{price} por cada lápiz: {expression}.',
            },
          ],
        },
      },
      {
        number: 3,
        page: 41,
        prompt: 'Responda.',
        items: [
          '¿Cuál es el precio total de <var>c</var> cuadernos si cuestan 80 lempiras cada uno y <var>d</var> bolígrafos que cuestan 20 lempiras cada uno?',
          '¿Cuál es el precio total de <var>y</var> camisas si cuestan 150 lempiras cada una y <var>z</var> camisetas que cuestan 60 lempiras cada una?',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Precio de <var>a</var> cuadernos: 20 × <var>a</var>',
          'Precio de <var>b</var> lápices: 10 × <var>b</var>',
          'Precio total: 20 × <var>a</var> + 10 × <var>b</var>',
        ],
        practiceTemplate: {
          type: 'total',
          cases: [
            {
              items: [
                { price: 'first', letter: 'first' },
                { price: 'second', letter: 'second' },
              ],
              find: 'first',
              prompt:
                'En la papelería, cada cuaderno cuesta {price} lempiras y cada bolígrafo {price2}. Primero, solo los cuadernos.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> cuadernos?',
              hint: 'El precio de uno, multiplicado por la cantidad.',
              ifRight: '¡Correcto! {price} por cada cuaderno: {expression}.',
              solution: '{price} por cada cuaderno: {expression}.',
            },
            {
              items: [
                { price: 'first', letter: 'first' },
                { price: 'second', letter: 'second' },
              ],
              find: 'second',
              sameAsBefore: true,
              prompt:
                'Cada cuaderno cuesta {price} lempiras y cada bolígrafo {price2}. Calcule solo los bolígrafos.',
              ask: '¿Qué operación da el precio de <var>{letter2}</var> bolígrafos?',
              hint: 'El precio de uno, multiplicado por la cantidad.',
              ifRight: '¡Correcto! {price2} por cada bolígrafo: {expression}.',
              solution: '{price2} por cada bolígrafo: {expression}.',
            },
            {
              items: [
                { price: 'first', letter: 'first' },
                { price: 'second', letter: 'second' },
              ],
              find: 'total',
              sameAsBefore: true,
              prompt:
                'Se compran <var>{letter}</var> cuadernos y <var>{letter2}</var> bolígrafos.<br>Cuadernos: {part1}<br>Bolígrafos: {part2}',
              ask: '¿Qué operación da el precio total?',
              hint: 'El total junta el precio de los cuadernos y el de los bolígrafos.',
              ifRight:
                '¡Correcto! Se suman los dos precios: {expression}.<br>Una operación con números y letras se llama expresión algebraica.',
              solution: 'Se suman los dos precios: {expression}.',
            },
            {
              items: [
                { price: 'third', letter: 'third' },
                { price: 'fourth', letter: 'fourth' },
              ],
              find: 'total',
              prompt:
                'Cada camisa cuesta {price} lempiras y cada camiseta {price2}. Se compran <var>{letter}</var> camisas y <var>{letter2}</var> camisetas.',
              ask: '¿Qué operación da el precio total?',
              hint: 'Primero el precio de las camisas y el de las camisetas.',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'Camisas: {part1}. Camisetas: {part2}. Se suman: {expression}.',
            },
            {
              items: [
                { price: 'second', letter: 'fourth' },
                { price: 'first', letter: 'third' },
              ],
              find: 'total',
              prompt:
                'Ahora sin ayuda. Cada libro cuesta {price} lempiras y cada lápiz {price2}. Se compran <var>{letter}</var> libros y <var>{letter2}</var> lápices.',
              ask: '¿Qué operación da el precio total?',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'Libros: {part1}. Lápices: {part2}. Se suman: {expression}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c032',
    number: 3,
    shortName: 'Expresión algebraica',
    objective: 'Identificar una expresión algebraica y una variable.',
    bookPage: 42,
    exercises: [
      {
        number: 4,
        page: 42,
        prompt: 'Responda.',
        items: [
          'Si expresamos la edad de Donaldo con la letra b, ¿cuál será la edad de Donaldo dentro de 6 años?',
          'Si la edad de Gustavo la representamos con la letra c, ¿cuál era su edad hace 10 años?',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Edad de Ana hoy: <var>a</var>',
          'Dentro de 3 años: <var>a</var> + 3',
        ],
        practiceTemplate: {
          type: 'age',
          cases: [
            {
              kind: 'later',
              letter: 'first',
              years: 4,
              prompt:
                'Ana tiene 12 años. Dentro de 3 años tendrá 12 + 3.<br>Luis tiene <var>{letter}</var> años.',
              ask: '¿Qué operación da su edad dentro de {years} años?',
              hint: 'Dentro de años es mayor: se suman los años.',
              ifRight:
                '¡Correcto! Dentro de {years} años se suman {years} años: {expression}.',
              solution:
                'Dentro de {years} años se suman {years} años: {expression}.',
            },
            {
              kind: 'ago',
              letter: 'second',
              years: 5,
              prompt:
                'Ana tiene 12 años. Hace 2 años tenía 12 − 2.<br>Rosa tiene <var>{letter}</var> años.',
              ask: '¿Qué operación da su edad hace {years} años?',
              hint: 'Hace años era más joven: se restan los años.',
              ifRight:
                '¡Correcto! Hace {years} años se restan {years} años: {expression}.',
              solution:
                'Hace {years} años se restan {years} años: {expression}.',
            },
            {
              kind: 'later',
              letter: 'third',
              years: 8,
              prompt: 'Ahora sin ayuda. Marta tiene <var>{letter}</var> años.',
              ask: '¿Qué operación da su edad dentro de {years} años?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'Dentro de {years} años se suman: {expression}.',
            },
            {
              kind: 'price',
              price: 'first',
              letter: 'fourth',
              prompt: 'Cada helado cuesta {price} lempiras.',
              ask: '¿Qué operación da el precio de <var>{letter}</var> helados?',
              hint: 'Aquí no hay años: el precio de uno se multiplica por la cantidad.',
              ifRight: '¡Correcto! {price} por cada helado: {expression}.',
              solution: '{price} por cada helado: {expression}.',
            },
            {
              kind: 'ago',
              letter: 'second',
              years: 10,
              prompt: 'Sin ayuda. Pedro tiene <var>{letter}</var> años.',
              ask: '¿Qué operación da su edad hace {years} años?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'Hace {years} años se restan: {expression}.',
            },
          ],
        },
      },
      {
        number: 5,
        page: 42,
        prompt:
          'Complete la tabla. Identifique la variable en cada expresión algebraica.',
        items: [
          '2 + c + 7',
          '5 × d - 3',
          '3 - z + 5',
          '4 × e - <math><mfrac><mn>3</mn><mn>4</mn></mfrac></math>',
          '3 + 6 × a',
        ],
        // A model to copy the form, with an expression that is not in the task
        notebookExample: ['9 − <var>h</var> × 2', 'Variable: <var>h</var>'],
        practiceTemplate: {
          type: 'variable',
          cases: [
            {
              letter: 'first',
              others: ['7', '2'],
              prompt:
                'En 3 × <var>k</var> + 1, la variable es <var>k</var>: la letra, que guarda un número que no conocemos. El 3 y el 1 no cambian.<br><b>7 + <var>{letter}</var> + 2</b>',
              ask: '¿Cuál es la variable?',
              hint: 'La variable es la letra. Los números no cambian.',
              ifRight:
                '¡Correcto! <var>{letter}</var> es la letra: la variable.',
              solution:
                'La variable es <var>{letter}</var>, la letra. El 7 y el 2 son números.',
            },
            {
              letter: 'second',
              others: ['×', '4'],
              prompt:
                'El signo × se parece a la letra x, pero es una multiplicación.<br><b>4 × <var>{letter}</var> − 1</b>',
              ask: '¿Cuál es la variable?',
              hint: 'El signo × es una multiplicación, no una letra.',
              ifRight:
                '¡Correcto! El signo × no es una letra: la variable es <var>{letter}</var>.',
              solution:
                'La variable es <var>{letter}</var>. El signo × es una multiplicación.',
            },
            {
              letter: 'third',
              others: ['<math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>', '2'],
              prompt:
                'Una fracción también es un número: no cambia.<br><b>2 × <var>{letter}</var> − <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math></b>',
              ask: '¿Cuál es la variable?',
              hint: 'Una fracción es un número, no una letra.',
              ifRight:
                '¡Correcto! La fracción es un número: la variable es <var>{letter}</var>.',
              solution:
                'La variable es <var>{letter}</var>. La fracción y el 2 son números.',
            },
            {
              letter: 'fourth',
              others: ['8', '×'],
              prompt: 'Ahora sin ayuda.<br><b>5 + 8 × <var>{letter}</var></b>',
              ask: '¿Cuál es la variable?',
              ifRight: '¡Correcto! La variable es <var>{letter}</var>.',
              solution: 'La variable es <var>{letter}</var>, la letra.',
            },
            {
              letter: 'second',
              others: ['×', '9'],
              prompt: 'Sin ayuda.<br><b><var>{letter}</var> × 6 − 9</b>',
              ask: '¿Cuál es la variable?',
              ifRight: '¡Correcto! La variable es <var>{letter}</var>.',
              solution: 'La variable es <var>{letter}</var>, la letra.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c033',
    number: 4,
    shortName: 'Escribir productos',
    objective:
      'Aplicar las reglas convencionales para la escritura de multiplicación de expresiones algebraicas.',
    bookPage: 43,
    exercises: [
      {
        number: 6,
        page: 43,
        prompt: 'Escriba las siguientes expresiones omitiendo el signo ×.',
        items: ['d × c', 'd × 4', 'a × a × a', '3 × (b + c)'],
        // A model to copy the form, with numbers and letters that are not in the task
        notebookExample: ['m × 2 = 2m', 'n × n = n<sup>2</sup>'],
        practiceTemplate: {
          type: 'product',
          cases: [
            {
              kind: 'number',
              letter: 'first',
              number: 6,
              prompt:
                'Regla 1: el número va primero.<br>Ejemplo: <span class="practice__math">a × 5 = 5a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × {number}</span> sin el signo ×?',
              hint: 'Se escribe primero el número y después la letra.',
              ifRight:
                '¡Correcto! El número va primero: {expression}. Sigue siendo una multiplicación.',
              solution:
                'El número va antes de la letra: {expression}. Sigue siendo una multiplicación.',
            },
            {
              kind: 'alphabetical',
              letter: 'first',
              other: 'second',
              prompt:
                'Regla 2: las letras van en orden alfabético.<br>Ejemplo: <span class="practice__math">b × a = ab</span>',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × {other}</span> sin el signo ×?',
              hint: 'El orden no cambia el producto: se escribe primero la letra que va antes en el abecedario.',
              ifRight:
                '¡Correcto! {other} va antes que {letter} en el abecedario: {expression}.',
              solution:
                '{other} va antes que {letter} en el abecedario: {expression}.',
            },
            {
              kind: 'power',
              letter: 'third',
              times: 3,
              prompt:
                'Regla 3: la misma letra repetida se escribe como potencia.<br>Ejemplo: <span class="practice__math">a × a = a<sup>2</sup></span>',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × {letter} × {letter}</span> sin el signo ×?',
              hint: 'Si {letter} vale 2, el producto da 8. Pero {times}{letter} da 6: no es lo mismo.',
              ifRight:
                '¡Correcto! La letra se multiplica {times} veces por sí misma: {expression}.',
              solution:
                'La letra se multiplica {times} veces por sí misma: {expression}. No es {times}{letter}, que sería una suma repetida.',
            },
            {
              kind: 'parentheses',
              letter: 'second',
              other: 'fourth',
              number: 5,
              prompt:
                'Regla 4: el número fuera del paréntesis no lleva ×.<br>Ejemplo: <span class="practice__math">2 × (a + b) = 2(a + b)</span>',
              ask: '¿Cómo se escribe <span class="practice__math">{number} × ({letter} + {other})</span> sin el signo ×?',
              hint: 'El {number} multiplica toda la suma: el paréntesis se queda.',
              ifRight:
                '¡Correcto! El {number} multiplica toda la suma: {expression}.',
              solution:
                'El {number} multiplica toda la suma, por eso el paréntesis se queda: {expression}.',
            },
            {
              kind: 'number',
              letter: 'fourth',
              number: 7,
              prompt: 'Ahora sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × {number}</span> sin el signo ×?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'El número va primero: {expression}.',
            },
            {
              kind: 'power',
              letter: 'first',
              times: 2,
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × {letter}</span> sin el signo ×?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'La letra se repite {times} veces: {expression}.',
            },
          ],
        },
      },
      {
        number: 7,
        page: 43,
        prompt: 'Aplique la regla de la multiplicación.',
        items: ['1 × b', 'c × 1', '−1 × d', 'e × (−1)'],
        notebookExample: ['1 × m = m', '−1 × n = −n'],
        practiceTemplate: {
          type: 'product',
          cases: [
            {
              kind: 'one',
              letter: 'first',
              prompt:
                'Regla 5: el 1 no se escribe.<br>Ejemplo: <span class="practice__math">1 × a = a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">1 × {letter}</span> sin el signo ×?',
              hint: 'Si {letter} vale 5, entonces 1 × 5 = 5. El 1 no cambió nada.',
              ifRight: '¡Correcto! El 1 no cambia nada: {expression}.',
              solution:
                'El 1 no cambia nada. 1{letter} vale lo mismo, pero se escribe solo {expression}.',
            },
            {
              kind: 'one',
              letter: 'second',
              prompt: 'La regla 5 también sirve si el 1 va después.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × 1</span> sin el signo ×?',
              hint: 'Si {letter} vale 8, entonces 8 × 1 = 8.',
              ifRight: '¡Correcto! El 1 no se escribe: {expression}.',
              solution:
                'El número va primero (1{letter}) y después el 1 se borra: {expression}.',
            },
            {
              kind: 'minusOne',
              letter: 'third',
              prompt:
                'Regla 6: del −1 solo queda el signo.<br>Ejemplo: <span class="practice__math">−1 × a = −a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">−1 × {letter}</span> sin el signo ×?',
              hint: 'Si {letter} vale 3, entonces −1 × 3 = −3. Solo cambió el signo.',
              ifRight:
                '¡Correcto! {expression} se lee «el opuesto de {letter}».',
              solution:
                'Del −1 solo queda el signo: {expression}. No es una resta: se lee «el opuesto de {letter}».',
            },
            {
              kind: 'minusOne',
              letter: 'fourth',
              prompt:
                'Ahora son dos pasos: primero va el número y después se borra el 1.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × (−1)</span> sin el signo ×?',
              hint: 'El −1 va antes de la letra. Después, del −1 solo queda el signo.',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'Paso a paso: <span class="practice__math">{letter} × (−1) = −1{letter} = {expression}</span>',
            },
            {
              kind: 'one',
              letter: 'third',
              prompt: 'Ahora sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">1 × {letter}</span> sin el signo ×?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'El 1 no se escribe: {expression}.',
            },
            {
              kind: 'minusOne',
              letter: 'first',
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} × (−1)</span> sin el signo ×?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'Del −1 solo queda el signo: {expression}.',
            },
          ],
        },
      },
      {
        number: 8,
        page: 43,
        prompt: 'Escriba con el signo × las expresiones.',
        items: ['5m', 'b²', '2y²', '-c'],
        notebookExample: ['4n = 4 × n', '−p = −1 × p'],
        practiceTemplate: {
          type: 'product',
          cases: [
            {
              kind: 'number',
              letter: 'first',
              number: 7,
              prompt:
                'Ahora al revés: se vuelve a escribir el signo ×.<br>Ejemplo: <span class="practice__math">3a = 3 × a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">{number}{letter}</span> con el signo ×?',
              hint: 'Entre el número y la letra hay un × que no se ve.',
              ifRight:
                '¡Correcto! {expression}. También vale <span class="practice__math">{letter} × {number}</span>, porque el orden no importa.',
              solution:
                'Entre el número y la letra hay una multiplicación: {expression}.',
              expand: true,
            },
            {
              kind: 'power',
              letter: 'second',
              times: 2,
              prompt:
                'La potencia dice cuántas veces se repite la letra.<br>Ejemplo: <span class="practice__math">a<sup>3</sup> = a × a × a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">{letter}<sup>2</sup></span> con el signo ×?',
              hint: 'Si {letter} vale 3, entonces {letter}<sup>2</sup> = 9, pero 3 × 2 = 6.',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'El 2 dice que {letter} se multiplica dos veces: {expression}.',
              expand: true,
            },
            {
              kind: 'minusOne',
              letter: 'third',
              prompt:
                'El signo − solo es un −1 escondido.<br>Ejemplo: <span class="practice__math">−a = −1 × a</span>',
              ask: '¿Cómo se escribe <span class="practice__math">−{letter}</span> con el signo ×?',
              hint: 'Del −1 solo se ve el signo. Hay que volver a escribir el 1.',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'El −1 estaba escondido detrás del signo: {expression}.',
              expand: true,
            },
            {
              kind: 'numberPower',
              letter: 'fourth',
              number: 4,
              times: 2,
              mustBeRight: true,
              prompt:
                'Dos reglas juntas, un paso a la vez.<br>Primero se separa el número.',
              ask: '¿Cómo se escribe <span class="practice__math">{number}{letter}<sup>2</sup></span> con un signo × entre el número y la letra?',
              hint: 'El <sup>2</sup> solo toca a la {letter}, no al {number}.',
              ifRight: '¡Correcto! {expression}. Falta abrir la potencia.',
              solution: '{expression}',
              expand: true,
            },
            {
              kind: 'numberPower',
              letter: 'fourth',
              number: 4,
              times: 2,
              whole: true,
              prompt: 'Ahora el segundo paso: abrir la potencia.',
              ask: '¿Cómo se escribe <span class="practice__math">{number} × {letter}<sup>2</sup></span> solo con signos ×?',
              hint: '{letter}<sup>2</sup> es la {letter} dos veces. El {number} queda como está.',
              ifRight: '¡Correcto! {expression}.',
              solution:
                '<span class="practice__math">{number}{letter}<sup>2</sup> = {number} × {letter}<sup>2</sup> = {expression}</span>',
              expand: true,
            },
            {
              kind: 'minusOne',
              letter: 'first',
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">−{letter}</span> con el signo ×?',
              ifRight: '¡Correcto! {expression}.',
              solution: 'El signo es un −1 escondido: {expression}.',
              expand: true,
            },
            {
              kind: 'numberPower',
              letter: 'second',
              number: 6,
              times: 2,
              whole: true,
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">{number}{letter}<sup>2</sup></span> solo con signos ×?',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'El {number} va una vez y la {letter} dos veces: {expression}.',
              expand: true,
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c034',
    number: 5,
    shortName: 'División como fracción',
    objective:
      'Expresar la división de expresiones algebraicas como una fracción.',
    bookPage: 44,
    exercises: [
      {
        number: 9,
        page: 44,
        prompt: 'Escriba como fracción las siguientes expresiones algebraicas.',
        items: ['b ÷ 3', '3 ÷ b', 'x ÷ y', '(x + y) ÷ 4'],
        notebookExample: [
          '<span class="practice__math">a ÷ 2 = <math><mfrac><mrow><mi>a</mi></mrow><mrow><mn>2</mn></mrow></mfrac></math></span>',
          '<span class="practice__math">(a + b) ÷ 5 = <math><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mrow><mn>5</mn></mrow></mfrac></math></span>',
        ],
        practiceTemplate: {
          type: 'fraction-form',
          cases: [
            {
              kind: 'byNumber',
              letter: 'first',
              number: 5,
              prompt:
                'Una división se escribe como fracción: la raya reemplaza al ÷.<br>Ejemplo: <span class="practice__math">a ÷ 2 = <math><mfrac><mrow><mi>a</mi></mrow><mrow><mn>2</mn></mrow></mfrac></math></span>',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} ÷ {number}</span> como fracción?',
              hint: 'Arriba va lo que se divide. Abajo, entre cuánto se divide.',
              ifRight: '¡Correcto! {letter} se divide, por eso va arriba.',
              solution: 'Arriba va {letter}, que se divide. Abajo va {number}.',
            },
            {
              kind: 'intoNumber',
              letter: 'first',
              number: 5,
              prompt: 'Ahora al revés. En la división, el orden sí importa.',
              ask: '¿Cómo se escribe <span class="practice__math">{number} ÷ {letter}</span> como fracción?',
              hint: 'Aquí se divide el {number}. Piense: 6 ÷ 3 = 2, pero 3 ÷ 6 es solo la mitad.',
              ifRight: '¡Correcto! El {number} se divide, por eso va arriba.',
              solution: 'Se divide el {number}: va arriba. {letter} va abajo.',
            },
            {
              kind: 'letters',
              letter: 'third',
              other: 'fourth',
              prompt: 'Con dos letras se hace igual.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} ÷ {other}</span> como fracción?',
              hint: 'La primera letra es la que se divide.',
              ifRight: '¡Correcto! {letter} arriba y {other} abajo.',
              solution:
                '{letter} se divide entre {other}: {letter} va arriba y {other} abajo.',
            },
            {
              kind: 'sum',
              letter: 'fourth',
              other: 'second',
              number: 6,
              prompt:
                'La raya de la fracción también agrupa, como un paréntesis.<br>Ejemplo: <span class="practice__math">(a + b) ÷ 5 = <math><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mrow><mn>5</mn></mrow></mfrac></math></span>',
              ask: '¿Cómo se escribe <span class="practice__math">({letter} + {other}) ÷ {number}</span> como fracción?',
              hint: 'Todo el paréntesis se divide entre {number}, no solo {other}.',
              ifRight:
                '¡Correcto! Toda la suma va arriba, y ya no hace falta el paréntesis.',
              solution:
                'La suma completa va arriba de la raya y {number} abajo.',
            },
            {
              kind: 'oneOver',
              letter: 'first',
              number: 7,
              prompt:
                'Dividir entre un número es lo mismo que multiplicar por 1 sobre ese número.<br>Ejemplo: <span class="practice__math">a ÷ 3 = <math><mfrac><mrow><mn>1</mn></mrow><mrow><mn>3</mn></mrow></mfrac></math><math><mi>a</mi></math></span>',
              ask: '¿Cuál es la otra forma de escribir <span class="practice__math">{letter} ÷ {number}</span>?',
              hint: 'El número que divide va abajo, con un 1 arriba.',
              ifRight:
                '¡Correcto! Es la otra forma de escribir la misma división.',
              solution:
                'Dividir entre {number} es multiplicar por 1 sobre {number}.',
            },
            {
              kind: 'sum',
              letter: 'second',
              other: 'third',
              number: 2,
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">({letter} + {other}) ÷ {number}</span> como fracción?',
              ifRight: '¡Correcto!',
              solution: 'La suma completa va arriba y {number} abajo.',
            },
          ],
        },
      },
      {
        number: 10,
        page: 44,
        prompt: 'Escriba las siguientes expresiones con el signo ÷.',
        items: [
          '<math><mfrac><mi>y</mi><mn>5</mn></mfrac></math>',
          '<math><mfrac><mn>2</mn><mi>x</mi></mfrac></math>',
          '<math><mfrac><mrow><mi>x</mi><mo>+</mo><mi>y</mi></mrow><mn>2</mn></mfrac></math>',
          '<math><mfrac><mrow><mi>a</mi><mo>-</mo><mi>b</mi></mrow><mn>5</mn></mfrac></math>',
        ],
        notebookExample: [
          '<span class="practice__math"><math><mfrac><mrow><mi>a</mi></mrow><mrow><mn>2</mn></mrow></mfrac></math> = a ÷ 2</span>',
          '<span class="practice__math"><math><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mrow><mn>3</mn></mrow></mfrac></math> = (a + b) ÷ 3</span>',
        ],
        practiceTemplate: {
          type: 'division-form',
          cases: [
            {
              kind: 'byNumber',
              letter: 'first',
              number: 5,
              prompt:
                'Ahora es el camino de vuelta: la raya se cambia por el signo ÷.<br>Ejemplo: <span class="practice__math"><math><mfrac><mrow><mi>a</mi></mrow><mrow><mn>2</mn></mrow></mfrac></math> = a ÷ 2</span>',
              ask: '¿Cómo se escribe <span class="practice__math"><math><mfrac><mrow><mi>{letter}</mi></mrow><mrow><mn>{number}</mn></mrow></mfrac></math></span> con el signo ÷?',
              hint: 'Primero se escribe lo de arriba. Después, lo de abajo.',
              ifRight: '¡Correcto! {letter} está arriba, por eso va primero.',
              solution:
                'Primero {letter}, que está arriba. Después ÷ y el {number}.',
            },
            {
              kind: 'intoNumber',
              letter: 'third',
              number: 2,
              prompt: 'Ahora hay un número arriba.',
              ask: '¿Cómo se escribe <span class="practice__math"><math><mfrac><mrow><mn>{number}</mn></mrow><mrow><mi>{letter}</mi></mrow></mfrac></math></span> con el signo ÷?',
              hint: 'No importa si es número o letra: primero va lo de arriba.',
              ifRight:
                '¡Correcto! El {number} está arriba, por eso va primero.',
              solution:
                'Primero el {number}, que está arriba. Después ÷ y {letter}.',
            },
            {
              kind: 'sum',
              letter: 'fourth',
              other: 'second',
              number: 2,
              mustBeRight: true,
              prompt:
                'La raya agrupa todo lo de arriba. Al quitarla, se necesita un paréntesis.<br>Ejemplo: <span class="practice__math"><math><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi></mrow><mrow><mn>3</mn></mrow></mfrac></math> = (a + b) ÷ 3</span>',
              ask: '¿Cómo se escribe <span class="practice__math"><math><mfrac><mrow><mi>{letter}</mi><mo>+</mo><mi>{other}</mi></mrow><mrow><mn>{number}</mn></mrow></mfrac></math></span> con el signo ÷?',
              hint: 'Toda la suma se divide entre {number}.',
              ifWrong:
                'Pruebe con {letter} = 4 y {other} = 2. Arriba hay 4 + 2 = 6, y 6 ÷ 2 = 3. ¿Cuál opción también da 3?',
              ifRight:
                '¡Correcto! El paréntesis dice que primero se suma y después se divide.',
              solution:
                '<span class="practice__math"><mark class="notebook__sign">(</mark>{letter} + {other}<mark class="notebook__sign">)</mark> ÷ {number}</span>',
            },
            {
              kind: 'difference',
              letter: 'first',
              other: 'third',
              number: 5,
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math"><math><mfrac><mrow><mi>{letter}</mi><mo>−</mo><mi>{other}</mi></mrow><mrow><mn>{number}</mn></mrow></mfrac></math></span> con el signo ÷?',
              ifRight: '¡Correcto!',
              solution:
                'Toda la resta se divide entre {number}: <span class="practice__math"><mark class="notebook__sign">(</mark>{letter} − {other}<mark class="notebook__sign">)</mark> ÷ {number}</span>',
            },
          ],
        },
      },
      {
        number: 11,
        page: 44,
        prompt: 'En las siguientes expresiones omita el signo × y ÷.',
        items: ['10 × m + n ÷ 5', 'x ÷ 2 - y × 2'],
        notebookExample: [
          '<span class="practice__math">2 × a + b ÷ 3 = <math><mn>2</mn><mi>a</mi><mo>+</mo><mfrac><mi>b</mi><mn>3</mn></mfrac></math></span>',
        ],
        practiceTemplate: {
          type: 'mixed-form',
          cases: [
            {
              kind: 'timesFirst',
              sign: '+',
              letter: 'first',
              other: 'second',
              times: 10,
              divisor: 5,
              mustBeRight: true,
              prompt:
                'El + separa dos partes. Cada parte se cambia por separado.<br>Ejemplo: <span class="practice__math">2 × a + b ÷ 3 = <math><mn>2</mn><mi>a</mi><mo>+</mo><mfrac><mi>b</mi><mn>3</mn></mfrac></math></span>',
              ask: '¿Cómo se escribe <span class="practice__math">{times} × {letter} + {other} ÷ {divisor}</span> sin × ni ÷?',
              hint: 'Primero cambie lo que está antes del +. Después, lo que está después.',
              ifWrong:
                'Pruebe con {letter} = 1 y {other} = {divisor}. La expresión da {times} + 1 = {result}. ¿Cuál opción también da {result}?',
              ifRight: '¡Correcto! Solo {other} se divide entre {divisor}.',
              solution:
                '{times} × {letter} es {times}{letter}. Solo {other} va sobre {divisor}.',
            },
            {
              kind: 'divideFirst',
              sign: '−',
              letter: 'third',
              other: 'fourth',
              times: 2,
              divisor: 2,
              prompt: 'Ahora hay un −, y la división va primero.',
              ask: '¿Cómo se escribe <span class="practice__math">{letter} ÷ {divisor} − {other} × {times}</span> sin × ni ÷?',
              hint: 'Sin el signo ×, el número se escribe antes de la letra.',
              ifRight: '¡Correcto!',
              solution:
                '{letter} va sobre {divisor}. {other} × {times} es {times}{other}.',
            },
            {
              kind: 'timesFirst',
              sign: '−',
              letter: 'second',
              other: 'first',
              times: 3,
              divisor: 4,
              prompt: 'Sin ayuda.',
              ask: '¿Cómo se escribe <span class="practice__math">{times} × {letter} − {other} ÷ {divisor}</span> sin × ni ÷?',
              ifRight: '¡Correcto!',
              solution:
                '{times} × {letter} es {times}{letter}. {other} va sobre {divisor}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c035',
    number: 6,
    shortName: 'Cantidades con variables',
    objective: 'Expresar cantidades con variables.',
    bookPage: 45,
    exercises: [
      {
        number: 12,
        page: 45,
        prompt:
          '¿Cuál es el perímetro de un pentágono regular (lados iguales) cuyos lados miden y cm?',
        items: [],
        notebookExample: [
          'Triángulo con lados de <span class="practice__math">m cm</span>',
          'Perímetro: <span class="practice__math">m × 3 = 3m (cm)</span>',
        ],
        practiceTemplate: {
          type: 'perimeter',
          sameNumbers: true,
          cases: [
            {
              kind: 'sides',
              sides: 5,
              letter: 'first',
              drawn: true,
              mustBeRight: true,
              prompt:
                'El perímetro es la medida de todo el borde de una figura. Esta figura es un pentágono regular: todos sus lados miden igual.',
              ask: '¿Cuántos lados tiene?',
              hint: 'Cuente las rayas del borde.',
              ifRight: '¡Correcto! Son {sides} lados de {letter} cm.',
              solution: 'El pentágono tiene {sides} lados.',
            },
            {
              kind: 'perimeter',
              sides: 5,
              letter: 'first',
              drawn: true,
              mustBeRight: true,
              prompt: 'Son {sides} lados y cada uno mide {letter} cm.',
              ask: '¿Cuál es el perímetro?',
              hint: 'El perímetro es la suma de todos los lados.',
              ifWrong:
                'Perímetro es sumar los {sides} lados: la medida de un lado, {sides} veces. Cuidado: {power} quiere decir {product}.',
              ifRight: '¡Correcto! {letter} × {sides} = {sides}{letter} (cm).',
              solution: '{letter} × {sides} = {sides}{letter} (cm)',
            },
            {
              kind: 'perimeter',
              sides: 6,
              letter: 'second',
              prompt: 'Ahora sin dibujo y sin ayuda.',
              ask: '¿Cuál es el perímetro de un hexágono regular ({sides} lados iguales) cuyos lados miden {letter} cm?',
              ifRight: '¡Correcto! {letter} × {sides} = {sides}{letter} (cm).',
              solution: '{letter} × {sides} = {sides}{letter} (cm)',
            },
          ],
        },
      },
      // Figure in the book: Box 20 cm long, b cm wide and h cm high.
      {
        number: 13,
        page: 45,
        prompt:
          'Encuentre el volumen de una caja que mide 20 cm de largo, b cm de ancho y b cm de alto.',
        items: [],
        // Answer key from the Guía del Docente (no items)
        answer: '20 × b × b = 20b<sup>2</sup> (cm<sup>3</sup>)',
        notebookExample: [
          'Cubo con lado de <span class="practice__math">a cm</span>',
          'Volumen: <span class="practice__math">a × a × a = a<sup>3</sup> (cm<sup>3</sup>)</span>',
        ],
        practiceTemplate: {
          type: 'volume',
          sameNumbers: true,
          cases: [
            {
              kind: 'box',
              letter: 'first',
              drawn: true,
              mustBeRight: true,
              prompt:
                'El volumen es el espacio que ocupa una caja. Se multiplica largo × ancho × alto.',
              ask: '¿Cuál es el volumen de esta caja (en cm<sup>3</sup>)?',
              hint: 'Use las tres medidas del dibujo.',
              ifWrong:
                'Multiplique las tres medidas. Cuidado: {letter} × {letter} no es lo mismo que 2{letter}.',
              ifRight:
                '¡Correcto! {number} × {letter} × {letter} = {expression} (cm<sup>3</sup>).',
              solution:
                '{number} × {letter} × {letter} = {expression} (cm<sup>3</sup>)',
            },
            {
              kind: 'unit',
              letter: 'first',
              drawn: true,
              mustBeRight: true,
              prompt:
                'El volumen de esta caja es {number}{letter}<sup>2</sup>.',
              ask: '¿En qué unidad va?',
              ifWrong:
                'Cuente cuántas medidas en cm se multiplicaron: largo, ancho y alto.',
              ifRight:
                '¡Correcto! cm × cm × cm = {expression}. El área es cm<sup>2</sup>; el volumen, cm<sup>3</sup>.',
              solution: 'cm × cm × cm = {expression}',
            },
            {
              kind: 'pile',
              letter: 'first',
              other: 'second',
              prompt:
                'Ahora sin dibujo y sin ayuda. Una pila mide {letter} metros de largo, {other} metros de ancho y {number} metros de alto.',
              ask: '¿Cuál es su volumen (en m<sup>3</sup>)?',
              ifRight:
                '¡Correcto! {letter} × {other} × {number} = {expression} (m<sup>3</sup>).',
              solution:
                '{letter} × {other} × {number} = {expression} (m<sup>3</sup>)',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c036',
    number: 7,
    shortName: 'Varias operaciones',
    objective:
      'Expresar con variables problemas verbales con más de dos operaciones.',
    bookPage: 46,
    exercises: [
      {
        number: 14,
        page: 46,
        prompt:
          'Si tenemos n huevos y cada uno cuesta 3 lempiras. ¿Cómo se expresaría el costo total?',
        items: [],
        // A model to copy the form, with numbers and letters that are not in the task
        notebookExample: [
          '<span class="notebook__words">Precio de m mangos a 5 lempiras: 5 × m = 5m</span>',
        ],
        practiceTemplate: {
          type: 'expression',
          plain: true,
          cases: [
            {
              price: 3,
              amount: 3,
              prompt:
                'Cada huevo cuesta 3 lempiras.<br>1 huevo: 3 × 1 = 3<br>2 huevos: 3 × 2 = 6',
              ask: '¿Qué operación da el precio de 3 huevos?',
              hint: 'El precio de uno, multiplicado por la cantidad.',
              ifRight: '¡Correcto! {expression} = 9 lempiras.',
              solution:
                'Se multiplica el precio de uno por la cantidad: {expression} = 9.',
            },
            {
              price: 3,
              letter: 'n',
              prompt:
                'Cada huevo cuesta 3 lempiras. No sabemos cuántos son: n es la cantidad de huevos.',
              ask: '¿Qué operación da el precio de n huevos?',
              hint: 'Prueba con 2 huevos: se pagan 6 lempiras. ¿Qué operación da 6?',
              ifRight: '¡Correcto! {expression}.',
              solution:
                'Se multiplica: {expression}. Sumar no sirve: con 2 huevos, 3 + 2 = 5, pero se pagan 6.',
            },
            {
              price: 3,
              letter: 'n',
              short: true,
              prompt: 'El precio de n huevos es 3 × n.',
              ask: '¿Cómo se escribe 3 × n sin el signo ×?',
              hint: 'El número va primero y después la letra.',
              ifRight: '¡Correcto! El costo total es {expression} lempiras.',
              solution: 'El número va primero: {expression}.',
            },
            {
              price: 'first',
              letter: 'first',
              short: true,
              prompt: 'Cada mango cuesta {price} lempiras.',
              ask: '¿Cómo se expresa el precio de {letter} mangos, sin el signo ×?',
              hint: 'Piensa en {price} × {letter} y quita el signo.',
              ifRight: '¡Correcto! {price} × {letter} = {expression}.',
              solution:
                'Es {price} × {letter}, y sin el signo se escribe {expression}.',
            },
            {
              price: 'second',
              letter: 'second',
              short: true,
              prompt: 'Ahora sin ayuda. Cada pan cuesta {price} lempiras.',
              ask: '¿Cómo se expresa el precio de {letter} panes, sin el signo ×?',
              ifRight: '¡Correcto! {price} × {letter} = {expression}.',
              solution:
                'Es {price} × {letter}, y sin el signo se escribe {expression}.',
            },
          ],
        },
      },
      {
        number: 15,
        page: 46,
        prompt:
          'Pedro va a repartir n lempiras en partes iguales a 20 niños. ¿Cómo expresaría la cantidad dada a cada niño?',
        items: [],
        // A model to copy the form, with numbers and letters that are not in the task
        notebookExample: [
          '<span class="notebook__words">y lempiras entre 4 niños:</span>',
          '<span class="practice__math">y ÷ 4 = <math><mfrac><mi>y</mi><mn>4</mn></mfrac></math></span>',
        ],
        practiceTemplate: {
          type: 'share',
          cases: [
            {
              total: 100,
              parts: 20,
              prompt:
                'Se reparten lempiras en partes iguales a 20 niños.<br>40 lempiras: 40 ÷ 20 = 2<br>60 lempiras: 60 ÷ 20 = 3',
              ask: '¿Qué operación da lo que recibe cada niño con 100 lempiras?',
              hint: 'Lo que se reparte va primero. Después, entre cuántos.',
              ifRight: '¡Correcto! 100 ÷ 20 = 5 lempiras para cada niño.',
              solution: 'Se divide lo que hay entre los niños: 100 ÷ 20 = 5.',
            },
            {
              total: 'n',
              parts: 20,
              mustBeRight: true,
              prompt: 'Se reparten n lempiras en partes iguales a 20 niños.',
              ask: '¿Qué operación da lo que recibe cada niño con n lempiras?',
              hint: 'Piense en un número, como 100 lempiras: n ocupa su lugar.',
              ifWrong:
                'Prueba con 100 lempiras: a cada niño le tocan 5. ¿Qué opción da 5 cuando n es 100?',
              ifRight: '¡Correcto! Cada niño recibe n ÷ 20 lempiras.',
              solution: 'Se reparte n entre 20: n ÷ 20.',
            },
            {
              total: 'n',
              parts: 20,
              fraction: true,
              prompt: 'Cada niño recibe n ÷ 20 lempiras.',
              ask: '¿Cómo se escribe n ÷ 20 como fracción?',
              hint: 'Arriba va lo que se reparte, abajo entre cuántos.',
              ifRight: '¡Correcto! n va arriba y 20 abajo.',
              solution: 'Lo que se reparte va arriba y el 20 abajo.',
            },
            {
              total: 'first',
              parts: 5,
              fraction: true,
              prompt:
                'Una cuerda mide {letter} cm. Se corta en {parts} partes iguales.',
              ask: '¿Cuánto mide cada parte (en cm)?',
              hint: 'Arriba va lo que se reparte, abajo entre cuántos.',
              ifRight: '¡Correcto! Se reparte {letter} entre {parts}.',
              solution: '{letter} va arriba y {parts} abajo.',
            },
            {
              total: 'second',
              parts: 8,
              fraction: true,
              prompt:
                'Ahora sin ayuda. Se reparten {letter} lápices en partes iguales a {parts} alumnos.',
              ask: '¿Cuántos lápices recibe cada alumno?',
              ifRight: '¡Correcto!',
              solution: '{letter} va arriba y {parts} abajo.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c037',
    number: 8,
    shortName: 'Varias variables',
    objective: 'Expresar problemas verbales con más de dos variables.',
    bookPage: 47,
    exercises: [
      {
        number: 16,
        page: 47,
        prompt: 'Exprese en forma algebraica los siguientes enunciados:',
        items: [
          '¿Cuál es la cantidad de naranjas que quedan en el árbol si se cosechan b naranjas de a naranjas que había?',
          'De una cinta que mide 60 cm de longitud se cortan 4 pedazos que miden y cm de longitud cada uno y sobra cinta. ¿Cuál es la longitud de la parte que sobra?',
          '¿Cuál es el número cuya decena es a y cuya unidad es b?',
          'José compró x bolígrafos azules por 4 lempiras cada uno y y bolígrafos rojos por 3 lempiras cada uno. ¿Cuánto gastó en total?',
          'En una empresa, a trabajadores ganan 300 lempiras diarios y b trabajadores ganan 400 lempiras diarios. ¿Cuánto debe pagar la empresa en total al día?',
        ],
        // A model to copy the form, with prices that are not in the task
        notebookExample: [
          '5 lápices de a lempiras',
          'y 7 reglas de b lempiras:',
          '<span class="practice__math">a × 5 + b × 7 = 5a + 7b</span>',
        ],
        practiceTemplate: {
          type: 'two-parts',
          cases: [
            {
              options: [
                '{price} × {count} + {price2} × {count2}',
                '{price} × {count2} + {price2} × {count}',
                '{price} + {count} + {price2} + {count2}',
              ],
              bars: [
                {
                  cell: '{price}',
                  times: '{count}',
                  caption: '{count} azules',
                  solved: '{price} × {count}',
                  icon: 'blue-pen',
                },
                {
                  cell: '{price2}',
                  times: '{count2}',
                  caption: '{count2} rojos',
                  solved: '{price2} × {count2}',
                  icon: 'red-pen',
                },
              ],
              prompt:
                'José compra {count} bolígrafos azules a {price} lempiras cada uno y {count2} rojos a {price2} lempiras cada uno.',
              ask: '¿Qué operación da lo que gasta en total?',
              hint: 'Primero lo de los azules, después lo de los rojos. Al final se juntan.',
              ifRight:
                '¡Correcto! Son dos partes que se suman: {part} + {part2} = {total}.',
              solution:
                'Azules: {price} × {count}. Rojos: {price2} × {count2}. Juntos: {price} × {count} + {price2} × {count2}.',
            },
            {
              options: [
                '{price}{letter} + {price2}{letter2}',
                '{price2}{letter} + {price}{letter2}',
                '{priceSum}{letter}{letter2}',
              ],
              bars: [
                {
                  cell: '{price}',
                  times: '{letter}',
                  caption: '{letter} azules',
                  solved: '{price}{letter}',
                  icon: 'blue-pen',
                },
                {
                  cell: '{price2}',
                  times: '{letter2}',
                  caption: '{letter2} rojos',
                  solved: '{price2}{letter2}',
                  icon: 'red-pen',
                },
              ],
              mustBeRight: true,
              sameAsBefore: true,
              prompt:
                'José compra {letter} bolígrafos azules a {price} lempiras y {letter2} rojos a {price2} lempiras.',
              ask: '¿Cuánto gasta en total?',
              hint: 'Cada letra es una cantidad: {letter} bolígrafos azules y {letter2} rojos.',
              ifWrong:
                'Prueba con {letter} = {count}, {letter2} = {count2}: gasta {total}. ¿Qué opción da {total}?',
              ifRight:
                '¡Correcto! {price}{letter} por los azules y {price2}{letter2} por los rojos.',
              solution:
                'Azules: {price}{letter}. Rojos: {price2}{letter2}. Juntos: {price}{letter} + {price2}{letter2}.',
            },
            {
              options: [
                '{length} − {pieces}{letter3}',
                '{pieces}{letter3} − {length}',
                '{length} − {letter3}',
              ],
              bars: [
                {
                  cell: '{letter3}',
                  times: '{pieces}',
                  caption: 'En total: {length} cm',
                  solved: 'Sobra {length} − {pieces}{letter3}',
                  icon: 'ribbon',
                  rest: true,
                },
              ],
              prompt:
                'Una cinta mide {length} cm. Se cortan {pieces} pedazos de {letter3} cm cada uno. Sobra cinta.',
              ask: '¿Cuánto mide lo que sobra?',
              hint: 'Lo que se corta es {pieces} × {letter3}. Se le quita a la cinta.',
              ifRight: '¡Correcto! A {length} se le quita {pieces}{letter3}.',
              solution:
                'Se cortan {pieces}{letter3} cm. A la cinta se le quita eso: {length} − {pieces}{letter3}.',
            },
            {
              options: [
                '10{letter} + {letter2}',
                '{letter}{letter2}',
                '{letter} + {letter2}',
              ],
              bars: [
                {
                  cell: '10',
                  times: '{letter}',
                  caption: '{letter} decenas',
                  solved: '10{letter}',
                  icon: 'ten',
                },
                {
                  cell: '1',
                  times: '{letter2}',
                  caption: '{letter2} unidades',
                  solved: '{letter2}',
                  icon: 'unit',
                },
              ],
              mustBeRight: true,
              prompt:
                'En {number} hay {tens} decenas y {units} unidades: {number} = 10 × {tens} + {units}.<br>Otro número tiene {letter} en las decenas y {letter2} en las unidades.',
              ask: '¿Cómo se escribe ese número?',
              hint: 'Haz lo mismo que con {number}.',
              ifWrong:
                '{letter}{letter2} significa {letter} × {letter2}. Prueba con {letter} = {tens} y {letter2} = {units}: ¿qué opción da {number}?',
              ifRight:
                '¡Correcto! {letter} decenas son 10{letter}, y se le suman {letter2} unidades.',
              solution:
                '{letter} decenas son 10{letter}. Con las unidades: 10{letter} + {letter2}.',
            },
            {
              options: [
                '{adult}{letter3} + {child}{letter4}',
                '{child}{letter3} + {adult}{letter4}',
                '{ticketSum}{letter3}{letter4}',
              ],
              bars: [
                {
                  cell: '{adult}',
                  times: '{letter3}',
                  caption: '{letter3} adultos',
                  solved: '{adult}{letter3}',
                  icon: 'adult',
                },
                {
                  cell: '{child}',
                  times: '{letter4}',
                  caption: '{letter4} niños',
                  solved: '{child}{letter4}',
                  icon: 'child',
                },
              ],
              prompt:
                'Ahora sin ayuda. A una función entran {letter3} adultos que pagan {adult} lempiras cada uno y {letter4} niños que pagan {child} lempiras cada uno.',
              ask: '¿Cuánto dinero se recoge en total?',
              ifRight: '¡Correcto!',
              solution:
                'Adultos: {adult}{letter3}. Niños: {child}{letter4}. Juntos: {adult}{letter3} + {child}{letter4}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c038',
    number: 9,
    shortName: 'Valor numérico',
    objective:
      'Encontrar el valor numérico de expresiones algebraicas con una variable.',
    bookPage: 48,
    exercises: [
      {
        number: 17,
        page: 48,
        prompt:
          'Sea a el pago diario que recibe un obrero, si recibe una bonificación de 150 lempiras. ¿Cuánto recibe de salario al día? Si:',
        items: ['a = 200', 'a = 300'],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Pago a, bonificación de 120:',
          '<span class="practice__math">a + 120</span>',
          'Si a = 250:',
          '<span class="practice__math">a + 120 = 250 + 120 = 370</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['a + {bonus}', 'a − {bonus}', '{bonus}a'],
              bar: {
                name: 'value-bar',
                title: 'Salario de un día',
                parts: [
                  { text: 'a', label: 'pago', isVariable: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              solved: {
                name: 'value-bar',
                title: 'Salario de un día: a + {bonus}',
                parts: [
                  { text: 'a', label: 'pago', isVariable: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              mustBeRight: true,
              prompt:
                'Un obrero gana a lempiras al día. Además recibe una bonificación de {bonus} lempiras.',
              ask: '¿Qué expresión da su salario del día?',
              hint: 'Una bonificación es dinero de más: se junta con el pago.',
              ifRight: '¡Correcto! A su pago a se le suman {bonus}.',
              solution:
                'La bonificación es dinero de más, así que se suma: a + {bonus}.',
            },
            {
              options: ['{pay} + {bonus}', '{pay}a + {bonus}', 'a + {pay}'],
              bar: {
                name: 'value-bar',
                title: 'a + {bonus}',
                parts: [
                  { text: 'a', label: 'pago', isVariable: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              solved: {
                name: 'value-bar',
                title: '{pay} + {bonus}',
                parts: [
                  { text: '{pay}', label: 'pago', isNew: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              mustBeRight: true,
              prompt: 'Hoy el pago es a = {pay}.',
              ask: '¿Cómo queda a + {bonus}?',
              hint: 'El número {pay} entra en el lugar de la letra a. La letra se va.',
              ifRight: '¡Correcto! {pay} ocupa el lugar de a.',
              solution: 'Donde estaba a se escribe {pay}: {pay} + {bonus}.',
            },
            {
              options: ['{total}', '{glued}', '{less}'],
              bar: {
                name: 'value-bar',
                title: '{pay} + {bonus}',
                parts: [
                  { text: '{pay}', label: 'pago', isNew: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              solved: {
                name: 'value-bar',
                title: '{pay} + {bonus}',
                parts: [
                  { text: '{pay}', label: 'pago', isNew: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
                result: '= {total}',
              },
              prompt: 'Ahora se hace la cuenta: {pay} + {bonus}.',
              ask: '¿Cuánto recibe ese día?',
              hint: 'Suma las dos partes de la barra.',
              ifRight:
                '¡Correcto! {total} es el valor numérico de a + {bonus} cuando a = {pay}: el resultado de poner el número y hacer la cuenta.',
              solution:
                '{pay} + {bonus} = {total}. Ese resultado se llama valor numérico.',
            },
            {
              options: ['{total2}', '{total}', '{glued2}'],
              bar: {
                name: 'value-bar',
                title: 'a + {bonus}',
                parts: [
                  { text: 'a', label: 'pago', isVariable: true },
                  { text: '{bonus}', label: 'bonificación' },
                ],
              },
              solved: {
                name: 'value-table',
                headers: ['a', 'a + {bonus}'],
                rows: [
                  ['{pay}', '{total}'],
                  ['{pay2}', '{total2}'],
                ],
              },
              prompt: 'Otro día el pago es a = {pay2}.',
              ask: '¿Cuál es el valor numérico de a + {bonus}?',
              hint: 'Cambia a por {pay2} y haz la cuenta.',
              ifRight:
                '¡Correcto! La expresión es la misma; solo cambió el número que entra.',
              solution:
                '{pay2} + {bonus} = {total2}. La expresión es la misma; solo cambió el número.',
            },
            {
              options: ['{left}', '{more}', '{expense}'],
              bar: {
                name: 'value-bar',
                title: 'El pago a',
                parts: [
                  { text: '?', label: 'le queda' },
                  { text: '{expense}', label: 'gasta' },
                ],
              },
              solved: {
                name: 'value-bar',
                title: 'El pago a = {pay}',
                parts: [
                  { text: '{left}', label: 'le queda' },
                  { text: '{expense}', label: 'gasta' },
                ],
                result: 'a − {expense} = {pay} − {expense} = {left}',
              },
              prompt:
                'Ahora sin ayuda. Un obrero gana a lempiras al día y gasta {expense}. Hoy a = {pay}.',
              ask: '¿Cuánto dinero le queda?',
              ifRight: '¡Correcto!',
              solution:
                'Le queda a − {expense}. Con a = {pay}: {pay} − {expense} = {left}.',
            },
          ],
        },
      },
      {
        number: 18,
        page: 48,
        prompt: 'Encuentre el valor numérico de 10 - 2x cuando:',
        items: ['x = 6', 'x = -6'],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Con 15 − 4x, si x = −2:',
          '<span class="practice__math">15 − 4 × (−2)</span>',
          '<span class="practice__math">= 15 + 8 = 23</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: [
                '{base} − {factor} × {x}',
                '{base} − {factor}{x}',
                '{base} − {factor} + {x}',
              ],
              bar: {
                name: 'slot-expression',
                title: 'Si x = {x}',
                before: '{base} − {factor} × ',
                slot: 'x',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = {x}',
                before: '{base} − {factor} × ',
                slot: '{x}',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de {base} − {factor}x cuando x = {x}.',
              ask: '¿Cómo queda al poner el número?',
              hint: '{factor}x quiere decir {factor} × x.',
              ifRight:
                '¡Correcto! {factor}x es {factor} × x, y {x} ocupa el lugar de x.',
              solution:
                '{factor}x es {factor} × x: queda {base} − {factor} × {x}.',
            },
            {
              options: ['{factor} × {x}', '{base} − {factor}', 'Da igual'],
              bar: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '{x}'],
                steps: [
                  [{ op: 3, result: '{product}' }],
                  [{ op: 1, result: '{result}' }],
                ],
                shown: 0,
              },
              solved: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '{x}'],
                steps: [
                  [{ op: 3, result: '{product}' }],
                  [{ op: 1, result: '{result}' }],
                ],
                shown: 1,
              },
              mustBeRight: true,
              prompt: 'Repaso: la operación es {base} − {factor} × {x}.',
              ask: '¿Qué se calcula primero?',
              hint: 'Primero × y ÷. Después + y −.',
              ifRight: '¡Correcto! Primero la multiplicación.',
              solution: 'La multiplicación va primero: {factor} × {x}.',
            },
            {
              options: ['{result}', '{product2plus}', '{leftFirst}'],
              bar: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '{x}'],
                steps: [
                  [{ op: 3, result: '{product}' }],
                  [{ op: 1, result: '{result}' }],
                ],
                shown: 2,
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '{x}'],
                steps: [
                  [{ op: 3, result: '{product}' }],
                  [{ op: 1, result: '{result}' }],
                ],
                shown: 2,
              },
              prompt:
                'En {base} − {factor} × {x}, la multiplicación da {product}.',
              ask: '¿Cuánto es {base} − {product}?',
              hint: 'Se quita más de lo que hay: el resultado es negativo.',
              ifRight: '¡Correcto! {base} − {product} = {result}.',
              solution: '{base} − {product} = {result}.',
            },
            {
              options: [
                '{base} − {factor} × (−{x})',
                '{base} − {factor} × −{x}',
                '{base} − {factor} − {x}',
              ],
              bar: {
                name: 'slot-expression',
                title: 'Si x = −{x}',
                before: '{base} − {factor} × ',
                slot: 'x',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = −{x}',
                before: '{base} − {factor} × ',
                slot: '(−{x})',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Ahora x = −{x}, un número negativo.',
              ask: '¿Cómo queda {base} − {factor}x?',
              hint: 'El número entra completo, con su signo. El paréntesis lo protege.',
              ifRight:
                '¡Correcto! Un número negativo se escribe entre paréntesis.',
              solution:
                'El número negativo va entre paréntesis: {base} − {factor} × (−{x}).',
            },
            {
              options: ['+{product}', '−{product}', '−{sum}'],
              bar: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '(−{x})'],
                steps: [
                  [{ op: 3, takesSign: true, result: '+{product}' }],
                  [{ op: 1, result: '{negTotal}' }],
                ],
                shown: 1,
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['{base}', '−', '{factor}', '×', '(−{x})'],
                steps: [
                  [{ op: 3, takesSign: true, result: '+{product}' }],
                  [{ op: 1, result: '{negTotal}' }],
                ],
                shown: 2,
              },
              mustBeRight: true,
              prompt: 'El menos va con el {factor}: (−{factor}) × (−{x}).',
              ask: '¿Cuánto da (−{factor}) × (−{x})?',
              hint: 'Repaso: al multiplicar, signos iguales dan + y signos diferentes dan −.',
              ifRight:
                '¡Correcto! Da +{product}. Después se suma: {base} + {product} = {negTotal}.',
              solution:
                'Al multiplicar, signos iguales (− y −) dan positivo: +{product}.',
            },
            {
              options: ['{total3}', '{result2}', '−{total3}'],
              bar: {
                name: 'vee',
                tokens: ['{base2}', '−', '{factor2}', '×', '(−{x2})'],
                steps: [
                  [{ op: 3, takesSign: true, result: '+{product2}' }],
                  [{ op: 1, result: '{total3}' }],
                ],
                shown: 0,
              },
              solved: {
                name: 'vee',
                tokens: ['{base2}', '−', '{factor2}', '×', '(−{x2})'],
                steps: [
                  [{ op: 3, takesSign: true, result: '+{product2}' }],
                  [{ op: 1, result: '{total3}' }],
                ],
                shown: 2,
              },
              prompt: 'Ahora sin ayuda: x = −{x2}.',
              ask: '¿Cuál es el valor numérico de {base2} − {factor2}x?',
              ifRight: '¡Correcto!',
              solution:
                '(−{factor2}) × (−{x2}) = +{product2}. Después {base2} + {product2} = {total3}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c039',
    number: 10,
    shortName: 'Valor numérico: potencias',
    objective:
      'Encontrar el valor numérico de un cociente y una potencia con expresiones algebraicas con una variable.',
    bookPage: 49,
    exercises: [
      {
        number: 19,
        page: 49,
        prompt: 'Encuentre el valor numérico de la expresión -a - 3 cuando:',
        items: ['a = 3', 'a = -4'],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Con −a + 5, si a = −2:',
          '<span class="practice__math">(−1) × (−2) + 5</span>',
          '<span class="practice__math">= 2 + 5 = 7</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['(−1) × a', '−1 + a', 'a − 1'],
              bar: {
                name: 'slot-expression',
                before: '',
                slot: '−a',
                after: ' − {take}',
              },
              solved: {
                name: 'slot-expression',
                before: '',
                slot: '(−1) × a',
                after: ' − {take}',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a − {take} cuando a = {pos}.',
              ask: 'Como 2a es 2 × a, ¿qué quiere decir −a?',
              ifWrong:
                'En 2a, el 2 multiplica a la a. En −a, delante de la a está el signo menos.',
              ifRight:
                '¡Correcto! Delante de la a hay un −1 que no se escribe.',
              solution: '−a es (−1) × a.',
            },
            {
              options: [
                '(−1) × {pos} − {take}',
                '−1 − {pos} − {take}',
                '{pos} − {take}',
              ],
              bar: {
                name: 'slot-expression',
                before: '(−1) × ',
                slot: 'a',
                after: ' − {take}',
              },
              solved: {
                name: 'slot-expression',
                before: '(−1) × ',
                slot: '{pos}',
                after: ' − {take}',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a − {take} cuando a = {pos}.',
              ask: '−a es (−1) × a. ¿Cómo queda al poner el {pos}?',
              ifWrong: 'El {pos} ocupa el lugar de a. Lo demás queda igual.',
              ifRight: '¡Correcto! El {pos} ocupa el lugar de a.',
              solution:
                'En (−1) × a − {take}, el {pos} va donde está la a: (−1) × {pos} − {take}.',
            },
            {
              options: ['−{together}', '{back}', '{together}'],
              bar: {
                name: 'vee',
                tokens: ['(−1)', '×', '{pos}', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '−{pos}' }],
                  [{ op: 1, result: '−{together}' }],
                ],
                shown: 2,
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['(−1)', '×', '{pos}', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '−{pos}' }],
                  [{ op: 1, result: '−{together}' }],
                ],
                shown: 2,
              },
              prompt: 'Queremos el valor de −a − {take} cuando a = {pos}.',
              ask: '¿Cuánto es −{pos} − {take}?',
              ifRight: '¡Correcto! −{pos} − {take} = −{together}.',
              solution:
                'Dos negativos se juntan: −{pos} − {take} = −{together}.',
            },
            {
              options: [
                '(−1) × (−{neg}) − {take}',
                '(−1) × −{neg} − {take}',
                '−1 − {neg} − {take}',
              ],
              bar: {
                name: 'slot-expression',
                before: '(−1) × ',
                slot: 'a',
                after: ' − {take}',
              },
              solved: {
                name: 'slot-expression',
                before: '(−1) × ',
                slot: '(−{neg})',
                after: ' − {take}',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a − {take} cuando a = −{neg}.',
              ask: '−a es (−1) × a. ¿Cómo queda al poner el −{neg}?',
              ifWrong:
                'El número entra completo, con su signo. El paréntesis lo protege.',
              ifRight:
                '¡Correcto! Un número negativo se escribe entre paréntesis.',
              solution:
                'El número negativo va entre paréntesis: (−1) × (−{neg}) − {take}.',
            },
            {
              options: ['+{neg}', '−{neg}', '−{negOne}'],
              bar: {
                name: 'vee',
                tokens: ['(−1)', '×', '(−{neg})', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '+{neg}' }],
                  [{ op: 1, result: '{rest}' }],
                ],
                shown: 1,
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['(−1)', '×', '(−{neg})', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '+{neg}' }],
                  [{ op: 1, result: '{rest}' }],
                ],
                shown: 1,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a − {take} cuando a = −{neg}.',
              ask: 'Repaso: ¿cuánto es (−1) × (−{neg})?',
              ifWrong:
                'Al multiplicar, signos iguales dan + y signos diferentes dan −.',
              ifRight: '¡Correcto! (−1) × (−{neg}) = +{neg}.',
              solution: 'Signos iguales (− y −) dan positivo: +{neg}.',
            },
            {
              options: ['{rest}', '{negPlus}', '−{rest}'],
              bar: {
                name: 'vee',
                tokens: ['(−1)', '×', '(−{neg})', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '+{neg}' }],
                  [{ op: 1, result: '{rest}' }],
                ],
                shown: 2,
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['(−1)', '×', '(−{neg})', '−', '{take}'],
                steps: [
                  [{ op: 1, result: '+{neg}' }],
                  [{ op: 1, result: '{rest}' }],
                ],
                shown: 2,
              },
              prompt: 'Queremos el valor de −a − {take} cuando a = −{neg}.',
              ask: '¿Cuánto es {neg} − {take}?',
              ifRight:
                '¡Correcto! Si a = −{neg}, entonces −a − {take} = {rest}.',
              solution: '{neg} − {take} = {rest}.',
            },
          ],
        },
      },
      {
        number: 20,
        page: 49,
        prompt: 'Si x = -2, encuentre el valor numérico con las expresiones.',
        items: [
          '<math><mfrac><mn>12</mn><mi>x</mi></mfrac></math>',
          '-<math><mfrac><mn>14</mn><mi>x</mi></mfrac></math>',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Con <math><mfrac><mn>20</mn><mi>x</mi></mfrac></math>, si x = −4:',
          '<span class="practice__math"><math><mfrac><mn>20</mn><mn>−4</mn></mfrac></math> = −5</span>',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['{top1} ÷ x', '{top1} × x', '{top1} − x'],
              bar: { name: 'slot-fraction', top: '{top1}', slot: 'x' },
              solved: { name: 'slot-fraction', top: '{top1}', slot: 'x' },
              mustBeRight: true,
              prompt:
                'Queremos el valor de <math><mfrac><mn>{top1}</mn><mi>x</mi></mfrac></math> cuando x = −{n}.',
              ask: 'Repaso: ¿qué quiere decir <math><mfrac><mn>{top1}</mn><mi>x</mi></mfrac></math>?',
              ifWrong: 'La raya de fracción se lee “entre”.',
              ifRight: '¡Correcto! La raya de fracción divide.',
              solution: 'La raya de fracción se lee “entre”: {top1} ÷ x.',
            },
            {
              options: [
                '<math><mfrac><mn>{top1}</mn><mn>−{n}</mn></mfrac></math>',
                '<math><mfrac><mn>{top1}</mn><mn>{n}</mn></mfrac></math>',
                '<math><mfrac><mn>−{n}</mn><mn>{top1}</mn></mfrac></math>',
              ],
              bar: { name: 'slot-fraction', top: '{top1}', slot: 'x' },
              solved: {
                name: 'slot-fraction',
                top: '{top1}',
                slot: '−{n}',
                isNew: true,
              },
              mustBeRight: true,
              prompt:
                'Queremos el valor de <math><mfrac><mn>{top1}</mn><mi>x</mi></mfrac></math> cuando x = −{n}.',
              ask: '¿Cómo queda al poner el −{n}?',
              ifWrong: 'El −{n} ocupa el lugar de x, completo, con su signo.',
              ifRight:
                '¡Correcto! En una fracción la raya ya separa: no hace falta paréntesis.',
              solution: 'El −{n} va abajo, donde está la x, con su signo.',
            },
            {
              options: ['−{q1}', '+{q1}', '−{times}'],
              bar: {
                name: 'slot-fraction',
                top: '{top1}',
                slot: '−{n}',
                result: '= ?',
              },
              solved: {
                name: 'slot-fraction',
                top: '{top1}',
                slot: '−{n}',
                result: '= −{q1}',
              },
              mustBeRight: true,
              prompt:
                'Queremos el valor de <math><mfrac><mn>{top1}</mn><mi>x</mi></mfrac></math> cuando x = −{n}.',
              ask: 'Repaso: ¿cuánto es <math><mfrac><mn>{top1}</mn><mn>−{n}</mn></mfrac></math>?',
              ifWrong:
                'Al dividir, signos iguales dan + y signos diferentes dan −.',
              ifRight: '¡Correcto! Si x = −{n}, la fracción vale −{q1}.',
              solution: 'Signos diferentes (+ y −) dan negativo: −{q1}.',
            },
            {
              options: [
                '<math><mfrac><mn>−{top2}</mn><mn>−{n}</mn></mfrac></math>',
                '<math><mfrac><mn>−{top2}</mn><mn>{n}</mn></mfrac></math>',
                '<math><mfrac><mn>{top2}</mn><mn>−{n}</mn></mfrac></math>',
              ],
              bar: { name: 'slot-fraction', top: '−{top2}', slot: 'x' },
              solved: {
                name: 'slot-fraction',
                top: '−{top2}',
                slot: '−{n}',
                isNew: true,
              },
              mustBeRight: true,
              prompt:
                'Queremos el valor de <math><mfrac><mn>−{top2}</mn><mi>x</mi></mfrac></math> cuando x = −{n}.',
              ask: '¿Cómo queda al poner el −{n}?',
              ifWrong:
                'El −{n} ocupa el lugar de x. El menos de arriba se queda.',
              ifRight: '¡Correcto! El −{n} ocupa el lugar de x.',
              solution:
                'El −{n} va abajo, donde está la x. Arriba sigue −{top2}.',
            },
            {
              options: ['+{q2}', '−{q2}', '−{plus}'],
              bar: {
                name: 'slot-fraction',
                top: '−{top2}',
                slot: '−{n}',
                result: '= ?',
              },
              solved: {
                name: 'slot-fraction',
                top: '−{top2}',
                slot: '−{n}',
                result: '= +{q2}',
              },
              mustBeRight: true,
              prompt:
                'Queremos el valor de <math><mfrac><mn>−{top2}</mn><mi>x</mi></mfrac></math> cuando x = −{n}.',
              ask: 'Repaso: ¿cuánto es <math><mfrac><mn>−{top2}</mn><mn>−{n}</mn></mfrac></math>?',
              ifWrong:
                'Al dividir, signos iguales dan + y signos diferentes dan −.',
              ifRight: '¡Correcto! Si x = −{n}, la fracción vale +{q2}.',
              solution: 'Signos iguales (− y −) dan positivo: +{q2}.',
            },
          ],
        },
      },
      {
        number: 21,
        page: 49,
        prompt: 'Con la expresión a² y -a², encuentre el valor numérico.',
        items: ['Si a = 2', 'Si a = -1'],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Si a = 5: a² = 25 y −a² = −25',
          'Si a = −4: a² = 16 y −a² = −16',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['a × a', 'a × 2', 'a + a'],
              bar: {
                name: 'slot-expression',
                before: '',
                slot: 'a',
                after: '²',
              },
              solved: {
                name: 'slot-expression',
                before: '',
                slot: 'a',
                after: '²',
                result: '= a × a',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de a² y de −a².',
              ask: 'Repaso: ¿qué quiere decir a²?',
              ifWrong: 'El 2 pequeño dice cuántas veces se multiplica la a.',
              ifRight: '¡Correcto! La a se multiplica por sí misma.',
              solution: 'a² es la a multiplicada dos veces: a × a.',
            },
            {
              options: ['−(a × a)', '(−a) × (−a)', '−a × 2'],
              bar: {
                name: 'slot-expression',
                before: '−',
                slot: 'a',
                after: '²',
              },
              solved: {
                name: 'slot-expression',
                before: '−',
                slot: 'a',
                after: '²',
                result: '= −(a × a)',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de a² y de −a².',
              ask: '¿Qué quiere decir −a²?',
              ifWrong:
                'El 2 pequeño solo toca a la a. El menos se queda afuera.',
              ifRight:
                '¡Correcto! El exponente es solo de la letra. El menos se pone al final.',
              solution: 'Primero a × a y al final el menos: −(a × a).',
            },
            {
              options: ['−{spSq}', '+{spSq}', '−{spTwice}'],
              bar: {
                name: 'slot-expression',
                title: 'Si a = {sp}',
                before: '−',
                slot: 'a',
                after: '²',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si a = {sp}',
                before: '−(',
                slot: '{sp} × {sp}',
                after: ')',
                isNew: true,
                result: '= −{spSq}',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a² cuando a = {sp}.',
              ask: 'Si a = {sp}, ¿cuánto es −a²?',
              ifWrong:
                'Primero multiplica el {sp} por sí mismo. Al final pon el menos.',
              ifRight:
                '¡Correcto! Primero {sp} × {sp} = {spSq} y al final el menos.',
              solution:
                '{sp} × {sp} = {spSq}, y el menos de afuera da −{spSq}.',
            },
            {
              options: ['(−{sm}) × (−{sm})', '−{sm} × {sm}', '(−{sm}) × 2'],
              bar: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '',
                slot: 'a',
                after: '²',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '',
                slot: '(−{sm}) × (−{sm})',
                after: '',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de a² cuando a = −{sm}.',
              ask: 'Si a = −{sm}, ¿cómo queda a²?',
              ifWrong:
                'El −{sm} completo, con su signo, ocupa el lugar de a las dos veces.',
              ifRight: '¡Correcto! La a vale −{sm} las dos veces.',
              solution: 'Cada a se cambia por (−{sm}): (−{sm}) × (−{sm}).',
            },
            {
              options: ['+{smSq}', '−{smSq}', '−{smTwice}'],
              bar: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '',
                slot: '(−{sm}) × (−{sm})',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '',
                slot: '(−{sm}) × (−{sm})',
                after: '',
                result: '= +{smSq}',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de a² cuando a = −{sm}.',
              ask: 'Si a = −{sm}, ¿cuánto es a²?',
              ifWrong: 'Se multiplica, no se suma. Signos iguales dan +.',
              ifRight: '¡Correcto! Si a = −{sm}, a² vale +{smSq}.',
              solution: 'Signos iguales (− y −) dan positivo: +{smSq}.',
            },
            {
              options: ['−{smSq}', '+{smSq}', '+{smTwice}'],
              bar: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '−',
                slot: 'a',
                after: '²',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si a = −{sm}',
                before: '−(',
                slot: '(−{sm}) × (−{sm})',
                after: ')',
                isNew: true,
                result: '= −{smSq}',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −a² cuando a = −{sm}.',
              ask: 'Si a = −{sm}, ¿cuánto es −a²?',
              ifWrong: 'Primero resuelve a². El menos de afuera va al final.',
              ifRight:
                '¡Correcto! a² vale +{smSq}, y el menos de afuera da −{smSq}.',
              solution:
                '(−{sm}) × (−{sm}) = +{smSq}. Con el menos de afuera: −{smSq}.',
            },
          ],
        },
      },
    ],
  },
  {
    id: 'g7-c040',
    number: 11,
    shortName: 'Valor con dos variables',
    objective:
      'Encontrar el valor numérico de expresiones algebraicas con dos variables.',
    bookPage: 50,
    exercises: [
      {
        number: 22,
        page: 50,
        prompt:
          'Si a = -2 y b = 6, encuentre el valor numérico en las expresiones.',
        items: [
          '2a + b',
          '2a - 3b',
          '-a + b',
          '<math><mfrac><mn>5</mn><mn>2</mn></mfrac></math>a + b',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Si x = 3, y = −5:',
          '2x + y = 2 × 3 + (−5)',
          '= 6 + (−5) = 1',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: [
                '2 × {xp} + (−{ym})',
                '2 × (−{ym}) + {xp}',
                '2 × {xp} + {ym}',
              ],
              bar: {
                name: 'slot-expression',
                title: 'Si x = {xp}, y = −{ym}',
                before: '',
                slot: '2x + y',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = {xp}, y = −{ym}',
                before: '',
                slot: '2 × {xp} + (−{ym})',
                after: '',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'Si x = {xp}, y = −{ym}, queremos el valor de 2x + y.',
              ask: '¿Cómo queda al poner los números?',
              ifWrong: 'Cada letra recibe su propio número, con su signo.',
              ifRight: '¡Correcto! El {xp} va en la x y el −{ym} va en la y.',
              solution: 'La x vale {xp} y la y vale −{ym}: 2 × {xp} + (−{ym}).',
            },
            {
              options: ['{sumXY}', '{sumFlip}', '{sumAll}'],
              bar: {
                name: 'vee',
                tokens: ['2', '×', '{xp}', '+', '(−{ym})'],
                steps: [
                  [{ op: 1, result: '{twoX}' }],
                  [{ op: 1, result: '{sumXY}' }],
                ],
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['2', '×', '{xp}', '+', '(−{ym})'],
                steps: [
                  [{ op: 1, result: '{twoX}' }],
                  [{ op: 1, result: '{sumXY}' }],
                ],
              },
              prompt: 'Si x = {xp}, y = −{ym}, queremos el valor de 2x + y.',
              ask: '¿Cuánto es 2x + y?',
              ifWrong:
                'Primero multiplica 2 × {xp}. Después suma el número negativo.',
              ifRight: '¡Correcto! {twoX} + (−{ym}) = {sumXY}.',
              solution: '2 × {xp} = {twoX}, y {twoX} + (−{ym}) = {sumXY}.',
            },
            {
              options: ['{double}', '{doubleFlip}', '{doubleAdd}'],
              bar: {
                name: 'slot-expression',
                title: 'Si y = −{ym}',
                before: '',
                slot: '−2y',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si y = −{ym}',
                before: '',
                slot: '(−2) × (−{ym})',
                after: '',
                isNew: true,
                result: '= {double}',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −2y cuando y = −{ym}.',
              ask: '¿Cuánto es −2y?',
              ifWrong: 'El menos va con el 2. Multiplica y revisa los signos.',
              ifRight: '¡Correcto! Signos iguales dan +.',
              solution:
                '(−2) × (−{ym}): signos iguales dan +, así que es {double}.',
            },
            {
              options: ['{less2y}', '{less2yLeft}', '{less2yFlip}'],
              bar: {
                name: 'vee',
                tokens: ['{xp}', '−', '2', '×', '(−{ym})'],
                steps: [
                  [{ op: 3, result: '{double}', takesSign: true }],
                  [{ op: 1, result: '{less2y}' }],
                ],
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['{xp}', '−', '2', '×', '(−{ym})'],
                steps: [
                  [{ op: 3, result: '{double}', takesSign: true }],
                  [{ op: 1, result: '{less2y}' }],
                ],
              },
              mustBeRight: true,
              prompt: 'Si x = {xp}, y = −{ym}, queremos el valor de x − 2y.',
              ask: '¿Cuánto es x − 2y?',
              ifWrong: 'Primero multiplica −2 por la y. Después suma la x.',
              ifRight: '¡Correcto! {xp} {double} = {less2y}.',
              solution:
                '(−2) × (−{ym}) = {double}, y {xp} {double} = {less2y}.',
            },
            {
              options: ['{opp}', '{oppKept}', '{oppFlip}'],
              bar: {
                name: 'slot-expression',
                title: 'Si x = −{xr}, y = {ys}',
                before: '',
                slot: '−x + y',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = −{xr}, y = {ys}',
                before: '',
                slot: '−(−{xr}) + {ys}',
                after: '',
                isNew: true,
                result: '= {opp}',
              },
              prompt: 'Si x = −{xr}, y = {ys}, queremos el valor de −x + y.',
              ask: 'Repaso: ¿cuánto es −x + y?',
              ifWrong: '−x es el opuesto de la x. Después suma la y.',
              ifRight:
                '¡Correcto! El opuesto de −{xr} es {xr}, y {xr} + {ys} = {opp}.',
              solution: '−(−{xr}) = {xr}, y {xr} + {ys} = {opp}.',
            },
            {
              options: ['{frac}', '{fracFlip}', '{fracHalf}'],
              bar: {
                name: 'slot-expression',
                title: 'Si x = −{even}',
                before: '<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>',
                slot: 'x',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = −{even}',
                before: '<math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>',
                slot: '(−{even})',
                after: '',
                isNew: true,
                result: '= {frac}',
              },
              prompt:
                'Queremos el valor de <math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>x cuando x = −{even}.',
              ask: '¿Cuánto es <math><mfrac><mn>3</mn><mn>2</mn></mfrac></math>x?',
              ifWrong:
                'Multiplica 3 por la x y divide entre 2. Revisa el signo.',
              ifRight:
                '¡Correcto! 3 × (−{even}) = −{triple}, y −{triple} entre 2 es {frac}.',
              solution:
                '3 × (−{even}) = −{triple}, y −{triple} entre 2 es {frac}.',
            },
          ],
        },
      },
      {
        number: 23,
        page: 50,
        prompt:
          'Si a = 3 y b = -6, encuentre el valor numérico en las expresiones.',
        items: [
          '2a + 3b',
          'a - b',
          'a - 2b',
          '-2a + <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>b',
        ],
        // A model to copy the form, with numbers that are not in the task
        notebookExample: [
          'Si x = 4, y = −5:',
          'x − y = 4 + (−1) × (−5)',
          '= 4 + 5 = 9',
        ],
        practiceTemplate: {
          type: 'substitute',
          sameNumbers: true,
          cases: [
            {
              options: ['−1', '+1', '0'],
              bar: {
                name: 'slot-expression',
                title: 'Mira la y',
                before: 'x',
                slot: '−y',
                after: '',
              },
              solved: {
                name: 'slot-expression',
                title: 'Mira la y',
                before: 'x +',
                slot: '(−1) × y',
                after: '',
                isNew: true,
              },
              mustBeRight: true,
              prompt: 'En x − y no se ve ningún número junto a la y.',
              ask: '¿Qué número multiplica a la y?',
              ifWrong:
                'Sin número a la vista, la letra está multiplicada por un uno. Mira el signo.',
              ifRight: '¡Correcto! −y es (−1) × y.',
              solution:
                'Hay un uno escondido, con el signo menos: x − y es x + (−1) × y.',
            },
            {
              options: ['{oneY}', '{oneYKept}', '{oneYAdd}'],
              bar: {
                name: 'slot-expression',
                title: 'Si y = −{uy}',
                before: '',
                slot: '−y',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si y = −{uy}',
                before: '',
                slot: '(−1) × (−{uy})',
                after: '',
                isNew: true,
                result: '= {oneY}',
              },
              mustBeRight: true,
              prompt: 'Queremos el valor de −y cuando y = −{uy}.',
              ask: '¿Cuánto es −y?',
              ifWrong: '−y es (−1) × y. Multiplica y revisa los signos.',
              ifRight: '¡Correcto! Signos iguales dan +.',
              solution:
                '(−1) × (−{uy}): signos iguales dan +, así que es {oneY}.',
            },
            {
              options: ['{minusY}', '{minusYLeft}', '{minusYFlip}'],
              bar: {
                name: 'vee',
                tokens: ['{ux}', '−', '1', '×', '(−{uy})'],
                steps: [
                  [{ op: 3, result: '{oneY}', takesSign: true }],
                  [{ op: 1, result: '{minusY}' }],
                ],
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['{ux}', '−', '1', '×', '(−{uy})'],
                steps: [
                  [{ op: 3, result: '{oneY}', takesSign: true }],
                  [{ op: 1, result: '{minusY}' }],
                ],
              },
              mustBeRight: true,
              prompt: 'Si x = {ux}, y = −{uy}, queremos el valor de x − y.',
              ask: '¿Cuánto es x − y?',
              ifWrong: 'Primero multiplica −1 por la y. Después suma la x.',
              ifRight: '¡Correcto! {ux} {oneY} = {minusY}.',
              solution: '(−1) × (−{uy}) = {oneY}, y {ux} {oneY} = {minusY}.',
            },
            {
              options: ['{minus2y}', '{minus2yLeft}', '{minus2yFlip}'],
              bar: {
                name: 'vee',
                tokens: ['{ux}', '−', '2', '×', '(−{uy})'],
                steps: [
                  [{ op: 3, result: '{twoY}', takesSign: true }],
                  [{ op: 1, result: '{minus2y}' }],
                ],
                unknown: true,
              },
              solved: {
                name: 'vee',
                tokens: ['{ux}', '−', '2', '×', '(−{uy})'],
                steps: [
                  [{ op: 3, result: '{twoY}', takesSign: true }],
                  [{ op: 1, result: '{minus2y}' }],
                ],
              },
              mustBeRight: true,
              prompt: 'Si x = {ux}, y = −{uy}, queremos el valor de x − 2y.',
              ask: '¿Cuánto es x − 2y?',
              ifWrong: 'Primero multiplica −2 por la y. Después suma la x.',
              ifRight: '¡Correcto! {ux} {twoY} = {minus2y}.',
              solution: '(−2) × (−{uy}) = {twoY}, y {ux} {twoY} = {minus2y}.',
            },
            {
              options: ['{both}', '{bothFlip}', '{bothAll}'],
              bar: {
                name: 'slot-expression',
                title: 'Si x = {ux}, y = −{uy}',
                before: '',
                slot: '2x + 3y',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = {ux}, y = −{uy}',
                before: '',
                slot: '2 × {ux} + 3 × (−{uy})',
                after: '',
                isNew: true,
                result: '= {both}',
              },
              prompt: 'Si x = {ux}, y = −{uy}, queremos el valor de 2x + 3y.',
              ask: 'Repaso: ¿cuánto es 2x + 3y?',
              ifWrong:
                'Multiplica cada letra por su número, con su signo. Después suma.',
              ifRight: '¡Correcto! {ux2} − {uy3} = {both}.',
              solution:
                '2 × {ux} = {ux2} y 3 × (−{uy}) = −{uy3}. Entonces {ux2} − {uy3} = {both}.',
            },
            {
              options: ['{mix}', '{mixHalf}', '{mixFlip}'],
              bar: {
                name: 'slot-expression',
                title: 'Si x = {ux}, y = −{uEven}',
                before: '',
                slot: '−2x + <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>y',
                after: '',
                result: '= ?',
              },
              solved: {
                name: 'slot-expression',
                title: 'Si x = {ux}, y = −{uEven}',
                before: '',
                slot: '(−2) × {ux} + <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>(−{uEven})',
                after: '',
                isNew: true,
                result: '= {mix}',
              },
              prompt:
                'Si x = {ux}, y = −{uEven}, queremos el valor de −2x + <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>y.',
              ask: '¿Cuánto es −2x + <math><mfrac><mn>1</mn><mn>2</mn></mfrac></math>y?',
              ifWrong:
                'Calcula por separado −2 por la x y la mitad de la y. Después junta.',
              ifRight: '¡Correcto! −{ux2} − {uh} = {mix}.',
              solution:
                '(−2) × {ux} = −{ux2} y la mitad de −{uEven} es −{uh}. Juntos dan {mix}.',
            },
          ],
        },
      },
    ],
  },
];
