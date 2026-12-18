// Unit 5, Lesson 2: construction of angles. Moved from the catalog as it was (ADR 0021); help,
// answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c077',
    number: 1,
    shortName: 'Bisectriz',
    objective: 'Construir la bisectriz de un ángulo.',
    bookPage: 106,
    exercises: [
      // Figure in the book: Three angles: a) BPA, b) CPA, c) BPA.
      {
        number: 1,
        page: 107,
        prompt:
          'Usando la propiedad vista del rombo, construya la bisectriz de los siguientes ángulos con regla y compás.',
        items: ['∠BPA', '∠CPA', '∠BPA'],
        inClass: true,
        // The book's three angles, to copy: the letters are the end of the
        // first side, the vertex and the end of the second one
        itemIllustrations: [
          { name: 'angle', letters: ['B', 'P', 'A'], degrees: 76 },
          { name: 'angle', letters: ['A', 'P', 'C'], degrees: 53, slant: 127 },
          { name: 'angle', letters: ['B', 'P', 'A'], degrees: 126 },
        ],
        // The angle is made by the app (ADR 0165); the book's angles are not copied
        practiceTemplate: {
          type: 'angle-bisect',
          step: {
            question: 'Construya la bisectriz del ∠{name}.',
            label: 'Bisectriz',
            solution:
              'La bisectriz del ∠{name} es el rayo que pasa por donde se cruzan los arcos.',
            equation: ['Bisectriz del ∠{name}'],
            ifMistake: {
              wrong:
                'La bisectriz sale de Q y pasa por donde se cruzan los dos últimos arcos.',
            },
          },
          cases: [
            {
              prompt: 'Construya la bisectriz con el compás.',
              ifRight: '¡Bien! El rayo pasa por donde se cruzan los arcos.',
              solution:
                'Arco desde Q, arcos desde A y B, y el rayo desde Q por el cruce.',
            },
            {
              prompt: 'Construya la bisectriz con el compás.',
              ifRight: '¡Bien! El rayo pasa por donde se cruzan los arcos.',
              solution:
                'Arco desde Q, arcos desde A y B, y el rayo desde Q por el cruce.',
            },
          ],
        },
      },
    ],
  },
];
