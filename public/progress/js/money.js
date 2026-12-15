/**
 * @file Money problems (exercise 2.1, ADR 0144): `n` equal things at `x` each,
 * one thing at `c`, and `T` paid in all. Pure functions: the numbers of a
 * problem, and the words of its statement.
 */

/**
 * A thing that is bought. `gender` picks the article (un lápiz, una regla).
 * @typedef {{ singular: string, plural: string, gender: 'm' | 'f' }} Thing
 */

/** @type {Thing[]} */
export const THINGS = [
  { singular: 'lápiz', plural: 'lápices', gender: 'm' },
  { singular: 'cuaderno', plural: 'cuadernos', gender: 'm' },
  { singular: 'regla', plural: 'reglas', gender: 'f' },
  { singular: 'borrador', plural: 'borradores', gender: 'm' },
  { singular: 'bolígrafo', plural: 'bolígrafos', gender: 'm' },
  { singular: 'libreta', plural: 'libretas', gender: 'f' },
  { singular: 'goma', plural: 'gomas', gender: 'f' },
  { singular: 'marcador', plural: 'marcadores', gender: 'm' },
];

/** Common first names; never the name of a real pupil. */
export const BUYERS = ['Ana', 'Luis', 'María', 'Carlos', 'Sofía', 'Pedro'];

/**
 * The numbers of a money problem.
 * - `n` equal things, at `x` lempiras each.
 * - One other thing at `c` lempiras.
 * - `total = n·x + c` is what was paid.
 * - `thing`, `lone` and `buyer` are positions in THINGS and BUYERS.
 * - `loneFirst`: the statement names the other thing first (`15 + 3x`).
 * @typedef {{ n: number, x: number, c: number, total: number, thing: number, lone: number, buyer: number, loneFirst: boolean }} MoneyNumbers
 */

// (n, x, c) of the task, the example and the extra of the guide
const USED = ['3,10,15', '3,9,14', '2,30,15'];

/**
 * The numbers of a money problem. `x` is never `c` or `n·x`, so the three
 * prices offered in the answer step differ; `c ≥ 10 > n`, so the equation with
 * the numbers swapped (`15x + 3`) is never the right one.
 * @param {(min: number, max: number) => number} randomBetween - A whole number
 *   from `min` to `max`, both included.
 * @returns {MoneyNumbers} The numbers.
 */
export function moneyNumbers(randomBetween) {
  let numbers;
  do {
    const n = randomBetween(2, 5);
    const x = randomBetween(5, 40);
    const c = randomBetween(10, 80);
    const thing = randomBetween(0, THINGS.length - 1);
    // The other thing is any one but the first: skip over it
    const other = randomBetween(0, THINGS.length - 2);
    numbers = {
      n,
      x,
      c,
      total: n * x + c,
      thing,
      lone: other >= thing ? other + 1 : other,
      buyer: randomBetween(0, BUYERS.length - 1),
      loneFirst: randomBetween(0, 1) === 1,
    };
  } while (!isFair(numbers));
  return numbers;
}

/**
 * Whether the numbers follow the rules of ADR 0144.
 * @param {MoneyNumbers} numbers - The problem.
 * @returns {boolean} True when it can be used.
 */
function isFair({ n, x, c, total }) {
  return (
    total <= 250 && c !== x && c !== n * x && !USED.includes([n, x, c].join())
  );
}

const NBSP = ' ';

/** @param {number} amount @returns {string} E.g. "45 lempiras", never split. */
const lempiras = (amount) => `${amount}${NBSP}lempiras`;

/**
 * The words of a problem, to fill the blanks of its texts.
 * @param {MoneyNumbers} numbers - The problem.
 * @returns {Record<string, string | number>} Blanks and what goes in them.
 */
export function moneyWords(numbers) {
  const { n, c, total, thing, lone, buyer, loneFirst } = numbers;
  const group = THINGS[thing];
  const other = THINGS[lone];
  const one = (t) => `${t.gender === 'f' ? 'una' : 'un'} ${t.singular}`;
  const groupText = `${n} ${group.plural}`;
  const loneText = `${one(other)} de ${lempiras(c)}`;
  return {
    name: BUYERS[buyer],
    count: n,
    things: group.plural,
    thing: group.singular,
    oneThing: one(group),
    loneOf: `${other.gender === 'f' ? 'de la' : 'del'} ${other.singular}`,
    price: c,
    equation: moneyEquations(numbers).right,
    group: `${n}x`,
    repeated: Array(n).fill('x').join(`${NBSP}+${NBSP}`),
    paid: lempiras(total),
    purchase: loneFirst
      ? `${loneText} y ${groupText}`
      : `${groupText} y ${loneText}`,
  };
}

/**
 * The equation of a problem and the three mistakes pupils make (ADR 0144). All
 * follow the order of the statement, so the word order gives nothing away.
 * @param {MoneyNumbers} numbers - The problem.
 * @returns {{ right: string, forgotten: string, added: string, swapped: string }}
 *   The right one; `x + 15` (the 3 forgotten); `3 + x + 15` (the data added);
 *   `15x + 3` (the number multiplies the wrong thing).
 */
export function moneyEquations({ n, c, total, loneFirst }) {
  const equals = `${NBSP}=${NBSP}${total}`;
  const plus = `${NBSP}+${NBSP}`;
  // Two terms in the order of the statement: the other thing, or the group
  const written = (group, lone) =>
    (loneFirst ? [lone, group] : [group, lone]).join(plus) + equals;
  return {
    right: written(`${n}x`, `${c}`),
    forgotten: written('x', `${c}`),
    added: written(`${n}${plus}x`, `${c}`),
    swapped: written(`${c}x`, `${n}`),
  };
}
