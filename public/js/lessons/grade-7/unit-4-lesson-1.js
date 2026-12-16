// Unit 4, Lesson 1: points, lines and planes. Moved from the catalog as it was
// (ADR 0021); help, answer keys and practice come class by class.

export const CLASSES = [
  {
    id: 'g7-c070',
    number: 1,
    shortName: 'Punto, recta y plano',
    objective:
      'Explorar la noción de punto, recta y plano. Designar y trazar puntos, rectas y planos. Dar ejemplos de objetos que sugieren la idea de punto, recta y plano.',
    bookPage: 86,
    // The book has no exercises in this class
    exercises: [],
    // Only a practice (ADR 0080): the book only explains the three ideas
    introPractice: {
      number: 0,
      keyIdea:
        'Una recta no tiene principio ni fin. Se nombra con dos de sus puntos (recta AB) o con una minúscula (recta ℓ). Un plano se nombra con una mayúscula (plano P).',
      practiceTemplate: {
        type: 'lines',
        cases: [
          {
            step: 'draw',
            mustBeRight: true,
            prompt: 'Traza la recta que pasa por {a} y {b}.',
            hint: 'Toca {a} y después {b}.',
            ifWrong:
              'Toca el punto {a} y después el punto {b}: la recta debe pasar por los dos.',
            ifRight:
              '¡Correcto! Es la recta {a}{b}, o recta ℓ. Las flechas dicen que sigue sin fin.',
            solution:
              'Toca el punto {a} y después el punto {b}. La recta pasa por los dos y sigue hacia los dos lados.',
          },
          {
            step: 'length',
            prompt: 'Mira la recta ℓ.',
            ask: '¿Cuánto mide?',
            ifRight:
              '¡Correcto! La pizarra se acaba, pero la recta sigue: no tiene principio ni fin.',
            solution:
              'La recta no tiene principio ni fin, aunque el dibujo sí se acabe. Por eso no se puede medir.',
          },
          {
            step: 'name',
            prompt: 'Esta es la recta {a}{b}.',
            ask: '¿Cuál es otro nombre de la misma recta?',
            ifRight:
              '¡Correcto! {c} y {a} están en la recta: con dos de sus puntos basta, en cualquier orden.',
            solution:
              'Una recta se nombra con dos puntos que estén en ella: recta {c}{a}. Con una sola mayúscula no, y {d} está fuera.',
          },
          {
            step: 'plane',
            prompt: 'Imagina que esta figura sigue sin fin hacia todos lados.',
            ask: '¿Qué representa?',
            ifRight:
              '¡Correcto! Es el plano P: una superficie plana que no se acaba.',
            solution:
              'El paralelogramo representa un plano. Se nombra con una mayúscula: plano P.',
          },
        ],
      },
    },
  },
];
