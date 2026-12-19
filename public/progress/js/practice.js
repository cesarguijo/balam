// The practice of a class: questions made from templates (ADR 0022) or written
// in the lesson file (ADR 0051).

import { askedEnds } from './mediatrix.js';
import {
  boardGoalMet,
  isOnLine,
  isSameLine,
  segmentGoalMet,
  segmentOffByOne,
} from './geometry.js';
import {
  answerFromLines,
  bisectorMistake,
  linesFromAnswer,
} from './bisectors.js';
import { collinearMistake } from './collinear.js';
import { rayMistake } from './rays.js';
import { checkDrawing, givenLabels } from './segment-steps.js';
import {
  checkedKind,
  choiceSegments,
  pointMistake,
} from './midpoint-choice.js';
import { placeSegments } from './congruent-choice.js';
import {
  ANGLE_KINDS,
  measureOf,
  measureWords,
  nameChoices,
  reasonChoices,
} from './angle-practice.js';
import {
  examValues,
  isProducedTopic,
  producedQuestion,
} from './review-exam.js';
import {
  asAddition,
  markChanges,
  opposite,
  writeShort,
  writeSum,
  writeTerms,
} from './flip.js';
import { asProduct, writeDivisor } from './invert.js';
import {
  correctMoves,
  expandedNumbers,
  joinedNumbers,
  timesTen,
  timesTenOptions,
  timesHundred,
  timesHundredOptions,
  factorOptions,
  transposedEquation,
  writeMoves,
} from './transpose.js';
import {
  likeFractionEquation,
  joinedRight,
  moveOptions,
  joinOptions,
  xOptions,
  checkOptions,
  fractionName,
  fractionHtml as likeFractionHtml,
  writeFractionTerms,
  writeFractionEquation,
} from './like-fractions.js';
import {
  commonMultiples,
  commonOptions,
  lcm,
  lcmOptions,
  multiples,
  multiplesOptions,
  multiplyOptions,
  wholeEquation,
} from './unlike-fractions.js';
import {
  askedSide,
  checkOptions as twoTermCheckOptions,
  expandOptions,
  multiplied as twoTermMultiplied,
  multiplyOptions as twoTermMultiplyOptions,
  needsOptions,
  simplifyOptions,
  twoTermHtml,
  writeTerms as writeTwoTerms,
} from './two-term-fractions.js';
import {
  checkOptions as severalCheckOptions,
  joinOptions as severalJoinOptions,
  multiplied as severalMultiplied,
  multiplyOptions as severalMultiplyOptions,
  oneTermHtml,
  solutionOf as severalSolution,
  whichTermsOptions,
  wholeOptions,
} from './several-fractions.js';
import { BUYERS, THINGS, moneyEquations, moneyWords } from './money.js';
import {
  PEOPLE,
  THINGS as SHARED_THINGS,
  sharingCases,
  sharingEquations,
} from './sharing.js';
import {
  MEDIA,
  PLACES,
  catchUpDistances,
  catchUpEquations,
  catchUpGap,
  catchUpSolution,
  timeText,
} from './catch-up.js';
import {
  GOODS,
  LENGTHS,
  amountText,
  comparisonEquations,
  comparisonLong,
  comparisonWidths,
} from './comparison.js';
import { keepTogether } from '../../js/utils.js';
import { polynomialValues } from './polynomials.js';
import {
  polynomialProductValues,
  productSteps,
} from './polynomial-products.js';
import {
  divisionSteps,
  polynomialDivisionValues,
} from './polynomial-divisions.js';
import {
  combinationSteps,
  polynomialCombinationValues,
} from './polynomial-combinations.js';
import {
  fractionSteps,
  polynomialFractionValues,
} from './polynomial-fractions.js';
import { degreeSteps } from './degree-steps.js';
import {
  columnSteps,
  differenceSteps,
  mixedSteps,
  otherColumnSteps,
  likeTermsSteps,
  oppositeSteps,
  polynomialSumValues,
  subtractionSteps,
} from './polynomial-sums.js';
import { longDivision } from './long-division.js';

/**
 * One way to fill the template: the phrase and the sign it gives.
 * @typedef {object} SignCase
 * @property {string} phrase - Phrase for the {phrase} blank, e.g. "antes", "más baja", "al Sur".
 * @property {'+' | '-'} sign - Sign of the answer, e.g. "-".
 * @property {string} [ifRight] - Feedback after a right answer.
 * @property {string} [solution] - This question solved, with its numbers; {n} is the
 *   number. Shown after a mistake and by the bulb.
 */

/**
 * A sentence whose answer is a number with a sign.
 * @typedef {object} SignTemplate
 * @property {'sign'} type - Which function fills it (`fillTemplate`).
 * @property {string} template - e.g. "Expresa {n} minutos {phrase} de ahora."
 * @property {string} [unit] - Unit added to the answer, e.g. "km" gives "-3 km".
 * @property {SignCase[]} cases - The ways to fill it.
 */

/**
 * A sentence with a value with a sign, and two answers to choose from.
 * @typedef {object} PickCase
 * @property {'+' | '-'} sign - Sign of the value, e.g. "-" for -25.
 * @property {string} answer - The right option, e.g. "Bajo el nivel del mar".
 * @property {string} other - The wrong option.
 * @property {string} [ifRight] - Feedback after a right answer.
 * @property {string} [solution] - The question solved; {value} is the value.
 */

/**
 * @typedef {object} PickTemplate
 * @property {'pick'} type
 * @property {string} template - e.g. "Un submarino está en {value}. ¿Está sobre o bajo?"
 * @property {string} [unit] - Unit after the number, e.g. "m".
 * @property {PickCase[]} cases
 */

/**
 * Two signed numbers, or absolute values, and the sign that goes between them.
 * @typedef {object} CompareSide
 * @property {'+' | '-'} sign
 * @property {boolean} [abs] - True for |value|, e.g. |-6|.
 */

/**
 * @typedef {object} CompareTemplate
 * @property {'compare'} type
 * @property {string} template - Always "{left} ___ {right}".
 * @property {{ left: CompareSide, right: CompareSide }[]} cases
 */

/**
 * The distance to zero of a signed number, e.g. |-12|.
 * @typedef {object} AbsoluteTemplate
 * @property {'absolute'} type
 * @property {string} template - "Encuentra |{value}|."
 * @property {{ sign: '+' | '-' }[]} cases
 */

/**
 * A number asked as "es entero" or "NO es entero", next to a decimal or an
 * integer for the wrong option.
 * @typedef {object} IntegerTemplate
 * @property {'integer'} type
 * @property {string} template - "¿Cuál de estos números {ask}?"
 * @property {{ ask: string, sign: '+' | '-', kind: 'integer' | 'decimal' }[]} cases
 */

/**
 * An arrow on the number line, from -5 to +5: which number it marks.
 * @typedef {object} ArrowTemplate
 * @property {'arrow'} type
 * @property {string} template - "¿Qué número marca la flecha?"
 * @property {{ sign: '+' | '-', ifRight: string, solution: string }[]} cases -
 *   Their texts may use `{value}` (e.g. -2) and `{places}` (e.g. "2 lugares").
 */

/**
 * A decimal written as a fraction.
 * @typedef {object} FractionTemplate
 * @property {'fraction'} type
 * @property {string} template - "Escribe {decimal} como fracción."
 * @property {{ sign: '+' | '-' }[]} cases
 */

/**
 * A fraction that is an integer or not.
 * @typedef {object} RationalTemplate
 * @property {'rational'} type
 * @property {string} template - "¿Qué es {fraction}?"
 * @property {{ kind?: 'whole' | 'fraction', sign?: '-' }[]} cases - `kind` forces
 *   an integer (8/4) or a non-integer (3/4); without it the numbers decide.
 */

/**
 * The box where a number goes: natural, integer or rational.
 * @typedef {object} SetTemplate
 * @property {'set'} type
 * @property {string} template - "¿En qué caja va {value}?"
 * @property {{ kind: 'natural' | 'integer' | 'rational', ifRight: string, solution: string }[]} cases
 */

/**
 * A fraction that can be simplified, asked in two ways: the number to divide
 * top and bottom by (`ask: 'factor'`), or the simplest fraction (`ask: 'simple'`).
 * Its texts may have the blanks {top}, {bottom} (the fraction as given),
 * {smallTop}, {smallBottom} (simplified), {factor} and {fraction} / {simple}.
 * @typedef {object} SimplifyTemplate
 * @property {'simplify'} type
 * @property {{ ask: 'factor' | 'simple', prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * In any template, a case with `sameAsBefore: true` is another step of the
 * problem before it, so it keeps its numbers (ADR 0135).
 *
 * A division asked in several ways (ADR 0052). Its texts may have the blanks
 * {divisor}, {quotient}, {dividend} and {fraction}.
 * @typedef {object} DivisionTemplate
 * @property {'division'} type - Which function fills it (`fillTemplate`).
 * @property {boolean} [sameNumbers] - True to ask every case with the same numbers.
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A number to place on the number line, every 0.5 from -3 to +3 (ADR 0066). Its
 * texts may use `{value}` (e.g. -1.5) and `{where}` (e.g. "a la mitad entre -2 y -1").
 * @typedef {object} PointTemplate
 * @property {'point'} type
 * @property {string} template - "Mueve el punto hasta {value}."
 * @property {{ sign: '+' | '-', ifRight: string, solution: string }[]} cases
 */

/**
 * One step of the ladder, from reading an arrow to drawing both (ADR 0067).
 * @typedef {object} JumpsCase
 * @property {'read' | 'second' | 'sum' | 'finish' | 'draw'} step
 * @property {('+' | '-')[]} signs - Of the first and the second number.
 * @property {string} prompt - May use {operation}, {first}, {second}, {result}.
 * @property {string} [hint] - The one idea needed, shown before answering.
 * @property {string} ifRight
 * @property {string} solution
 */

/**
 * @typedef {object} JumpsTemplate
 * @property {'jumps'} type
 * @property {JumpsCase[]} cases
 */

/**
 * Multiplying as the same arrow again and again (ADR 0080). `numbers` are the
 * speed and the time; a negative time is "before". A "choose" case has its
 * options written, the right one first.
 * @typedef {object} RepeatTemplate
 * @property {'repeat'} type
 * @property {{ step: 'where' | 'choose' | 'product', numbers: number[], mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, options?: string[], ifRight: string, solution: string }[]} cases
 */

/**
 * A product of the same number, written as a power (ADR 0092). Each case says
 * how many `factors` it uses (2 or 3; without it, the app's number) and, with
 * `expand`, goes the other way: from the power to the product. The app gives
 * the base. The texts may use {product} (4 × 4), {power} (4²), {base},
 * {factors} and {name} ("al cuadrado" or "al cubo").
 * @typedef {object} PowerTemplate
 * @property {'power'} type
 * @property {{ factors?: 2 | 3, expand?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A power with a negative base, with or without parentheses (ADR 0093). Each
 * case says how many `factors` it uses (2 or 3), whether it is `negative` and
 * what is asked: the 'expand'ed product or the 'result'. A case without
 * `parens` uses the app's choice. The app gives the size. The texts may use
 * {power} ((-3)² or -3²), {size}, {factors}, {expanded} and {result}.
 * @typedef {object} SignedPowerTemplate
 * @property {'signed-power'} type
 * @property {{ factors: 2 | 3, negative?: boolean, parens?: boolean, step: 'expand' | 'result', prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Grouping a number that repeats (ADR 0097): a × b + a × c = a × (b + c).
 * Each case gives the `side` of the repeated number ('front' or 'back'), the
 * operation `op` ('+' or '-') and what is asked (`step`): 'which' number
 * repeats, how to 'group' it, or the 'value'. With `decimals`, the two other
 * numbers are decimals whose sum is whole; with `dots`, the question draws
 * the dots of both groups. The texts may use {given}, {marked} (the repeated
 * number in blue), {grouped}, {markedGrouped}, {inside} (the parentheses'
 * result), {repeated}, {first}, {second} (the other two) and {result}.
 * @typedef {object} GroupTemplate
 * @property {'group'} type
 * @property {{ step: 'which' | 'group' | 'value', side: 'front' | 'back', op: '+' | '-', decimals?: boolean, dots?: boolean, prompt: string, ask: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Comparing with a reference (ADR 0098): each grade is written as how many
 * points it is over (+) or under (-) the reference, and the sign of the sum
 * says if the student passes: 0 or more passes. Each case gives the `shape`
 * of the differences ('low', 'high' and 'level': one grade under, over or
 * at the reference; 'two': two grades that add up to 0; 'zero', 'over' and
 * 'under': four grades whose sum is 0, positive or negative) and what is
 * asked (`step`): the 'diff' of the first grade, the 'grade' that has a
 * difference, the 'sum' of the differences, or whether the student passes
 * ('pass'). The app gives three different sizes. The texts may use
 * {reference}, {grades}, {diffs}, {expression}, {sum}, {firstGrade},
 * {firstDiff} and {size} (the points of the first difference, without sign).
 * @typedef {object} ReferenceTemplate
 * @property {'reference'} type
 * @property {number} [part] - Practice of the exercise it belongs to, from 1.
 * @property {number} reference - The grade to compare with, e.g. 70.
 * @property {string} [passed] - Option for passing, e.g. "Sí aprobó".
 * @property {string} [failed] - Option for failing, e.g. "No aprobó".
 * @property {{ step: 'diff' | 'grade' | 'sum' | 'pass', shape: 'low' | 'high' | 'level' | 'two' | 'zero' | 'over' | 'under', prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * The order of the operations (ADR 0095, 0096): first the parentheses, then × and ÷,
 * then + and -. Each case gives the `shape` of the operation and the `kind` of
 * question: the 'whole' result, 'which' operation goes first, or the result of
 * one `step` (from 0). 'times-first' uses `op` ('+' or '-'). The app gives five
 * sizes. With `show: 'all'` the whole V is drawn before asking (a worked
 * example). The texts may use {given}, {answer} and {result}.
 * @typedef {object} OrderTemplate
 * @property {'order'} type
 * @property {boolean} [sameNumbers] - True if every case uses the same numbers.
 * @property {{ shape: 'times-first' | 'parens-end' | 'layers' | 'brackets', op?: '+' | '-', kind: 'whole' | 'which' | 'step', step?: number, show?: 'all', prompt: string, ask: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A division turned into a multiplication, inside a chain of three numbers
 * (ADR 0094). Each case gives the three `signs` (the whole number, the
 * fraction and the last number) and the `form` of the operation: 'middle' is
 * x ÷ fraction × y, 'end' is x × y ÷ fraction. The `step` says what is asked:
 * a whole number 'times' a fraction, to 'convert' the division, the 'sign' of
 * the result, the 'value' without sign or the 'whole' result. The app gives
 * the numbers. The texts may use {given}, {converted}, {product}, {value},
 * {result}, {y}, {top} and {bottom}; {markedGiven} and {markedConverted} mark
 * what changes: the operation and the fraction.
 * @typedef {object} DivideChainTemplate
 * @property {'divide-chain'} type
 * @property {boolean} [sameNumbers] - True if every case uses the same numbers.
 * @property {{ step: 'times' | 'convert' | 'sign' | 'value' | 'whole', signs?: string[], form?: 'middle' | 'end', prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A product of three numbers, done two at a time (ADR 0085). Each case gives
 * the three `signs`; the app gives the sizes. The `step` says what is asked:
 * the 'first' product, the 'second' one or the 'whole' thing. With `one`, the
 * middle number is 1. The texts may use {given}, {pair}, {marked} (the first pair
 * marked), {halfway}, {markedHalf} (the first result marked), {first} and
 * {result}.
 * @typedef {object} ChainTemplate
 * @property {'chain'} type
 * @property {boolean} [sameNumbers] - True if every case uses the same sizes.
 * @property {{ step: 'first' | 'second' | 'whole', signs: string[], one?: boolean, mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A multiplication written as a division (ADR 0086). Each case gives the
 * `signs` of the two factors; the app gives the sizes. `by` says which factor
 * divides: the 'second' or the 'first'. The `step` says what is asked: to
 * 'complete' the division, or to 'choose' it among written ones. The texts may
 * use {given} (the multiplication), {division} (the division to complete),
 * {answer} and {divisor}.
 * @typedef {object} InverseTemplate
 * @property {'inverse'} type
 * @property {{ step: 'complete' | 'choose', signs: string[], by: 'first' | 'second', mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A division of two numbers with the same sign, checked by multiplying
 * (ADR 0087). Each case gives the `signs` of the dividend and the divisor; the
 * app gives the sizes. The `step` says what is asked: to 'complete' the
 * division, or a 'multiply' of the two signed numbers mixed in. The texts may
 * use {division}, {dividend}, {divisor}, {answer} and {operation} (the
 * multiplication).
 * @typedef {object} QuotientTemplate
 * @property {'quotient'} type
 * @property {{ step: 'complete' | 'multiply', signs: string[], mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A fraction turned into a decimal by dividing (ADR 0089, practice 4). Each
 * case says which `fraction` it uses ('exact', 'repeating' with one digit that
 * repeats, or 'twoDigits' that repeat) and which `step` it asks: 'as-division'
 * (which division the fraction is), 'decimal' (the decimal), 'sign' (the
 * decimal of the negative fraction) or 'repeats' (what happens when a
 * remainder comes back; the case writes its `options`, the right one first).
 * `drawing` is how many pieces of the division are drawn before answering
 * (see `divisionCells`); without it, no drawing, except in 'repeats', which
 * draws all. The texts may use {fraction}, {division}, {top}, {bottom},
 * {decimal}, {remainder} (the one that comes back) and {period}.
 * @typedef {object} FractionDecimalTemplate
 * @property {'fraction-decimal'} type
 * @property {number} [part] - Practice of the exercise it belongs to, from 1.
 * @property {{ step: 'as-division' | 'decimal' | 'sign' | 'repeats', fraction: 'exact' | 'repeating' | 'twoDigits', drawing?: number, options?: string[], mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A long division, asked one piece at a time, in the order of the notebook
 * (ADR 0089, 0090). Each case says which `step` it asks: 'fits' (how many
 * times the divisor fits), 'multiply' (that digit × the divisor), 'subtract'
 * (the remainder), 'bring-down' (the number that is left with the next digit
 * beside it), 'next-fits' and 'next-multiply' (the same, for the second digit
 * of the quotient), 'check' (quotient × divisor + remainder) or 'whole' (the
 * whole quotient). The drawing shows what the child already found, and adds
 * the answer once it is right. The texts may use {division}, {dividend},
 * {divisor}, {first} (the number the first step divides), {second} (the digit
 * that comes down), {rest} (what is left to divide with it), {digit} (the
 * first digit of the quotient), {next} (the second one), {product},
 * {nextProduct}, {remainder} and {quotient}.
 * @typedef {object} LongDivisionTemplate
 * @property {'long-division' | 'long-division-bring-down' | 'long-division-point' | 'long-division-decimals'} type -
 *   The first has a dividend with one step (17 ÷ 5); the second, two steps
 *   (75 ÷ 3); the third goes on after the point once, with one decimal
 *   (9 ÷ 2 = 4.5); the fourth, with two (7 ÷ 4 = 1.75).
 * @property {boolean} [sameNumbers] - True to ask every case with the same numbers.
 * @property {number} [part] - Practice of the exercise it belongs to, from 1.
 * @property {{ step: 'fits' | 'multiply' | 'subtract' | 'bring-down' | 'next-fits' | 'next-multiply' | 'check' | 'whole', mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * The sign of a product, first without numbers (ADR 0081). Somebody walks `east`
 * or `west` every minute: where is she `after` or `before`? The child taps a
 * side of the line; `options` are written, West first, as on the line. A case
 * with `numbers` asks their product, e.g. [-4, -3] for (-4) × (-3). A case with
 * neither asks to choose a law: the first written option is the right one.
 * @typedef {object} SignsTemplate
 * @property {'signs'} type
 * @property {{ walk?: 'east' | 'west', when?: 'after' | 'before', numbers?: number[], mustBeRight?: boolean, mirror?: boolean, illustration?: object, solutionIllustration?: object, optionWords?: string[][], prompt: string, ask?: string, hint?: string, options?: string[], ifRight: string, solution: string }[]} cases
 */

/**
 * @typedef {object} CrossingTemplate
 * @property {'crossing'} type
 * @property {{ step: 'end' | 'arrow' | 'choose' | 'result', numbers: number[], mustBeRight?: boolean, prompt: string, hint?: string, options?: string[], ifRight: string, ifWrong?: string, solution: string }[]} cases
 */

/**
 * A sum of two numbers with sign, calculated without the number line. Its texts
 * may use {operation}, {result}, and the sizes without sign: {big}, {small},
 * {total} (added) and {difference} (subtracted).
 * @typedef {object} AddTemplate
 * @property {'add'} type
 * @property {{ signs: ('+' | '-')[], prompt: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * A long sum solved with two boxes, positives and negatives (ADR 0070). `step`
 * is what the child does: count the numbers of one sign, move them to their box,
 * `add` each box, add both `total`s, or `all` of it. 'move' (every number) and
 * 'sums' (each box, then both) are used by ConvertTemplate. Its texts may use
 * {operation}, {positives}, {negatives}, {positive}, {negative}, {last} (the sum
 * of both totals) and {result}.
 * @typedef {object} BoxesTemplate
 * @property {'boxes'} type
 * @property {boolean} [sameNumbers] - True to ask every case with the same numbers.
 * @property {{ step: 'count-positive' | 'count-negative' | 'move-positive' | 'move-negative' | 'move' | 'add' | 'total' | 'sums' | 'all', signs: ('+' | '-')[], prompt: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Why a subtraction is an addition: subtracting is undoing an arrow (ADR 0071).
 * The way there goes from {start} with {step} to {end}; the way back is {back},
 * e.g. +2, +4, +6 and -4. The texts may also use {size} (4), {total} (6)
 * and {minusEnd} (-6).
 * @typedef {object} UndoCase
 * @property {string} prompt
 * @property {string[]} [options] - The right one first. Without them, the child
 *   draws the arrow back.
 * @property {'there' | 'back' | 'asked'} [arrows] - Drawn under the prompt:
 *   the way there, the way back, or the way back without its number.
 * @property {string} [hint]
 * @property {string} ifRight
 * @property {string} ifWrong - A hint that does not give the answer.
 * @property {string} solution
 * @property {string[]} [notebook] - How to write it.
 */

/**
 * @typedef {object} UndoTemplate
 * @property {'undo'} type
 * @property {boolean} sameNumbers - Always true: each step follows the last one.
 * @property {UndoCase[]} cases
 */

/**
 * Subtracting as adding, without arrows, for any signs (ADR 0072). Each case
 * subtracts (a) - (b), with the `signs` of a and b; `swap` trades their sizes.
 * The sign '0' makes that number zero, and then b takes the size of a, to see
 * the same number on both sides of the zero.
 * Its texts may use {first} (a), {second} (b), {opposite} (-b), {otherFirst}
 * (-a), {result} (a - b), {minusResult} and {sum} (a + b).
 * @typedef {object} SubtractCase
 * @property {('+' | '-' | '0')[]} signs
 * @property {boolean} [swap]
 * @property {string} prompt
 * @property {string[]} options - The right one first.
 * @property {string} ifRight
 * @property {string} ifWrong - A hint that does not give the answer.
 * @property {string} solution
 * @property {string[]} [notebook] - How to write it.
 * @property {('+' | '-' | '0')[][]} [compare] - Signs of subtractions shown already
 *   solved, to find the rule in them. It must be right to go on.
 * @property {string} [compareTitle] - Title over them.
 */

/**
 * @typedef {object} SubtractTemplate
 * @property {'subtract'} type
 * @property {boolean} sameNumbers - True, so `compare` shows the ones just done.
 * @property {SubtractCase[]} cases
 */

/**
 * A sum with subtractions, turned into an addition (ADR 0073). The step 'flip'
 * is answered by tapping what changes; 'terms', choosing the terms. Its texts
 * may use {operation} (as given), {addition} and {terms}.
 * @typedef {object} FlipCase
 * @property {'flip' | 'terms'} step
 * @property {string[]} signs
 * @property {string[]} operations
 * @property {string} prompt
 * @property {string} [hint]
 * @property {string} ifRight
 * @property {string} [ifWrong] - For 'terms'. In 'flip' the screen says which
 *   change is wrong.
 * @property {string} solution
 * @property {boolean} [mustBeRight]
 */

/**
 * @typedef {object} FlipTemplate
 * @property {'flip'} type
 * @property {boolean} sameNumbers - True, so 'terms' asks about the sum just done.
 * @property {FlipCase[]} cases
 */

/**
 * Turning a sum with subtractions into an addition and solving it (ADR 0074):
 * the 'flip' input, then the two boxes. The texts of the box steps may also use
 * {given}, the sum before changing it.
 * @typedef {object} ConvertCase
 * @property {'flip' | 'move' | 'sums' | 'all'} step
 * @property {string[]} signs
 * @property {string[]} operations
 * @property {string} prompt
 * @property {string} [hint]
 * @property {string} ifRight
 * @property {string} solution
 */

/**
 * @typedef {object} ConvertTemplate
 * @property {'convert'} type
 * @property {boolean} sameNumbers - True, so each step follows the last one.
 * @property {ConvertCase[]} cases
 */

/**
 * Removing the parentheses and then calculating (ADR 0075). The step 'flip'
 * changes the subtractions; 'remove' chooses how it is written without
 * parentheses; 'result' chooses the result. Its texts may use {given},
 * {addition}, {short} and {result}.
 * @typedef {object} UnparenCase
 * @property {'flip' | 'remove' | 'result'} step
 * @property {string[]} signs
 * @property {string[]} operations - With at least one '-'.
 * @property {string} prompt
 * @property {string} [hint]
 * @property {string} ifRight
 * @property {string} [ifWrong]
 * @property {string} solution
 * @property {boolean} [mustBeRight]
 */

/**
 * @typedef {object} UnparenTemplate
 * @property {'unparen'} type
 * @property {boolean} sameNumbers - True, so each step follows the last one.
 * @property {UnparenCase[]} cases
 */

/**
 * Tables put together in a row (Unit 2, exercise 1.1): each table seats 4 and
 * the two ends seat 2 more, so n tables seat 4 × n + 2. Each case says how many
 * `tables` (a number, or 'first' or 'second' for the sizes the app gives) and
 * whether to `draw` them before answering. The texts may use {tables},
 * {seats} and {expression} (e.g. "4 × 3 + 2").
 * @typedef {object} SeatsTemplate
 * @property {'seats'} type
 * @property {{ tables: number | 'first' | 'second', draw?: boolean, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Variables (Unit 2, exercise 1.2): the price of some things is the price of
 * one times how many (ADR 0099). Each case says the `price` (a number, or
 * 'first' … 'fourth' for the prices the app gives) and the `amount`: a number,
 * or none to use a letter (`letter`: its own, or 'first' or 'second' for the
 * letters the app gives). With `table`, the book's table is drawn: the amount
 * 1, 2 and 3 and then the letter. The texts may use {price}, {amount} and
 * {expression} (e.g. "90 × 2" or "90 × y"); the letter is drawn in its box,
 * or without it when the template is `plain` (from exercise 1.6 on). A `short`
 * case asks to write the product without the sign: "3n" (exercise 1.14).
 * @typedef {object} ExpressionTemplate
 * @property {'expression'} type
 * @property {boolean} [plain] - Letters without their box.
 * @property {{ price: number | 'first' | 'second' | 'third' | 'fourth', amount?: number, letter?: string, table?: { headers: string[] }, prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Total price of two things (Unit 2, exercise 1.3): add the two prices, each
 * one price × amount (ADR 0100). Each case has two `items` (a price and a
 * letter, each 'first' … 'fourth' for what the app gives) and what it asks
 * (`find`): the price of the 'first' item, of the 'second', or the 'total'.
 * The texts may use {price}, {price2}, {letter}, {letter2}, {part1}, {part2}
 * and {expression}.
 * @typedef {object} TotalTemplate
 * @property {'total'} type
 * @property {{ items: { price: 'first' | 'second' | 'third' | 'fourth', letter: 'first' | 'second' | 'third' | 'fourth' }[], find: 'first' | 'second' | 'total', prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Ages and prices mixed (Unit 2, exercise 1.4): "in 6 years" adds, "10 years
 * ago" subtracts, and a price case makes the student choose between adding
 * and multiplying. Each case has a `kind` ('later', 'ago' or 'price'), a
 * `letter` ('first' … 'fourth' for what the app gives) and, for 'later' and
 * 'ago', the number of `years`; for 'price', which `price` the app gives. The
 * texts may use {letter}, {years}, {price} and {expression}.
 * @typedef {object} AgeTemplate
 * @property {'age'} type
 * @property {{ kind: 'later' | 'ago' | 'price', letter: 'first' | 'second' | 'third' | 'fourth', years?: number, price?: 'first' | 'second' | 'third' | 'fourth', prompt: string, ask?: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Finding the variable in an expression (Unit 2, exercise 1.5): the student
 * taps the variable among the other pieces of the expression. Each case has
 * its own `letter` ('first' … 'fourth'), and `others`: two wrong pieces taken
 * from the expression itself (a number, a sign such as ×, a fraction). The
 * texts write the letter in its box themselves: <var>{letter}</var>.
 * @typedef {object} VariableTemplate
 * @property {'variable'} type
 * @property {{ letter: 'first' | 'second' | 'third' | 'fourth', others: [string, string], prompt: string, ask: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Writing a product without the × sign (Unit 2, exercise 1.6): the student
 * picks the short form. One rule per kind of case:
 * - number: a letter times a number, e.g. a × 6 → 6a (the number goes first).
 * - alphabetical: two letters; the product is shown backwards (n × m → mn).
 * - power: the same letter `times` times, e.g. k × k × k → k³ (not 3k).
 * - parentheses: a number times a sum, e.g. 5 × (r + s) → 5(r + s).
 * - one: 1 is not written, e.g. 1 × a → a.
 * - minusOne: only the sign of −1 is left, e.g. −1 × a → −a.
 * With `expand` the question goes the other way (exercise 1.8): the short form
 * is given and the × comes back. 'number' (7n → 7 × n), 'power' (p² → p × p),
 * 'minusOne' (−b → −1 × b) and the two steps of 'numberPower': first 4 × m²,
 * then (with `whole`) 4 × m × m.
 * `letter` and `other` pick letters of the fill ('first' … 'fourth'). The texts
 * write them plain (no box): {letter}, {other}.
 * @typedef {object} ProductTemplate
 * @property {'product'} type
 * @property {{ kind: 'number' | 'alphabetical' | 'power' | 'parentheses' | 'one' | 'minusOne' | 'numberPower', expand?: boolean, whole?: boolean, mustBeRight?: boolean, letter: 'first' | 'second' | 'third' | 'fourth', other?: 'first' | 'second' | 'third' | 'fourth', number?: number, times?: number, prompt: string, ask: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Writing a division as a fraction (Unit 2, exercise 1.9). The book gives the
 * division and the student picks the fraction. One idea per kind of case:
 * - byNumber: m ÷ 5, what is divided goes on top.
 * - intoNumber: 5 ÷ m, the same the other way round.
 * - letters: m ÷ p.
 * - sum: (m + p) ÷ 6, the bar groups like parentheses.
 * - oneOver: m ÷ 7 is also (1/7)m.
 * The texts may use {letter}, {other} and {number}. `letter` and `other` pick
 * letters of the fill ('first' … 'fourth').
 * @typedef {object} FractionFormTemplate
 * @property {'fraction-form'} type
 * @property {{ kind: 'byNumber' | 'intoNumber' | 'letters' | 'sum' | 'oneOver', letter: 'first' | 'second' | 'third' | 'fourth', other?: 'first' | 'second' | 'third' | 'fourth', number?: number, prompt: string, ask: string, hint?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Sharing in equal parts (Unit 2, exercise 1.15): "n ÷ 20" and then the same
 * as a fraction. Each case gives what is shared (`total`: a number, a letter,
 * or 'first' … 'fourth' for the letters the app gives), in how many `parts`,
 * and whether it is written as a `fraction`. With `mustBeRight`, the question
 * stays until it is right. The texts may use {letter} and {parts}.
 * @typedef {object} ShareTemplate
 * @property {'share'} type
 * @property {{ total: number | string, parts: number, fraction?: boolean, mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Two parts that are added or subtracted: "4m + 3n" (Unit 2, exercise 1.16).
 * The options of each case are written, the right one first; all texts have
 * blanks for the numbers the app gives (see `fillTwoPartsTemplate`). With
 * `mustBeRight`, the question stays until it is right. `bars` are the rows of
 * the drawing: what a cell says, how many `times` (a letter draws "···"), the
 * caption before answering and the `solved` one. With `rest`, one more long
 * cell is left over.
 * @typedef {object} TwoPartsTemplate
 * @property {'two-parts'} type
 * @property {{ options: string[], bars: { cell: string, times: string, caption: string, solved: string, icon: string, rest?: boolean }[], mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * The numeric value: a number takes the place of the letter (Unit 2, exercise
 * 1.17 to 1.23, where the number can be negative; also exercise 2.1, about
 * terms and coefficients). The options of each case are written, the right one first; all texts
 * have blanks for the numbers the app gives (see `fillSubstituteTemplate`).
 * `bar` is the drawing before answering and `solved` the one after: a whole of
 * two parts, the expression with its letter marked, or a table of the values.
 * @typedef {object} SubstituteTemplate
 * @property {'substitute'} type
 * @property {{ read?: boolean, options?: string[], bar?: object, solved: object, mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifWrong?: string, ifRight?: string, solution: string }[]} cases
 */

/**
 * Writing a fraction with the ÷ sign (Unit 2, exercise 1.10): the way back
 * from exercise 1.9.
 * - byNumber: m/5, what is on top is written first.
 * - intoNumber: 5/m, the same with a number on top.
 * - sum: (m + p)/2, the parentheses come back.
 * - difference: (m − p)/5, the same with a subtraction.
 * `other` is only used by sum and difference.
 * @typedef {object} DivisionFormTemplate
 * @property {'division-form'} type
 * @property {{ kind: 'byNumber' | 'intoNumber' | 'sum' | 'difference', letter: 'first' | 'second' | 'third' | 'fourth', other?: 'first' | 'second' | 'third' | 'fourth', number: number, mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Leaving out × and ÷ in the same expression (Unit 2, exercise 1.11): the +
 * or − splits it in two parts and each one changes on its own.
 * - timesFirst: 10 × m + p ÷ 5.
 * - divideFirst: m ÷ 2 − p × 2.
 * @typedef {object} MixedFormTemplate
 * @property {'mixed-form'} type
 * @property {{ kind: 'timesFirst' | 'divideFirst', sign: '+' | '−', letter: 'first' | 'second' | 'third' | 'fourth', other: 'first' | 'second' | 'third' | 'fourth', times: number, divisor: number, mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * The perimeter of a regular polygon whose side is a letter (Unit 2, exercise
 * 1.12): first count the sides, then write the perimeter.
 * @typedef {object} PerimeterTemplate
 * @property {'perimeter'} type
 * @property {boolean} [sameNumbers]
 * @property {{ kind: 'sides' | 'perimeter', sides: number, letter: 'first' | 'second' | 'third' | 'fourth', drawn?: boolean, mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * The volume of a box with letters as measures (Unit 2, exercise 1.13):
 * - box: the drawn box, length cm × letter × letter.
 * - unit: which unit that volume has.
 * - pile: letter m × other m × height m, without a drawing.
 * The length and the height are numbers the app gives; texts call them {number}.
 * @typedef {object} VolumeTemplate
 * @property {'volume'} type
 * @property {boolean} [sameNumbers]
 * @property {{ kind: 'box' | 'unit' | 'pile', letter: 'first' | 'second' | 'third' | 'fourth', other?: 'first' | 'second' | 'third' | 'fourth', drawn?: boolean, mustBeRight?: boolean, prompt: string, ask: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Exercise about the midpoint (class 72): drag P to the middle of AB, then use
 * the midpoint with no board.
 * @typedef {object} MidpointTemplate
 * @property {'midpoint'} type
 * @property {{ step: 'middle' | 'check' | 'data' | 'relation' | 'substitute' | 'total', mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Bisectors of a segment (class 72, exercise 2.5, ADR 0155): draw one line
 * through the midpoint, say if a slanted line ℓ is a bisector, then draw three.
 * @typedef {object} BisectorsTemplate
 * @property {'bisectors'} type
 * @property {{ step: 'one' | 'which' | 'three', mustBeRight: boolean, prompt: string, ifRight?: string, solution?: string, ifWrong?: string, options?: string[], ifMistake?: Record<string, string>, kinds?: Record<'yes' | 'end' | 'beside', { ifRight: string, solution: string }> }[]} cases
 */

/**
 * Collinear points (class 73, exercises 2.6 and 2.7, ADR 0156): how many
 * lines go through two points, whether three are collinear, and drawing the
 * line of three among many.
 * @typedef {object} CollinearTemplate
 * @property {'collinear'} type
 * @property {{ step: 'two' | 'three' | 'pairs' | 'groups' | 'find', mustBeRight: boolean, prompt: string, ifRight?: string, solution?: string, ifWrong?: string, options?: string[], ifMistake?: Record<'two' | 'few', string>, kinds?: Record<'yes' | 'almost', { ifRight: string, solution: string }> }[]} cases
 */

/**
 * Which segment measures the same as AB, on a grid (class 72, example 2.6).
 * @typedef {object} CongruentTemplate
 * @property {'congruent'} type
 * @property {{ mustBeRight: boolean, prompt: string, ifWrong: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Choose the midpoint and say why (class 72, exercise 4, ADR 0154). `steps`
 * has the texts of each step by its name; each case is one screen, with the
 * steps it asks for, or the «is it the midpoint?» question.
 * @typedef {object} MidpointChoiceTemplate
 * @property {'midpoint-choice'} type
 * @property {Record<string, { question: string, label: string, solution: string, boxLabel?: string, options?: Record<string, string>, ifMistake: Record<string, string> }>} steps
 * @property {({ steps: string[], prompt: string, ifRight: string, solution: string } | { step: 'check', mustBeRight: boolean, prompt: string, ifWrong: string, options: string[], kinds: Record<'yes' | 'uneven', { ifRight: string, solution: string }> })[]} cases
 */

/**
 * Rays, segments and distance (class 71): draw ray AB and name it (ADR 0158),
 * then the ruler (ADR 0150): put the 0 on A, draw AB with the 0 already on
 * A, line the ruler up first, read a ruler that does not start on A; the
 * shortest way between two points (ADR 0158), and a review of class 70.
 * @typedef {object} SegmentLengthTemplate
 * @property {'segment-length'} type
 * @property {{ step: 'ray' | 'ray-name' | 'place' | 'guided' | 'line-up' | 'broken' | 'shortest' | 'review', mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifWrong?: string, ifOffByOne?: string, ifMistake?: Record<'backwards' | 'other', string>, ifRight: string, solution: string }[]} cases
 */

/**
 * A problem solved in guided steps (ADR 0151). Each step has its question,
 * the label that stays when the question fades, three hints from the idea to
 * the solved step, and the text for its known mistake. A case with
 * `step: 'draw'` only draws the figure on the board, with a hint for each
 * mistake of `checkDrawing`; any other case practices that one step alone
 * (ADR 0152).
 * @typedef {object} SegmentStepsTemplate
 * @property {'segment-steps'} type
 * @property {GuidedStep[]} steps - Every step of the whole problem, in order.
 * @property {(SegmentStepCase | SegmentDrawCase)[]} cases
 * @typedef {{ step: GuidedStep['step'], prompt: string, ifRight: string, solution: string }} SegmentStepCase
 * @typedef {{ step: 'draw', prompt: string, ifRight: string, solution: string, ifMistake: Record<string, string> }} SegmentDrawCase
 */

/**
 * @typedef {{ step: 'labels' | 'relation' | 'values' | 'isolate' | 'answer', input: 'label' | 'tiles' | 'number', question: string, label: string, solution?: string, ifMistake: Record<string, string> }} GuidedStep
 */

/** @typedef {{ name: string, x: number, y: number }} NamedPoint */

/**
 * Point, line and plane (class 70): draw a line, see it has no length, name
 * it and name a plane.
 * @typedef {object} LinesTemplate
 * @property {'lines'} type
 * @property {{ step: 'draw' | 'length' | 'name' | 'plane', mustBeRight?: boolean, prompt: string, ask?: string, hint?: string, ifWrong?: string, ifRight: string, solution: string }[]} cases
 */

/** @typedef {VolumeTemplate | PerimeterTemplate | MixedFormTemplate | DivisionFormTemplate | ShareTemplate | TwoPartsTemplate | SubstituteTemplate | FractionFormTemplate | ExpressionTemplate | TotalTemplate | AgeTemplate | VariableTemplate | ProductTemplate | SeatsTemplate | ReferenceTemplate | GroupTemplate | OrderTemplate | DivideChainTemplate | SignedPowerTemplate | PowerTemplate | FractionDecimalTemplate | LongDivisionTemplate | QuotientTemplate | InverseTemplate | ChainTemplate | SignsTemplate | RepeatTemplate | CrossingTemplate | UnparenTemplate | ConvertTemplate | FlipTemplate | SubtractTemplate | UndoTemplate | BoxesTemplate | AddTemplate | JumpsTemplate | SignTemplate | PickTemplate | CompareTemplate | AbsoluteTemplate | ArrowTemplate | PointTemplate | IntegerTemplate | FractionTemplate | RationalTemplate | SetTemplate | SimplifyTemplate | DivisionTemplate | MidpointTemplate | MidpointChoiceTemplate | CongruentTemplate | BisectorsTemplate | CollinearTemplate | LinesTemplate | SegmentStepsTemplate | AngleKindTemplate | AnglePairTemplate} Template */

/**
 * What fills a template: a number, or the numbers of an exact division, or
 * two numbers to compare, or a fraction. The quotient is 3 or more: with 2 ÷ 2,
 * two options would be the same.
 * @typedef {number | { acute: number, obtuse: number } | { complement: number, supplement: number } | { divisor: number, quotient: number } | { dividend: number, divisor: number } | { first: number, second: number, swap?: boolean } | { top: number, bottom: number }} Numbers
 */

/**
 * Gives numbers for a type of template; random ones in the app.
 * @typedef {(type: Template['type']) => any} NextNumbers
 */

/**
 * A question ready to show.
 * @typedef {object} PracticeQuestion
 * @property {string[][]} [optionWords] - Under each sign of each option, its
 *   meaning, e.g. ['Oeste', 'antes', 'Este'] (ADR 0081).
 * @property {('segment' | 'above' | 'below')[]} [optionKinds] - The way each
 *   option names, so its letter takes the colour of that way (ADR 0160).
 * @property {string} [ask] - Asked after the story and the drawing (ADR 0080).
 * @property {'join' | 'fill'} [move] - The child moves the blocks of the
 *   drawing before the options show (ADR 0117).
 * @property {number} [taps] - The line is drawn by tapping this many times
 *   before the options show (ADR 0080).
 * @property {boolean} [mirror] - A button puts the mirror on 0 and shows the
 *   flipped arrow before the options show (ADR 0083).
 * @property {string} prompt - e.g. "Expresa 25 minutos antes de ahora."
 * @property {string} [hint] - Shown under the prompt before answering.
 * @property {string | number} answer - The right option, e.g. "-25", or the
 *   number of the point on a number line, e.g. -1.5.
 * @property {string[]} [options] - What the child can choose, e.g. ["+25", "-25",
 *   "25"]. Missing when `input` is used.
 * @property {'number-line' | 'jumps' | 'balance-play' | 'board' | 'boxes' | 'flip' | 'invert' | 'transpose' | 'place-ruler' | 'draw-line' | 'place-marks' | 'place-numbers' | 'steps'} [input] - Answered by moving a point
 *   (ADR 0064), or on paper (ADR 0065), or in guided steps (ADR 0151).
 * @property {{ points: string[], names: { whole: string, known: string, unknown: string }, numbers: { whole: number, known: number }, labels: ReturnType<typeof givenLabels>, steps: GuidedStep[] }} [guidedSteps] -
 *   For `input: 'steps'`. `labels` are the numbers already on the figure.
 * @property {{ prompt?: string, ifRight?: string, solution?: string }} [plainPaper] -
 *   Texts for a notebook without squares.
 * @property {boolean} [hasSquares] - True if the child's notebook has squares.
 * @property {{ numbers: number[], operation: string, move: 'positive' | 'negative' | 'all' | '', shown: string[], hasTotals: boolean, steps: { box: 'positive' | 'negative' | 'sum', answer: string, options: string[], operation?: string }[] }} [boxes] -
 *   For `input: 'boxes'`.
 * @property {import('./flip.js').Sum} [flip] - For `input: 'flip'`.
 * @property {import('./transpose.js').TransposeNumbers} [transpose] - For
 *   `input: 'transpose'` (ADR 0132): the child taps the terms to move.
 * @property {{ term: string, divisor: import('./invert.js').Divisor }} [invert] -
 *   For `input: 'invert'`.
 * @property {string[]} [notebook] - How to write it, shown once answered.
 * @property {{ times: number, plus: number, right: number }} [balance] - The
 *   equation drawn on a balance, with `input: 'balance'`.
 * @property {{ x: number, plus: number, right: number, start: number[], goal: 'both' | 'fix' | 'clear' | 'share', leftKind?: 'x' }} [balancePlay] -
 *   Balance the child plays with (`input: 'balance-play'`): x is the hidden
 *   weight, `start` the pieces on each pan when it opens and `goal` what must be
 *   done to finish. By default the left pan has an x and some ones, `x + plus =
 *   right`; with `leftKind: 'x'` it has only x's, `times x = right`. The answer
 *   is `'left,right'`, the pieces on each pan when done; any pans that meet the
 *   goal are right.
 * @property {boolean} [stepHelp] - True if it offers «No sé» and the solved
 *   step, and shows a right answer in a card by the figure.
 * @property {{ goal: 'midpoint' | 'bisector' | 'bisectors' | 'collinear' | 'line' | 'segment' | 'ray' | 'place' | 'figure', needed?: number, length?: number, ruler?: { x: number, y: number, vertical?: boolean }, a?: { x: number, y: number }, b?: { x: number, y: number }, start?: { x: number, y: number }, ends?: string[], points?: NamedPoint[], letters?: string[] }} [boardPlay] -
 *   Geometry board the child answers on (`input: 'board'`), in squares of the
 *   grid. Dragging P, the answer is `'x,y'`, where P was left. Drawing a line,
 *   it is `'x1,y1,x2,y2'`, two points of the last line. Drawing bisectors
 *   (`bisector`, `bisectors`), every line drawn, joined with `;`, and `needed`
 *   is how many different ones. Drawing a figure and
 *   naming its points with `letters` (ADR 0151), it is the whole drawing as
 *   JSON (see `drawingFromBoard`). Anything that meets the goal is right.
 * @property {Record<string, string>} [ifMistake] - With `goal: 'figure'`, the
 *   hint for each mistake `checkDrawing` finds; with bisectors, each one
 *   `bisectorMistake` finds.
 * @property {{ points: NamedPoint[], line?: number[], segment?: number[], ray?: number[], paths?: { kind?: 'segment' | 'above' | 'below', points: { x: number, y: number }[], label: string, labelAt: { x: number, y: number } }[], ruler?: { x: number, y: number, vertical?: boolean }, moving?: NamedPoint, crossing?: { x: number, y: number }[], check?: { x: number, y: number }[] }} [boardFigure] - A board
 *   only to look at: its points and the two the line goes through. `crossing`
 *   is a line ℓ drawn through two crossings that show no point. With `check`,
 *   the pupil draws lines to check an answer and, once answered, sees `check`. `moving` is
 *   a third point joined to the first two, with a mark on each part if both
 *   measure the same.
 * @property {boolean} [changesOnMistake] - True if trying again brings new
 *   numbers, so the answer is not found by elimination.
 * @property {boolean} [mustBeRight] - True if the next question depends on it: it
 *   stays until it is right, and a mistake shows `ifWrong`.
 * @property {string} [ifWrong] - A hint that does not give the answer.
 * @property {string | object} [illustration] - Drawing under the prompt.
 * @property {string | object} [answeredIllustration] - Replaces it once answered.
 * @property {string} [ifRight] - Feedback from the case after a right answer.
 * @property {string} [solution] - The question solved, shown after a mistake and by the bulb.
 * @property {string | object} [solutionIllustration] - Drawing under the solution.
 */

/**
 * A written question of the lesson file. Without `options` or `input` it needs
 * something the app cannot ask yet.
 * @typedef {object} WrittenQuestion
 * @property {string} prompt
 * @property {string[]} [options]
 * @property {string | number} answer
 * @property {'number-line' | 'jumps' | 'boxes' | 'place-ruler' | 'draw-line' | 'place-marks' | 'place-numbers'} [input]
 * @property {{ prompt?: string, ifRight?: string, solution?: string }} [plainPaper] -
 *   Texts for a notebook without squares.
 * @property {string | object} [illustration] - Drawing under the prompt.
 * @property {string} [ifRight]
 * @property {string} [solution]
 */

/**
 * An exercise of the lesson file, with what the practice needs. Its templates
 * may be one or a list: each one asks its cases.
 * @typedef {object} PracticeExercise
 * @property {Template | Template[]} [practiceTemplate]
 * @property {PracticeExercise} [warmUp] - Asked before it, from `warm-ups.js`.
 * @property {WrittenQuestion[]} [practice]
 * @property {boolean} [isWarmUp] - True in a warm-up: all its questions are asked.
 */

/**
 * One step of a practice.
 * @typedef {object} PracticeItem
 * @property {PracticeQuestion} question - The question to show.
 * @property {any} exercise - The exercise or warm-up it comes from.
 * @property {Template} [template] - The template it comes from; the retry is made from it.
 * @property {number} caseIndex - Which case of the template it uses, to ask
 *   the same kind of question again after a mistake.
 * @property {boolean} [isRetry] - True when it comes back after a mistake.
 *   A mistake on a retry is not sent to the end again: the child only corrects it.
 */

/** Written questions asked per exercise; the one after them is the retry. */
const PER_EXERCISE = 2;

/**
 * Keeps an operation on one line: the browser may break after a "-" even with
 * non-breaking spaces, so the whole operation goes in a span that never
 * breaks (`.practice__math`).
 * @param {string} html - The operation, e.g. "5 × 2 - 3 × 2".
 * @returns {string}
 */
function noBreak(html) {
  return `<span class="practice__math">${html}</span>`;
}

/**
 * Puts the blanks of a text: {n} becomes the number, and so on. A text that
 * is missing stays missing.
 * @param {string | undefined} text - e.g. "{n} m sobre el nivel del mar".
 * @param {Record<string, string | number>} values - e.g. { n: 25 }.
 * @returns {string | undefined}
 */
function fillBlanks(text, values) {
  if (text === undefined) return undefined;
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    text,
  );
}

/**
 * Turns a list of options, so the right one is not always in the same place.
 * @param {string[]} options - The right option first.
 * @param {number} seed - Decides where the list starts.
 * @returns {string[]}
 */
function turnOptions(options, seed) {
  const turn = seed % options.length;
  return [...options.slice(turn), ...options.slice(0, turn)];
}

/**
 * Fills a sign template with a number and one of its cases.
 * @param {SignTemplate} template - The template to fill.
 * @param {number} number - Number for the {n} blank.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSignTemplate(template, number, caseIndex) {
  const { phrase, sign, ifRight, solution } = template.cases[caseIndex];
  const unit = template.unit ? ` ${template.unit}` : '';
  const baseCase = [`+${number}${unit}`, `-${number}${unit}`];
  // A positive number is the same with or without "+", so "n" would also be right
  const options = sign === '+' ? baseCase : [...baseCase, `${number}${unit}`];
  return {
    prompt: fillBlanks(template.template, {
      n: number,
      // The key word is marked: it is what decides the sign
      phrase: `<span class="practice__key">${phrase}</span>`,
    }),
    answer: `${sign}${number}${unit}`,
    options,
    ifRight,
    solution: fillBlanks(solution, { n: number, phrase }),
  };
}

/**
 * Fills a pick template: a value with a sign and two answers to choose from.
 * @param {PickTemplate} template - The template to fill.
 * @param {number} number - The size of the value, e.g. 25 for -25.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPickTemplate(template, number, caseIndex) {
  const { sign, answer, other, ifRight, solution } = template.cases[caseIndex];
  const unit = template.unit ? ` ${template.unit}` : '';
  const value = `${sign}${number}${unit}`;
  return {
    prompt: fillBlanks(template.template, { value }),
    answer,
    options: turnOptions([answer, other], number + caseIndex),
    ifRight,
    solution: fillBlanks(solution, { value }),
  };
}

/**
 * One side of a comparison, as written and as a number. |-6| is 6.
 * @param {CompareSide} side
 * @param {number} size - The size, e.g. 6 for -6.
 * @returns {{ shown: string, value: number }}
 */
function compareSide({ sign, abs = false }, size) {
  if (abs) return { shown: `|${sign}${size}|`, value: size };
  return { shown: `${sign}${size}`, value: sign === '-' ? -size : size };
}

/**
 * Fills a compare template: the sign that goes between two numbers.
 * @param {CompareTemplate} template - The template to fill.
 * @param {{ first: number, second: number, swap?: boolean }} numbers - The sizes
 *   of both sides, different. `swap` exchanges the sides of the case: without it,
 *   a negative and a positive would always give "<".
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 * @throws {Error} If both sides are equal, because no sign would be right.
 */
export function fillCompareTemplate(
  template,
  { first, second, swap },
  caseIndex,
) {
  const sides = template.cases[caseIndex];
  const leftSide = swap ? sides.right : sides.left;
  const rightSide = swap ? sides.left : sides.right;
  const left = compareSide(leftSide, first);
  const right = compareSide(rightSide, second);
  if (left.value === right.value) {
    throw new Error('A comparison needs two different values');
  }
  const answer = left.value < right.value ? '<' : '>';
  const sentence = `${left.shown} ${answer === '<' ? 'es menor que' : 'es mayor que'} ${right.shown}`;
  return {
    prompt: fillBlanks(template.template, {
      left: left.shown,
      right: right.shown,
    }),
    answer,
    // Always in this order: the child thinks of the numbers, not of where each sign is
    options: ['<', '>'],
    ifRight: `¡Correcto! ${sentence}, así que va <b>${answer}</b>.`,
    solution: `${sentence}, así que va el signo <b>${answer}</b>.`,
  };
}

/**
 * Fills an absolute value template: the distance to zero.
 * @param {AbsoluteTemplate} template - The template to fill.
 * @param {number} number - The size of the value, e.g. 12 for -12.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAbsoluteTemplate(template, number, caseIndex) {
  const value = `${template.cases[caseIndex].sign}${number}`;
  const distance = `La distancia de ${value} a cero es`;
  return {
    prompt: fillBlanks(template.template, { value }),
    answer: String(number),
    options: turnOptions([String(number), `-${number}`], number + caseIndex),
    ifRight: `¡Correcto! ${distance} ${number}.`,
    solution: `${distance} <b>${number}</b>.`,
  };
}

/**
 * Fills an arrow template. The wrong options are real mistakes: the other side
 * of zero, and counting one place wrong.
 * @param {ArrowTemplate} template - The template to fill.
 * @param {number} number - Places from zero, 1 to 5.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillArrowTemplate(template, number, caseIndex) {
  const { sign, ifRight, solution } = template.cases[caseIndex];
  const value = `${sign}${number}`;
  const opposite = `${sign === '-' ? '+' : '-'}${number}`;
  const neighbor = `${sign}${number === 1 ? 2 : number - 1}`;
  const places = number === 1 ? '1 lugar' : `${number} lugares`;
  return {
    prompt: template.template,
    answer: value,
    options: turnOptions([value, opposite, neighbor], number + caseIndex),
    ifRight: fillBlanks(ifRight, { value, places }),
    solution: fillBlanks(solution, { value, places }),
    illustration: {
      name: 'number-line-arrows',
      from: -5,
      to: 5,
      arrows: [{ at: Number(value) }],
    },
  };
}

/**
 * Says where a number is on the number line.
 * @param {number} number - A whole number or one ending in .5, e.g. -1.5.
 * @returns {string} e.g. "a la mitad entre -2 y -1", or "a 2 unidades del 0".
 */
function whereIs(number) {
  if (Number.isInteger(number)) {
    const size = Math.abs(number);
    return size === 1 ? 'a 1 unidad del 0' : `a ${size} unidades del 0`;
  }
  const withSign = (end) => (end > 0 ? `+${end}` : `${end}`);
  const low = Math.floor(number);
  return `a la mitad entre ${withSign(low)} y ${withSign(low + 1)}`;
}

/**
 * Fills a point template.
 * @param {PointTemplate} template - The template to fill.
 * @param {number} halves - Halves from zero, 1 to 6, e.g. 3 for 1.5.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPointTemplate(template, halves, caseIndex) {
  const { sign, ifRight, solution } = template.cases[caseIndex];
  const value = `${sign}${halves / 2}`;
  const answer = Number(value);
  const where = whereIs(answer);
  return {
    prompt: fillBlanks(template.template, { value }),
    input: 'number-line',
    answer,
    illustration: { name: 'number-line-points', from: -3, to: 3, step: 0.5 },
    ifRight: fillBlanks(ifRight, { value, where }),
    solution: fillBlanks(solution, { value, where }),
  };
}

/**
 * Writes a number with its sign, as the book does: +3, -2, 0.
 * @param {number} number
 * @returns {string}
 */
function signed(number) {
  return number > 0 ? `+${number}` : `${number}`;
}

/**
 * Fills a jumps template (ADR 0067). The reading steps are answered with
 * options; "finish" and "draw" with arrows, saved in order as "3,2", so other
 * arrows with the same sum are wrong.
 * @param {JumpsTemplate} template - The template to fill.
 * @param {{ first: number, second: number }} sizes - Without sign, e.g. 3 and 2.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillJumpsTemplate(template, sizes, caseIndex) {
  const { step, signs, prompt, hint, ifRight, solution } =
    template.cases[caseIndex];
  const [first, second] = [sizes.first, sizes.second].map((size, i) =>
    signs[i] === '-' ? -size : size,
  );
  const result = first + second;
  const values = {
    operation: `(${signed(first)}) + (${signed(second)})`,
    first: signed(first),
    second: signed(second),
    result: signed(result),
  };
  const line = { name: 'number-line-jumps', from: -6, to: 6, step: 1 };
  const question = {
    prompt: fillBlanks(prompt, values),
    hint,
    ifRight: fillBlanks(ifRight, values),
    solution: fillBlanks(solution, values),
  };

  if (step === 'finish' || step === 'draw') {
    return {
      ...question,
      input: 'jumps',
      answer: `${first},${second}`,
      illustration: step === 'finish' ? { ...line, given: first } : line,
    };
  }

  // The number asked, and a wrong one that a child would really choose
  const asked = { read: first, second, sum: result }[step];
  const closer = asked - Math.sign(asked) || 2 * asked;
  const mistake = step === 'second' ? result : closer;
  const drawn = {
    read: { jumps: [first], unknown: 0 },
    second: { jumps: [first, second], unknown: 1 },
    sum: { jumps: [first, second] },
  }[step];
  return {
    ...question,
    answer: signed(asked),
    options: turnOptions(
      [asked, -asked, mistake].map(signed),
      sizes.first + caseIndex,
    ),
    illustration: { ...line, ...drawn },
  };
}

/**
 * The answers of a product with a zero (ADR 0084): the right one, 0, and the
 * other number with both signs. The usual mistakes would repeat 0.
 * @param {number} first - First factor.
 * @param {number} second - Second factor.
 * @returns {string[]} The right answer first.
 */
function zeroProductAnswers(first, second) {
  const other = first || second;
  return [0, other, -other].map(signed);
}

/**
 * Fills a repeat template (ADR 0080): one arrow of the same size for each
 * minute, always the way the person walks. With a negative time the arrows
 * show the walk that ends at 0, "now", and the drawing says we rewind.
 * @param {RepeatTemplate} template - The template to fill.
 * @param {number} turn - Random: it only changes the order of the options,
 *   since the numbers of each case never change.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillRepeatTemplate(template, turn, caseIndex) {
  const { step, numbers, options, ...texts } = template.cases[caseIndex];
  const [speed, time] = numbers;
  // Where one minute takes us, forward or back in time: a mistake option
  const oneMinute = speed * Math.sign(time);
  const line = {
    name: 'number-line-jumps',
    from: -6,
    to: 6,
    step: 1,
    level: true,
    jumps: Array(Math.abs(time)).fill(speed),
    // "Now" is where a walk forward starts and where a walk back ends
    now: true,
    // Somebody who is quiet has no arrows to go back over (ADR 0084)
    ...(time < 0 && speed !== 0 && { start: speed * time, rewind: true }),
  };
  // Real mistakes: losing the sign, and counting only one arrow
  // `keepTogether` here too: the screen applies it, and the option tapped
  // must stay equal to the answer
  // With a zero or a time of 1, two mistakes can be the same number: the
  // first three different ones stay, and adding is the last mistake
  const mistakes = [
    ...new Set([-speed * time, oneMinute, speed + time]),
  ].filter((mistake) => mistake !== speed * time);
  let answers = [speed * time, ...mistakes.slice(0, 2)].map(signed);
  if (speed * time === 0) answers = zeroProductAnswers(speed, time);
  if (step === 'choose') answers = options.map(keepTogether);
  return {
    ...texts,
    answer: answers[0],
    options: turnOptions(answers, turn + caseIndex),
    illustration: step === 'product' ? undefined : line,
    // The child draws it first, one tap for each minute
    taps: step === 'where' ? Math.abs(time) : undefined,
    solutionIllustration: step === 'product' ? line : undefined,
  };
}

/**
 * Fills a signs template (ADR 0081): the side where she is is the sign of
 * "direction × time": East is +, West is -, after is +, before is -. The options
 * keep their place (West on the left, East on the right) like the line.
 * With `numbers` it asks their product; with neither, it asks to choose a law.
 * @param {SignsTemplate} template - The template to fill.
 * @param {number} turn - Random: it only changes the order of the product options.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSignsTemplate(template, turn, caseIndex) {
  const {
    walk,
    when,
    numbers,
    options = [],
    ...texts
  } = template.cases[caseIndex];
  if (numbers) {
    const [first, second] = numbers;
    const product = first * second;
    // Real mistakes: the wrong sign, and adding instead of multiplying
    const answers = [product, -product, first + second].map(signed);
    return {
      ...texts,
      answer: answers[0],
      options: turnOptions(answers, turn + caseIndex),
    };
  }
  // A law to choose: the first written option is the right one
  // `optionWords` go with their option, so they turn together
  if (!walk) {
    const { optionWords, ...rest } = texts;
    const indexes = turnOptions(
      options.map((_, i) => i),
      turn + caseIndex,
    );
    return {
      ...rest,
      answer: keepTogether(options[0]),
      options: indexes.map((i) => keepTogether(options[i])),
      optionWords: optionWords && indexes.map((i) => optionWords[i]),
    };
  }
  const direction = walk === 'east' ? 1 : -1;
  const side = direction * (when === 'after' ? 1 : -1);
  return {
    ...texts,
    answer: options[side === 1 ? 1 : 0],
    options,
    illustration: { name: 'number-line-sides', direction },
    solutionIllustration: { name: 'number-line-sides', direction, side },
  };
}

/**
 * Fills a chain template (ADR 0085): a product of three numbers, two at a time.
 * Each step asks a product of two numbers, so it needs nothing new. Real
 * mistakes: the wrong sign, and adding instead of multiplying. The notebook
 * grows one line for each step.
 * @param {ChainTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Three different sizes, without sign.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillChainTemplate(template, numbers, caseIndex) {
  const { step, signs, one, mustBeRight, ...texts } = template.cases[caseIndex];
  const sizes = [...numbers.sizes];
  if (one) sizes[1] = 1;
  const [a, b, c] = signs.map((sign, i) => Number(`${sign}${sizes[i]}`));
  const first = a * b;
  const product = first * c;
  const written = (number) => `(${signed(number)})`;
  const pair = `${written(a)} × ${written(b)}`;
  const values = {
    pair: keepTogether(pair),
    given: keepTogether(`${pair} × ${written(c)}`),
    marked: keepTogether(`<mark>${pair}</mark> × ${written(c)}`),
    halfway: keepTogether(`${written(first)} × ${written(c)}`),
    markedHalf: keepTogether(`(<mark>${signed(first)}</mark>) × ${written(c)}`),
    first: signed(first),
    result: signed(product),
  };
  const fill = (text) => fillBlanks(text, values);
  // Each step has its own answer and its own real mistakes
  const [answer, mistakes] = {
    first: [first, [-first, a + b]],
    second: [product, [-product, first + c]],
    whole: [product, [-product, a + b + c, product + 2]],
  }[step];
  const options = [...new Set([answer, ...mistakes])].slice(0, 3);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: signed(answer),
    options: turnOptions(options.map(signed), sizes[0] + caseIndex),
    notebook: [
      values.given,
      `= ${values.markedHalf}`,
      ...(step === 'first' ? [] : [`= ${signed(product)}`]),
    ],
  };
}

/**
 * Which way a balance leans: 1 when the right pan is heavier (it goes down),
 * -1 when the left one is, 0 when both weigh the same.
 * @param {number} left - Value of the left side.
 * @param {number} right - Value of the right side.
 * @returns {number} -1, 0 or 1.
 * @example
 * balanceTilt(7, 10); // 1
 */
export function balanceTilt(left, right) {
  return Math.sign(right - left);
}

/**
 * Fills a solution template: is a number the solution of an equation? First on
 * a balance, then by computing the left side, then answering yes or no.
 * @param {any} template - The template to fill.
 * @param {{ value: number, times: number, number: number, gap: number, yes: boolean }} numbers -
 *   The value of x, a multiplier from 2 to 4, a number from 1 to 3, the gap
 *   from x to the number taken from or taken away, and whether it is a solution.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSolutionTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { value, times, number, gap, yes } = numbers;
  const written = (n) => String(n).replace('-', '−');
  const big = value + gap;
  // Each step has its own left side, right side and answer
  const [equation, work, left, right] = {
    balance: [
      `${times}x + ${number}`,
      `${times} × (${value}) + ${number}`,
      times * value + number,
      times * value + number,
    ],
    left: [
      `${times}x − ${number}`,
      `${times} × (${value}) − ${number}`,
      times * value - number,
      times * value - number,
    ],
    // x − 8 is negative: the trap is to take it as 8 − x
    minus: [`x − ${big}`, `(${value}) − ${big}`, -gap, yes ? -gap : gap],
    from: [`${big} − x`, `${big} − (${value})`, gap, yes ? gap : gap + 1],
  }[step];
  const values = {
    value: String(value),
    times: String(times),
    equation: keepTogether(`${equation} = ${written(right)}`),
    side: equation.replaceAll(' ', '\u00a0'),
    work: keepTogether(`${work} = ${written(left)}`),
    left: written(left),
    right: written(right),
  };
  const fill = (text) => fillBlanks(text, values);
  const isSolution = left === right;
  const verdict = isSolution ? texts.ifYes : texts.ifNo;
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(verdict ?? texts.ifRight)),
    solution: /** @type {string} */ (fill(verdict ?? texts.solution)),
    mustBeRight,
    notebook: [values.equation, values.work],
  };
  if (step === 'balance') {
    return {
      ...question,
      answer: String(value),
      input: 'balance',
      balance: { times, plus: number, right },
    };
  }
  if (step === 'left') {
    // Real mistakes: reading 4x as the digits 4 and 3, and adding 4 + x
    const mistakes = [
      Number(`${times}${value}`) - number,
      times + value - number,
    ];
    const options = [...new Set([left, ...mistakes])].map(written);
    return {
      ...question,
      answer: written(left),
      options: turnOptions(options, value + number),
    };
  }
  return {
    ...question,
    answer: isSolution ? 'Sí' : 'No',
    options: ['Sí', 'No'],
  };
}

/**
 * The equation a balance shows, keeping what was done to each side:
 * `x + 3 = 4` after adding 1 to each pan reads `x + 3 + 1 = 4 + 1`.
 * @param {number[]} start - Ones on the left and right pans at the beginning.
 * @param {number} left - Ones on the left pan now.
 * @param {number} right - Ones on the right pan now.
 * @param {boolean} [isLevel] - False when the pans do not weigh the same: the
 *   sides are then joined with ≠.
 * @param {boolean} [marked] - True to wrap each change in
 *   `<span class="balance-play__change">`, to show it in color.
 * @returns {string} The equation.
 * @example
 * balanceEquation([3, 4], 4, 5); // 'x + 3 + 1 = 4 + 1'
 * balanceEquation([3, 4], 4, 4, false); // 'x + 3 + 1 ≠ 4'
 */
export function balanceEquation(
  [startLeft, startRight],
  left,
  right,
  isLevel = true,
  marked = false,
) {
  /** @param {string} before @param {number} first @param {number} now */
  const side = (before, first, now) => {
    const change = now - first;
    if (change === 0) return `${before}${first}`;
    const text = `${change > 0 ? '+' : '−'}\u00a0${Math.abs(change)}`;
    const shown = marked
      ? `<span class="balance-play__change">${text}</span>`
      : text;
    return `${before}${first}\u00a0${shown}`;
  };
  const sign = isLevel ? '=' : '≠';
  return `${side('x\u00a0+\u00a0', startLeft, left)}\u00a0${sign}\u00a0${side('', startRight, right)}`;
}

/**
 * What the left pan weighs. With an x and some ones it is the x plus the ones;
 * with only x's (`leftKind: 'x'`) it is the x's.
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Ones on the left pan, or x's if it has only x's.
 * @returns {number} The weight.
 * @example
 * balanceLeftWeight({ x: 3, leftKind: 'x' }, 2); // 6
 */
export function balanceLeftWeight({ x, leftKind }, left) {
  return leftKind === 'x' ? left * x : x + left;
}

/**
 * Whether the pans of a balance meet the goal. The balance must be level, and
 * then: `both` (the same added to each pan), `fix` (something added to the
 * right pan, which started lighter), `clear` (x alone on the left) or `share`
 * (one x left, with its share of the ones).
 * @param {NonNullable<PracticeQuestion['balancePlay']>} play - The balance.
 * @param {number} left - Pieces on the left pan.
 * @param {number} right - Ones on the right pan.
 * @returns {boolean} True if the goal is met.
 * @example
 * balanceGoalMet({ x: 2, plus: 3, right: 5, start: [3, 5], goal: 'both' }, 4, 6); // true
 */
export function balanceGoalMet(play, left, right) {
  if (balanceLeftWeight(play, left) !== right) return false;
  if (play.goal === 'both') return left > play.plus;
  if (play.goal === 'fix') return right > play.right;
  if (play.goal === 'share') return left === 1;
  return left === 0;
}

/**
 * Whether a chosen answer is right. A balance accepts any pans that meet its
 * goal; the other questions need the one answer.
 * @param {PracticeQuestion} question - The question on screen.
 * @param {string | number} chosen - What the child chose.
 * @returns {boolean} True if it is right.
 */
export function isRightAnswer(question, chosen) {
  if (question.boardPlay?.goal === 'figure' && chosen !== '') {
    const { letters } = question.boardPlay;
    return checkDrawing(JSON.parse(String(chosen)), letters) === 'right';
  }
  const bisectors = ['bisector', 'bisectors'];
  if (bisectors.includes(question.boardPlay?.goal) && chosen !== '') {
    return bisectorHint(question, chosen) === undefined;
  }
  if (question.boardPlay?.goal === 'collinear' && chosen !== '') {
    return collinearHint(question, chosen) === undefined;
  }
  if (question.boardPlay?.goal === 'ray' && chosen !== '') {
    return rayHint(question, chosen) === undefined;
  }
  if (question.boardPlay && chosen !== '') {
    const { goal, a, b } = question.boardPlay;
    const [x, y, x2, y2] = String(chosen).split(',').map(Number);
    // Only the ruler is moved: its 0 has to be on A
    if (goal === 'place') return x === a.x && y === a.y;
    if (goal === 'line') {
      return isSameLine(a, b, { x, y }, { x: x2, y: y2 });
    }
    if (goal === 'segment') {
      const { length } = question.boardPlay;
      return segmentGoalMet(a, length, { x, y }, { x: x2, y: y2 });
    }
    return boardGoalMet(goal, a, b, { x, y });
  }
  if (!question.balancePlay || chosen === '') return chosen === question.answer;
  const [left, right] = String(chosen).split(',').map(Number);
  return balanceGoalMet(question.balancePlay, left, right);
}

/**
 * The hint for bisectors drawn on the board (ADR 0155): the text of the
 * mistake `bisectorMistake` finds, or nothing if they are right.
 * @param {PracticeQuestion} question - With `boardPlay.goal: 'bisector'` or
 *   `'bisectors'`.
 * @param {string | number} chosen - Every line drawn, see `answerFromLines`.
 * @returns {string | undefined} The hint.
 */
export function bisectorHint(question, chosen) {
  const { a, b, needed } = question.boardPlay;
  const lines = linesFromAnswer(String(chosen));
  const mistake = bisectorMistake(a, b, lines, needed);
  return mistake === 'right' ? undefined : question.ifMistake[mistake];
}

/**
 * The hint for the line of three collinear points (ADR 0156): the text of the
 * mistake `collinearMistake` finds, or nothing if it is right.
 * @param {PracticeQuestion} question - With `boardPlay.goal: 'collinear'`.
 * @param {string | number} chosen - Every line drawn, see `answerFromLines`.
 * @returns {string | undefined} The hint.
 */
export function collinearHint(question, chosen) {
  const lines = linesFromAnswer(String(chosen));
  const mistake = collinearMistake(question.boardPlay.points, lines);
  return mistake === 'right' ? undefined : question.ifMistake[mistake];
}

/**
 * The hint for a ray drawn on the board (ADR 0158): one text when it starts
 * at the wrong end (ray BA), another for any other figure, or nothing if it
 * is ray AB.
 * @param {PracticeQuestion} question - With `boardPlay.goal: 'ray'`.
 * @param {string | number} chosen - `'x1,y1,x2,y2'`: where it starts first.
 * @returns {string | undefined} The hint.
 */
export function rayHint(question, chosen) {
  const { a, b } = question.boardPlay;
  const [x, y, x2, y2] = String(chosen).split(',').map(Number);
  const mistake = rayMistake(a, b, { x, y }, { x: x2, y: y2 });
  return mistake === 'right' ? undefined : question.ifMistake[mistake];
}

/**
 * The hint for a figure drawn on the board (ADR 0151): the text of the
 * mistake `checkDrawing` finds, e.g. «Dibuja el segmento en horizontal».
 * @param {PracticeQuestion} question - With `boardPlay.goal: 'figure'`.
 * @param {string | number} chosen - The drawing, as JSON.
 * @returns {string} The hint.
 */
export function figureHint(question, chosen) {
  const drawing = JSON.parse(String(chosen));
  return question.ifMistake[checkDrawing(drawing, question.boardPlay.letters)];
}

/**
 * Whether a segment drawn was one square short or long, so the screen can
 * say to count spaces and not marks (`ifOffByOne`).
 * @param {PracticeQuestion} question - The question answered.
 * @param {string | number} chosen - The answer given.
 * @returns {boolean}
 */
export function isMissedByOne(question, chosen) {
  if (question.boardPlay?.goal !== 'segment' || chosen === '') return false;
  const { a, length } = question.boardPlay;
  const [x, y, x2, y2] = String(chosen).split(',').map(Number);
  return segmentOffByOne(a, length, { x, y }, { x: x2, y: y2 });
}

/**
 * The equation of a balance with only x's on the left: `3x = 9`, or `3x ≠ 9`
 * when the pans do not weigh the same.
 * @param {number} left - How many x's.
 * @param {number} right - How many ones.
 * @param {boolean} [isLevel] - False when the pans do not weigh the same.
 * @returns {string} The equation.
 * @example
 * balanceShareEquation(3, 9); // '3x = 9'
 */
export function balanceShareEquation(left, right, isLevel = true) {
  const x = left === 1 ? 'x' : `${left}x`;
  return `${x}\u00a0${isLevel ? '=' : '≠'}\u00a0${right}`;
}

/**
 * Fills a balance-share template (exercise 1.3): `times x = ones` read on a
 * balance, taken apart on a balance to play with, and solved by dividing.
 * @param {any} template - The template to fill.
 * @param {{ times: number, value: number }} numbers - How many x (2 to 4) and
 *   what one weighs (never the same as `times`, so "how many groups" is not
 *   mixed up with "how many in each").
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillBalanceShareTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { times, value } = numbers;
  const ones = times * value;
  const equation = `${times}x = ${ones}`;
  const values = {
    times: String(times),
    ones: String(ones),
    value: String(value),
    equation: keepTogether(equation),
    division: keepTogether(`x = ${ones} ÷ ${times}`),
    answer: keepTogether(`x = ${ones} ÷ ${times} = ${value}`),
  };
  const fill = (text) => fillBlanks(text, values);
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    notebook: [values.equation, values.division, `x = ${value}`],
  };
  if (step === 'remove') {
    return {
      ...question,
      answer: `1,${value}`,
      input: 'balance-play',
      balancePlay: {
        x: value,
        plus: 0,
        right: ones,
        start: [times, ones],
        goal: 'share',
        leftKind: 'x',
      },
    };
  }
  // Real mistakes: reading it as an addition, and forgetting the times
  const options =
    step === 'read'
      ? [equation, `x + ${times} = ${ones}`, `x = ${ones}`]
      : [
          `x = ${ones} ÷ ${times}`,
          `x = ${ones} − ${times}`,
          `x = ${times} ÷ ${ones}`,
        ];
  const answer = keepTogether(options[0]);
  return {
    ...question,
    answer,
    options: turnOptions(options.map(keepTogether), times + value + caseIndex),
    ...(step === 'read'
      ? {
          illustration: {
            name: 'balance',
            left: Array.from({ length: times }, () => 'x'),
            right: Array.from({ length: ones }, () => '1'),
            groups: times,
            animated: true,
          },
        }
      : {}),
  };
}

/**
 * Fills an add-both-sides template (exercise 1.4, property 1): solve
 * `x − a = b` by adding `a` to both sides. One idea per case: cancel the
 * minus, add on the right too, read x, check.
 * @param {any} template - The template to fill.
 * @param {{ subtract: number, right: number }} numbers - `a` and `b` of
 *   `x − a = b`. Never equal (so "which one do I add" is not mixed up), and
 *   never the book's x − 4 = 3.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAddBothSidesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { subtract: a, right: b } = numbers;
  const result = a + b;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  const equation = keepTogether(`x − ${a} = ${b}`);
  const values = {
    a: String(a),
    b: String(b),
    result: String(result),
    equation,
    left: keepTogether(`x − ${a}`),
    added: keepTogether(`x − ${a} + ${a} = ${b} + ${a}`),
    solved: keepTogether(`x = ${result}`),
    check: `${result}\u00a0−\u00a0${a}`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: subtracting again, forgetting the right side, and
  // subtracting instead of adding at the end
  const choices = {
    left: [`x − ${a}`, `${b}`, 'x'],
    right: [`${b}`, `x − ${a}`, `${a}`],
    cancel: [`${a}`, `−${a}`, `${b}`],
    both: [`${b} + ${a}`, `${b} − ${a}`, `${b}`],
    result: [`${result}`, signedNumber(b - a), `${b}`],
    check: [`${b}`, `${result + a}`, `${a}`],
  }[step].map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + caseIndex),
    notebook: {
      left: undefined,
      right: undefined,
      cancel: undefined,
      both: [equation, values.added],
      result: [equation, values.added, values.solved],
      check: [equation, values.added, values.solved],
    }[step],
  };
}

/**
 * Fills a subtract-both-sides template (exercise 1.5, property 2): solve
 * `x + a = b` by subtracting `a` from both sides. The last case turns the
 * equation around (`a + x = b`): the number moves, the idea does not.
 * @param {any} template - The template to fill.
 * @param {{ plus: number, right: number }} numbers - `a` and `b` of
 *   `x + a = b`. `b` is bigger than `a` (x is positive) and is never twice
 *   `a` (so x and `a` are not mixed up); never the book's x + 2 = 10.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSubtractBothSidesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { plus: a, right: b } = numbers;
  const result = b - a;
  const equation = keepTogether(`x + ${a} = ${b}`);
  const values = {
    a: String(a),
    b: String(b),
    result: String(result),
    equation,
    flipped: keepTogether(`${a} + x = ${b}`),
    left: keepTogether(`x + ${a}`),
    // Only what was added is marked: the "− a" on each side
    taken: `x\u00a0+\u00a0${a}\u00a0<mark>−\u00a0${a}</mark>\u00a0=\u00a0${b}\u00a0<mark>−\u00a0${a}</mark>`,
    solved: keepTogether(`x = ${result}`),
    check: `${result}\u00a0+\u00a0${a}`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: adding out of habit (exercise 1.4), subtracting the wrong
  // number, forgetting the right side, adding at the end
  const subtractA = `Restar ${a}`;
  const operations = [subtractA, `Sumar ${a}`, `Restar ${b}`];
  const choices = {
    cancel: operations,
    both: [`${b} − ${a}`, `${b} + ${a}`, `${b}`],
    result: [`${result}`, `${b + a}`, `${b}`],
    check: [`${b}`, `${result}`, `${b + a}`],
    flip: operations,
  }[step].map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + caseIndex),
    notebook: {
      cancel: undefined,
      both: [equation, values.taken],
      result: [equation, values.taken, values.solved],
      check: [equation, values.taken, values.solved],
      flip: undefined,
    }[step],
  };
}

/**
 * Fills a multiply-both-sides template (exercise 1.6, property 3): solve
 * `x/d = r` by multiplying both sides by `d`. The sign has its own case:
 * the answer is `r × d` and a negative `r` stays negative.
 * @param {any} template - The template to fill.
 * @param {{ divisor: number, right: number }} numbers - `d` and `r` of
 *   `x/d = r`. `r` is never 0 and its size is never `d`; never the book's.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMultiplyBothSidesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { divisor: d, right: r } = numbers;
  const result = r * d;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  // A negative number goes in brackets inside an operation: (−4) × 2
  const written = (n) => (n < 0 ? `(−${-n})` : String(n));
  const nbsp = '\u00a0';
  const fraction = `<math><mfrac><mi>x</mi><mn>${d}</mn></mfrac></math>`;
  const times = `<mark>×${nbsp}${d}</mark>`;
  const left = `${fraction}${nbsp}${times}`;
  const values = {
    d: String(d),
    result: signedNumber(result),
    right: signedNumber(r),
    equation: `${fraction}${nbsp}=${nbsp}${signedNumber(r)}`,
    // Only what was added is marked: the "× d" on each side
    left,
    taken: `${left}${nbsp}=${nbsp}${written(r)}${nbsp}${times}`,
    rightTimes: `${written(r)}${nbsp}×${nbsp}${d}`,
    solved: `x${nbsp}=${nbsp}${signedNumber(result)}`,
    check: `<math><mfrac><mn>${signedNumber(result)}</mn><mn>${d}</mn></mfrac></math>`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: subtracting out of habit (exercise 1.5), dividing,
  // forgetting the right side, losing the sign, adding
  const choices = {
    cancel: [`Multiplicar por ${d}`, `Restar ${d}`, `Dividir entre ${d}`],
    both: [
      values.rightTimes,
      signedNumber(r),
      `${written(r)}${nbsp}÷${nbsp}${d}`,
    ],
    result: [signedNumber(result), signedNumber(-result), signedNumber(r + d)],
    check: [signedNumber(r), signedNumber(-r), signedNumber(result)],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, d + Math.abs(r) + caseIndex),
    notebook: {
      cancel: undefined,
      both: [values.equation, values.taken],
      result: [values.equation, values.taken, values.solved],
      check: [values.equation, values.taken, values.solved],
    }[step],
  };
}

/**
 * Fills a divide-both-sides template (exercise 1.7, property 4): solve
 * `ax = b` by dividing both sides by `a`. `a` can be negative: it travels in
 * brackets, `÷ (−8)`, because the minus belongs to its number.
 * @param {any} template - The template to fill.
 * @param {{ coefficient: number, right: number }} numbers - `a` and `b` of
 *   `ax = b`. `b` is a multiple of `a`, x is never 0 and its size is never
 *   the size of `a`; never the book's.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivideBothSidesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { coefficient: a, right: b } = numbers;
  const result = b / a;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  // A negative number goes in brackets inside an operation: (−16) ÷ (−8)
  const written = (n) => (n < 0 ? `(−${-n})` : String(n));
  const nbsp = '\u00a0';
  const equation = `${signedNumber(a)}x${nbsp}=${nbsp}${signedNumber(b)}`;
  const divide = `<mark>÷${nbsp}${written(a)}</mark>`;
  const values = {
    a: written(a),
    result: signedNumber(result),
    right: signedNumber(b),
    equation,
    // Only what was added is marked: the "÷ a" on each side
    left: `${signedNumber(a)}x${nbsp}${divide}`,
    taken: `${signedNumber(a)}x${nbsp}${divide}${nbsp}=${nbsp}${signedNumber(b)}${nbsp}${divide}`,
    rightDivided: `${written(b)}${nbsp}÷${nbsp}${written(a)}`,
    solved: `x${nbsp}=${nbsp}${signedNumber(result)}`,
    check: `${written(a)}${nbsp}×${nbsp}${written(result)}`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: multiplying (exercise 1.6), subtracting out of habit
  // (exercise 1.5), dividing by the number without its sign, forgetting the
  // right side, turning the division around, losing the sign, subtracting
  const cancelWrong = [
    `Multiplicar por ${written(a)}`,
    a < 0 ? `Dividir entre ${-a}` : `Restar ${a}`,
  ];
  const choices = {
    cancel: [`Dividir entre ${written(a)}`, ...cancelWrong],
    both: [
      values.rightDivided,
      signedNumber(b),
      `${written(a)}${nbsp}÷${nbsp}${written(b)}`,
    ],
    result: [signedNumber(result), signedNumber(-result), signedNumber(b - a)],
    check: [signedNumber(b), signedNumber(-b), signedNumber(a + result)],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, Math.abs(a) + Math.abs(b) + caseIndex),
    notebook: {
      cancel: undefined,
      both: [equation, values.taken],
      result: [equation, values.taken, values.solved],
      check: [equation, values.taken, values.solved],
    }[step],
  };
}

/**
 * Fills a two-steps template (exercise 1.8): solve `ax + b = c` or
 * `x/d + b = c` in order. First the loose number `b`, then the one glued to
 * x. Like putting on socks before shoes and taking off shoes before socks.
 * @param {any} template - The template to fill.
 * @param {{ kind: 'times' | 'over', factor: number, loose: number, right: number }} numbers
 *   `kind` says if x is multiplied (`ax`) or divided (`x/d`); `factor` is `a`
 *   or `d`; `loose` is `b` (never 0, its size is never `factor`); `right` is
 *   `c`. The solution is a whole number and never the book's.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTwoStepsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { kind, factor, loose: b, right: c } = numbers;
  const reduced = c - b;
  const result = kind === 'times' ? reduced / factor : reduced * factor;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  const nbsp = '\u00a0';
  const looseSize = Math.abs(b);
  const sign = b < 0 ? '−' : '+';
  // What undoes the loose number, and what undoes the glued one
  const looseUndo = b < 0 ? `+${nbsp}${looseSize}` : `−${nbsp}${looseSize}`;
  const looseWords = b < 0 ? `Sumar ${looseSize}` : `Restar ${looseSize}`;
  const looseWrong = b < 0 ? `Restar ${looseSize}` : `Sumar ${looseSize}`;
  const gluedWords =
    kind === 'times' ? `dividir entre ${factor}` : `multiplicar por ${factor}`;
  const glued =
    kind === 'times'
      ? `${factor}x`
      : `<math><mfrac><mi>x</mi><mn>${factor}</mn></mfrac></math>`;
  const gluedWith = (value) =>
    kind === 'times'
      ? `${factor}${nbsp}×${nbsp}${value}`
      : `<math><mfrac><mn>${value}</mn><mn>${factor}</mn></mfrac></math>`;
  const equation = `${glued}${nbsp}${sign}${nbsp}${looseSize}${nbsp}=${nbsp}${signedNumber(c)}`;
  const undoLoose = `<mark>${looseUndo}</mark>`;
  const values = {
    equation,
    loose: String(looseSize),
    glued: String(factor),
    gluedWords,
    // Only what was added is marked: the undo on each side
    taken: `${glued}${nbsp}${sign}${nbsp}${looseSize}${nbsp}${undoLoose}${nbsp}=${nbsp}${signedNumber(c)}${nbsp}${undoLoose}`,
    reduced: `${glued}${nbsp}=${nbsp}${signedNumber(reduced)}`,
    newRight: signedNumber(reduced),
    solved: `x${nbsp}=${nbsp}${signedNumber(result)}`,
    result: signedNumber(result),
    right: signedNumber(c),
    check: `${gluedWith(signedNumber(result))}${nbsp}${sign}${nbsp}${looseSize}`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: undoing the glued number first, adding when it is a
  // subtraction, dividing only one part, forgetting to move the number
  const choices = {
    order: [`Primero el ${looseSize}`, `Primero el ${factor}`],
    loose: [
      looseWords,
      looseWrong,
      kind === 'times'
        ? `Dividir entre ${factor}`
        : `Multiplicar por ${factor}`,
    ],
    side: [signedNumber(reduced), signedNumber(c + b), signedNumber(c)],
    result: [
      signedNumber(result),
      signedNumber(reduced),
      signedNumber(-result),
    ],
    check: [signedNumber(c), signedNumber(reduced), signedNumber(c + b)],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, factor + looseSize + Math.abs(c) + caseIndex),
    notebook: {
      order: undefined,
      loose: undefined,
      side: [equation, values.taken],
      result: [equation, values.taken, values.reduced, values.solved],
      check: [equation, values.taken, values.reduced, values.solved],
    }[step],
  };
}

/**
 * Fills a transposition template (exercise 1.9): solve `ax + b = c` by moving
 * the loose number to the other side. It travels with its sign and arrives with
 * the opposite one; the number glued to x then passes dividing, with its sign.
 * Same idea as doing the opposite operation on both sides, without writing
 * that line.
 * @param {any} template - The template to fill.
 * @param {{ coefficient: number, loose: number, right: number }} numbers
 *   `coefficient` is `a` (1 or more; with 1 there is nothing to divide);
 *   `loose` is `b` (never 0); `right` is `c`. The solution is a whole number.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTranspositionTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { coefficient: a, loose: b, right: c, looseFirst, words } = numbers;
  const reduced = c - b;
  const result = reduced / a;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  // A negative number goes in brackets inside an operation: (−4) ÷ 2
  const written = (n) => (n < 0 ? `(−${-n})` : String(n));
  const nbsp = ' ';
  const size = Math.abs(b);
  const sign = b < 0 ? '−' : '+';
  const opposite = b < 0 ? '+' : '−';
  const glued = a === 1 ? 'x' : `${a}x`;
  // The outline: "the part the question talks about" (ADR 0130)
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  // The blue mark: the sign that changed
  const changed = `<mark class="notebook__sign">${opposite}</mark>`;
  const equals = `${nbsp}=${nbsp}`;
  const arrived = (mark) =>
    `${glued}${equals}${signedNumber(c)}${nbsp}${mark}${nbsp}${size}`;
  // Exercise 2.1 (ADR 0144): the loose number can be written first, 15 + 3x
  const equation = looseFirst
    ? `${signedNumber(b)}${nbsp}+${nbsp}${glued}${equals}${signedNumber(c)}`
    : `${glued}${nbsp}${sign}${nbsp}${size}${equals}${signedNumber(c)}`;
  const moved = arrived(changed);
  const movedPlain = arrived(opposite);
  const reducedEq = `${glued}${equals}${signedNumber(reduced)}`;
  const solved = `x${equals}${signedNumber(result)}`;
  const division = `x${equals}${written(reduced)}${nbsp}÷${nbsp}${a}`;
  const values = {
    equation,
    focusLoose: `${glued}${nbsp}${outline(`${sign}${nbsp}${size}`)}${equals}${signedNumber(c)}`,
    // Only the number glued to x is outlined; with a = 1 there is none
    focusGlued:
      a === 1
        ? reducedEq
        : `${outline(String(a))}x${equals}${signedNumber(reduced)}`,
    term: `${sign}${size}`,
    arrival: `${opposite}${size}`,
    undo: `${opposite}${nbsp}${size}`,
    moved,
    rightMoved: `${signedNumber(c)}${nbsp}${changed}${nbsp}${size}`,
    reducedEq,
    reduced: signedNumber(reduced),
    glued: String(a),
    glueNote:
      a === 1
        ? 'La x no tiene número pegado: no hay nada que dividir.'
        : `El ${a} está pegado a la x: pasa dividiendo y conserva su signo.`,
    wrongX:
      a === 1
        ? 'La x ya está sola: su valor es el número de la derecha.'
        : `El ${a} pasa dividiendo y conserva su signo: ${division}. No se resta ni se le cambia el signo.`,
    finish: a === 1 ? solved : `${division}${equals}${signedNumber(result)}`,
    solved,
    result: signedNumber(result),
    right: signedNumber(c),
    check:
      a === 1
        ? `${written(result)}${nbsp}${sign}${nbsp}${size}`
        : `${a}${nbsp}×${nbsp}${written(result)}${nbsp}${sign}${nbsp}${size}`,
  };
  const fill = (text) => fillBlanks(text, { ...words, ...values });
  // Real mistakes: not changing the sign, moving the number glued to x first,
  // leaving the term in place, changing the sign of the divisor, subtracting
  // instead of dividing
  const arrivalMistakes = [
    `${glued}${equals}${signedNumber(c)}${nbsp}${sign}${nbsp}${size}`,
    a === 1
      ? `${glued}${nbsp}${sign}${nbsp}${size}${equals}${signedNumber(c)}${nbsp}${opposite}${nbsp}${size}`
      : `x${nbsp}${sign}${nbsp}${size}${equals}${signedNumber(c)}${nbsp}÷${nbsp}${a}`,
  ];
  // Candidates in order of importance; the first three that differ are used
  const firstThree = (candidates) => [...new Set(candidates)].slice(0, 3);
  const xChoices = firstThree(
    [
      signedNumber(result),
      signedNumber(-result),
      signedNumber(reduced - a),
      signedNumber(reduced),
      signedNumber(c),
    ].filter((_, i) => a > 1 || i !== 2),
  );
  const choices = {
    term: [`${sign}${size}`, `${opposite}${size}`, glued],
    arrive: [movedPlain, ...arrivalMistakes],
    left: [signedNumber(reduced), signedNumber(c + b), signedNumber(c)],
    x: xChoices,
    // Exercise 2.1: the same choices; the whole solution is in the notebook
    solve: xChoices,
    check: [signedNumber(c), signedNumber(reduced), signedNumber(c + b)],
  }[step];
  const bare = [equation, movedPlain, reducedEq, solved];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + size + Math.abs(c) + caseIndex),
    notebook: {
      term: undefined,
      arrive: undefined,
      left: [equation, moved],
      x: [equation, moved, ...(a === 1 ? [] : [reducedEq])],
      solve: [equation, moved, ...(a === 1 ? [] : [reducedEq]), values.finish],
      // The last question shows the bare expressions, as in the notebook
      check: a === 1 ? [bare[0], bare[1], bare[3]] : bare,
    }[step],
  };
}

/**
 * Fills a transposition template with x on both sides (exercise 1.10): solve
 * `ax = bx + c` by moving the term with x from the right to the left. It
 * arrives with the opposite sign; then the x are joined and the number glued to
 * x passes dividing, with its sign.
 * @param {any} template - The template to fill.
 * @param {{ coefficient: number, moving: number, loose: number }} numbers
 *   `coefficient` is `a`; `moving` is `b` (never 0, and not equal to `a`);
 *   `loose` is `c` (never 0). `a − b` divides `c` and is not 1 or −1, so the
 *   solution is a whole number and the joined x is never written `1x`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTranspositionXTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { coefficient: a, moving: b, loose: c } = numbers;
  const joined = a - b;
  const result = c / joined;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  // A negative number goes in brackets inside an operation: 6 × (−2)
  const written = (n) => (n < 0 ? `(−${-n})` : String(n));
  // A number glued to x; 1 and −1 are written without the 1
  const withX = (n) =>
    n === 1 ? 'x' : n === -1 ? '−x' : `${signedNumber(n)}x`;
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const size = Math.abs(b);
  const sign = b < 0 ? '−' : '+';
  const opposite = b < 0 ? '+' : '−';
  const looseSign = c < 0 ? '−' : '+';
  // The outline: "the part the question talks about" (ADR 0130)
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  // The blue mark: the sign that changed
  const changed = `<mark class="notebook__sign">${opposite}</mark>`;
  const rightTerm = b < 0 ? `−${size}x` : `${size}x`;
  const rightPart = (term) => `${term}${nbsp}${looseSign}${nbsp}${Math.abs(c)}`;
  const equation = `${a}x${equals}${rightPart(rightTerm)}`;
  const arrived = (mark) =>
    `${a}x${nbsp}${mark}${nbsp}${size}x${equals}${signedNumber(c)}`;
  const moved = arrived(changed);
  const movedPlain = arrived(opposite);
  const joinedEq = `${withX(joined)}${equals}${signedNumber(c)}`;
  const solved = `x${equals}${signedNumber(result)}`;
  const division = `x${equals}${signedNumber(c)}${nbsp}÷${nbsp}${written(joined)}`;
  const leftValue = a * result;
  const values = {
    equation,
    focusTerm: `${a}x${equals}${outline(rightTerm)}${nbsp}${looseSign}${nbsp}${Math.abs(c)}`,
    term: `${sign}${size}x`,
    arrival: `${opposite}${size}x`,
    undo: `${opposite}${nbsp}${size}x`,
    moved,
    joinSum: `${a}${nbsp}${opposite}${nbsp}${size}${equals}${signedNumber(joined)}`,
    joined: withX(joined),
    joinedEq,
    focusGlued: `${outline(signedNumber(joined))}x${equals}${signedNumber(c)}`,
    glueNote: `El ${signedNumber(joined)} está pegado a la x: pasa dividiendo y conserva su signo.`,
    wrongX: `El ${signedNumber(joined)} pasa dividiendo y conserva su signo: ${division}. No se resta ni se le cambia el signo.`,
    finish: `${division}${equals}${signedNumber(result)}`,
    solved,
    result: signedNumber(result),
    leftSide: `${a}${nbsp}×${nbsp}${written(result)}`,
    left: signedNumber(leftValue),
    check: `${written(b)}${nbsp}×${nbsp}${written(result)}${nbsp}${looseSign}${nbsp}${Math.abs(c)}`,
  };
  const fill = (text) => fillBlanks(text, values);
  // Real mistakes: not changing the sign, moving the loose number instead of
  // the term with x, joining with the wrong operation, writing x², changing
  // the sign of the answer, subtracting instead of dividing
  const firstThree = (candidates) => [...new Set(candidates)].slice(0, 3);
  const choices = {
    term: [
      `${sign}${size}x`,
      `${opposite}${size}x`,
      `${looseSign}${Math.abs(c)}`,
    ],
    arrive: [
      movedPlain,
      `${a}x${nbsp}${sign}${nbsp}${size}x${equals}${signedNumber(c)}`,
      `${a}x${nbsp}${c < 0 ? '+' : '−'}${nbsp}${Math.abs(c)}${equals}${rightTerm}`,
    ],
    join: [withX(joined), withX(a + b), `${signedNumber(joined)}x²`],
    x: firstThree([
      signedNumber(result),
      signedNumber(-result),
      signedNumber(c - joined),
      signedNumber(c),
      signedNumber(joined),
    ]),
    check: firstThree([
      signedNumber(leftValue),
      signedNumber(b * result - c),
      signedNumber(b * result),
      signedNumber(c),
    ]),
  }[step];
  const bare = [equation, movedPlain, joinedEq, solved];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + size + Math.abs(c) + caseIndex),
    notebook: {
      term: undefined,
      arrive: undefined,
      join: [equation, moved],
      x: [equation, moved, joinedEq],
      // The last question shows the bare expressions, as in the notebook
      check: bare,
    }[step],
  };
}

/**
 * A notebook line with a short label saying what the step is for (ADR 0130).
 * @param {string} line - The expression written in the notebook.
 * @param {string} label - What the step does, e.g. "Juntar".
 * @returns {string} The line with its label.
 */
const labelled = (line, label) =>
  `${line}<span class="notebook__label">${label}</span>`;

/**
 * Fills a transposition template with a term on each side that must cross
 * (exercise 1.11): `ax + b = cx + d`. The term with x goes to the left and the
 * loose number to the right, each with the opposite sign (ADR 0132). With
 * `byTap` the child moves them by tapping; without it, the child picks the
 * equation that results.
 * @param {any} template - The template to fill.
 * @param {{ a: number, b: number, c: number, d: number, looseFirst?: boolean }} numbers - `a` and `c`
 *   go with x, `b` and `d` are loose, none is 0. With `looseFirst` the right
 *   side is written `d + cx`. `a − c` is not 0, 1 or −1 and
 *   divides `d − b`, so the solution is a whole number.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTranspositionTwoTemplate(template, numbers, caseIndex) {
  const { step, byTap, mustBeRight, ...texts } = template.cases[caseIndex];
  const { a, b, c, d, looseFirst } = numbers;
  const joined = a - c;
  const rest = d - b;
  const result = rest / joined;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  const written = (n) => (n < 0 ? `(−${-n})` : String(n));
  const withX = (n) =>
    n === 1 ? 'x' : n === -1 ? '−x' : `${signedNumber(n)}x`;
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const plus = (n) => (n < 0 ? '−' : '+');
  const against = (n) => (n < 0 ? '+' : '−');
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  const changed = (sign) => `<mark class="notebook__sign">${sign}</mark>`;
  // A term after the first one of its side: "− 3x"
  const after = (n, body) => `${plus(n)}${nbsp}${body}`;
  const first = (n, body) => (n < 0 ? `−${body}` : body);
  const bodyA = `${Math.abs(a)}x`;
  const bodyB = String(Math.abs(b));
  const bodyC = `${Math.abs(c)}x`;
  const bodyD = String(Math.abs(d));
  const left = (mark) =>
    `${first(a, bodyA)}${nbsp}${mark === 'loose' || mark === 'two' ? outline(after(b, bodyB)) : after(b, bodyB)}`;
  // Exercise 1.12: the right side can be written `d + cx` (ADR 0133)
  const right = (mark) => {
    const x = mark === 'x' || mark === 'two';
    return looseFirst
      ? `${first(d, bodyD)}${nbsp}${x ? outline(after(c, bodyC)) : after(c, bodyC)}`
      : `${x ? outline(first(c, bodyC)) : first(c, bodyC)}${nbsp}${after(d, bodyD)}`;
  };
  const sides = (leftMark, rightMark) =>
    `${left(leftMark)}${equals}${right(rightMark)}`;
  const equation = sides('', '');
  const arrivedX = against(c);
  const arrivedLoose = against(b);
  const reducedEq = `${withX(joined)}${equals}${signedNumber(rest)}`;
  const solved = `x${equals}${signedNumber(result)}`;
  // Exercise 1.15: −x hides a −1, shown before dividing by it (ADR 0137)
  const hiddenOne = joined === -1 ? [`−1x${equals}${signedNumber(rest)}`] : [];
  const division = `x${equals}${signedNumber(rest)}${nbsp}÷${nbsp}${written(joined)}`;
  const leftValue = a * result + b;
  const rightValue = c * result + d;
  const operation = (n) => `${n < 0 ? '−' : '+'}${nbsp}${Math.abs(n)}`;
  const values = {
    equation,
    focusX: sides('', 'x'),
    focusLoose: sides('loose', ''),
    focusTwo: sides('loose', 'x'),
    xTerm: `${plus(c)}${bodyC}`,
    looseTerm: `${plus(b)}${bodyB}`,
    arrivalX: `${arrivedX}${bodyC}`,
    arrivalLoose: `${arrivedLoose}${bodyB}`,
    moved: transposedEquation(numbers),
    movedMarked: `${first(a, bodyA)}${nbsp}${changed(arrivedX)}${nbsp}${bodyC}${equals}${first(d, bodyD)}${nbsp}${changed(arrivedLoose)}${nbsp}${bodyB}`,
    reduceLeft: `${written(a)}${nbsp}${arrivedX}${nbsp}${Math.abs(c)}${equals}${signedNumber(joined)}`,
    reduceRight: `${written(d)}${nbsp}${arrivedLoose}${nbsp}${Math.abs(b)}${equals}${signedNumber(rest)}`,
    reducedEq,
    // Exercise 1.13: when only x is left there is nothing to divide (ADR 0134)
    focusGlued:
      joined === 1
        ? reducedEq
        : `${outline(signedNumber(joined))}x${equals}${signedNumber(rest)}`,
    glueNote:
      joined === 1
        ? 'Ya queda la x sola: no hay nada que dividir.'
        : `El ${signedNumber(joined)} está pegado a la x: pasa dividiendo y conserva su signo.`,
    wrongX:
      joined === 1
        ? `Ya queda la x sola: ${solved}.`
        : `El ${signedNumber(joined)} pasa dividiendo y conserva su signo: ${division}. No se resta ni se le cambia el signo.`,
    finish:
      joined === 1
        ? solved
        : [...hiddenOne, `${division}${equals}${signedNumber(result)}`].join(
            `${nbsp}→ `,
          ),
    // Only when a negative is involved: that is what is new in 1.12
    signWhy:
      joined > 0 && rest > 0
        ? ''
        : rest < 0 === joined < 0
          ? 'Signos iguales dan resultado positivo.'
          : 'Signos distintos dan resultado negativo.',
    solved,
    result: signedNumber(result),
    leftSide: `${written(a)}${nbsp}×${nbsp}${written(result)}${nbsp}${operation(b)}`,
    left: signedNumber(leftValue),
    rightSide: `${written(c)}${nbsp}×${nbsp}${written(result)}${nbsp}${operation(d)}`,
    right: signedNumber(rightValue),
  };
  const fill = (text) => fillBlanks(text, values);
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
  };
  // The whole solution, to compare with the one done in the notebook
  const divisionSteps =
    joined === 1
      ? []
      : [
          labelled(
            division,
            `Dividir: el ${signedNumber(joined)} pasa dividiendo`,
          ),
        ];
  const solution = [
    equation,
    labelled(
      values.movedMarked,
      'Pasar: cada término que pasa cambia de signo',
    ),
    labelled(reducedEq, 'Juntar los términos de cada lado'),
    ...hiddenOne.map((line) => labelled(line, 'La x con menos es −1x')),
    ...divisionSteps,
    // When x is already alone, reducedEq and solved are the same line
    ...(solved === reducedEq ? [] : [solved]),
  ];
  const [moveX, moveLoose] = correctMoves(numbers);
  const flipped = (move) => ({ ...move, sign: move.sign === '+' ? '−' : '+' });
  if (step === 'move' && byTap) {
    return {
      ...question,
      input: 'transpose',
      transpose: numbers,
      answer: values.moved,
      notebook: solution.slice(0, 2),
    };
  }
  const firstThree = (candidates) => [...new Set(candidates)].slice(0, 3);
  const xChoices = firstThree([
    signedNumber(result),
    signedNumber(-result),
    signedNumber(rest - joined),
    signedNumber(rest),
    signedNumber(joined),
  ]);
  const choices = {
    // Real mistakes: moving only the term with x, and not changing one sign
    move: [
      values.moved,
      writeMoves(numbers, [moveX]),
      writeMoves(numbers, [moveX, flipped(moveLoose)]),
    ],
    reduce: [
      reducedEq,
      `${withX(a + c)}${equals}${signedNumber(rest)}`,
      `${withX(joined)}${equals}${signedNumber(d + b)}`,
    ],
    x: xChoices,
    // Exercise 1.14 (ADR 0136): move, join and divide in the notebook at once
    solve: xChoices,
    check: firstThree([
      signedNumber(leftValue),
      signedNumber(a * result - b),
      signedNumber(a * result),
      signedNumber(b),
    ]),
  }[step];
  return {
    ...question,
    answer: choices[0],
    options: turnOptions(choices, Math.abs(a) + Math.abs(b) + caseIndex),
    notebook: {
      move: undefined,
      reduce: solution.slice(0, 2),
      x: solution,
      solve: solution,
      check: solution,
    }[step],
  };
}

/**
 * Fills a template for an equation with parentheses (exercise 1.13, ADR 0134):
 * `k(px + q) = mx + n`, or with the parentheses on the right. The new steps
 * take the parentheses away: `first` multiplies the term with x, `second` the
 * loose number (where most mistakes are; Ayres, 2001) and `expand` does both at
 * once, when the help fades. The other steps (move, reduce, x, check) are those
 * of exercise 1.12, on the equation without parentheses.
 * @param {any} template - The template to fill.
 * @param {import('./transpose.js').ParenthesesNumbers} numbers - The equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillParenthesesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { k, p, q, m, n, parensRight } = numbers;
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const signedNumber = (value) => (value < 0 ? `−${-value}` : String(value));
  const xTerm = (value) =>
    value === 1 ? 'x' : value === -1 ? '−x' : `${signedNumber(value)}x`;
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  // "3x − 6": a term with x and a loose number
  const side = (withX, loose) =>
    `${xTerm(withX)}${nbsp}${loose < 0 ? '−' : '+'}${nbsp}${Math.abs(loose)}`;
  const insideX = xTerm(p);
  const insideLoose = `${q < 0 ? '−' : '+'}${nbsp}${Math.abs(q)}`;
  // A curved arrow from k to the term it multiplies now (ADR 0134): it goes
  // over everything from k to that term
  const arc = (html) => `<span class="practice__arc">${html}</span>`;
  const parentheses = (mark) =>
    mark === 'first'
      ? `${arc(`${k}(${outline(insideX)}`)}${nbsp}${insideLoose})`
      : mark === 'second'
        ? `${arc(`${k}(${insideX}${nbsp}${outline(insideLoose)}`)})`
        : `${k}(${insideX}${nbsp}${insideLoose})`;
  const keepOnLine = (html) => `<span class="practice__math">${html}</span>`;
  const other = side(m, n);
  const both = (sideWithParentheses) =>
    parensRight
      ? `${other}${equals}${sideWithParentheses}`
      : `${sideWithParentheses}${equals}${other}`;
  const equation = both(parentheses(''));
  const expandedEq = both(side(k * p, k * q));
  const isNew = ['first', 'second', 'expand'].includes(step);
  if (!isNew) {
    // Move, reduce, x and check: as in 1.12, after the parentheses
    const question = fillTranspositionTwoTemplate(
      template,
      expandedNumbers(numbers),
      caseIndex,
    );
    const [expandedLine = expandedEq, ...rest] = question.notebook ?? [];
    return {
      ...question,
      notebook: [
        equation,
        labelled(expandedLine, 'Quitar paréntesis'),
        ...rest,
      ],
    };
  }
  const firstProduct = `${k}${nbsp}×${nbsp}${insideX}`;
  const secondProduct = `${k}${nbsp}×${nbsp}${q < 0 ? `(−${-q})` : q}`;
  const values = {
    k,
    equation,
    // The arrow is an inline block, where the browser may break the line even
    // after a hard space: the whole equation is kept on one line
    focusFirst: keepOnLine(both(parentheses('first'))),
    focusSecond: keepOnLine(both(parentheses('second'))),
    firstProduct,
    firstResult: xTerm(k * p),
    secondProduct,
    secondResult: signedNumber(k * q),
    secondWhy: q < 0 ? 'Signos distintos dan resultado negativo.' : '',
    expandedEq,
  };
  const fill = (text) => fillBlanks(text, values);
  const firstThree = (candidates) => [...new Set(candidates)].slice(0, 3);
  const choices = {
    // Real mistakes: adding instead of multiplying, and not multiplying
    first: firstThree([xTerm(k * p), xTerm(k + p), insideX]),
    // The sign lost, the number not multiplied, and adding
    second: firstThree([
      signedNumber(k * q),
      signedNumber(-k * q),
      signedNumber(q),
      signedNumber(k + q),
    ]),
    // Only the first term multiplied, and the sign of the second one lost
    expand: [expandedEq, both(side(k * p, q)), both(side(k * p, -k * q))],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, k + p + Math.abs(q) + caseIndex),
  };
}

/**
 * Fills a template for an equation with parentheses on both sides (exercise
 * 1.14, ADR 0136): `j(rx + s) + R = L − m(px + q)`. The new steps, one idea
 * each: `which` asks what multiplies the parentheses (the minus goes with the
 * m, and nothing is subtracted first), `first` and `second` multiply by the
 * negative number, `other` removes the positive parentheses at once, and
 * `join` joins the loose numbers of each side. `expand` removes both
 * parentheses at once, when the help fades. `solve` and `check` are those of
 * exercise 1.12, on the joined equation.
 * @param {any} template - The template to fill.
 * @param {import('./transpose.js').BothParenthesesNumbers} numbers - The equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillBothParenthesesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { j, r, s, R, L, m, p, q } = numbers;
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const signedNumber = (n) => (n < 0 ? `−${-n}` : String(n));
  // A product's result keeps its sign in sight: (−4) × (+1) = −4, +12
  const withSign = (n) => (n < 0 ? `−${-n}` : `+${n}`);
  const xTerm = (n) =>
    n === 1 ? 'x' : n === -1 ? '−x' : `${signedNumber(n)}x`;
  // " + 3" or " − 3": a term after the first one of its side
  const then = (n) => `${nbsp}${n < 0 ? '−' : '+'}${nbsp}${Math.abs(n)}`;
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  const arc = (html) => `<span class="practice__arc">${html}</span>`;
  const keepOnLine = (html) => `<span class="practice__math">${html}</span>`;

  const leftSide = `${j}(${xTerm(r)}${then(s)})${then(R)}`;
  const insideX = xTerm(p);
  const insideLoose = then(q);
  const minusM = `−${nbsp}${m}`;
  const rightSide = (mark) =>
    ({
      which: `${L}${nbsp}${outline(`−${m}`)}(${insideX}${insideLoose})`,
      first: `${L}${nbsp}${arc(`${minusM}(${outline(insideX)}`)}${insideLoose})`,
      second: `${L}${nbsp}${arc(`${minusM}(${insideX}${nbsp}${outline(insideLoose.trim())}`)})`,
    })[mark] ?? `${L}${nbsp}${minusM}(${insideX}${insideLoose})`;
  const equation = `${leftSide}${equals}${rightSide('')}`;
  const focus = (mark) => keepOnLine(`${leftSide}${equals}${rightSide(mark)}`);

  // Without parentheses: j·r x + j·s + R = L − m·p x − m·q
  const otherExpanded = `${xTerm(j * r)}${then(j * s)}${then(R)}`;
  const negativeExpanded = `${L}${nbsp}−${nbsp}${m * p}x${then(-m * q)}`;
  const expandedEq = `${otherExpanded}${equals}${negativeExpanded}`;
  const joined = joinedNumbers(numbers);
  const joinedLeft = `${xTerm(joined.a)}${then(joined.b)}`;
  const joinedRight = (d) => `${signedNumber(d)}${nbsp}−${nbsp}${m * p}x`;
  const joinedEq = `${joinedLeft}${equals}${joinedRight(joined.d)}`;

  const unparenthesized = labelled(expandedEq, 'Quitar paréntesis');
  const joinedStep = (line) =>
    labelled(line, 'Juntar los números de cada lado');
  const isNew = ['which', 'first', 'second', 'other', 'join', 'expand'];
  if (!isNew.includes(step)) {
    // Solve and check: as in 1.12, on the joined equation
    const question = fillTranspositionTwoTemplate(template, joined, caseIndex);
    const [joinedLine, ...rest] = question.notebook ?? [];
    return {
      ...question,
      notebook: [equation, unparenthesized, joinedStep(joinedLine), ...rest],
    };
  }

  const negative = `−${m}`;
  const values = {
    equation,
    focusWhich: focus('which'),
    focusFirst: focus('first'),
    focusSecond: focus('second'),
    rightInside: keepOnLine(`(${insideX}${insideLoose})`),
    m: String(m),
    loose: String(L),
    negative,
    looseFirst: String(L - m),
    firstProduct: `(${negative})${nbsp}×${nbsp}${insideX}`,
    firstResult: xTerm(-m * p),
    secondProduct: `(${negative})${nbsp}×${nbsp}(${withSign(q)})`,
    secondResult: withSign(-m * q),
    secondWhy:
      q < 0
        ? 'Signos iguales dan resultado positivo.'
        : 'Signos distintos dan resultado negativo.',
    negativeExpanded,
    otherSide: keepOnLine(leftSide),
    j: String(j),
    otherLoose: signedNumber(R),
    otherExpanded,
    expandedEq,
    joinLeftWork: `${signedNumber(j * s)}${then(R)}${equals}${signedNumber(joined.b)}`,
    joinRightWork: `${L}${then(-m * q)}${equals}${signedNumber(joined.d)}`,
    joinedEq,
  };
  const fill = (text) => fillBlanks(text, values);
  const firstThree = (candidates) => [...new Set(candidates)].slice(0, 3);
  const choices = {
    // The minus separated from the 4, and 5 − 4 subtracted first
    which: [negative, String(m), signedNumber(L - m)],
    // The sign lost, and adding instead of multiplying
    first: firstThree([xTerm(-m * p), xTerm(m * p), xTerm(p - m)]),
    // The sign of the second term lost (the most common), and adding
    second: firstThree(
      [-m * q, m * q, q - m, (L - m) * q].filter((n) => n !== 0).map(withSign),
    ),
    // Only the first term multiplied, and the loose number multiplied too
    other: [
      otherExpanded,
      `${xTerm(j * r)}${then(s)}${then(R)}`,
      `${xTerm(j * r)}${then(j * s)}${then(j * R)}`,
    ],
    // A loose number joined without its sign, on each side
    join: [
      joinedEq,
      `${joinedLeft}${equals}${joinedRight(-L - m * q)}`,
      `${xTerm(joined.a)}${then(j * s - R)}${equals}${joinedRight(joined.d)}`,
    ],
    // The sign of the second term lost, and 5 − 4 subtracted first
    expand: [
      expandedEq,
      `${otherExpanded}${equals}${L}${nbsp}−${nbsp}${m * p}x${then(m * q)}`,
      `${otherExpanded}${equals}${xTerm((L - m) * p)}${then((L - m) * q)}`,
    ],
  }[step];
  const notebook = {
    join: [equation, unparenthesized, joinedStep(joinedEq)],
    expand: [equation, unparenthesized],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, m + p + Math.abs(q) + caseIndex),
    ...(notebook && { notebook }),
  };
}

/**
 * Fills a template for an equation with decimals: tenths (exercise 1.15, ADR
 * 0137), `x + d = 0.kx + w`, or hundredths (exercise 1.16, ADR 0138),
 * `0.tx + 0.dd = 0.hhx + w`; the sides may be swapped. The new step is
 * multiplying both sides by 10 or 100, written in front as in 1.13. `factor`
 * chooses between them; `decimal`, `bare`, `hundredth`, `tenth` and `whole`
 * multiply one term each; `multiply` does the whole equation at once, when the
 * help fades. `solve` and `check` are those of exercise 1.12, on the equation
 * without decimals.
 * @param {any} template - The template to fill.
 * @param {import('./transpose.js').DecimalNumbers
 *   | import('./transpose.js').HundredthNumbers} numbers - The equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDecimalTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const hundredths = 'h' in numbers;
  const factor = hundredths ? 100 : 10;
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const times = `${nbsp}×${nbsp}`;
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  const arc = (html) => `<span class="practice__arc">${html}</span>`;
  // With hundredths the equation is too wide for a small phone at the size of
  // the question: it is written smaller, never broken in two
  const size = hundredths ? ' practice__math--long' : '';
  const keepOnLine = (html) =>
    `<span class="practice__math${size}">${html}</span>`;
  // Each side is a term with x and a loose number. `first` has the tenth
  // (1.16) or the bare x (1.15); `second`, the hundredth or 0.kx
  const first = hundredths
    ? { x: `${numbers.t / 10}x`, loose: numbers.d / 100 }
    : { x: 'x', loose: numbers.d / 10 };
  const second = hundredths
    ? { x: `${numbers.h / 100}x`, loose: numbers.w }
    : { x: `${(numbers.k / 10).toFixed(1)}x`, loose: numbers.w };
  const swapped = hundredths ? numbers.tenthRight : numbers.bareRight;
  const sides = swapped ? [second, first] : [first, second];
  const sign = (n) => (n < 0 ? '−' : '+');
  const written = ({ x, loose }) =>
    `${x}${nbsp}${sign(loose)}${nbsp}${Math.abs(loose)}`;
  const equation = sides.map(written).join(equals);
  const inParentheses = (side) => `${factor}(${written(side)})`;
  const factorEquation = sides.map(inParentheses).join(equals);
  // The equation with the arrow from the factor to one term of one side
  const focus = (target, part) => {
    const marked = (side) => {
      if (side !== target) return inParentheses(side);
      const { x, loose } = side;
      const rest = `${nbsp}${sign(loose)}${nbsp}`;
      const size = Math.abs(loose);
      return part === 'x'
        ? `${arc(`${factor}(${outline(x)}`)}${rest}${size})`
        : `${arc(`${factor}(${x}${rest}${outline(size)}`)})`;
    };
    return keepOnLine(sides.map(marked).join(equals));
  };

  const whole = hundredths ? timesHundred(numbers) : timesTen(numbers);
  const marked = factorEquation.replaceAll(
    `${factor}(`,
    `<mark>${factor}</mark>(`,
  );
  const multiplied = labelled(
    hundredths ? `<span class="notebook__long">${marked}</span>` : marked,
    hundredths
      ? 'Multiplicar por 100: hay dos cifras después del punto'
      : 'Multiplicar por 10 los dos lados',
  );
  const unparenthesized = (line) =>
    labelled(line, `Quitar paréntesis: el ${factor} multiplica a cada término`);
  if (step === 'solve' || step === 'check') {
    // As in 1.12, on the equation without decimals
    const question = fillTranspositionTwoTemplate(template, whole, caseIndex);
    const [wholeEq, ...rest] = question.notebook ?? [];
    return {
      ...question,
      notebook: [equation, multiplied, unparenthesized(wholeEq), ...rest],
    };
  }

  const options = hundredths ? timesHundredOptions : timesTenOptions;
  const noDecimals = options(numbers, 'multiply')[0];
  const byFactor = (term) => `${factor}${times}${term}`;
  const signedNumber = (n) => (n < 0 ? `(−${-n})` : String(n));
  const values = {
    // Kept in one piece; with hundredths it is also written smaller
    equation: hundredths ? keepOnLine(equation) : equation,
    factor: String(factor),
    factorEquation: keepOnLine(factorEquation),
    // What decides the factor: the term with the most digits after the point
    mostDigits: second.x,
    digits: hundredths ? 'dos cifras' : 'una cifra',
    focusDecimal: focus(second, 'x'),
    focusHundredth: focus(second, 'x'),
    focusTenth: focus(first, 'x'),
    focusWhole: focus(second, 'loose'),
    focusBare: focus(first, 'x'),
    decimalProduct: byFactor(second.x),
    decimalResult: `${'k' in numbers ? numbers.k : ''}x`,
    hundredthProduct: byFactor(second.x),
    hundredthResult: `${'h' in numbers ? numbers.h : ''}x`,
    tenthProduct: byFactor(first.x),
    tenthResult: `${'t' in numbers ? 10 * numbers.t : ''}x`,
    tenthAsHundredths: `${'t' in numbers ? numbers.t / 10 : ''}0`,
    tenth: first.x.slice(0, -1),
    wholeProduct: byFactor(signedNumber(second.loose)),
    wholeResult: String(factor * second.loose).replace('-', '−'),
    bareProduct: byFactor('x'),
    bareResult: `${factor}x`,
    looseProduct: byFactor(first.loose),
    looseResult: String(numbers.d),
    noDecimals,
  };
  const fill = (text) => fillBlanks(text, values);
  const choices =
    step === 'factor' ? factorOptions(numbers) : options(numbers, step);
  const seed = hundredths ? numbers.t + numbers.h : numbers.k;
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(
      choices,
      seed + Math.abs(numbers.w) + numbers.d + caseIndex,
    ),
    notebook: step === 'multiply' ? [equation, multiplied] : undefined,
  };
}

/**
 * Fills a template for an equation with fractions of equal denominator
 * (exercise 1.17, ADR 0139), solved with the steps of 1.12, keeping the
 * fractions. `join-fractions` and `divide-fraction` ask each new piece alone;
 * `solve` does the whole equation in the notebook; `move`, `join`, `divide`
 * and `check` are the steps of 1.12, with less help.
 * @param {any} template - The template to fill.
 * @param {import('./like-fractions.js').LikeFractionNumbers} numbers - The
 *   equation, of kind A or B.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillLikeFractionsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const kindB = 'q' in numbers;
  const { d } = numbers;
  const n = joinedRight(numbers);
  const x = n * d;
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const times = `${nbsp}×${nbsp}`;
  const blue = (html) => `<mark class="notebook__sign">${html}</mark>`;
  const signed = (value) => (value < 0 ? `−${-value}` : String(value));
  const inParens = (value) => (value < 0 ? `(−${-value})` : String(value));
  // A loose term after the first one: "− 2/7", "+ 4"
  const after = (top, bottom) =>
    `${top < 0 ? '−' : '+'}${nbsp}${writeFractionTerms([{ top: Math.abs(top), bottom }])}`;
  const unit = likeFractionHtml(1, d);
  const equation = writeFractionEquation(likeFractionEquation(numbers));
  const [moved, ...wrongMoves] = moveOptions(numbers);
  const joinChoices = joinOptions(numbers);
  const joined = writeFractionEquation(joinChoices[0]);

  // What crosses the =: (b/d)x in kind A, p/q in kind B
  const crossing = kindB
    ? { top: numbers.p, bottom: numbers.q }
    : { top: numbers.b, bottom: d, x: true };
  const asTerm = (term) =>
    `${term.top < 0 ? '−' : '+'}${writeFractionTerms([{ ...term, top: Math.abs(term.top) }])}`;
  const [movedLeft, movedRight] = moved;
  // The moved equation, with the sign that changed in blue
  const markedSide = ([firstTerm, movedTerm]) =>
    `${writeFractionTerms([firstTerm])}${nbsp}${blue(movedTerm.top < 0 ? '−' : '+')}${nbsp}${writeFractionTerms([{ ...movedTerm, top: Math.abs(movedTerm.top) }])}`;
  const movedMarked = kindB
    ? `${writeFractionTerms(movedLeft)}${equals}${markedSide(movedRight)}`
    : `${markedSide(movedLeft)}${equals}${writeFractionTerms(movedRight)}`;

  // Joining like terms, in words: "2 tercios − 1 tercio = 1 tercio"
  const op = (top) => `${nbsp}${top < 0 ? '−' : '+'}${nbsp}`;
  const joinWords = kindB
    ? `${fractionName(numbers.r, numbers.q)}${op(-numbers.p)}${fractionName(Math.abs(numbers.p), numbers.q)}${equals}${fractionName(numbers.r - numbers.p, numbers.q)}${equals}${signed(n)}`
    : `${fractionName(numbers.a, d)}${op(-numbers.b)}${fractionName(numbers.b, d)}${equals}${fractionName(1, d)}`;
  // What changed when joining: the top of 1/d, or the number on the right
  const joinedMarked = kindB
    ? `${writeFractionTerms(joinChoices[0][0])}${equals}<mark>${signed(n)}</mark>`
    : `${likeFractionHtml(1, d, 'notebook__top')}x${equals}${signed(n)}`;

  const solved = `x${equals}${signed(x)}`;
  const divideWork = `x${equals}${signed(n)}${times}${d}${equals}${signed(x)}`;
  const divideCheck = `${unit}${times}${inParens(x)}${equals}${signed(n)}`;
  const division = `x${equals}${signed(n)}${nbsp}<mark>÷</mark>${nbsp}${blue(unit)}`;
  const product = `x${equals}${signed(n)}${nbsp}<mark>×</mark>${nbsp}${blue(String(d))}`;

  // Checking: the right side worked out, the left one asked
  const check = kindB
    ? {
        rightWork: writeFractionTerms([{ top: numbers.r, bottom: numbers.q }]),
        leftSide: `${unit}${times}${inParens(x)}${nbsp}${after(numbers.p, numbers.q)}`,
        leftWork: `${signed(n)}${nbsp}${after(numbers.p, numbers.q)}${equals}${writeFractionTerms([{ top: n * numbers.q, bottom: numbers.q }])}${nbsp}${after(numbers.p, numbers.q)}${equals}${writeFractionTerms([{ top: numbers.r, bottom: numbers.q }])}`,
      }
    : {
        rightWork: `${likeFractionHtml(numbers.b, d)}${times}${inParens(x)}${nbsp}${after(numbers.w, 1)}${equals}${signed(numbers.a * numbers.w)}`,
        leftSide: `${likeFractionHtml(numbers.a, d)}${times}${inParens(x)}`,
        leftWork: `${numbers.a}${times}${inParens(x)}${nbsp}÷${nbsp}${d}${equals}${signed(numbers.a * numbers.w)}`,
      };

  const values = {
    equation: noBreak(equation),
    joinTerms: noBreak(writeFractionTerms(movedLeft)),
    joinedTerm: writeFractionTerms(joinChoices[0][0]),
    // The name of the pieces, without the number: "tercios", "tercio"
    pieces: fractionName(2, d).split(' ')[1],
    piece: fractionName(1, d).split(' ')[1],
    joinWords,
    moved: noBreak(writeFractionEquation(moved)),
    movedMarked: noBreak(movedMarked),
    movedTerm: asTerm(crossing),
    arrival: asTerm({ ...crossing, top: -crossing.top }),
    joined: noBreak(joined),
    unit,
    d: String(d),
    n: signed(n),
    divideWork: noBreak(divideWork),
    divideCheck: noBreak(divideCheck),
    solved: noBreak(solved),
    result: signed(x),
    rightWork: noBreak(check.rightWork),
    leftSide: noBreak(check.leftSide),
    leftWork: noBreak(check.leftWork),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));

  // The whole solution, to compare with the one done in the notebook
  const solution = [
    equation,
    labelled(movedMarked, 'Pasar: el término que pasa cambia de signo'),
    labelled(joinedMarked, `Juntar: ${joinWords}`),
    labelled(division, `Dividir: ${unit} pasa dividiendo`),
    labelled(product, `Dividir entre ${unit} es multiplicar por ${d}`),
    solved,
  ];
  const writeTerm = (term) => writeFractionTerms([term]);
  const choices = {
    'join-fractions': joinChoices.map(([left]) => writeFractionTerms(left)),
    'divide-fraction': xOptions(numbers).map(
      (term) => `x${equals}${writeTerm(term)}`,
    ),
    solve: xOptions(numbers).map(writeTerm),
    move: [moved, ...wrongMoves].map(writeFractionEquation),
    join: joinChoices.map(writeFractionEquation),
    divide: xOptions(numbers).map((term) => `x${equals}${writeTerm(term)}`),
    check: checkOptions(numbers).map(writeTerm),
  }[step];
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, d + Math.abs(n) + caseIndex),
    notebook: {
      // Up to the moved line: the joined one is the answer
      join: solution.slice(0, 2),
      solve: solution,
      divide: solution,
      check: solution,
    }[step],
  };
}

/**
 * The two lists of multiples, one under the other; no list breaks in two.
 * @param {number} a - One denominator.
 * @param {number} b - The other one.
 * @param {{ mark?: boolean }} [options] - `mark` shows the common numbers.
 * @returns {string} The HTML.
 */
function listsOfMultiples(a, b, { mark = false } = {}) {
  const common = commonMultiples(a, b);
  const lines = [a, b].map((each) => {
    const written = multiples(each).map((value) =>
      mark && common.includes(value) ? `<mark>${value}</mark>` : value,
    );
    return `${each}:\u00a0${written.join(',\u00a0')}`;
  });
  return `<span class="practice__way">${lines.join('<br>')}</span>`;
}

/**
 * Fills a template that finds the l.c.m. with lists of multiples (ADR 0141):
 * `multiples-a` and `multiples-b` ask for each list, `common` shows both and
 * asks for the numbers in the two.
 * @param {any} template - The template to fill.
 * @param {{ a: number, b: number }} numbers - The two denominators, the
 *   smaller one first.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMultiplesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { a, b } = numbers;
  const n = step === 'multiples-b' ? b : a;
  // A list never breaks in two
  const listed = (list) => list.join(',\u00a0');
  const spoken = (list) =>
    list.length > 1
      ? `${list.slice(0, -1).join(',\u00a0')}\u00a0y\u00a0${list.at(-1)}`
      : String(list[0]);
  const values = {
    n: String(n),
    a: String(a),
    b: String(b),
    lcm: String(lcm(a, b)),
    list: noBreak(listed(multiples(n))),
    lists: listsOfMultiples(a, b),
    markedLists: listsOfMultiples(a, b, { mark: true }),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const choices =
    step === 'common'
      ? commonOptions(a, b).map(spoken)
      : multiplesOptions(n).map(listed);
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + caseIndex),
  };
}

/**
 * Fills a template for an equation with fractions of different denominator
 * (exercise 1.18, ADR 0140). The new steps are choosing the l.c.m. (`lcm`) and
 * multiplying by it: one term (`fraction-term`, `whole`) or the whole
 * equation (`multiply`). `solve` and `check` finish with whole numbers, and
 * `compare` puts the example of the notebook next to the way of 1.17.
 * @param {any} template - The template to fill.
 * @param {import('./unlike-fractions.js').UnlikeFractionNumbers} numbers - The
 *   equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillUnlikeFractionsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, options, ...texts } = template.cases[caseIndex];
  const { a, b, w, s, swapped } = numbers;
  const factor = lcm(a, b);
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const times = `${nbsp}×${nbsp}`;
  const signed = (n) => (n < 0 ? `−${-n}` : String(n));
  const inParens = (n) => (n < 0 ? `(−${-n})` : String(n));
  const plusTerm = (n) => `${n < 0 ? '−' : '+'}${nbsp}${Math.abs(n)}`;
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  const keepOnLine = (html) =>
    `<span class="practice__math practice__math--long">${html}</span>`;
  const inOrder = (pair) => (swapped ? [pair[1], pair[0]] : pair);
  const write = writeFractionTerms;
  const writeSides = (sides) => sides.map(write).join(equals);

  // As given: the side with the whole number and the side with only x
  const bottomTerm = { top: s, bottom: b, x: true };
  const given = inOrder([
    [
      { top: 1, bottom: a, x: true },
      { top: w, bottom: 1 },
    ],
    [bottomTerm],
  ]);
  const equation = writeSides(given);
  const inFront = (front) =>
    given.map((side) => `${front}(${write(side)})`).join(equals);
  const whole = wholeEquation(numbers);
  const wholeText = writeSides(whole.sides);

  const { movedMarked, reduced, solved, finish, divideWhy, signWhy, lines } =
    solvingSteps(whole);
  const { joined, rest, x } = whole;

  const multiplied = labelled(
    `<span class="notebook__long">${inFront(`<mark>${factor}</mark>`)}</span>`,
    `Multiplicar por ${factor}: el m.c.m. de ${a} y ${b}`,
  );
  const solution = [
    equation,
    multiplied,
    labelled(
      wholeText,
      `Quitar paréntesis: el ${factor} multiplica a cada término`,
    ),
    ...lines,
  ];

  // The equation with the arrow from the l.c.m. to one term of the first side
  const focus = (part) => {
    const marked = given.map((side) => {
      if (side.length < 2) return `${factor}(${write(side)})`;
      const [xTerm] = side;
      const loose = `${nbsp}${w < 0 ? '−' : '+'}${nbsp}`;
      const size = Math.abs(w);
      const arc = (html) => `<span class="practice__arc">${html}</span>`;
      return part === 'x'
        ? `${arc(`${factor}(${outline(write([xTerm]))}`)}${loose}${size})`
        : `${arc(`${factor}(${write([xTerm])}${loose}${outline(size)}`)})`;
    });
    return keepOnLine(marked.join(equals));
  };

  // Checking: the side with the whole number is worked out, the other asked
  const value = (s * x) / b;
  const withWhole = `${likeFractionHtml(1, a)}${times}${inParens(x)}${nbsp}${plusTerm(w)}`;
  const withWholeSteps = `${signed(x / a)}${nbsp}${plusTerm(w)}${equals}${signed(value)}`;
  const onlyX = `${s < 0 ? '−' : ''}${likeFractionHtml(1, b)}${times}${inParens(x)}`;

  const values = {
    equation: noBreak(equation),
    a: String(a),
    b: String(b),
    factor: String(factor),
    lists: listsUpToLcm(a, b),
    helpLists: listsOfMultiples(a, b),
    productNote:
      a * b === factor
        ? ''
        : ` Con ${a * b} también se quitan las fracciones, pero los números quedan más grandes.`,
    focusFraction: focus('x'),
    focusWhole: focus('w'),
    fractionProduct: noBreak(
      `${factor}${times}${write([{ top: 1, bottom: a, x: true }])}`,
    ),
    quotient: String(factor / a),
    fractionResult: `${factor / a}x`,
    wholeProduct: noBreak(`${factor}${times}${inParens(w)}`),
    wholeResult: signed(factor * w),
    factorEquation: keepOnLine(inFront(factor)),
    whole: noBreak(wholeText),
    movedMarked: noBreak(movedMarked),
    reduced: noBreak(reduced),
    finish: noBreak(finish),
    divideWhy,
    signWhy,
    solved: noBreak(solved),
    givenName: swapped ? 'derecho' : 'izquierdo',
    askName: swapped ? 'izquierdo' : 'derecho',
    givenWork: noBreak(withWhole),
    givenSteps: noBreak(withWholeSteps),
    askWork: noBreak(onlyX),
    value: signed(value),
    // The two ways of the example of the notebook, one above the other
    lcmWay: exampleWay(['3x + 2x = 30', '5x = 30', 'x = 6']),
    fractionWay: exampleWay([
      `${likeFractionHtml(1, 2)}x + ${likeFractionHtml(1, 3)}x = 5`,
      `${likeFractionHtml(5, 6)}x = 5`,
      'x = 6',
    ]),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));

  const [right, forgotten, oneSide] = multiplyOptions(numbers);
  const choices = {
    lcm: () => lcmOptions(a, b).map(String),
    // Top and bottom multiplied, and multiplied by the bottom
    'fraction-term': () => [
      `${factor / a}x`,
      `${likeFractionHtml(factor, factor * a)}x`,
      `${factor * a}x`,
    ],
    // Forgotten, and the sign lost
    whole: () => [factor * w, w, -factor * w].map(signed),
    // The sign lost, and subtracted instead of divided
    solve: () =>
      [...new Set([x, -x, rest - joined, rest + joined, 2 * x])]
        .slice(0, 3)
        .map(signed),
    multiply: () => [right, forgotten, oneSide].map(writeSides),
    // The sign lost, and multiplied by the bottom
    check: () => [value, -value, s * x * b].map(signed),
    compare: () => options,
  }[step]();

  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + Math.abs(w) + caseIndex),
    notebook: {
      multiply: [equation, multiplied],
      solve: solution,
      check: solution,
    }[step],
  };
}

/** One way of solving the example, a line under the other. */
function exampleWay(lines) {
  const hard = lines.map((line) => line.replaceAll(' ', ' '));
  return `<span class="practice__way">${hard.join('<br>')}</span>`;
}

/**
 * The lists of multiples up to the l.c.m., the first one both have, marked.
 * @param {number} a - One denominator.
 * @param {number} b - The other one.
 * @returns {string} The HTML.
 */
function listsUpToLcm(a, b) {
  const factor = lcm(a, b);
  const upTo = (n) => {
    const list = Array.from({ length: factor / n }, (_, i) => n * (i + 1));
    list[list.length - 1] = `<mark>${factor}</mark>`;
    return `Múltiplos de ${n}:\u00a0${list.join(',\u00a0')}`;
  };
  return `<span class="practice__way">${upTo(a)}<br>${upTo(b)}</span>`;
}

/**
 * The steps of 1.12 once an equation has only whole numbers: move, join and
 * divide (exercises 1.18 and 1.19).
 * @param {{ moving: import('./like-fractions.js').Term[], joined: number,
 *   rest: number, x: number, numbersSide?: string }} whole - The x terms once
 *   on the left (the second one, if there is one, crossed), `joined`x = `rest`
 *   and the solution. `numbersSide` writes the right side of "move" before joining it.
 * @returns {{ movedMarked: string, reduced: string, solved: string,
 *   finish: string, divideWhy: string, signWhy: string, lines: string[] }}
 *   The texts, and the notebook lines from "move" on.
 */
function solvingSteps({ moving, joined, rest, x, numbersSide }) {
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const signed = (n) => (n < 0 ? `−${-n}` : String(n));
  const inParens = (n) => (n < 0 ? `(−${-n})` : String(n));
  const blue = (html) => `<mark class="notebook__sign">${html}</mark>`;
  const write = writeFractionTerms;

  // Moving: the x terms go to the left, the number to the right
  const [staysLeft, crosses] = moving;
  const arrived = crosses
    ? `${nbsp}${blue(crosses.top < 0 ? '−' : '+')}${nbsp}${write([{ ...crosses, top: Math.abs(crosses.top) }])}`
    : '';
  const movedMarked = `${write([staysLeft])}${arrived}${equals}${numbersSide ?? signed(rest)}`;

  const reduced = `${write([{ top: joined, bottom: 1, x: true }])}${equals}${signed(rest)}`;
  const solved = `x${equals}${signed(x)}`;
  const division = `x${equals}${signed(rest)}${nbsp}÷${nbsp}${inParens(joined)}`;
  // Only x left: nothing to divide. −x hides a −1, shown first (ADR 0137)
  const hiddenOne = joined === -1 ? `−1x${equals}${signed(rest)}` : '';
  const finish =
    joined === 1
      ? solved
      : [hiddenOne, `${division}${equals}${signed(x)}`]
          .filter(Boolean)
          .join(`${nbsp}→ `);
  const divideWhy =
    joined === 1
      ? 'Ya queda la x sola: no hay nada que dividir.'
      : `El ${signed(joined)} está pegado a la x: pasa dividiendo y conserva su signo.`;
  // Only when a negative is involved
  const signWhy =
    joined > 0 && rest > 0
      ? ''
      : rest < 0 === joined < 0
        ? 'Signos iguales dan resultado positivo.'
        : 'Signos distintos dan resultado negativo.';

  const lines = [
    labelled(movedMarked, 'Pasar: cada término que pasa cambia de signo'),
    ...(joined === 1
      ? []
      : [
          labelled(reduced, 'Juntar los términos de cada lado'),
          ...(hiddenOne ? [labelled(hiddenOne, 'La x con menos es −1x')] : []),
          labelled(division, `Dividir: el ${signed(joined)} pasa dividiendo`),
        ]),
    solved,
  ];
  return { movedMarked, reduced, solved, finish, divideWhy, signWhy, lines };
}

/**
 * Fills a template for an equation with a fraction on each side and two terms
 * on top (exercise 1.19, ADR 0142). The new steps are `simplify`, where the
 * parenthesis the bar hid appears, and `needs-parenthesis`. `lcm` shows the
 * lists of multiples if its prompt has {helpLists}.
 * @param {any} template - The template to fill.
 * @param {import('./two-term-fractions.js').TwoTermNumbers} numbers - The
 *   equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTwoTermFractionsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, both, ...texts } = template.cases[caseIndex];
  const { a, b, p, q, r, s } = numbers;
  const factor = lcm(a, b);
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const times = `${nbsp}×${nbsp}`;
  const signed = (n) => (n < 0 ? `−${-n}` : String(n));
  const inParens = (n) => (n < 0 ? `(−${-n})` : String(n));
  const keepOnLine = (html) =>
    `<span class="practice__math practice__math--long">${html}</span>`;
  const arc = (html) => `<span class="practice__arc">${html}</span>`;

  const sides = [
    { p, q, bottom: a, by: factor / a },
    { p: r, q: s, bottom: b, by: factor / b },
  ];
  const fraction = (side) => twoTermHtml(side.p, side.q, side.bottom);
  const equation = sides.map(fraction).join(equals);
  const grouped = sides
    .map((side) => `(${writeTwoTerms(side.p, side.q)})${times}${side.by}`)
    .join(equals);
  const { left, right } = twoTermMultiplied(numbers);
  const whole = [left, right]
    .map((side) => writeTwoTerms(side.x, side.loose))
    .join(equals);

  const joined = left.x - right.x;
  const rest = right.loose - left.loose;
  const x = rest / joined;
  const crossedSign = `<mark class="notebook__sign">${left.loose < 0 ? '+' : '−'}</mark>`;
  const solving = solvingSteps({
    moving: [
      { top: left.x, bottom: 1, x: true },
      { top: -right.x, bottom: 1, x: true },
    ],
    joined,
    rest,
    x,
    // "4 + 4", not 8: the number that crossed is still in sight
    numbersSide: `${signed(right.loose)}${nbsp}${crossedSign}${nbsp}${Math.abs(left.loose)}`,
  });

  const multipliedLine = labelled(
    `<span class="notebook__long">${sides
      .map((side) => arc(`<mark>${factor}</mark>${times}${fraction(side)}`))
      .join(equals)}</span>`,
    `Multiplicar por ${factor}: el m.c.m. de ${a} y ${b}`,
  );
  const solution = [
    equation,
    multipliedLine,
    labelled(
      grouped,
      `Simplificar: ${sides
        .map(
          (side) => `${factor}${nbsp}÷${nbsp}${side.bottom}${equals}${side.by}`,
        )
        .join(' y ')}<br>La raya agrupaba: va entre paréntesis`,
    ),
    labelled(whole, 'Quitar paréntesis: multiplica a los dos términos'),
    ...solving.lines,
  ];

  const asked = askedSide(numbers);
  const other = sides[asked.bottom === a ? 1 : 0];
  const oneTerm = `<math><mfrac><mn>1</mn><mn>${asked.bottom}</mn></mfrac></math>x`;

  // Checking: the left side is worked out, the right one asked
  const top = (side) => side.p * x + side.q;
  const substituted = (side) => {
    const product =
      side.p === 1 ? signed(x) : `${side.p}${times}${inParens(x)}`;
    const sign = side.q < 0 ? '−' : '+';
    return `<math><mfrac><mrow><mn>${product}</mn><mo>${sign}</mo><mn>${Math.abs(side.q)}</mn></mrow><mn>${side.bottom}</mn></mfrac></math>`;
  };
  const value = top(sides[1]) / b;

  const values = {
    equation: keepOnLine(equation),
    factor: String(factor),
    helpLists: listsOfMultiples(a, b),
    lists: listsUpToLcm(a, b),
    productNote:
      a * b === factor
        ? ''
        : ` Con ${a * b} también se quitan las fracciones, pero los números quedan más grandes.`,
    focusProduct: keepOnLine(
      `<mark>${factor}</mark>${times}<mark class="practice__focus">${fraction(asked)}</mark>`,
    ),
    bottom: String(asked.bottom),
    by: String(asked.by),
    top: noBreak(writeTwoTerms(asked.p, asked.q)),
    otherBottom: String(other.bottom),
    otherBy: String(other.by),
    otherResult: noBreak(
      other.by === 1
        ? writeTwoTerms(other.p, other.q)
        : `(${writeTwoTerms(other.p, other.q)})${times}${other.by}`,
    ),
    product: noBreak(
      `<mark class="practice__focus">(${writeTwoTerms(asked.p, asked.q)})${times}${asked.by}</mark>`,
    ),
    firstProduct: noBreak(
      `${asked.by}${times}${asked.p === 1 ? 'x' : `${asked.p}x`}`,
    ),
    firstResult: `${asked.by * asked.p}x`,
    secondProduct: noBreak(`${asked.by}${times}${inParens(asked.q)}`),
    secondResult: signed(asked.by * asked.q),
    expanded: noBreak(writeTwoTerms(asked.by * asked.p, asked.by * asked.q)),
    twoWays: `<span class="practice__way">${factor}${times}${oneTerm}<br>${factor}${times}${fraction(asked)}</span>`,
    grouped: keepOnLine(grouped),
    whole: noBreak(whole),
    movedMarked: noBreak(solving.movedMarked),
    finish: noBreak(solving.finish),
    divideWhy: solving.divideWhy,
    signWhy: solving.signWhy,
    solved: noBreak(solving.solved),
    givenWork: noBreak(substituted(sides[0])),
    askWork: noBreak(substituted(sides[1])),
    askSteps: noBreak(
      `${signed(top(sides[1]))}${nbsp}÷${nbsp}${b}${equals}${signed(value)}`,
    ),
    askBottom: String(b),
    value: signed(value),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));

  const choices = {
    lcm: () => lcmOptions(a, b).map(String),
    simplify: () => simplifyOptions(numbers),
    expand: () => expandOptions(numbers),
    'needs-parenthesis': () => needsOptions(numbers, both),
    multiply: () => twoTermMultiplyOptions(numbers),
    // The sign lost, and subtracted instead of divided
    solve: () =>
      [...new Set([x, -x, rest - joined, rest + joined, 2 * x])]
        .slice(0, 3)
        .map(signed),
    check: () => twoTermCheckOptions(numbers).map(signed),
  }[step]();

  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + Math.abs(q) + caseIndex),
    notebook: {
      multiply: [equation, multipliedLine],
      solve: solution,
      check: solution,
    }[step],
  };
}

/**
 * Fills a template for an equation with several fractions and a number alone
 * (exercise 1.20, ADR 0143). The new step is `which-terms`: the l.c.m.
 * multiplies every term, also the number alone, which has the focus outline.
 * @param {any} template - The template to fill.
 * @param {import('./several-fractions.js').FractionAndNumber | import('./several-fractions.js').TwoFractions} numbers
 *   - The equation.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSeveralFractionsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, all, onlyFractions, onlyLeft, ...texts } =
    template.cases[caseIndex];
  const { a, b, p, r, s, n } = numbers;
  const factor = lcm(a, b);
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const times = `${nbsp}×${nbsp}`;
  const signed = (m) => (m < 0 ? `−${-m}` : String(m));
  const inParens = (m) => (m < 0 ? `(−${-m})` : String(m));
  const keepOnLine = (html) =>
    `<span class="practice__math practice__math--long">${html}</span>`;
  const arc = (html) => `<span class="practice__arc">${html}</span>`;
  const outline = (html) => `<mark class="practice__focus">${html}</mark>`;
  const xText = (m) => (m === 1 ? 'x' : `${m}x`);
  const twoTermTerm = (side) => ({
    shown: twoTermHtml(side.p, side.q, side.bottom),
    grouped: `(${writeTwoTerms(side.p, side.q)})${times}${factor / side.bottom}`,
  });

  // Each side is a list of terms: how it is written, and after simplifying.
  // `sign` joins a term to the one before; `alone` is the number with no bar
  const right = { p: r, q: s, bottom: b };
  const sides =
    numbers.shape === 'fraction-and-number'
      ? [
          [
            {
              shown: oneTermHtml(p, a),
              grouped: `${xText(p)}${times}${factor / a}`,
            },
            {
              sign: n < 0 ? '−' : '+',
              shown: String(Math.abs(n)),
              grouped: `${Math.abs(n)}${times}${factor}`,
              alone: true,
            },
          ],
          [twoTermTerm(right)],
        ]
      : [
          [
            twoTermTerm({ p, q: numbers.q, bottom: a }),
            { sign: '+', ...twoTermTerm(right) },
          ],
          [
            {
              shown: signed(n),
              inArc: inParens(n),
              grouped: signed(factor * n),
              alone: true,
            },
          ],
        ];
  const write = (field, mark = false) =>
    sides
      .map((terms) =>
        terms
          .map((term, index) => {
            const html =
              mark && term.alone ? outline(term[field]) : term[field];
            return index === 0 ? html : `${term.sign}${nbsp}${html}`;
          })
          .join(nbsp),
      )
      .join(equals);
  const equation = write('shown');
  const grouped = write('grouped');
  const arcs = sides
    .map((terms) =>
      terms
        .map((term, index) => {
          const html = arc(
            `<mark>${factor}</mark>${times}${term.inArc ?? term.shown}`,
          );
          return index === 0 ? html : `${term.sign}${nbsp}${html}`;
        })
        .join(nbsp),
    )
    .join(equals);

  const { left: whole, right: wholeRight } = severalMultiplied(numbers);
  const wholeText = `${writeTwoTerms(whole.x, whole.loose)}${equals}${
    wholeRight.x === 0
      ? signed(wholeRight.loose)
      : writeTwoTerms(wholeRight.x, wholeRight.loose)
  }`;
  const joined = whole.x - wholeRight.x;
  const rest = wholeRight.loose - whole.loose;
  const x = severalSolution(numbers);
  const crossedSign = `<mark class="notebook__sign">${whole.loose < 0 ? '+' : '−'}</mark>`;
  const solving = solvingSteps({
    moving: [
      { top: whole.x, bottom: 1, x: true },
      ...(wholeRight.x === 0
        ? []
        : [{ top: -wholeRight.x, bottom: 1, x: true }]),
    ],
    joined,
    rest,
    x,
    // "4 + 4", not 8: the number that crossed is still in sight
    numbersSide: `${signed(wholeRight.loose)}${nbsp}${crossedSign}${nbsp}${Math.abs(whole.loose)}`,
  });

  const byA = factor / a;
  const byB = factor / b;
  const simplified = labelled(
    grouped,
    `Simplificar: ${factor}${nbsp}÷${nbsp}${a}${equals}${byA} y ${factor}${nbsp}÷${nbsp}${b}${equals}${byB}`,
  );
  const expanded = `${writeTwoTerms(p * byA, numbers.q * byA)}${nbsp}+${nbsp}${writeTwoTerms(r * byB, s * byB)}${equals}${signed(wholeRight.loose)}`;
  const solution =
    numbers.shape === 'fraction-and-number'
      ? [
          equation,
          labelled(
            keepOnLine(arcs),
            `Multiplicar cada término por ${factor}: el m.c.m. de ${a} y ${b}`,
          ),
          simplified,
          labelled(
            wholeText,
            'Quitar paréntesis: cada número multiplica a sus términos',
          ),
          ...solving.lines,
        ]
      : [
          equation,
          labelled(
            keepOnLine(arcs),
            `Multiplicar cada término por ${factor}: el m.c.m. de ${a} y ${b}`,
          ),
          labelled(
            grouped,
            `Simplificar: ${factor}${nbsp}÷${nbsp}${a}${equals}${byA} y ${factor}${nbsp}÷${nbsp}${b}${equals}${byB}<br>La raya agrupaba: va entre paréntesis`,
          ),
          labelled(
            expanded,
            'Quitar paréntesis: cada número multiplica a los dos términos',
          ),
          labelled(wholeText, 'Juntar los términos de cada lado'),
          ...solving.lines,
        ];

  // Checking (second practice): the first fraction is worked out, the second
  // one asked
  const second = { p: r, q: s, bottom: b };
  const topOf = (side) => side.p * x + (side.q ?? 0);
  const first = { p, q: numbers.q, bottom: a };
  const firstValue = topOf(first) / a;
  const secondValue = topOf(second) / b;
  const sumSign = secondValue < 0 ? '−' : '+';

  const values = {
    equation: keepOnLine(equation),
    focusEquation: keepOnLine(write('shown', true)),
    a: String(a),
    b: String(b),
    factor: String(factor),
    lists: listsUpToLcm(a, b),
    productNote:
      a * b === factor
        ? ''
        : ` Con ${a * b} también se quitan las fracciones, pero los números quedan más grandes.`,
    alone: String(Math.abs(n)),
    focusWhole: keepOnLine(
      `<mark>${factor}</mark>${times}${outline(inParens(n))}`,
    ),
    wholeProduct: noBreak(`${factor}${times}${inParens(n)}`),
    wholeResult: signed(factor * n),
    grouped: keepOnLine(grouped),
    expanded: noBreak(expanded),
    whole: noBreak(wholeText),
    movedMarked: noBreak(solving.movedMarked),
    reducedEq: noBreak(solving.reduced),
    finish: noBreak(solving.finish),
    divideWhy: solving.divideWhy,
    signWhy: solving.signWhy,
    solved: noBreak(solving.solved),
    givenWork: noBreak(substitutedHtml(first, x)),
    givenValue: signed(firstValue),
    askWork: noBreak(substitutedHtml(second, x)),
    askSteps: noBreak(
      `${signed(topOf(second))}${nbsp}÷${nbsp}${b}${equals}${signed(secondValue)}`,
    ),
    sumSteps: noBreak(
      `${signed(firstValue)}${nbsp}${sumSign}${nbsp}${Math.abs(secondValue)}${equals}${signed(n)}`,
    ),
    askBottom: String(b),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));

  const choices = {
    lcm: () => lcmOptions(a, b).map(String),
    'which-terms': () => whichTermsOptions({ all, onlyFractions, onlyLeft }),
    whole: () => wholeOptions(numbers).map(signed),
    multiply: () => severalMultiplyOptions(numbers),
    join: () => severalJoinOptions(numbers),
    // The sign lost, and subtracted instead of divided
    solve: () =>
      [...new Set([x, -x, rest - joined, rest + joined, 2 * x])]
        .slice(0, 3)
        .map(signed),
    check: () => severalCheckOptions(numbers).map(signed),
  }[step]();

  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + Math.abs(n) + caseIndex),
    notebook: {
      multiply: [
        equation,
        labelled(keepOnLine(arcs), `Multiplicar cada término por ${factor}`),
      ],
      solve: solution,
      check: solution,
    }[step],
  };
}

/**
 * Fills a money problem template (exercise 2.1, ADR 0144): `n` equal things
 * at `x` each and one thing at `c`, `T` paid in all. The equation is built in
 * pieces: what `x` is (`unknown`), what the equal things cost (`group`) and the
 * whole equation (`equation`); `solve` and `check` are those of exercise 1.9
 * on `3x + 15 = 45` (or `15 + 3x = 45`, in the order of the story); `answer`
 * reads x back in the story.
 * @param {any} template - The template to fill.
 * @param {import('./money.js').MoneyNumbers} numbers - The problem.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMoneyTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { n, x, c, total, loneFirst } = numbers;
  const nbsp = '\u00a0';
  const { right, forgotten, added, swapped } = moneyEquations(numbers);
  const words = moneyWords(numbers);
  // What the drawing shows at this step: the unknown box and the outline
  const bar = {
    count: n,
    label: step === 'unknown' ? '?' : 'x',
    focus: { unknown: 'one', group: 'all', answer: 'one' }[step] ?? 'none',
    known: c,
    total,
    knownFirst: loneFirst,
    // The names under the boxes, so each box is tied to its thing
    groupName: words.things,
    knownName: THINGS[numbers.lone].singular,
  };
  // Where the drawing goes: with the question (default), only in the feedback
  // of a wrong answer, or never (the second practice has less help)
  const barAt = texts.barAt ?? 'question';
  if (step === 'solve' || step === 'check') {
    return {
      ...fillTranspositionTemplate(
        template,
        {
          coefficient: n,
          loose: c,
          right: total,
          looseFirst: loneFirst,
          words,
        },
        caseIndex,
      ),
      bar,
      barAt,
    };
  }
  // The story also needs what x is worth, and what the group costs
  const fill = (text) =>
    fillBlanks(text, { ...words, result: x, groupPrice: n * x });
  const choices = {
    unknown: [
      `El precio de ${words.oneThing}`,
      `El precio de los ${n} ${words.things}`,
      `El precio ${words.loneOf}`,
      'Lo que pagó en total',
    ],
    group: [`${n}x`, `x${nbsp}+${nbsp}${n}`, 'x'],
    // One thing, the group and the other thing, in lempiras
    answer: [x, n * x, c].map((price) => `${price}${nbsp}lempiras`),
    equation: [right, forgotten, added, swapped],
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, n + numbers.c + caseIndex),
    bar,
    barAt,
  };
}

/**
 * The two cases of a step (`which` is `over` or `short`) are written in the
 * template over first. The child sees them in the order of the statement, so
 * when the statement gives the short case first, the two swap places.
 * @param {any[]} cases - The cases of the template.
 * @param {number} caseIndex - Position of the case being asked.
 * @param {boolean} shortFirst - The statement gives the short case first.
 * @returns {any} The case to ask in that position.
 */
function sharingCaseInStatementOrder(cases, caseIndex, shortFirst) {
  const one = cases[caseIndex];
  if (!one.which || !shortFirst) return one;
  const first = cases.findIndex((c) => c.step === one.step && c.which);
  const other = caseIndex === first ? first + 1 : first;
  return cases[other];
}

/**
 * Fills a sharing problem template (exercise 2.2, ADR 0145): `a` each leaves
 * `f` short, `b` each leaves `s` over. Each case is the same bag, written in
 * two ways. New steps: `case` (one of the two cases, `which` says which) and
 * `check` with two lines. `solve` is that of exercise 1.14 on the equation of
 * the story (x on both sides).
 * @param {any} template - The template to fill.
 * @param {import('./sharing.js').SharingNumbers} numbers - The problem.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSharingTemplate(template, numbers, caseIndex) {
  const { shortFirst } = numbers;
  const {
    step,
    which,
    mustBeRight,
    barAt = 'question',
    ...texts
  } = sharingCaseInStatementOrder(template.cases, caseIndex, shortFirst);
  const { x, a, b, s, f, bag } = numbers;
  const nbsp = '\u00a0';
  const things = SHARED_THINGS[numbers.thing];
  const people = PEOPLE[numbers.people];
  const cases = sharingCases(numbers);
  const equations = sharingEquations(numbers);
  const words = {
    name: BUYERS[numbers.giver],
    things,
    people,
    a,
    b,
    s,
    f,
    bag,
    result: x,
    equation: equations.right,
    over: cases.over.right,
    short: cases.short.right,
    // Why `solve` does what it does, tied to the story (ADR 0145)
    join: `${a}x${nbsp}−${nbsp}${b}x`,
    more: a - b,
    sum: `${s}${nbsp}+${nbsp}${f}`,
    total: s + f,
    // `check` shows the two bags, one under the other
    checkShort: `${a}${nbsp}×${nbsp}${x}${nbsp}−${nbsp}${f}`,
    checkOver: `${b}${nbsp}×${nbsp}${x}${nbsp}+${nbsp}${s}`,
    // Trying 2 children first: never the answer, since x is at least 3
    trialOver: `${b}${nbsp}×${nbsp}2${nbsp}+${nbsp}${s}`,
    trialShort: `${a}${nbsp}×${nbsp}2${nbsp}−${nbsp}${f}`,
  };
  // The statement gives the two cases in random order (`shortFirst`)
  const caseShort = `Si da ${a} a cada uno, faltan ${f}.`;
  const caseOver = `Si da ${b} a cada uno, sobran ${s}.`;
  const story = `${words.name} va a repartir ${things} entre varios ${people}. ${
    shortFirst ? `${caseShort} ${caseOver}` : `${caseOver} ${caseShort}`
  }`;
  const statement = `${story} ¿Cuántos ${people} hay?`;
  const fill = (text) => fillBlanks(text, { ...words, statement, story });
  // What the drawing shows at this step, and which part has the outline
  const focus =
    {
      count: which,
      discover: 'both',
      unknown: 'label',
      case: which,
      equation: 'both',
    }[step] ?? 'none';
  // Stages 1 and 2 show dots; from the unknown on, boxes with numbers
  const dots = step === 'count' || step === 'discover';
  // After the dots with the bag, the same boxes with dots on every screen:
  // one drawing from the first screen to the last
  const boxDots = !dots;
  const bar = {
    x,
    a,
    b,
    s,
    f,
    shortFirst,
    focus,
    things,
    people,
    dots,
    boxDots,
  };
  if (step === 'solve') {
    // x on both sides: 8x − 3 = 7x + 4, or 7x + 4 = 8x − 3 (exercise 1.14)
    const filled = {
      ...template,
      cases: template.cases.map((one, i) =>
        i === caseIndex
          ? Object.fromEntries(
              Object.entries(one).map(([key, value]) => [
                key,
                typeof value === 'string' ? fill(value) : value,
              ]),
            )
          : one,
      ),
    };
    const equation = shortFirst
      ? { a, b: -f, c: b, d: s }
      : { a: b, b: s, c: a, d: -f };
    return {
      ...fillTranspositionTwoTemplate(filled, equation, caseIndex),
      sharingBar: bar,
      barAt,
    };
  }
  const bagText = (n) => `${n}${nbsp}${things}`;
  const choices = {
    unknown: [
      `La cantidad de ${people}`,
      `La cantidad de ${things}`,
      `Los ${things} que recibe cada uno`,
      `Los ${things} que sobran`,
    ],
    count: which === 'over' ? [s, f, b].map(String) : [f, s, a].map(String),
    discover: [x, s, f].map(String),
    case: [which === 'over' ? cases.over : cases.short].flatMap(
      ({ right, wrong }) => [right, ...wrong],
    ),
    equation: [equations.right, ...equations.wrong],
    answer: [`${x}${nbsp}${people}`, bagText(bag), `${x}${nbsp}${things}`],
    check: [bag, a * x + f, b * x - s].map(String),
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, a + b + caseIndex),
    sharingBar: bar,
    barAt,
  };
}

/**
 * "de la escuela", "del pueblo": the place with its "de".
 * @param {string} place - The place with its article, e.g. "el pueblo".
 * @returns {string} E.g. "del pueblo".
 */
const fromPlace = (place) =>
  place.startsWith('el ') ? `del ${place.slice(3)}` : `de ${place}`;

/**
 * Fills a catch-up problem template (exercise 2.3, ADR 0146): the first one
 * leaves `h` time units before the second, who is faster; when the second one
 * reaches the first, both have travelled the same distance. The steps are those
 * of 2.1 and 2.2 with new options: `count` (`which`: `head` or `gap`), `discover`,
 * `unknown`, `case` (`which`: `second` or `first`), `equation`, `solve`, `answer`
 * and `check`. `solve` writes its own lines (`catchUpSolution`): the equation
 * has no loose number on the side of the faster one.
 * @param {any} template - The template to fill.
 * @param {import('./catch-up.js').CatchUpNumbers} numbers - The problem.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillCatchUpTemplate(template, numbers, caseIndex) {
  const {
    step,
    which,
    mustBeRight,
    barAt = 'question',
    ...texts
  } = template.cases[caseIndex];
  const { v1, v2, h, x, d, head, distance } = numbers;
  const medium = MEDIA[numbers.medium];
  const nbsp = ' ';
  const equals = `${nbsp}=${nbsp}`;
  const name1 = BUYERS[numbers.first];
  const name2 = BUYERS[numbers.second];
  const distances = catchUpDistances(numbers);
  const equations = catchUpEquations(numbers);
  const solution = catchUpSolution(numbers);
  const [single, plural] = medium.time;
  const km = (n) => `${n}${nbsp}${medium.distanceUnit}`;
  const speed = (n) => `${n}${nbsp}${medium.speedUnit}`;
  const story = `${name1} sale ${fromPlace(PLACES[numbers.place])} ${medium.by} a ${speed(v1)}. ${timeText(h, medium)} después sale ${name2} por el mismo camino a ${speed(v2)}.`;
  // "Cuánto tiempo" and not "cuántas horas": minutes and hours differ in gender
  const statement = `${story} ¿Cuánto tiempo después de salir ${name2} alcanza a ${name1}?`;
  const words = {
    name1,
    name2,
    story,
    statement,
    v1,
    v2,
    h,
    x,
    d,
    head,
    distance,
    unit: medium.distanceUnit,
    time1: single,
    times: plural,
    speed1: speed(v1),
    speed2: speed(v2),
    v1km: km(v1),
    v2km: km(v2),
    headDistance: km(head),
    dkm: km(d),
    sameDistance: km(distance),
    xTime: timeText(x, medium),
    totalTime: timeText(h + x, medium),
    headTime: timeText(h, medium),
    solved: `x${equals}${x}`,
    equation: equations.right,
    second: distances.second.right,
    first: distances.first.right,
    headWork: `${v1}${nbsp}×${nbsp}${h}${equals}${km(head)}`,
    gapWork: `${head}${nbsp}÷${nbsp}${d}${equals}${x}`,
    // What `solve` joins, tied to the story and to the gap table (stage 2)
    join: `${v2}x${nbsp}−${nbsp}${v1}x`,
    // The check, first without the result (the question) and then with it
    sum1: `${v1}${nbsp}×${nbsp}${h + x}`,
    sum2: `${v2}${nbsp}×${nbsp}${x}`,
    checkFirst: `${v1}${nbsp}×${nbsp}${h + x}${equals}${distance}`,
    checkSecond: `${v2}${nbsp}×${nbsp}${x}${equals}${distance}`,
  };
  const fill = (text) => fillBlanks(text, words);
  // What the drawing shows at this step, and which part has the outline
  const focus =
    {
      count: which === 'head' ? 'head' : 'gap',
      discover: 'both',
      unknown: 'x',
      case: which,
      equation: 'both',
    }[step] ?? 'none';
  const chaseBar = {
    names: [name1, name2],
    v1,
    v2,
    h,
    x,
    d,
    head,
    unit: medium.distanceUnit,
    speedUnit: medium.speedUnit,
    times: plural,
    headTime: timeText(h, medium),
    focus,
    // Stages 1 and 2 are to scale; from the unknown on, boxes with "…"
    toScale: step === 'count' || step === 'discover',
    gap: step === 'discover' ? catchUpGap(numbers) : undefined,
  };
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    chaseBar,
    barAt,
  };
  const choices = {
    unknown: [
      `El tiempo que viaja ${name2}`,
      `El tiempo que viaja ${name1}`,
      'La distancia que recorren',
      `La rapidez de ${name2}`,
    ],
    count:
      which === 'head'
        ? [head, v1, v2].map(String)
        : [d, v1 + v2, v2].map(String),
    discover: [x, h + x, h].map(String),
    case:
      step === 'case'
        ? [distances[which].right, ...distances[which].wrong]
        : [],
    equation: [equations.right, ...equations.wrong],
    // The sign lost, and the time of the first one instead of the second
    solve: [...new Set([x, h + x, -x, head, d])]
      .slice(0, 3)
      .map((n) => (n < 0 ? `−${-n}` : String(n))),
    answer: [
      timeText(x, medium),
      timeText(h + x, medium),
      `${distance}${nbsp}${medium.distanceUnit}`,
    ],
    // Both rows, the first one without the head start, and the first one's
    // distance with the second one's time
    check: [distance, v1 * x, v2 * (h + x)].map(String),
  }[step];
  const labels = [
    '',
    'Quitar el paréntesis',
    'Juntar las x y los números',
    '',
    'Repartir',
    '',
  ];
  const notebook = solution.map((line, i) =>
    labels[i] ? labelled(line, labels[i]) : line,
  );
  return {
    ...question,
    answer: choices[0],
    options: turnOptions(choices, v1 + v2 + caseIndex),
    notebook:
      step === 'solve'
        ? notebook
        : step === 'check'
          ? [...notebook, words.checkFirst, words.checkSecond]
          : undefined,
  };
}

/**
 * Fills a comparison problem template (exercise 2.4, ADR 0147): two amounts,
 * the long one is the short one plus `d`, together they make `T`; x is the
 * short one. The steps are those of 2.1 to 2.3 with new options: `count` (a
 * trial number), `discover` (the extra piece cut off), `unknown`, `case` (the
 * long amount), `equation`, `solve`, `answer` and `check`. `solve` takes
 * `x + (x + d) = T`, takes the parentheses away and goes on as `2x + d = T`
 * (exercise 1.9).
 * @param {any} template - The template to fill.
 * @param {import('./comparison.js').ComparisonNumbers} numbers - The problem.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillComparisonTemplate(template, numbers, caseIndex) {
  const {
    step,
    mustBeRight,
    barAt = 'question',
    ...texts
  } = template.cases[caseIndex];
  const { kind, x, d, total, trial = 0 } = numbers;
  const nbsp = '\u00a0';
  const equals = `${nbsp}=${nbsp}`;
  const isLength = kind === 'length';
  const pair = isLength ? LENGTHS[numbers.pair] : GOODS[numbers.pair];
  const name = BUYERS[numbers.person];
  const capital = (text) => text[0].toUpperCase() + text.slice(1);
  // "la cinta verde" -> "cinta verde"
  const bare = (text) => text.slice(text.indexOf(' ') + 1);
  const theA = pair.short;
  const theB = pair.long;
  const amount = (n) => amountText(n, kind);
  // The story without its total: stage 1 tries a number, and its drawing
  // must not show two different totals (ADR 0147)
  const storyStart = isLength
    ? `${name} necesita dos ${LENGTHS[numbers.pair].plural}. ${capital(theB)} mide ${amount(d)} más que ${theA}.`
    : `${name} compra ${theA} y ${theB}. ${capital(theB)} cuesta ${amount(d)} más que ${theA}.`;
  const story = `${storyStart} ${isLength ? 'Juntas miden' : 'Juntos cuestan'} ${amount(total)}.`;
  const statement = `${story} ${isLength ? '¿Cuánto mide cada una?' : '¿Cuánto cuesta cada uno?'}`;
  const trialTotal = 2 * trial + d;
  const equation = comparisonEquations(numbers);
  const longAmount = comparisonLong(numbers);
  const whole = equation.right;
  const words = {
    name,
    theA,
    theB,
    TheA: capital(theA),
    TheB: capital(theB),
    // Words that change between lengths and money
    shorter: isLength ? 'la más corta' : 'el más barato',
    measures: isLength ? 'mide' : 'cuesta',
    each: isLength ? 'cada una' : 'cada uno',
    nameA: bare(theA),
    nameB: bare(theB),
    story,
    storyStart,
    statement,
    x,
    d,
    total,
    p: trial,
    trialTotal,
    // The trial total is too small or too big: the sign of the next hint
    trialMore: trialTotal < total ? 'más' : 'menos',
    longAmount: x + d,
    half: total / 2,
    cut: total - d,
    xText: amount(x),
    longText: amount(x + d),
    dText: amount(d),
    totalText: amount(total),
    solved: `x${equals}${x}`,
    equation: whole,
    whole,
    trialWork: `${trial}${nbsp}+${nbsp}${trial + d}${equals}${trialTotal}`,
    cutWork: `${total}${nbsp}−${nbsp}${d}${equals}${total - d}`,
    halfWork: `${total - d}${nbsp}÷${nbsp}2${equals}${x}`,
    checkSum: `${x}${nbsp}+${nbsp}${x + d}${equals}${total}`,
    checkDifference: `${x + d}${nbsp}−${nbsp}${x}${equals}${d}`,
    halvedSum: `${total / 2}${nbsp}+${nbsp}${total / 2 + d}${equals}${total + d}`,
  };
  const fill = (text) => fillBlanks(text, words);
  // What the drawing shows at this step, and which part has the outline
  const focus =
    {
      // One outline at a time, on what the question asks: the total
      // (both ribbons side by side), one ribbon, or none while the cut shows
      count: 'together',
      cut: 'none',
      discover: 'none',
      unknown: 'short',
      case: 'long',
      equation: 'together',
    }[step] ?? 'none';
  // The small problem (first practice) is always to scale: its numbers are
  // small. The large one is not, so the drawing does not give the answer away
  const toScale = template.type === 'comparison-small';
  // The letters come from the unknown on: before it, a bare bar
  const letters = !['count', 'cut', 'discover'].includes(step);
  const comparisonBar = {
    names: [bare(theA), bare(theB)],
    // Ribbons are painted as their name says; prices have no color
    colors: isLength ? LENGTHS[numbers.pair].colors : undefined,
    x,
    d,
    // Stage 1 draws the trial numbers, so what the drawing says must be the
    // trial's: the total is the question, never the problem's
    total: step === 'count' ? '?' : total,
    unit: isLength ? 'cm' : 'lempiras',
    focus,
    toScale,
    letters,
    // Stage 1 writes the trial number in the short part; from the unknown on, x
    // Stage 2b asks for each of the two equal ones: "?" in each
    label: { count: String(trial), discover: '?' }[step],
    // Stage 2: the extra piece is cut off and two equal bars are left
    cut: step === 'cut' || step === 'discover',
    widths: toScale
      ? comparisonWidths(step === 'count' ? { x: trial, d } : numbers)
      : undefined,
  };
  if (step === 'solve') {
    // `2x + d = T` from exercise 1.9, with the lines of the parentheses first
    const joined = `x${nbsp}+${nbsp}x${nbsp}+${nbsp}${d}${equals}${total}`;
    const filled = {
      ...template,
      cases: template.cases.map((one, i) =>
        i === caseIndex
          ? Object.fromEntries(
              Object.entries(one).map(([key, value]) => [
                key,
                typeof value === 'string' ? fill(value) : value,
              ]),
            )
          : one,
      ),
    };
    const question = fillTranspositionTemplate(
      filled,
      { coefficient: 2, loose: d, right: total },
      caseIndex,
    );
    const [twoX, ...rest] = question.notebook ?? [];
    return {
      ...question,
      notebook: [
        whole,
        labelled(joined, 'Quitar el paréntesis'),
        labelled(twoX, 'Juntar las x'),
        ...rest,
      ],
      comparisonBar,
      barAt,
    };
  }
  const choices = {
    unknown: [
      `${isLength ? 'Los cm que mide' : 'Los lempiras que cuesta'} ${theA}`,
      `${isLength ? 'Los cm que mide' : 'Los lempiras que cuesta'} ${theB}`,
      isLength ? 'Lo que miden juntas' : 'Lo que cuestan juntos',
      `Los ${d}${nbsp}${isLength ? 'cm' : 'lempiras'} de más`,
    ],
    count: [trialTotal, trial + d, 2 * trial].map(String),
    // Two small calculations, one per question: cut, then share
    cut: [total - d, total, total / 2].map(String),
    discover: [x, total - d, x + d].map(String),
    case: [longAmount.right, ...longAmount.wrong],
    equation: [equation.right, ...equation.wrong],
    answer: [
      `${capital(bare(theA))}: ${amount(x)} y ${bare(theB)}: ${amount(x + d)}`,
      `${capital(bare(theA))}: ${amount(x + d)} y ${bare(theB)}: ${amount(x)}`,
      `${amount(total / 2)} y ${amount(total / 2 + d)}`,
    ],
    check: [total, total + d, total - d].map(String),
  }[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: choices[0],
    options: turnOptions(choices, x + d + caseIndex),
    comparisonBar,
    barAt,
    notebook:
      step === 'check'
        ? [whole, words.checkSum, words.checkDifference]
        : undefined,
  };
}

/**
 * A fraction with the value of x put in, as MathML: "(10 + 4)/7".
 * @param {{ p: number, q?: number, bottom: number }} side - The fraction.
 * @param {number} x - The number put in.
 * @returns {string} The HTML.
 */
function substitutedHtml({ p, q = 0, bottom }, x) {
  const signed = (m) => (m < 0 ? `−${-m}` : String(m));
  const product =
    p === 1 ? signed(x) : `${p}\u00a0×\u00a0${x < 0 ? `(−${-x})` : x}`;
  const sign = q < 0 ? '−' : '+';
  return `<math><mfrac><mrow><mn>${product}</mn><mo>${sign}</mo><mn>${Math.abs(q)}</mn></mrow><mn>${bottom}</mn></mfrac></math>`;
}

/**
 * Fills a balance-play template: the child adds or takes ones from each pan of
 * `x + plus = right` until the goal of the case is met. The answer is the
 * ones left on each pan, written `'left,right'`.
 * @param {any} template - The template to fill.
 * @param {{ value: number, plus: number, add: number }} numbers - The hidden
 *   value of x, the ones beside it, and the ones to add (never equal to `plus`
 *   or to the right side).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillBalancePlayTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { value, plus, add } = numbers;
  const right = value + plus;
  // The canonical end of each goal; `isRightAnswer` accepts any that meets it
  const goal = {
    both: [plus + add, right + add],
    fix: [plus + add, right + add],
    clear: [0, value],
  }[step];
  // `fix` opens with the left pan already heavier: the child levels it
  const start = step === 'fix' ? [plus + add, right] : [plus, right];
  const values = {
    add: String(add),
    plus: String(plus),
    value: String(value),
    equation: keepTogether(`x + ${plus} = ${right}`),
    grown: keepTogether(`x + ${plus} + ${add} = ${right} + ${add}`),
    taken: keepTogether(`x + ${plus} − ${plus} = ${right} − ${plus}`),
  };
  const fill = (text) => fillBlanks(text, values);
  const notebook =
    step === 'clear'
      ? [values.equation, values.taken, `x = ${value}`]
      : [values.equation, values.grown];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    notebook,
    answer: goal.join(','),
    input: 'balance-play',
    balancePlay: { x: value, plus, right, start, goal: step },
  };
}

/**
 * Fills an inverse template (ADR 0086): a multiplication and its division.
 * Real mistakes: the opposite sign, copying the divisor, and (when choosing)
 * a division that only swaps × for ÷.
 * @param {InverseTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Two different sizes, without sign.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillInverseTemplate(template, { sizes }, caseIndex) {
  const { step, signs, by, mustBeRight, ...texts } = template.cases[caseIndex];
  const [a, b] = signs.map((sign, i) => Number(`${sign}${sizes[i]}`));
  const product = a * b;
  const [divisor, answer] = by === 'first' ? [a, b] : [b, a];
  const written = (number) => `(${signed(number)})`;
  const division = `${written(product)} ÷ ${written(divisor)}`;
  const values = {
    given: keepTogether(`${written(a)} × ${written(b)} = ${signed(product)}`),
    division: keepTogether(division),
    answer: signed(answer),
    divisor: signed(divisor),
  };
  const fill = (text) => fillBlanks(text, values);
  const options =
    step === 'complete'
      ? [signed(answer), signed(-answer), signed(divisor)]
      : [
          `${division} = ${signed(answer)}`,
          `${division} = ${signed(-answer)}`,
          `${written(a)} ÷ ${written(b)} = ${signed(product)}`,
        ].map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: options[0],
    options: turnOptions(options, sizes[0] + caseIndex),
  };
}

/**
 * Fills a quotient template (ADR 0087): a division checked by multiplying.
 * The sizes are the quotient and the divisor, so the division is always
 * exact. Real mistakes: the opposite sign, copying the divisor, and (when
 * multiplying) adding instead.
 * @param {QuotientTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Quotient and divisor, different, without sign.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillQuotientTemplate(template, { sizes }, caseIndex) {
  const { step, signs, mustBeRight, ...texts } = template.cases[caseIndex];
  const [quotientSize, divisorSize] = sizes;
  const dividend = Number(`${signs[0]}${quotientSize * divisorSize}`);
  const divisor = Number(`${signs[1]}${divisorSize}`);
  const quotient = dividend / divisor;
  const written = (number) => `(${signed(number)})`;
  // The mixed-in multiplication: the divisor times the quotient gives the dividend
  const [answer, mistakes] =
    step === 'multiply'
      ? [dividend, [-dividend, divisor + quotient]]
      : [quotient, [-quotient, divisor]];
  const values = {
    division: keepTogether(`${written(dividend)} ÷ ${written(divisor)}`),
    dividend: signed(dividend),
    divisor: signed(divisor),
    answer: signed(answer),
    operation: keepTogether(`${written(divisor)} × ${written(quotient)}`),
  };
  const fill = (text) => fillBlanks(text, values);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: signed(answer),
    options: turnOptions(
      [answer, ...mistakes].map(signed),
      quotientSize + caseIndex,
    ),
  };
}

/** The templates that go on after the decimal point. */
const WITH_DECIMALS = ['long-division-point', 'long-division-decimals'];

/**
 * The fractions of the practice of fractions to decimals, by kind. None is in
 * exercise 3.8 (-1/2, 3/5, -1/3, 4/33): the child practices with others.
 * - exact: quarters and fifths, e.g. 3/4 = 0.75.
 * - repeating: one digit repeats from the point on, e.g. 2/3 = 0.666….
 * - twoDigits: two digits repeat from the point on, e.g. 7/33 = 0.212121….
 */
export const DECIMAL_FRACTIONS = {
  exact: [
    { top: 1, bottom: 4 },
    { top: 3, bottom: 4 },
    { top: 1, bottom: 5 },
    { top: 2, bottom: 5 },
    { top: 4, bottom: 5 },
  ],
  repeating: [
    { top: 2, bottom: 3 },
    { top: 1, bottom: 9 },
    { top: 2, bottom: 9 },
    { top: 4, bottom: 9 },
    { top: 5, bottom: 9 },
    { top: 7, bottom: 9 },
    { top: 8, bottom: 9 },
  ],
  twoDigits: [
    { top: 2, bottom: 11 },
    { top: 3, bottom: 11 },
    { top: 4, bottom: 11 },
    { top: 5, bottom: 11 },
    { top: 5, bottom: 33 },
    { top: 7, bottom: 33 },
  ],
};

/**
 * Fills a template of fractions to decimals. Real mistakes: dividing the
 * other way, forgetting the "0." or putting one 0 too many, losing the sign,
 * and writing the period without "…" or only once.
 * @param {FractionDecimalTemplate} template - The template to fill.
 * @param {Record<'exact' | 'repeating' | 'twoDigits', { top: number, bottom: number }>} numbers -
 *   One fraction of each kind (`DECIMAL_FRACTIONS`).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillFractionDecimalTemplate(template, numbers, caseIndex) {
  const { step, fraction, drawing, options, mustBeRight, ...texts } =
    template.cases[caseIndex];
  const { top, bottom } = numbers[fraction];
  const { steps, quotient, period } = longDivision(top, bottom);
  const digits = quotient.split('.')[1];
  const division = `${top} ÷ ${bottom}`;
  const values = {
    fraction: `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`,
    division: keepTogether(division),
    top,
    bottom,
    decimal: quotient,
    remainder: steps[steps.length - 1].remainder,
    period,
  };
  const fill = (text) => fillBlanks(text, values);
  // Repeating: without "…", or the period once; exact: without "0.", or with one 0 more
  const slips = period
    ? [`0.${period}`, `0.${period.repeat(3)}`]
    : [digits, `0.0${digits}`];
  const [answer, ...mistakes] = {
    'as-division': [division, `${bottom} ÷ ${top}`, `${top} × ${bottom}`],
    decimal: [quotient, ...slips],
    sign: [`-${quotient}`, quotient, `-${digits}`],
    repeats: (options ?? []).map((option) => String(fill(option))),
  }[step];
  const drawn = {
    name: 'long-division',
    dividend: top,
    divisor: bottom,
    decimals: true,
  };
  const shown = step === 'repeats' ? undefined : drawing;
  const hasDrawing = step === 'repeats' || drawing !== undefined;
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer,
    options: turnOptions([answer, ...mistakes], top + bottom + caseIndex),
    illustration: hasDrawing ? { ...drawn, pieces: shown } : undefined,
    answeredIllustration: hasDrawing ? drawn : undefined,
  };
}

/**
 * For each step: how many pieces of the drawing the child has already found,
 * and how many there are once it is answered (see `divisionCells`). Without a
 * second number, the whole drawing.
 */
const LONG_DIVISION_PIECES = {
  fits: [0, 1],
  multiply: [1, 2],
  subtract: [2, 3],
  'bring-down': [3, 4],
  'next-fits': [4, 5],
  'next-multiply': [5],
  check: [],
  whole: [0],
};

/**
 * Fills a long division template (ADR 0089, 0090). Real mistakes: one more or
 * one less, a slip in the times table, adding the remainder and the digit that
 * comes down instead of putting them side by side, and forgetting the second
 * digit of the quotient. After the point, the 0 that comes down is not
 * written beside the remainder (3 instead of 30), and the check forgets the
 * point (45 × 2 instead of 4.5 × 2).
 * @param {LongDivisionTemplate} template - The template to fill.
 * @param {{ dividend: number, divisor: number }} numbers - e.g. 17 and 5.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillLongDivisionTemplate(
  template,
  { dividend, divisor },
  caseIndex,
) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { steps, quotient } = longDivision(dividend, divisor);
  const [firstStep, secondStep] = steps;
  const hasDecimals = WITH_DECIMALS.includes(template.type);
  const [wholeText, decimalText = ''] = quotient.split('.');
  const whole = Number(wholeText);
  const second = Number(String(dividend).slice(-1));
  // Without decimals the quotient stops at the remainder (17 ÷ 5 = 3)
  const shownQuotient = hasDecimals ? quotient : wholeText;
  const withoutPoint = Number(`${wholeText}${decimalText}`);
  const values = {
    division: keepTogether(`${dividend} ÷ ${divisor}`),
    dividend,
    divisor,
    first: firstStep.partial,
    second,
    rest: secondStep?.partial,
    digit: firstStep.digit,
    next: secondStep?.digit,
    nextProduct: secondStep?.product,
    product: firstStep.product,
    remainder: firstStep.remainder,
    quotient: shownQuotient,
  };
  const fill = (text) => fillBlanks(text, values);
  const around = (number) => [number + 1, number - 1];
  const slip = (number) => [number + divisor, number - divisor];
  const [answer, mistakes] = {
    fits: [firstStep.digit, around(firstStep.digit)],
    multiply: [firstStep.product, slip(firstStep.product)],
    subtract: [firstStep.remainder, around(firstStep.remainder)],
    'bring-down': [
      secondStep?.partial,
      hasDecimals
        ? [firstStep.remainder, firstStep.remainder * 100]
        : [second, firstStep.remainder + second],
    ],
    'next-fits': [secondStep?.digit, around(secondStep?.digit ?? 0)],
    'next-multiply': [secondStep?.product, slip(secondStep?.product ?? 0)],
    check: [
      dividend,
      hasDecimals
        ? [withoutPoint * divisor, whole * divisor]
        : [firstStep.product, dividend + 1],
    ],
    whole: hasDecimals
      ? [quotient, [withoutPoint, `${wholeText}.${decimalText[0]}`]]
      : [whole, [firstStep.digit, whole + 10]],
  }[step];
  const drawing = {
    name: 'long-division',
    dividend,
    divisor,
    decimals: hasDecimals,
  };
  const [before, after] = LONG_DIVISION_PIECES[step];
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: String(answer),
    options: turnOptions(
      [answer, ...mistakes].map(String),
      dividend + caseIndex,
    ),
    illustration: { ...drawing, pieces: before },
    answeredIllustration: { ...drawing, pieces: after },
  };
}

/**
 * The line of a repeat question after some taps (ADR 0080). Forward, each tap
 * draws one arrow. Back in time, the walk is already drawn and each tap goes
 * back over one of its arrows.
 * @param {{ jumps: number[], rewind?: boolean }} line - The full line.
 * @param {number} taps - From 0 to the number of arrows.
 * @returns {any} The line to draw.
 */
export function tapLine(line, taps) {
  if (line.rewind) return { ...line, back: taps };
  return { ...line, jumps: line.jumps.slice(0, taps) };
}

/**
 * The line before and after the child puts the mirror (ADR 0083). Before: no
 * mirror and only the side of the arrow. After: the mirror, and in it the
 * other side of the line and the flipped arrow.
 * @param {{ at: number, [data: string]: any }} line - The line with the arrow.
 * @param {boolean} isPlaced - True once the child put the mirror.
 * @returns {any} The line to draw.
 */
export function mirrorLine(line, isPlaced) {
  return { ...line, placed: isPlaced };
}

/**
 * Fills a crossing template (ADR 0076, 0077): a negative number, then plus or
 * minus another one, written without parentheses. Its numbers are written in each case. The steps
 * are: read where the drawn arrows `end`, draw the `arrow`, `choose` an explanation (the first
 * written option is the right one) and say the `result`.
 * @param {CrossingTemplate} template - The template to fill.
 * @param {unknown} _numbers - Not used: the numbers never change.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillCrossingTemplate(template, _numbers, caseIndex) {
  const { step, numbers, mustBeRight, ...texts } = template.cases[caseIndex];
  const [first, second] = numbers;
  const result = first + second;
  const operation = `${first} ${second < 0 ? '-' : '+'} ${Math.abs(second)}`;
  const values = {
    operation: keepTogether(operation),
    first: signed(first),
    second: signed(second),
    result: signed(result),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const question = {
    prompt: fill(texts.prompt),
    hint: fillBlanks(texts.hint, values),
    ifRight: fill(texts.ifRight),
    ifWrong: fillBlanks(texts.ifWrong, values),
    solution: fill(texts.solution),
    mustBeRight,
  };

  const line = { name: 'number-line-jumps', from: -6, to: 6, step: 1 };
  if (step === 'arrow') {
    return {
      ...question,
      input: 'jumps',
      answer: `${first},${second}`,
      illustration: { ...line, given: first },
    };
  }

  // Real mistakes: losing the sign, and adding the sizes
  const calculated = [result, -result, first - second].map(signed);
  const options = {
    end: calculated,
    choose: texts.options,
    result: calculated,
  }[step];
  return {
    ...question,
    answer: options[0],
    options: turnOptions(options, Math.abs(first) + caseIndex),
    notebook:
      step === 'result' ? [operation, `= ${signed(result)}`] : undefined,
    // The example comes already drawn: the child only reads it
    illustration: step === 'end' ? { ...line, jumps: numbers } : undefined,
  };
}

/**
 * Fills an add template. The wrong options are real mistakes: the other sign,
 * adding when it is time to subtract (or the opposite), and both.
 * @param {AddTemplate} template - The template to fill.
 * @param {{ first: number, second: number }} sizes - Without sign and different:
 *   equal sizes would give 0 twice among the options.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAddTemplate(template, sizes, caseIndex) {
  const { signs, prompt, hint, ifRight, solution } = template.cases[caseIndex];
  const [first, second] = [sizes.first, sizes.second].map((size, i) =>
    signs[i] === '-' ? -size : size,
  );
  const result = first + second;
  const total = sizes.first + sizes.second;
  const difference = Math.abs(sizes.first - sizes.second);
  const values = {
    operation: `(${signed(first)}) + (${signed(second)})`,
    result: signed(result),
    big: Math.max(sizes.first, sizes.second),
    small: Math.min(sizes.first, sizes.second),
    total,
    difference,
  };
  const other = Math.abs(result) === total ? difference : total;
  return {
    prompt: fillBlanks(prompt, values),
    hint,
    answer: signed(result),
    options: turnOptions(
      [result, -result, other, -other].map(signed),
      sizes.first + caseIndex,
    ),
    ifRight: fillBlanks(ifRight, values),
    solution: fillBlanks(solution, values),
  };
}

/**
 * Writes a sum as the book does: (-4) + (+7).
 * @param {number[]} numbers
 * @returns {string}
 */
function sumOf(numbers) {
  return numbers.map((number) => `(${signed(number)})`).join(' + ');
}

/**
 * Writes a long sum as it goes in the notebook: the positives and the negatives
 * together, each total, and the result.
 * @param {number[]} numbers - With sign, at least one positive and one negative.
 * @returns {string[]} One text per line.
 */
export function notebookLines(numbers) {
  const total = (list) => list.reduce((sum, number) => sum + number, 0);
  const positives = numbers.filter((number) => number > 0);
  const negatives = numbers.filter((number) => number < 0);
  return [
    sumOf(numbers),
    `= [${sumOf(positives)}] + [${sumOf(negatives)}]`,
    `= ${sumOf([total(positives), total(negatives)])}`,
    `= ${signed(total(numbers))}`,
  ];
}

/**
 * Fills a boxes template. Its wrong options are real mistakes: the other sign,
 * and one less in a box, or adding the two totals when it is time to subtract.
 * @param {BoxesTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Without sign, one or more than the signs.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillBoxesTemplate(template, { sizes }, caseIndex) {
  const { step, signs, prompt, hint, ifRight, solution } =
    template.cases[caseIndex];
  const numbers = signs.map((sign, i) => (sign === '-' ? -sizes[i] : sizes[i]));
  const total = (list) => list.reduce((sum, number) => sum + number, 0);
  // A sum of 0 would repeat options: the last number grows by one
  if (total(numbers) === 0)
    numbers[numbers.length - 1] += Math.sign(numbers.at(-1));
  const positives = numbers.filter((number) => number > 0);
  const negatives = numbers.filter((number) => number < 0);
  const positive = total(positives);
  const negative = total(negatives);
  const result = positive + negative;
  const last = sumOf([positive, negative]);

  const options = (answer, mistake, turn) =>
    turnOptions(
      [answer, -answer, mistake].map(signed),
      sizes[0] + caseIndex + turn,
    );
  const boxStep = (box, answer, turn) => ({
    box,
    answer: signed(answer),
    options: options(answer, answer - Math.sign(answer) || 2 * answer, turn),
  });
  const sumStep = {
    box: 'sum',
    operation: last,
    answer: signed(result),
    options: options(result, positive - negative, 2),
  };
  const boxSteps = [
    boxStep('positive', positive, 0),
    boxStep('negative', negative, 1),
  ];

  const values = {
    operation: sumOf(numbers),
    last,
    result: signed(result),
    positives: sumOf(positives),
    negatives: sumOf(negatives),
    positive: signed(positive),
    negative: signed(negative),
  };
  const question = {
    prompt: fillBlanks(prompt, values),
    hint,
    ifRight: fillBlanks(ifRight, values),
    solution: fillBlanks(solution, values),
  };

  if (step === 'count-positive' || step === 'count-negative') {
    const count =
      step === 'count-positive' ? positives.length : negatives.length;
    // In order: the child counts, not looks for where each number is
    return { ...question, answer: String(count), options: ['1', '2', '3'] };
  }

  // What each step has to do with the boxes
  const { move, steps } = {
    'move-positive': { move: 'positive', steps: [] },
    'move-negative': { move: 'negative', steps: [] },
    move: { move: 'all', steps: [] },
    add: { move: '', steps: boxSteps },
    sums: { move: '', steps: [...boxSteps, sumStep] },
    total: { move: '', steps: [sumStep] },
    all: { move: 'all', steps: [...boxSteps, sumStep] },
  }[step];
  return {
    ...question,
    input: 'boxes',
    notebook: steps.includes(sumStep) ? notebookLines(numbers) : undefined,
    answer: steps.map(({ answer }) => answer).join(',') || 'done',
    boxes: {
      numbers,
      operation: values.operation,
      move,
      // The first time, only the box that is being presented
      shown: step === 'move-positive' ? ['positive'] : ['positive', 'negative'],
      hasTotals: step === 'total',
      steps,
    },
  };
}

/**
 * Fills an undo template.
 * @param {UndoTemplate} template - The template to fill.
 * @param {{ first: number, second: number }} sizes - The start and the step, both
 *   positive; they add up to 6 at most, to fit on the line.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillUndoTemplate(template, { first, second }, caseIndex) {
  const { arrows, options, notebook, ...texts } = template.cases[caseIndex];
  const end = first + second;
  const values = {
    start: signed(first),
    step: signed(second),
    end: signed(end),
    back: signed(-second),
    minusEnd: signed(-end),
    total: end,
    size: second,
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const line = { name: 'number-line-jumps', from: -6, to: 6, step: 1 };
  const question = {
    prompt: fill(texts.prompt),
    hint: fillBlanks(texts.hint, values),
    ifRight: fill(texts.ifRight),
    ifWrong: fill(texts.ifWrong),
    solution: fill(texts.solution),
    notebook: notebook?.map(fill),
    mustBeRight: true,
  };
  if (!options) {
    return {
      ...question,
      input: 'jumps',
      answer: `${end},${-second}`,
      illustration: { ...line, given: end },
    };
  }

  // Joined here, so the option tapped is the same text as the answer
  const filled = options.map((option) => keepTogether(fill(option)));
  const drawn = {
    there: { jumps: [first, second] },
    back: { jumps: [end, -second] },
    asked: { jumps: [end, -second], unknown: 1 },
  }[arrows ?? ''];
  return {
    ...question,
    answer: filled[0],
    options: turnOptions(filled, first + caseIndex),
    illustration: drawn && { ...line, ...drawn },
  };
}

/**
 * A subtraction and its addition, as two lines of the notebook. Only what
 * changes is marked: the operation and the sign of the number. With a zero,
 * the subtraction and its result.
 * @param {number} a
 * @param {number} b
 * @returns {string[]}
 */
function rewritten(a, b) {
  if (a === 0 || b === 0) {
    const written = (number) => (number === 0 ? '0' : `(${signed(number)})`);
    return [
      keepTogether(`${written(a)} - ${written(b)}`),
      `= ${signed(a - b)}`,
    ];
  }
  const marked = (operation, number) =>
    `(${signed(a)}) <mark>${operation}</mark> (<mark class="notebook__sign">${number < 0 ? '-' : '+'}</mark>${Math.abs(number)})`;
  return [marked('-', b), `= ${marked('+', -b)}`];
}

/**
 * Fills a subtract template.
 * @param {SubtractTemplate} template - The template to fill.
 * @param {{ first: number, second: number }} sizes - Two different positive numbers.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSubtractTemplate(template, sizes, caseIndex) {
  const { signs, swap, options, notebook, compare, ...texts } =
    template.cases[caseIndex];
  const [first, second] = swap
    ? [sizes.second, sizes.first]
    : [sizes.first, sizes.second];
  const numbers = ([signA, signB]) => {
    const withSign = (size, sign) => ({ '+': size, '-': -size, 0: 0 })[sign];
    return [
      withSign(first, signA),
      withSign(signA === '0' ? first : second, signB),
    ];
  };
  const [a, b] = numbers(signs);
  const values = {
    first: signed(a),
    second: signed(b),
    opposite: signed(-b),
    otherFirst: signed(-a),
    result: signed(a - b),
    minusResult: signed(b - a),
    sum: signed(a + b),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  // Joined here, so the option tapped is the same text as the answer
  const filled = options.map((option) => keepTogether(fill(option)));
  return {
    prompt: fill(texts.prompt),
    answer: filled[0],
    options: turnOptions(filled, sizes.first + caseIndex),
    ifRight: fill(texts.ifRight),
    ifWrong: fill(texts.ifWrong),
    solution: fill(texts.solution),
    notebook: notebook?.map(fill),
    mustBeRight: Boolean(compare),
    illustration: compare && {
      name: 'notebook',
      title: texts.compareTitle,
      lines: compare.map((pair) => rewritten(...numbers(pair))),
    },
  };
}

/**
 * Fills a flip template. Its wrong terms are real mistakes: the signs not
 * changed, and the numbers without sign.
 * @param {FlipTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Three different positive numbers.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillFlipTemplate(template, { sizes }, caseIndex) {
  const { step, signs, operations, mustBeRight, ...texts } =
    template.cases[caseIndex];
  const sum = { signs, operations, sizes };
  const addition = asAddition(sum);
  const values = {
    operation: writeSum(sum),
    addition: writeSum(addition),
    terms: writeTerms(addition),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const question = {
    prompt: fill(texts.prompt),
    hint: fillBlanks(texts.hint, values),
    ifRight: fill(texts.ifRight),
    ifWrong: fillBlanks(texts.ifWrong, values),
    solution: fill(texts.solution),
    mustBeRight,
  };
  if (step === 'flip') {
    return {
      ...question,
      input: 'flip',
      flip: sum,
      answer: values.addition,
      notebook: markChanges(sum),
    };
  }
  const options = [values.terms, writeTerms(sum), sizes.join(', ')];
  return {
    ...question,
    answer: values.terms,
    options: turnOptions(options, sizes[0] + caseIndex),
  };
}

/**
 * Fills a convert template with the flip and boxes templates.
 * @param {ConvertTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Without sign, at least one per sign.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillConvertTemplate(template, numbers, caseIndex) {
  const { step, signs, operations, ...texts } = template.cases[caseIndex];
  const sizes = numbers.sizes.slice(0, signs.length);
  const addition = asAddition({ signs, operations, sizes });
  const withSign = () =>
    sizes.map((size, i) => Number(`${addition.signs[i]}${size}`));
  // A result of 0 would repeat options; decided here so every step agrees
  if (withSign().reduce((sum, number) => sum + number, 0) === 0) {
    sizes[sizes.length - 1] += 1;
  }
  const sum = { signs, operations, sizes };

  if (step === 'flip') {
    const cases = [{ ...texts, step, signs, operations, mustBeRight: true }];
    return fillFlipTemplate(
      { type: 'flip', sameNumbers: true, cases },
      { sizes },
      0,
    );
  }

  const given = writeSum(sum);
  const fill = (text) => text?.replaceAll('{given}', keepTogether(given));
  const boxes = {
    step,
    signs: /** @type {('+' | '-')[]} */ (addition.signs),
    prompt: fill(texts.prompt),
    hint: fill(texts.hint),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
  };
  const question = fillBoxesTemplate(
    { type: 'boxes', cases: [boxes] },
    { sizes },
    0,
  );
  // In the notebook, the way starts before changing the subtractions
  const notebook = question.notebook && [
    given,
    `= ${question.notebook[0]}`,
    ...question.notebook.slice(1),
  ];
  return { ...question, notebook };
}

/**
 * Fills an unparen template. Its wrong options are real mistakes: not changing
 * the sign after a subtraction, or ignoring the sign inside the parentheses.
 * @param {UnparenTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Without sign, at least one per sign.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillUnparenTemplate(template, numbers, caseIndex) {
  const { step, signs, operations, mustBeRight, ...texts } =
    template.cases[caseIndex];
  const sizes = numbers.sizes.slice(0, signs.length);
  const addition = asAddition({ signs, operations, sizes });
  const total = (list) =>
    list.reduce((sum, sign, i) => sum + Number(`${sign}${sizes[i]}`), 0);
  // A result of 0 would repeat options: the last number grows by one
  if (total(addition.signs) === 0) sizes[sizes.length - 1] += 1;

  const sum = { signs, operations, sizes };
  const given = writeSum(sum);
  const short = writeShort({ signs: addition.signs, sizes });
  const result = total(addition.signs);
  const values = {
    given: keepTogether(given),
    addition: keepTogether(writeSum({ ...addition, sizes })),
    short: keepTogether(short),
    result: signed(result),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));

  if (step === 'flip') {
    // Its texts are the ones of the flip template: {operation} and {addition}
    const cases = [{ ...texts, step, signs, operations, mustBeRight }];
    return fillFlipTemplate(
      { type: 'flip', sameNumbers: true, cases },
      { sizes },
      0,
    );
  }

  const question = {
    prompt: fill(texts.prompt),
    hint: fillBlanks(texts.hint, values),
    ifRight: fill(texts.ifRight),
    ifWrong: fillBlanks(texts.ifWrong, values),
    solution: fill(texts.solution),
    mustBeRight,
  };
  const turn = (options) =>
    turnOptions([...new Set(options)].slice(0, 3), sizes[0] + caseIndex);

  if (step === 'remove') {
    const mistakes = [
      signs,
      [signs[0], ...operations],
      sizes.map(() => '+'),
      [opposite(addition.signs[0]), ...addition.signs.slice(1)],
    ].map((wrong) => writeShort({ signs: wrong, sizes }));
    return {
      ...question,
      answer: short,
      options: turn([short, ...mistakes]),
      notebook: [given, `= ${short}`],
    };
  }

  // With three numbers, the first two are added first
  const first = total(addition.signs.slice(0, 2));
  const halfway =
    sizes.length > 2 ? [`= ${first} ${addition.signs[2]} ${sizes[2]}`] : [];
  const options = [result, total(signs), -result, result + 2].map(signed);
  return {
    ...question,
    answer: signed(result),
    options: turn(options),
    notebook: [given, `= ${short}`, ...halfway, `= ${signed(result)}`],
  };
}

/*
 * Numbers for the integer question. Both lists have 11 entries, so the 11
 * numbers the app sends (5, 10… 55) reach every one of them.
 */
const WHOLE_SIZES = [0, 1, 3, 4, 7, 8, 9, 12, 2, 6, 15];
const DECIMAL_SIZES = [
  '0.4',
  '1.3',
  '2.75',
  '0.8',
  '3.2',
  '1.5',
  '4.6',
  '0.25',
  '5.9',
  '7.1',
  '12.3',
];

/**
 * Fills an integer template: an integer or a decimal, and whether it is one.
 * @param {IntegerTemplate} template - The template to fill.
 * @param {number} number - Chooses the integer and the decimal, e.g. 5.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillIntegerTemplate(template, number, caseIndex) {
  const { ask, sign, kind } = template.cases[caseIndex];
  const prefix = sign === '-' ? '-' : '';
  const whole = WHOLE_SIZES[number % WHOLE_SIZES.length];
  // Zero has no sign: never "-0"
  const integer = whole === 0 ? '0' : `${prefix}${whole}`;
  const decimal = `${prefix}${DECIMAL_SIZES[number % DECIMAL_SIZES.length]}`;
  const answer = kind === 'integer' ? integer : decimal;
  const reason =
    kind === 'integer'
      ? `${integer} no tiene decimales, así que es entero.`
      : `${decimal} tiene decimales, así que no es entero.`;
  return {
    prompt: fillBlanks(template.template, { ask }),
    answer,
    options: turnOptions(
      [answer, kind === 'integer' ? decimal : integer],
      number + caseIndex,
    ),
    ifRight: `¡Correcto! ${reason}`,
    solution: reason,
  };
}

/**
 * Writes a fraction as HTML, as the lesson does.
 * @param {number} top
 * @param {number} bottom
 * @returns {string}
 */
function fractionHtml(top, bottom) {
  return `<math><mfrac><mn>${top}</mn><mn>${bottom}</mn></mfrac></math>`;
}

/**
 * Fills a fraction template: a decimal and the fraction it is, among two wrong ones.
 * @param {FractionTemplate} template - The template to fill.
 * @param {{ top: number, bottom: number }} numbers - The simple fraction, e.g. 2/5 for 0.4.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillFractionTemplate(template, { top, bottom }, caseIndex) {
  const prefix = template.cases[caseIndex].sign === '-' ? '-' : '';
  const decimal = `${prefix}${top / bottom}`;
  // 0.4 has one digit after the point: 4/10, which is then simplified to 2/5
  const digits = String(top / bottom).split('.')[1];
  const places = 10 ** digits.length;
  const answer = `${prefix}${fractionHtml(top, bottom)}`;
  const raw = `${prefix}${fractionHtml(Number(digits), places)}`;
  const reversed = `${prefix}${fractionHtml(bottom, top)}`;
  const reason = `${decimal} = ${raw} = <b>${answer}</b>`;
  return {
    prompt: fillBlanks(template.template, { decimal }),
    answer,
    options: turnOptions([answer, raw, reversed], top + caseIndex),
    ifRight: `¡Correcto! ${reason}.`,
    solution: `${reason}.`,
  };
}

/**
 * Fills a rational template: is the fraction an integer or not.
 * @param {RationalTemplate} template - The template to fill.
 * @param {{ top: number, bottom: number }} numbers - e.g. 8 and 4 for 8/4.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillRationalTemplate(template, numbers, caseIndex) {
  const { kind, sign = '' } = template.cases[caseIndex];
  const { bottom } = numbers;
  // A case can ask for a fraction that is an integer or one that is not.
  // The random numbers only choose the size: 8/4 and 3/4 both come from them.
  let top = numbers.top;
  if (kind === 'whole') top = bottom * (1 + (top % 4));
  if (kind === 'fraction' && top % bottom === 0) top += 1;
  const fraction = `${sign}${fractionHtml(top, bottom)}`;
  const whole = top % bottom === 0;
  const division = `${fraction} es ${sign}${top} ÷ ${bottom}`;
  const reason = whole
    ? `${division} = ${sign}${top / bottom}. Son dos formas de escribir el mismo número, por eso es <b>entero y racional</b>.`
    : `${division}. Ningún entero multiplicado por ${bottom} da ${sign}${top}. Por eso es <b>racional, pero no entero</b>.`;
  const answer = whole ? 'Entero y racional' : 'Racional, pero no entero';
  const other = whole ? 'Racional, pero no entero' : 'Entero y racional';
  return {
    prompt: fillBlanks(template.template, { fraction }),
    answer,
    options: turnOptions([answer, other], top + caseIndex),
    ifRight: `¡Correcto! ${reason}`,
    solution: reason,
  };
}

/**
 * Fills a reciprocal template: the number that, times the given one, makes 1.
 * @param {Template} _template - The template to fill.
 * @param {{ top: number, bottom: number }} numbers - The fraction, e.g. 3 and 10 for 3/10.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {{ answer: string, options: string[] }} The question (it will grow, test by test).
 */
export function fillReciprocalTemplate(template, numbers, caseIndex) {
  const texts = template.cases[caseIndex];
  // The case can ask for a whole number (7 = 7/1) or for a 1 on top (1/4),
  // whatever fraction came: the pair is the same for every case
  const top = texts.kind === 'unit' ? 1 : numbers.top;
  const bottom = texts.kind === 'whole' ? 1 : numbers.bottom;
  // A whole number is a fraction over 1, but it is written without it
  const written = (up, down) =>
    down === 1 ? String(up) : fractionHtml(up, down);
  // Turning keeps the sign: the product of two negatives is +1
  const sign = texts.sign === '-' ? '-' : '';
  const answer = sign + written(bottom, top);
  const notTurned = sign + written(top, bottom);
  // The mistake: changing the sign instead of turning
  const opposite = sign ? written(bottom, top) : `-${answer}`;
  const inCheck = (number) => (sign ? `(${number})` : number);
  const values = {
    given: notTurned,
    answer,
    check: `${inCheck(notTurned)} × ${inCheck(answer)} = 1`,
  };
  const fill = (text) => fillBlanks(text, values);
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    answer,
    options: turnOptions([answer, notTurned, opposite], top + caseIndex),
  };
}

/**
 * Fills a group template: the number that repeats in two multiplications is
 * written once, and the others go in parentheses (ADR 0097).
 * @param {GroupTemplate} template - The template to fill.
 * @param {{ a: number, b: number, c: number }} numbers - The repeated number
 *   and the other two, all different, b bigger than c, and b + c at most 8 so
 *   the dots fit. e.g. 3, 5 and 2 for 3 × 5 + 3 × 2.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillGroupTemplate(template, { a, b, c }, caseIndex) {
  const { step, side, op, decimals, dots, ...texts } =
    template.cases[caseIndex];
  // With decimals the two numbers add up to b: 4.8 + 0.2 = 5
  const [first, second] = decimals
    ? [(b - 1 + (10 - c) / 10).toFixed(1), (c / 10).toFixed(1)]
    : [`${b}`, `${c}`];
  const inside = op === '-' ? b - c : decimals ? b : b + c;
  const result = a * inside;
  const write = (repeated, operation = op) =>
    side === 'front'
      ? `${repeated} × ${first} ${operation} ${repeated} × ${second}`
      : `${first} × ${repeated} ${operation} ${second} × ${repeated}`;
  const group = (repeated, operation = op) =>
    side === 'front'
      ? `${repeated} × (${first} ${operation} ${second})`
      : `(${first} ${operation} ${second}) × ${repeated}`;
  const blue = `<mark class="notebook__sign">${a}</mark>`;
  const grouped = group(a);
  const values = {
    given: noBreak(write(a)),
    marked: noBreak(write(blue)),
    grouped: noBreak(grouped),
    markedGrouped: noBreak(group(blue)),
    inside,
    repeated: a,
    mark: blue,
    first,
    second,
    result,
  };
  const fill = (text) => fillBlanks(text, values);
  const other = op === '-' ? '+' : '-';
  // The real mistakes: the parentheses forgotten, and the sign changed
  const [x, y] = [Number(first), Number(second)];
  const calc = (left, operation, right) =>
    operation === '-' ? left - right : left + right;
  const withoutParens =
    side === 'front' ? calc(a * x, op, y) : calc(x, op, y * a);
  const signChanged = a * calc(x, other, y);
  // Decimals keep one digit: 5.4, not 5.3999999
  const tenths = (number) => String(Math.round(number * 10) / 10);
  const noParens =
    side === 'front'
      ? `${a} × ${first} ${op} ${second}`
      : `${first} ${op} ${second} × ${a}`;
  const [answer, wrong] = {
    which: [`${a}`, [`${b}`, `${c}`]],
    group: [grouped, [noParens, group(a, other)]],
    value: [`${result}`, [tenths(withoutParens), tenths(signChanged)]],
  }[step];
  const options = [...new Set([answer, ...wrong])];
  for (let extra = 1; options.length < 3; extra++) {
    const near = String(Number(answer) + extra);
    if (!options.includes(near)) options.push(near);
  }
  // The grouped operation, done with its V (ADR 0096)
  const vee = {
    name: 'vee',
    tokens:
      side === 'front'
        ? [`${a}`, '×', '(', first, op, second, ')']
        : ['(', first, op, second, ')', '×', `${a}`],
    steps: [
      [{ op: side === 'front' ? 4 : 2, wrap: 1, result: `${inside}` }],
      [{ op: 1, result: `${result}` }],
    ],
  };
  const dotDrawing = { name: 'dot-array', rows: a, columns: b, more: c };
  const kept = options.map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: kept[0],
    options: turnOptions(kept, a + caseIndex),
    illustration: dots ? dotDrawing : undefined,
    answeredIllustration: dots
      ? { ...dotDrawing, joined: true }
      : step === 'value'
        ? vee
        : undefined,
    solutionIllustration: step === 'value' ? vee : undefined,
  };
}

/**
 * Fills a reference template: grades written as the difference from the
 * reference, and the sum of them (ADR 0098).
 * @param {ReferenceTemplate} template - The template to fill.
 * @param {{ a: number, b: number, c: number }} numbers - Three different sizes
 *   from 2 to 6, e.g. 2, 3 and 4.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillReferenceTemplate(template, { a, b, c }, caseIndex) {
  const { step, shape, ...texts } = template.cases[caseIndex];
  const { reference, passed, failed } = template;
  // What is over covers what is missing: the sums are 0, 0, a + c and -(b + c)
  const diffs = {
    low: [-a],
    high: [a],
    level: [0],
    two: [-a, a],
    zero: [-a, a + b, 0, -b],
    over: [a, -b, b + c, 0],
    under: [-(a + b), a, 0, -c],
  }[shape];
  const grades = diffs.map((diff) => reference + diff);
  const sum = diffs.reduce((total, diff) => total + diff, 0);
  const signed = (number) => (number > 0 ? `+${number}` : `${number}`);
  const list = (items) => `${items.slice(0, -1).join(', ')} y ${items.at(-1)}`;
  // -6 + 10 + 0 - 4: a negative number is subtracted
  const expression = diffs
    .map((diff, i) =>
      i === 0 ? `${diff}` : diff < 0 ? `- ${-diff}` : `+ ${diff}`,
    )
    .join(' ');
  const values = {
    reference,
    grades: list(grades.map((grade) => `${grade}%`)),
    diffs: list(diffs.map(signed)),
    expression: noBreak(expression),
    sum: signed(sum),
    firstGrade: grades[0],
    firstDiff: signed(diffs[0]),
    size: Math.abs(diffs[0]),
  };
  const fill = (text) => fillBlanks(text, values);
  // Asking for the grade, the grades are not written on the bars
  const hideGrades = step === 'grade';
  // The real mistakes: the sign forgotten, the grades added without their signs
  const absolute = diffs.reduce((total, diff) => total + Math.abs(diff), 0);
  const [answer, wrong] = {
    diff: [signed(diffs[0]), [signed(-diffs[0]), `${grades[0]}`]],
    // The grade from its difference: the sign changed, or the difference itself
    grade: [`${grades[0]}`, [`${reference - diffs[0]}`, signed(diffs[0])]],
    sum: [signed(sum), [`${absolute}`, signed(-sum)]],
    pass: [
      (sum >= 0 ? passed : failed) ?? '',
      [(sum >= 0 ? failed : passed) ?? ''],
    ],
  }[step];
  const options = [...new Set([answer, ...wrong])];
  for (let extra = 1; step !== 'pass' && options.length < 3; extra++) {
    const near = signed(sum + extra);
    if (!options.includes(near)) options.push(near);
  }
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions(options, a + caseIndex),
    illustration: {
      name: 'reference-bars',
      reference,
      grades,
      ...(hideGrades && { hideGrades }),
    },
    // Answered, the grades show too
    answeredIllustration: { name: 'reference-bars', reference, grades },
  };
}

/** The names a case uses for the first, second… price or letter the app gives. */
const ORDINALS = ['first', 'second', 'third', 'fourth'];

/**
 * Writes a variable in its box (`<var>`, ADR 0099).
 * @param {string} letter - E.g. "y".
 * @returns {string} HTML.
 */
export function variableHtml(letter) {
  return `<var>${letter}</var>`;
}

/**
 * Fills an expression template: the operation that gives the price of some
 * things, among two mistakes (ADR 0099).
 * @param {ExpressionTemplate} template - The template to fill.
 * @param {{ prices: number[], letters: string[] }} numbers - Four different
 *   prices (multiples of 5 from 15 to 150) and four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillExpressionTemplate(
  template,
  { prices, letters },
  caseIndex,
) {
  const {
    price: which,
    amount,
    letter: whichLetter,
    table,
    short,
    ...texts
  } = template.cases[caseIndex];
  const pick = (list, key) => list[ORDINALS.indexOf(key)] ?? key;
  const price = pick(prices, which);
  const letter = pick(letters, whichLetter);
  const times = amount ?? (template.plain ? letter : variableHtml(letter));
  // The total (90 × 2 = 180) is never an option: it is also true
  const answer = short ? `${price}${times}` : `${price} × ${times}`;
  const values = {
    price,
    letter,
    amount: times,
    expression: noBreak(answer),
  };
  const fill = (text) => fillBlanks(text, values);
  // The real mistakes: adding the amount, or forgetting it. Without the sign,
  // writing the letter first
  const mistake = short ? `${times}${price}` : String(price);
  const options = [answer, `${price} + ${times}`, mistake];
  const drawing = table && {
    name: 'price-table',
    headers: table.headers,
    price,
    letter,
  };
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions(options, price + caseIndex),
    illustration: drawing,
    answeredIllustration: drawing,
  };
}

/**
 * Fills a total template: the operation that gives the price of one thing or
 * of two things together (ADR 0100). The mistakes are the real ones: mixing
 * the letters up, and forgetting the amount of the second item.
 * @param {TotalTemplate} template - The template to fill.
 * @param {{ prices: number[], letters: string[] }} numbers - Four different
 *   prices and four different letters (the same the expression template gets).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTotalTemplate(template, { prices, letters }, caseIndex) {
  const { items, find, ...texts } = template.cases[caseIndex];
  const [first, second] = items.map((item) => ({
    price: prices[ORDINALS.indexOf(item.price)],
    letter: letters[ORDINALS.indexOf(item.letter)],
  }));
  const part = ({ price, letter }) => `${price} × ${variableHtml(letter)}`;
  const parts = [part(first), part(second)];
  // The total (not the order of the sum) is what the answer shows
  const total = `${parts[0]} + ${parts[1]}`;
  const swapped = `${first.price} × ${variableHtml(second.letter)} + ${second.price} × ${variableHtml(first.letter)}`;
  const forgotten = `${parts[0]} + ${second.price}`;
  const answer = { first: parts[0], second: parts[1], total }[find];
  // Asking for one item: the mistakes are adding the amount, or forgetting it
  const item = find === 'second' ? second : first;
  const options =
    find === 'total'
      ? [total, swapped, forgotten]
      : [
          answer,
          `${item.price} + ${variableHtml(item.letter)}`,
          `${item.price}`,
        ];
  const fill = (text) =>
    fillBlanks(text, {
      price: first.price,
      price2: second.price,
      letter: first.letter,
      letter2: second.letter,
      part1: noBreak(parts[0]),
      part2: noBreak(parts[1]),
      expression: noBreak(answer),
    });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions(options, first.price + caseIndex),
  };
}

/**
 * Fills an age template: the operation for "in some years" (add), "some years
 * ago" (subtract) or the price of some things (multiply). The mistakes are the
 * real ones: multiplying instead of adding, turning the subtraction around, or
 * using the wrong sign.
 * @param {AgeTemplate} template - The template to fill.
 * @param {{ prices: number[], letters: string[] }} numbers - Four different
 *   prices and four different letters (the same the expression template gets).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAgeTemplate(template, { prices, letters }, caseIndex) {
  const {
    kind,
    letter: whichLetter,
    price: whichPrice,
    years,
    ...texts
  } = template.cases[caseIndex];
  const plainLetter = letters[ORDINALS.indexOf(whichLetter)];
  const letter = variableHtml(plainLetter);
  const price = prices[ORDINALS.indexOf(whichPrice)];
  // The right answer first, then the two mistakes
  const options = {
    later: [
      `${letter} + ${years}`,
      `${years} × ${letter}`,
      `${letter} − ${years}`,
    ],
    ago: [
      `${letter} − ${years}`,
      `${years} − ${letter}`,
      `${letter} + ${years}`,
    ],
    price: [`${price} × ${letter}`, `${price} + ${letter}`, `${price}`],
  }[kind];
  const answer = options[0];
  const fill = (text) =>
    fillBlanks(text, {
      // The lesson texts put the letter in its box themselves: <var>{letter}</var>
      letter: plainLetter,
      years,
      price,
      expression: noBreak(answer),
    });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions(options, (years ?? price) + caseIndex),
  };
}

/**
 * Fills a variable template: which piece of the expression is the variable.
 * The mistakes are the real ones: the × sign (it looks like an "x"), a number
 * or a fraction.
 * @param {VariableTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillVariableTemplate(template, { letters }, caseIndex) {
  const { letter: whichLetter, others, ...texts } = template.cases[caseIndex];
  const plainLetter = letters[ORDINALS.indexOf(whichLetter)];
  const answer = variableHtml(plainLetter);
  const fill = (text) => fillBlanks(text, { letter: plainLetter });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions([answer, ...others], caseIndex),
  };
}

/**
 * Fills a product template: the short way to write a multiplication.
 * The mistakes are the real ones: the wrong order, 3k instead of k³, losing
 * the parentheses, writing the 1.
 * @param {ProductTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillProductTemplate(template, { letters }, caseIndex) {
  const {
    kind,
    letter: whichLetter,
    other: whichOther,
    number = 0,
    times = 0,
    expand,
    whole,
    mustBeRight,
    ...texts
  } = template.cases[caseIndex];
  let plainLetter = letters[ORDINALS.indexOf(whichLetter)];
  let plainOther = letters[ORDINALS.indexOf(whichOther ?? whichLetter)];
  // The product is shown backwards: the later letter goes first
  if (kind === 'alphabetical' && plainLetter < plainOther) {
    [plainLetter, plainOther] = [plainOther, plainLetter];
  }
  // From this exercise on the letters are written plain, without the box
  const letter = plainLetter;
  const other = plainOther;
  // The right answer first, then the two mistakes
  const shortForms = {
    number: [
      `${number}${letter}`,
      `${letter}${number}`,
      `${letter} + ${number}`,
    ],
    alphabetical: [
      `${other}${letter}`,
      `${letter}${other}`,
      `${other} + ${letter}`,
    ],
    power: [
      `${letter}<sup>${times}</sup>`,
      `${times}${letter}`,
      letter.repeat(times),
    ],
    parentheses: [
      `${number}(${letter} + ${other})`,
      `${number}${letter} + ${other}`,
      `${number} + (${letter} + ${other})`,
    ],
    one: [letter, `1${letter}`, `${letter} + 1`],
    minusOne: [`−${letter}`, `−1${letter}`, `${letter} − 1`],
  };
  const repeated = Array(times).fill(letter).join(' × ');
  const longForms = {
    number: [
      `${number} × ${letter}`,
      `${number} + ${letter}`,
      `${letter}<sup>${number}</sup>`,
    ],
    power: [
      repeated,
      `${letter} × ${times}`,
      Array(times).fill(letter).join(' + '),
    ],
    minusOne: [`−1 × ${letter}`, `1 × ${letter}`, `−${letter} × ${letter}`],
    numberPower: whole
      ? [
          `${number} × ${repeated}`,
          `${number} × ${letter} × ${number}`,
          `(${number} × ${letter}) × (${number} × ${letter})`,
        ]
      : [
          `${number} × ${letter}<sup>${times}</sup>`,
          `(${number} × ${letter})<sup>${times}</sup>`,
          `${number} + ${letter}<sup>${times}</sup>`,
        ],
  };
  const options = (expand ? longForms : shortForms)[kind];
  const answer = options[0];
  const fill = (text) =>
    fillBlanks(text, {
      letter: plainLetter,
      other: plainOther,
      number,
      times,
      expression: noBreak(answer),
    });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer,
    options: turnOptions(options, number + times + caseIndex),
    mustBeRight,
  };
}

/**
 * Fills a fraction-form template: a division written as a fraction. The
 * mistakes are the real ones: upside down, a product instead of a division,
 * or dividing only the last term of a sum.
 * @param {FractionFormTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillFractionFormTemplate(template, { letters }, caseIndex) {
  const {
    kind,
    letter: whichLetter,
    other: whichOther,
    number = 0,
    ...texts
  } = template.cases[caseIndex];
  const letter = letters[ORDINALS.indexOf(whichLetter)];
  const other = letters[ORDINALS.indexOf(whichOther ?? whichLetter)];
  const mi = (name) => `<mi>${name}</mi>`;
  const mn = `<mn>${number}</mn>`;
  const math = (content) => `<math>${content}</math>`;
  const over = (top, bottom) =>
    math(`<mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac>`);
  const sum = `${mi(letter)}<mo>+</mo>${mi(other)}`;
  // The right answer first, then the two mistakes
  const options = {
    byNumber: [
      over(mi(letter), mn),
      over(mn, mi(letter)),
      math(`${mn}${mi(letter)}`),
    ],
    intoNumber: [
      over(mn, mi(letter)),
      over(mi(letter), mn),
      math(`${mn}${mi(letter)}`),
    ],
    letters: [
      over(mi(letter), mi(other)),
      over(mi(other), mi(letter)),
      math(`${mi(letter)}${mi(other)}`),
    ],
    sum: [
      over(sum, mn),
      math(`${mi(letter)}<mo>+</mo><mfrac>${mi(other)}${mn}</mfrac>`),
      over(mn, sum),
    ],
    oneOver: [
      over('<mn>1</mn>', mn) + math(mi(letter)),
      over('<mn>1</mn>', mi(letter)) + math(mn),
      math(`${mn}${mi(letter)}`),
    ],
  }[kind];
  const fill = (text) => fillBlanks(text, { letter, other, number });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: options[0],
    options: turnOptions(options, number + caseIndex),
  };
}

/**
 * Fills a share template: something shared in equal parts (exercise 1.15). The
 * mistakes are the real ones: the wrong order, and subtracting or, in the
 * fraction, multiplying.
 * @param {ShareTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillShareTemplate(template, { letters }, caseIndex) {
  const { total, parts, fraction, mustBeRight, ...texts } =
    template.cases[caseIndex];
  const shared = letters[ORDINALS.indexOf(String(total))] ?? total;
  const term = (value) =>
    typeof value === 'number' ? `<mn>${value}</mn>` : `<mi>${value}</mi>`;
  const math = (content) => `<math>${content}</math>`;
  const over = (top, bottom) =>
    math(`<mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac>`);
  // The right answer first, then the two mistakes
  const options = fraction
    ? [
        over(term(shared), term(parts)),
        over(term(parts), term(shared)),
        math(`${term(parts)}${term(shared)}`),
      ]
    : [`${shared} ÷ ${parts}`, `${parts} ÷ ${shared}`, `${shared} − ${parts}`];
  const fill = (text) => fillBlanks(text, { letter: shared, parts });
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    ifWrong: fill(texts.ifWrong),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: options[0],
    options: turnOptions(options, parts + caseIndex),
  };
}

/**
 * Fills a two-parts template (exercise 1.16). The blanks are {count}, {count2},
 * {price}, {price2}, {part}, {part2}, {total}, {priceSum}, {letter} to
 * {letter4}, {length}, {pieces}, {tens}, {units}, {number}, {adult}, {child}
 * and {ticketSum}.
 * @param {TwoPartsTemplate} template - The template to fill.
 * @param {{ counts: number[], prices: number[], letters: string[], length: number, pieces: number, digits: number[], tickets: number[] }} numbers -
 *   Two different amounts and prices, four letters, the ribbon, two digits and
 *   two ticket prices.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillTwoPartsTemplate(template, numbers, caseIndex) {
  const { counts, prices, letters, length, pieces, digits, tickets } = numbers;
  const [count, count2] = counts;
  const [price, price2] = prices;
  const [letter, letter2, letter3, letter4] = letters;
  const [tens, units] = digits;
  const [adult, child] = tickets;
  const values = {
    count,
    count2,
    price,
    price2,
    part: count * price,
    part2: count2 * price2,
    total: count * price + count2 * price2,
    priceSum: price + price2,
    letter,
    letter2,
    letter3,
    letter4,
    length,
    pieces,
    tens,
    units,
    number: 10 * tens + units,
    adult,
    child,
    ticketSum: adult + child,
  };
  const fill = (text) => fillBlanks(text, values);
  const { options, bars, mustBeRight, ...texts } = template.cases[caseIndex];
  const rows = bars.map(({ cell, times, caption, solved, icon, rest }) => {
    const filled = fill(cell);
    const amount = Number(fill(times));
    // A letter does not say how many cells there are
    const cells = amount
      ? Array(amount).fill(filled)
      : [filled, filled, '···', filled];
    if (rest) cells.push('?');
    return {
      cells,
      caption: fill(caption),
      solved: fill(solved),
      icon,
      rest,
    };
  });
  const drawing = { name: 'part-bars', rows };
  const solved = {
    name: 'part-bars',
    rows: rows.map((row) => ({ ...row, caption: row.solved })),
  };
  const written = options.map(fill);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    ifWrong: fill(texts.ifWrong),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    answer: written[0],
    options: turnOptions(written, count + caseIndex),
    illustration: drawing,
    answeredIllustration: solved,
    // Shown after a mistake: if the question stays, it must not give it away
    solutionIllustration: mustBeRight ? drawing : solved,
  };
}

/**
 * Fills a substitute template (exercise 1.17). The blanks are {bonus}, {pay},
 * {pay2}, {expense}, {total}, {total2}, {glued}, {glued2}, {less}, {left} and
 * {more}; the ones of exercises 1.18 to 1.20 are listed below.
 * @param {SubstituteTemplate} template - The template to fill.
 * @param {{ bonus: number, pays: number[], expense: number }} numbers - The
 *   bonus, two daily pays and what is spent.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSubstituteTemplate(template, numbers, caseIndex) {
  const { bonus, pays, expense, base, factor, x, base2, factor2, x2 } = numbers;
  const { pos, neg, take } = numbers;
  const { n, q1, q2 } = numbers;
  const [pay, pay2] = pays;
  // Exercise 1.22; the other classes of this type do not use them
  const { xp, ym, xr, ys, half } = numbers.letters ?? {};
  // Exercise 1.23: x = ux, y = −uy; and y = −2 × uh for the fraction
  const { ux, uy, uh } = numbers.hidden ?? {};
  // Exercise 1.21: a = sp and then a = −sm
  const { sp, sm } = numbers.squares ?? {};
  const withSign = (number) => (number > 0 ? `+${number}` : `−${-number}`);
  // Exercise 2.1: terms and coefficients
  const { ta, tb, tc, td, tn } = numbers.terms ?? {};
  // Exercise 2.2: like terms, as piles and holes (ADR 0116)
  const { lj, lk, la, lb, lc, ld, le, lf, lg, lh, li } = numbers.like ?? {};
  // Exercise 2.3: letter terms and numbers
  const { sn, sa, sb, ma, mb, mc, md, oa, ob, oc, od } = numbers.simplify ?? {};
  const { za, zb, zc, ga, gb, gc, gd, ha, hb, hc } = numbers.simplify ?? {};
  // Exercise 2.4: a parenthesis with + in front
  const { pa, pb, ya, yb, yc, yd } = numbers.parens ?? {};
  const { qa, qb, qc, ra, rb, rc } = numbers.parens ?? {};
  // Exercise 2.5: a parenthesis with − in front
  const { refA, refK, takeA, takeK, joinB, joinC, joinK } =
    numbers.minusParens ?? {};
  const { openD, openE, openF, loseG, loseH, plusI, plusK, zeroM, zeroK } =
    numbers.minusParens ?? {};
  // Exercise 2.6: adding in vertical form
  const { colA, colB, colC, colD, colE, colF, colG, colH } =
    numbers.column ?? {};
  const { colI, colK, colL, colM, colN } = numbers.column ?? {};
  // Exercise 2.7: subtracting two parentheses
  const { difA, difB, difE, difF, difH, difI } = numbers.difference ?? {};
  // Exercise 2.8: an expression times a number
  const { mulA, mulB, mulK, mulC, mulD, mulE, mulF, mulG } =
    numbers.times ?? {};
  // Exercise 2.9: an expression divided by a number
  const { divA, divB, divK, divC, divD, divJ, divE, divF, divG } =
    numbers.division ?? {};
  // Exercise 2.11: a number times two terms
  const { binA, binB, binC, binD, binReview } = numbers.binomial ?? {};
  const { binE = [], binF = [], binG = [], binH = [] } = numbers.binomial ?? {};
  const [eX, eN, eK] = binE;
  const [fX, fN, fK] = binF;
  const [gX, gN, gK] = binG;
  const [hX, hN, hK] = binH;
  // The factor that repeats stands out once answered
  const marked = (factor) => `<mark>${factor}</mark>`;
  // Exercise 2.12: a negative number times two terms
  const { oppA, oppB, oppC, oppD } = numbers.mirrored ?? {};
  const { oppE = [], oppF = [], oppG = [] } = numbers.mirrored ?? {};
  const { oppH = [], oppReview = [] } = numbers.mirrored ?? {};
  const [iX, iN, iK] = oppE;
  const [jX, jN, jK] = oppF;
  const [lX, lN] = oppG;
  const [mX, mN, mK] = oppH;
  const [rX, rN, rK] = oppReview;
  // Exercise 2.13: a fraction times two terms
  const { parA = [], parC = [], parE = [] } = numbers.portion ?? {};
  const { parG = [], parH = [], parI = [] } = numbers.portion ?? {};
  const { parReview = [] } = numbers.portion ?? {};
  const [pAx, pAn] = parA;
  const [pCx, pCn] = parC;
  const [pEx, pEn] = parE;
  const [parRuleTop, parRuleBottom, parRuleLetter, parRuleNumber] = parG;
  const [parBackTop, parBackBottom, parBackLetter, parBackNumber] = parH;
  const [parLastTop, parLastBottom, parLastLetter, parLastNumber] = parI;
  const [parReviewTimes, parReviewLetter, parReviewNumber] = parReview;
  const partOf = (top, bottom) => fractionHtml(top, bottom);
  // Exercise 2.14: two terms divided by a number or a fraction
  const { quoA = [], quoC = [], quoE = [] } = numbers.split ?? {};
  const { quoG = [], quoH = [], quoI = [] } = numbers.split ?? {};
  const { quoReview = [] } = numbers.split ?? {};
  const [qAx, qAn] = quoA;
  const [qCx, qCn] = quoC;
  const [qEx, qEn, quoDivisor] = quoE;
  const [turnTop, turnBottom, turnLetter, turnNumber] = quoG;
  const [prodTop, prodBottom, prodLetter, prodNumber] = quoH;
  const [negTop, negBottom, negLetter, negNumber] = quoI;
  const [revTop, revBottom, revLetter, revNumber] = quoReview;
  // Exercise 2.15: a number times two terms over a number
  const { ovrA = [], ovrB = [], ovrC = [] } = numbers.over ?? {};
  const { ovrD = [], ovrE = [], ovrF = [] } = numbers.over ?? {};
  const { ovrReview = [] } = numbers.over ?? {};
  const [vAx, vAn] = ovrA;
  const [vBx, vBn, vBPiles] = ovrB;
  const [vCBottom, vCQuo, vCx, vCn] = ovrC;
  const [vDBottom, vDQuo, vDx, vDn] = ovrD;
  const [vEBottom, vEQuo, vEx, vEn] = ovrE;
  const [vF, vFx, vFn] = ovrF;
  const [vRx, vRn, ovrDivisor] = ovrReview;
  // Two terms over a number, written as in the book
  const over = (x, sign, number, bottom) => {
    const minus = x < 0 ? '<mo>−</mo>' : '';
    return `<math><mfrac><mrow>${minus}<mn>${Math.abs(x)}</mn><mi>x</mi><mo>${sign}</mo><mn>${number}</mn></mrow><mn>${bottom}</mn></mfrac></math>`;
  };
  // Exercise 2.16: two parentheses in a row
  const { twoA = [], twoB = [], twoC = [] } = numbers.twoGroups ?? {};
  const { twoD = [], twoE = [], twoF = [] } = numbers.twoGroups ?? {};
  const { twoReview = [] } = numbers.twoGroups ?? {};
  const [twAK, twAM, twAN, twAP, twAQ] = twoA;
  const [twBK, twBM, twBN, twBP, twBQ] = twoB;
  const [twCK, twCM, twCN, twCP, twCQ] = twoC;
  const [twDK, twDM, twDN, twDQ] = twoD;
  const [twEK, twEM, twEQ] = twoE;
  const [twFK, twFM, twFN, twFQ] = twoF;
  const [twGBottom, twGQuo, twGX, twGN] = twoReview;
  // A term with a letter and a number, each with its own sign
  const pair = (x, number, letter = 'x') => {
    // As in the book, a coefficient of 1 is not written
    const size = Math.abs(x) === 1 ? '' : Math.abs(x);
    const term = `${x < 0 ? '−' : ''}${size}${letter}`;
    return `${term}\u00a0${number < 0 ? '−' : '+'}\u00a0${Math.abs(number)}`;
  };
  // Two groups: every space is non-breaking, so the whole expression moves together
  const joined = (first, sign, second) =>
    `${first}\u00a0${sign}\u00a0${second}`;
  const group = (k, inside) => `${k}(${inside})`;
  // One more than the first number, so the numbers never cancel
  const difD = difB + 1;
  // A sign that changed: amber for the first one, blue for the second
  const first = (sign) => `<mark>${sign}</mark>`;
  const second = (sign) => `<mark class='notebook__sign'>${sign}</mark>`;
  // x, not 1x
  const term = (size, letter) => `${size === 1 ? '' : size}${letter}`;
  // No line break inside a short expression
  const unbroken = (...parts) => parts.join('\u00a0');
  // The app writes the minus sign as in the book, not as a hyphen
  const signed = (number) => String(number).replace('-', '−');
  const values = {
    bonus,
    pay,
    pay2,
    expense,
    total: pay + bonus,
    total2: pay2 + bonus,
    // The mistake of writing one number next to the other
    glued: `${pay}${bonus}`,
    glued2: `${pay2}${bonus}`,
    less: pay - bonus,
    left: pay - expense,
    more: pay + expense,
    base,
    factor,
    x,
    product: factor * x,
    result: signed(base - factor * x),
    // The mistakes: subtracting the other way, or subtracting before ×
    product2plus: factor * x - base,
    leftFirst: signed((base - factor) * x),
    sum: factor + x,
    negTotal: base + factor * x,
    base2,
    factor2,
    x2,
    product2: factor2 * x2,
    total3: base2 + factor2 * x2,
    result2: signed(base2 - factor2 * x2),
    // −a − take (exercise 1.19), with a = pos and then a = −neg
    pos,
    neg,
    take,
    together: pos + take,
    back: signed(take - pos),
    negOne: neg + 1,
    rest: neg - take,
    negPlus: neg + take,
    // Fractions with x = −n (exercise 1.20): both divide exactly
    n,
    q1,
    q2,
    top1: n * q1,
    top2: n * q2,
    // The mistakes: multiplying or adding instead of dividing
    times: n * q1 * n,
    plus: n * q2 + n,
    // Two letters (exercise 1.22) and the mistakes next to each value
    xp,
    ym,
    xr,
    ys,
    twoX: 2 * xp,
    sumXY: withSign(2 * xp - ym),
    sumFlip: withSign(ym - 2 * xp),
    sumAll: withSign(2 * xp + ym),
    double: withSign(2 * ym),
    doubleFlip: withSign(-2 * ym),
    doubleAdd: withSign(-(ym + 2)),
    less2y: withSign(xp + 2 * ym),
    less2yLeft: withSign(xp - 2 * ym),
    less2yFlip: withSign(-(xp + 2 * ym)),
    opp: withSign(xr + ys),
    oppKept: withSign(ys - xr),
    oppFlip: withSign(-(xr + ys)),
    even: 2 * half,
    triple: 6 * half,
    frac: withSign(-3 * half),
    fracFlip: withSign(3 * half),
    fracHalf: withSign(-half),
    // The hidden −1 (exercise 1.23) and the mistakes next to each value
    ux,
    uy,
    uh,
    ux2: 2 * ux,
    uy3: 3 * uy,
    uEven: 2 * uh,
    oneY: withSign(uy),
    oneYKept: withSign(-uy),
    oneYAdd: withSign(-(uy + 1)),
    twoY: withSign(2 * uy),
    minusY: withSign(ux + uy),
    minusYLeft: withSign(ux - uy),
    minusYFlip: withSign(-(ux + uy)),
    minus2y: withSign(ux + 2 * uy),
    minus2yLeft: withSign(ux - 2 * uy),
    minus2yFlip: withSign(-(ux + 2 * uy)),
    both: withSign(2 * ux - 3 * uy),
    bothFlip: withSign(3 * uy - 2 * ux),
    bothAll: withSign(2 * ux + 3 * uy),
    mix: withSign(-2 * ux - uh),
    mixHalf: withSign(-2 * ux + uh),
    mixFlip: withSign(2 * ux + uh),
    // Squares (exercise 1.21) and the mistake of multiplying by 2
    sp,
    sm,
    spSq: sp * sp,
    spTwice: 2 * sp,
    smSq: sm * sm,
    smTwice: 2 * sm,
    // Terms and coefficients (exercise 2.1)
    ta,
    tb,
    tc,
    td,
    tn,
    twoTerms: unbroken(`${ta}x`, '−', tb),
    twoSum: unbroken(`${ta}x`, '+', `(−${tb})`),
    oneTerm: unbroken('x', '−', `${tc}y`),
    threeTerms: unbroken('x', '−', `${tc}y`, '+', td),
    // Like terms (exercise 2.2)
    lj,
    lk,
    la,
    lb,
    lc,
    ld,
    le,
    lf,
    lg,
    lh,
    li,
    laSum: la + lb,
    laTimes: la * lb,
    lcSum: lc + ld,
    leLeft: le - 1,
    leSum: le + 1,
    lfSum: lf + lg,
    lfDiff: lg - lf,
    lhLeft: li - lh,
    lhSum: li + lh,
    sumAB: unbroken(`${la}x`, '+', `${lb}x`),
    likeXY: unbroken(`${lc}x`, '+', `${ld}y`),
    oneLess: unbroken('x', '−', `${le}x`),
    twoHoles: unbroken(`−${lf}a`, '−', `${lg}a`),
    holesFirst: unbroken(`−${lh}y`, '+', `${li}y`),
    // Letter terms and numbers (exercise 2.3)
    sn,
    snNext: sn + 1,
    sa,
    sb,
    saSum: sa + sb,
    twoHeights: unbroken(`${sa}x`, '+', sb),
    ma,
    mb,
    mc: mc === 1 ? '' : mc,
    mcSize: mc,
    md,
    mixed: unbroken(`${ma}x`, '+', mb, '+', `${mc === 1 ? '' : mc}x`, '+', md),
    mixedAnswer: unbroken(`${ma + mc}x`, '+', mb + md),
    mixedAll: `${ma + mc + mb + md}x`,
    mixedSwap: unbroken(`${mb + md}x`, '+', ma + mc),
    mTall: ma + mc,
    mShort: mb + md,
    oa,
    ob,
    oc,
    od,
    unsorted: unbroken(`−${oa}x`, '+', ob, '+', `${oc}x`, '−', od),
    sorted: unbroken(`−${oa}x`, '+', `${oc}x`, '+', ob, '−', od),
    sortedPlus: unbroken(`${oa}x`, '+', `${oc}x`, '+', ob, '−', od),
    sortedSign: unbroken(`−${oa}x`, '+', `${oc}x`, '−', ob, '+', od),
    oLeft: oa - oc,
    oRest: ob - od,
    oSum: ob + od,
    oAnswer: unbroken(`−${oa - oc}x`, '+', ob - od),
    oPositive: unbroken(`${oa - oc}x`, '+', ob - od),
    oAdded: unbroken(`−${oa - oc}x`, '+', ob + od),
    za,
    zb,
    zc,
    flat: unbroken(`−${za}x`, '−', zb, '+', `${za}x`, '−', zc),
    zSum: zb + zc,
    zKept: unbroken(`−${2 * za}x`, '−', zb + zc),
    zZero: unbroken('0x', '+', zb + zc),
    ga,
    gb,
    gc,
    gd,
    large: unbroken(`${ga}y`, '−', gb, '+', `${gc}y`, '+', gd),
    largeAnswer: unbroken(`${ga + gc}y`, '−', gb - gd),
    largeAll: `${ga + gc - gb + gd}y`,
    largeAdded: unbroken(`${ga + gc}y`, '−', gb + gd),
    gTall: ga + gc,
    gRest: gb - gd,
    ha,
    hb,
    hc,
    lead: unbroken(`−${ha}`, '−', 'a', '+', hb, '+', `${hc}a`),
    leadAnswer: unbroken(`${hc - 1}a`, '−', ha - hb),
    leadSign: unbroken(`${hc + 1}a`, '−', ha - hb),
    leadAdded: unbroken(`${hc - 1}a`, '+', ha + hb),
    hTall: hc - 1,
    hRest: ha - hb,
    // A parenthesis with + in front (exercise 2.4)
    pa,
    pb,
    pLeft: pa - 1,
    trayP: unbroken(`${pa}x`, '+', `(${pb}`, '−', 'x)'),
    openP: unbroken(`${pa}x`, '+', pb, '−', 'x'),
    openPFlip: unbroken(`${pa}x`, '−', pb, '+', 'x'),
    openPPlus: unbroken(`${pa}x`, '+', pb, '+', 'x'),
    sumP: unbroken(`${pa - 1}x`, '+', pb),
    sumPPlus: unbroken(`${pa + 1}x`, '+', pb),
    sumPSign: unbroken(`${pa - 1}x`, '−', pb),
    ya,
    yb,
    yc,
    yd,
    yLeft: ya - yc,
    yRest: yb + yd,
    trayY: unbroken(`${ya}y`, '−', yb, '+', `(−${yc}y`, '−', `${yd})`),
    sumY: unbroken(`${ya - yc}y`, '−', yb + yd),
    sumYAdded: unbroken(`${ya + yc}y`, '−', yb + yd),
    sumYSign: unbroken(`${ya - yc}y`, '+', yd - yb),
    qa,
    qb,
    qc,
    trayQ: unbroken(`${qa}a`, '+', `(${qb}`, '−', `${qc}a)`),
    sumQ: unbroken('a', '+', qb),
    sumQAdded: unbroken(`${qa + qc}a`, '+', qb),
    sumQSign: unbroken('−a', '+', qb),
    ra,
    rb,
    rc,
    rLeft: ra - rc,
    rRest: rb + 1,
    trayR: unbroken(`${ra}y`, '−', rb, '+', `(−${rc}y`, '−', '1)'),
    sumR: unbroken(`${ra - rc}y`, '−', rb + 1),
    sumRAdded: unbroken(`${ra + rc}y`, '−', rb + 1),
    sumRSign: unbroken(`${ra - rc}y`, '−', rb - 1),
    // A parenthesis with − in front (exercise 2.5)
    refA,
    refK,
    takeA,
    takeK,
    joinB,
    joinC,
    joinK,
    openD,
    openE,
    openF,
    loseG,
    loseH,
    plusI,
    plusK,
    zeroM,
    zeroK,
    takeLeft: takeA - 1,
    joinAll: joinB + joinC,
    trayRef: `−(${unbroken(term(refA, 'x'), '−', `${refK})`)}`,
    insideRef: unbroken(term(refA, 'x'), '−', refK),
    openRef: unbroken(`−${term(refA, 'x')}`, '+', refK),
    openRefFirst: unbroken(`−${term(refA, 'x')}`, '−', refK),
    trayTake: unbroken(`${takeA}x`, '−', '(x', '−', `${takeK})`),
    openTake: unbroken(`${takeA}x`, '−', 'x', '+', takeK),
    sumTake: unbroken(term(takeA - 1, 'x'), '+', takeK),
    sumTakeFirst: unbroken(term(takeA - 1, 'x'), '−', takeK),
    sumTakeNone: unbroken(`${takeA + 1}x`, '+', takeK),
    trayJoin: unbroken(`${joinB}y`, '−', `(−${joinC}y`, '+', `${joinK})`),
    openJoin: unbroken(`${joinB}y`, '+', `${joinC}y`, '−', joinK),
    sumJoin: unbroken(`${joinB + joinC}y`, '−', joinK),
    sumJoinFirst: unbroken(`${joinB + joinC}y`, '+', joinK),
    sumJoinNone: unbroken(term(joinB - joinC, 'y'), '+', joinK),
    trayOpen: unbroken(`${openD}a`, '−', `(${openE}a`, '−', `${openF})`),
    openOpen: unbroken(`${openD}a`, '−', `${openE}a`, '+', openF),
    openOpenFirst: unbroken(`${openD}a`, '−', `${openE}a`, '−', openF),
    openOpenNone: unbroken(`${openD}a`, '+', `${openE}a`, '−', openF),
    trayLose: unbroken(`${loseG}x`, '−', '(x', '+', `${loseH})`),
    sumLose: unbroken(term(loseG - 1, 'x'), '−', loseH),
    sumLoseFirst: unbroken(term(loseG - 1, 'x'), '+', loseH),
    sumLoseNone: unbroken(`${loseG + 1}x`, '−', loseH),
    trayPlus: unbroken(`${plusI}a`, '+', '(a', '−', `${plusK})`),
    sumPlus: unbroken(`${plusI + 1}a`, '−', plusK),
    sumPlusSign: unbroken(`${plusI + 1}a`, '+', plusK),
    sumPlusMirror: unbroken(`${plusI - 1}a`, '+', plusK),
    trayZero: unbroken(`${zeroM}y`, '−', `(${zeroM}y`, '−', `${zeroK})`),
    sumZeroSign: `−${zeroK}`,
    sumZeroNone: unbroken(`${2 * zeroM}y`, '−', zeroK),
    // Adding in vertical form (exercise 2.6)
    colA,
    colB,
    colC,
    colD,
    colE,
    colF,
    colG,
    colH,
    colI,
    colK,
    colL,
    colM,
    colN,
    colFirst: `(${unbroken(`${colA}x`, '+', colB)}) + (${unbroken(`${colC}x`, '−', colD)})`,
    colX: `${colA + colC}x`,
    colXSquare: `${colA + colC}x²`,
    colXLess: term(colC - colA, 'x'),
    colNum: `+${colB - colD}`,
    colNumSpaced: `+ ${colB - colD}`,
    colNumAdded: `+${colB + colD}`,
    colNumNegative: `−${colB + colD}`,
    colSum: unbroken(`${colA + colC}x`, '+', colB - colD),
    colSumAdded: unbroken(`${colA + colC}x`, '+', colB + colD),
    colSumSign: unbroken(`${colA + colC}x`, '−', colB - colD),
    colSwap: `(${unbroken(`${colE}x`, '+', colF)}) + (${unbroken(`−${colG}`, '+', `${colH}x`)})`,
    colTop: unbroken(`${colE}x`, '+', colF),
    colOrder: unbroken(`${colH}x`, '−', colG),
    colOrderSame: unbroken(`−${colG}`, '+', `${colH}x`),
    colOrderSign: unbroken(`${colH}x`, '+', colG),
    colOrderX: `${colE + colH}x`,
    colOrderNum: colF - colG,
    colCancel: `(${unbroken(`${colI}x`, '+', colK)}) + (${unbroken('x', '−', colK)})`,
    colGone: `${colI + 1}x`,
    colGoneOne: `${colI}x`,
    colGoneAdded: unbroken(`${colI + 1}x`, '+', 2 * colK),
    colZero: `(${unbroken(`${colL}x`, '−', colM)}) + (${unbroken(`−${colL}x`, '−', colN)})`,
    colAlone: `−${colM + colN}`,
    colAloneX: `−${colM + colN}x`,
    colAloneLess: `−${Math.abs(colM - colN)}`,
    colTakeX: term(takeA - 1, 'x'),
    // Subtracting two parentheses (exercise 2.7)
    difA,
    difB,
    difD,
    difE,
    difF,
    difH,
    difI,
    difSecond: `(${unbroken('2x', '−', difD)})`,
    difTray: `(${unbroken(`${difA}x`, '+', difB)}) − (${unbroken('2x', '−', difD)})`,
    difOpen: unbroken(`${difA}x`, '+', difB, '−', '2x', '+', difD),
    difOpenFirst: unbroken(`${difA}x`, '+', difB, '−', '2x', '−', difD),
    difOpenBoth: unbroken(`−${difA}x`, '−', difB, '−', '2x', '+', difD),
    difSum: unbroken(term(difA - 2, 'x'), '+', difB + difD),
    difSumSign: unbroken(term(difA - 2, 'x'), '−', difD - difB),
    difSumAdded: unbroken(`${difA + 2}x`, '+', difB + difD),
    difTakeTray: `(${unbroken(`${difE}x`, '+', difF)}) − (${unbroken('x', '−', 2)})`,
    difTakeOpen: unbroken(`${difE}x`, '+', difF, '−', 'x', '+', 2),
    difTake: unbroken(`${difE - 1}x`, '+', difF + 2),
    difTakeSign: unbroken(`${difE - 1}x`, '+', difF - 2),
    difTakeAdded: unbroken(`${difE + 1}x`, '+', difF + 2),
    difNegTray: `(${unbroken(term(difH, 'x'), '−', difI)}) − (${unbroken('−3x', '−', 1)})`,
    difNegOpen: unbroken(term(difH, 'x'), '−', difI, '+', '3x', '+', 1),
    difNeg: unbroken(`${difH + 3}x`, '−', difI - 1),
    difNegFirst: unbroken(`−${term(3 - difH, 'x')}`, '−', difI - 1),
    difNegSecond: unbroken(`${difH + 3}x`, '−', difI + 1),
    difOpenMarked: unbroken(
      `${difA}x`,
      '+',
      difB,
      first('−'),
      '2x',
      second('+'),
      difD,
    ),
    difTakeOpenMarked: unbroken(
      `${difE}x`,
      '+',
      difF,
      first('−'),
      'x',
      second('+'),
      2,
    ),
    difNegOpenMarked: unbroken(
      term(difH, 'x'),
      '−',
      difI,
      first('+'),
      '3x',
      second('+'),
      1,
    ),
    difPlusTray: `(${unbroken(`${difE}x`, '+', difF)}) + (${unbroken('x', '−', 2)})`,
    difPlus: unbroken(`${difE + 1}x`, '+', difF - 2),
    difPlusSign: unbroken(`${difE + 1}x`, '+', difF + 2),
    difPlusMirror: unbroken(`${difE - 1}x`, '+', difF - 2),
    mulA,
    mulC,
    mulD,
    mulCopiesTray: unbroken(`${mulA}a`, '×', 3),
    mulCopies: `${mulA * 3}a`,
    mulCopiesAdded: `${mulA + 3}a`,
    mulCopiesNumber: `${mulA * 3}`,
    mulRuleTray: unbroken(`${mulB}x`, '×', mulK),
    mulRuleSteps: unbroken(mulB, '×', mulK, '×', 'x', '=', `${mulB * mulK}x`),
    mulRule: `${mulB * mulK}x`,
    mulRuleAdded: `${mulB + mulK}x`,
    mulRuleNumber: `${mulB * mulK}`,
    mulMirrorTray: unbroken(`${mulC}a`, '×', '(−2)'),
    mulMirror: `−${mulC * 2}a`,
    mulMirrorSign: `${mulC * 2}a`,
    mulMirrorAdded: `−${mulC + 2}a`,
    mulTwice: mulD * 2,
    mulPattern: unbroken(`${mulD}x`, 'y', `${mulD * 2}x`),
    mulPatternSign: unbroken(`−${mulD}x`, 'y', `−${mulD * 2}x`),
    mulPatternDown: unbroken(`−${mulD * 3}x`, 'y', `−${mulD * 4}x`),
    mulHolesTray: unbroken(`−${mulD}x`, '×', '(−2)'),
    mulHoles: `${mulD * 2}x`,
    mulHolesSign: `−${mulD * 2}x`,
    mulHolesAdded: `−${mulD + 2}x`,
    mulOneTray: unbroken('−a', '×', `(−${mulE})`),
    mulOneSteps: unbroken('(−1)', '×', `(−${mulE})`, '×', 'a', '=', `${mulE}a`),
    mulOne: `${mulE}a`,
    mulOneSign: `−${mulE}a`,
    mulOneNumber: `${mulE}`,
    mulReviewTray: unbroken(`${mulF}a`, '+', `${mulG}a`),
    mulReview: `${mulF + mulG}a`,
    mulReviewTimes: `${mulF * mulG}a`,
    mulReviewNumber: `${mulF + mulG}`,
    divA,
    divC,
    divCheckTray: unbroken(`${divA * 3}x`, '÷', 3),
    divTotal: `${divA * 3}x`,
    divLayer: `${divA}x`,
    divLayerSubtract: `${divA * 3 - 3}x`,
    divLayerNumber: `${divA}`,
    divTimes: unbroken(`${divA}x`, '×', 3),
    divPlus: unbroken(`${divA}x`, '+', 3),
    divTimesTotal: unbroken(`${divA * 3}x`, '×', 3),
    divRuleTray: unbroken(`${divB * divK}a`, '÷', divK),
    divRuleSteps: unbroken(divB * divK, '÷', divK, '×', 'a', '=', `${divB}a`),
    divRule: `${divB}a`,
    divRuleSubtract: `${divB * divK - divK}a`,
    divRuleNumber: `${divB}`,
    divTotalMirror: `${divC * 3}x`,
    divMirrorTray: unbroken(`${divC * 3}x`, '÷', '(−3)'),
    divMirror: `−${divC}x`,
    divMirrorSign: `${divC}x`,
    divMirrorNumber: `−${divC}`,
    divNegativeTray: unbroken(`(−${divD * divJ}a)`, '÷', `(−${divJ})`),
    divNegativeSteps: unbroken(
      `(−${divD * divJ})`,
      '÷',
      `(−${divJ})`,
      '×',
      'a',
      '=',
      `${divD}a`,
    ),
    divNegative: `${divD}a`,
    divNegativeSign: `−${divD}a`,
    divNegativeSubtract: `−${divD * divJ - divJ}a`,
    divOneTray: unbroken(`−${divE}t`, '÷', divE),
    divOneSteps: unbroken(`−${divE}`, '÷', divE, '×', 't', '=', '−t'),
    divReviewTray: unbroken(`−${divF}x`, '×', divG),
    divReview: `−${divF * divG}x`,
    divReviewSign: `${divF * divG}x`,
    divReviewAdded: `−${divF + divG}x`,
    binA,
    binB,
    binC,
    binD,
    binPlusTray: `2(${unbroken(`${binA}x`, '+', binB)})`,
    binPlus: unbroken(`${binA * 2}x`, '+', binB * 2),
    binPlusFirst: unbroken(`${binA * 2}x`, '+', binB),
    binPlusSecond: unbroken(`${binA}x`, '+', binB * 2),
    binLessTray: `2(${unbroken(`${binC}x`, '−', binD)})`,
    binLess: unbroken(`${binC * 2}x`, '−', binD * 2),
    binLessFirst: unbroken(`${binC * 2}x`, '−', binD),
    binLessSign: unbroken(`${binC * 2}x`, '+', binD * 2),
    binRuleTray: `${eK}(${unbroken(`${eX}x`, '+', eN)})`,
    binRule: unbroken(eK, '×', `${eX}x`, '+', eK, '×', eN),
    binRuleFirst: unbroken(eK, '×', `${eX}x`, '+', eN),
    binRuleSecond: unbroken(`${eX}x`, '+', eK, '×', eN),
    binRuleMarked: unbroken(
      `${marked(eK)}(${unbroken(`${eX}x`, '+', eN)})`,
      '=',
      marked(eK),
      '×',
      `${eX}x`,
      '+',
      marked(eK),
      '×',
      eN,
    ),
    binRuleResult: unbroken(`${eK * eX}x`, '+', eK * eN),
    binBackTray: `(${unbroken(`${fX}x`, '+', fN)}) × ${fK}`,
    binBack: unbroken(`${fX * fK}x`, '+', fN * fK),
    binBackFirst: unbroken(`${fX * fK}x`, '+', fN),
    binBackJoined: `${(fX + fN) * fK}x`,
    binTakeTray: `${gK}(${unbroken(`${gX}x`, '−', gN)})`,
    binTakeSteps: unbroken(
      gK,
      '×',
      `${gX}x`,
      '+',
      gK,
      '×',
      `(−${gN})`,
      '=',
      `${gK * gX}x`,
      '−',
      gK * gN,
    ),
    binTakeMarked: unbroken(
      marked(gK),
      '×',
      `${gX}x`,
      '+',
      marked(gK),
      '×',
      `(−${gN})`,
      '=',
      `${gK * gX}x`,
      '−',
      gK * gN,
    ),
    binTake: unbroken(`${gK * gX}x`, '−', gK * gN),
    binTakeFirst: unbroken(`${gK * gX}x`, '−', gN),
    binTakeSign: unbroken(`${gK * gX}x`, '+', gK * gN),
    binLastTray: `(${unbroken(`${hX}x`, '−', hN)}) × ${hK}`,
    binLast: unbroken(`${hX * hK}x`, '−', hN * hK),
    binLastFirst: unbroken(`${hX * hK}x`, '−', hN),
    binLastSign: unbroken(`${hX * hK}x`, '+', hN * hK),
    binReviewTray: unbroken(`${2 * binReview}x`, '÷', fractionHtml(2, 3)),
    binReviewResult: `${3 * binReview}x`,
    binReviewKept: `${4 * binReview}x`,
    binReviewHalf: `${binReview}x`,
    parOneX: pAx,
    parOneN: pAn,
    parOneTray: `${partOf(1, 3)}(${unbroken(`${3 * pAx}x`, '+', 3 * pAn)})`,
    parOne: unbroken(`${pAx}x`, '+', pAn),
    parOneFirst: unbroken(`${pAx}x`, '+', 3 * pAn),
    parOneWhole: unbroken(`${3 * pAx}x`, '+', 3 * pAn),
    parTwoX: pCx,
    parTwoN: pCn,
    parTwoTray: `${partOf(2, 3)}(${unbroken(`${3 * pCx}x`, '+', 3 * pCn)})`,
    parTwo: unbroken(`${2 * pCx}x`, '+', 2 * pCn),
    parTwoOne: unbroken(`${pCx}x`, '+', pCn),
    parTwoFirst: unbroken(`${2 * pCx}x`, '+', 3 * pCn),
    parLessX: pEx,
    parLessN: pEn,
    parLessTray: `${partOf(2, 3)}(${unbroken(`${3 * pEx}x`, '−', 3 * pEn)})`,
    parLess: unbroken(`${2 * pEx}x`, '−', 2 * pEn),
    parLessOne: unbroken(`${pEx}x`, '−', pEn),
    parLessSign: unbroken(`${2 * pEx}x`, '+', 2 * pEn),
    parRuleTop,
    parRuleBottom,
    parBackTop,
    parBackBottom,
    parLastTop,
    parLastBottom,
    parRuleTray: `${partOf(parRuleTop, parRuleBottom)}(${unbroken(`${parRuleBottom * parRuleLetter}x`, '−', parRuleBottom * parRuleNumber)})`,
    parRule: unbroken(
      `(${parRuleBottom * parRuleLetter}x`,
      '÷',
      `${parRuleBottom})`,
      '×',
      parRuleTop,
      '−',
      `(${parRuleBottom * parRuleNumber}`,
      '÷',
      `${parRuleBottom})`,
      '×',
      parRuleTop,
    ),
    parRuleFirst: unbroken(
      `(${parRuleBottom * parRuleLetter}x`,
      '÷',
      `${parRuleBottom})`,
      '×',
      parRuleTop,
      '−',
      parRuleBottom * parRuleNumber,
    ),
    parRuleTurned: unbroken(
      `(${parRuleBottom * parRuleLetter}x`,
      '÷',
      `${parRuleTop})`,
      '×',
      parRuleBottom,
      '−',
      `(${parRuleBottom * parRuleNumber}`,
      '÷',
      `${parRuleTop})`,
      '×',
      parRuleBottom,
    ),
    parRuleResult: unbroken(
      `${parRuleTop * parRuleLetter}x`,
      '−',
      parRuleTop * parRuleNumber,
    ),
    parBackTray: `(${unbroken(`−${parBackBottom * parBackLetter}x`, '+', parBackBottom * parBackNumber)}) × ${partOf(parBackTop, parBackBottom)}`,
    parBack: unbroken(
      `−${parBackTop * parBackLetter}x`,
      '+',
      parBackTop * parBackNumber,
    ),
    parBackFirst: unbroken(
      `−${parBackTop * parBackLetter}x`,
      '+',
      parBackBottom * parBackNumber,
    ),
    parBackSign: unbroken(
      `${parBackTop * parBackLetter}x`,
      '+',
      parBackTop * parBackNumber,
    ),
    parLastTray: `${partOf(parLastTop, parLastBottom)}(${unbroken(`${parLastBottom * parLastLetter}x`, '−', parLastBottom * parLastNumber)})`,
    parLast: unbroken(
      `${parLastTop * parLastLetter}x`,
      '−',
      parLastTop * parLastNumber,
    ),
    parLastFirst: unbroken(
      `${parLastTop * parLastLetter}x`,
      '−',
      parLastBottom * parLastNumber,
    ),
    parLastDivided: unbroken(`${parLastLetter}x`, '−', parLastNumber),
    parReviewTray: `−${parReviewTimes}(${unbroken(`${parReviewLetter}x`, '+', parReviewNumber)})`,
    parReview: unbroken(
      `−${parReviewTimes * parReviewLetter}x`,
      '−',
      parReviewTimes * parReviewNumber,
    ),
    parReviewFirst: unbroken(
      `−${parReviewTimes * parReviewLetter}x`,
      '+',
      parReviewTimes * parReviewNumber,
    ),
    parReviewKept: unbroken(
      `${parReviewTimes * parReviewLetter}x`,
      '+',
      parReviewTimes * parReviewNumber,
    ),
    quoOneX: qAx,
    quoOneN: qAn,
    quoOneTray: `(${unbroken(`${3 * qAx}x`, '+', 3 * qAn)})\u00a0÷\u00a03`,
    quoOne: unbroken(`${qAx}x`, '+', qAn),
    quoOneFirst: unbroken(`${qAx}x`, '+', 3 * qAn),
    quoOneSecond: unbroken(`${3 * qAx}x`, '+', qAn),
    quoTwoX: qCx,
    quoTwoN: qCn,
    quoTwoTray: `(${unbroken(`${3 * qCx}x`, '−', 3 * qCn)})\u00a0÷\u00a0(−3)`,
    quoTwo: unbroken(`−${qCx}x`, '+', qCn),
    quoTwoFirst: unbroken(`−${qCx}x`, '−', qCn),
    quoTwoKept: unbroken(`${qCx}x`, '−', qCn),
    quoDivisor,
    quoRuleTray: `(${unbroken(`${quoDivisor * qEx}x`, '+', quoDivisor * qEn)})\u00a0÷\u00a0(−${quoDivisor})`,
    quoRule: unbroken(`−${qEx}x`, '−', qEn),
    quoRuleFirst: unbroken(`−${qEx}x`, '+', qEn),
    quoRuleKept: unbroken(`${qEx}x`, '+', qEn),
    turnTop,
    turnBottom,
    turnTerm: `(${unbroken(`${turnTop * turnLetter}x`, '−', turnTop * turnNumber)})`,
    turnFraction: partOf(turnTop, turnBottom),
    turnReciprocal: partOf(turnBottom, turnTop),
    turnDivision: `(${unbroken(`${turnTop * turnLetter}x`, '−', turnTop * turnNumber)})\u00a0÷\u00a0${partOf(turnTop, turnBottom)}`,
    prodTop,
    prodBottom,
    prodTray: `(${unbroken(`${prodTop * prodLetter}x`, '−', prodTop * prodNumber)})\u00a0×\u00a0${partOf(prodBottom, prodTop)}`,
    prod: unbroken(`${prodBottom * prodLetter}x`, '−', prodBottom * prodNumber),
    prodFirst: unbroken(
      `${prodBottom * prodLetter}x`,
      '−',
      prodTop * prodNumber,
    ),
    prodSign: unbroken(
      `${prodBottom * prodLetter}x`,
      '+',
      prodBottom * prodNumber,
    ),
    negTop,
    negBottom,
    negTray: `(${unbroken(`${negTop * negLetter}x`, '−', negTop * negNumber)})\u00a0÷\u00a0(−${partOf(negTop, negBottom)})`,
    quoNeg: unbroken(`−${negBottom * negLetter}x`, '+', negBottom * negNumber),
    negFirst: unbroken(
      `−${negBottom * negLetter}x`,
      '−',
      negBottom * negNumber,
    ),
    negKept: unbroken(`${negBottom * negLetter}x`, '−', negBottom * negNumber),
    revTop,
    revBottom,
    revTray: `${partOf(revTop, revBottom)}(${unbroken(`${revBottom * revLetter}x`, '−', revBottom * revNumber)})`,
    rev: unbroken(`${revTop * revLetter}x`, '−', revTop * revNumber),
    revFirst: unbroken(`${revTop * revLetter}x`, '−', revBottom * revNumber),
    revDivided: unbroken(`${revLetter}x`, '−', revNumber),
    oppA,
    oppB,
    oppC,
    oppD,
    oppPlusTray: `−2(${unbroken(`${oppA}x`, '+', oppB)})`,
    oppPlus: unbroken(`−${oppA * 2}x`, '−', oppB * 2),
    oppPlusFirst: unbroken(`−${oppA * 2}x`, '+', oppB * 2),
    oppPlusKept: unbroken(`${oppA * 2}x`, '+', oppB * 2),
    oppLessTray: `−2(${unbroken(`${oppC}x`, '−', oppD)})`,
    oppLess: unbroken(`−${oppC * 2}x`, '+', oppD * 2),
    oppLessFirst: unbroken(`−${oppC * 2}x`, '−', oppD * 2),
    oppLessKept: unbroken(`${oppC * 2}x`, '−', oppD * 2),
    oppRuleTray: `−${iK}(${unbroken(`${iX}x`, '−', iN)})`,
    oppRule: unbroken(
      `(−${iK})`,
      '×',
      `${iX}x`,
      '+',
      `(−${iK})`,
      '×',
      `(−${iN})`,
    ),
    oppRuleFirst: unbroken(`(−${iK})`, '×', `${iX}x`, '+', iK, '×', `(−${iN})`),
    oppRuleKept: unbroken(iK, '×', `${iX}x`, '+', iK, '×', `(−${iN})`),
    oppRuleMarked: unbroken(
      marked(`(−${iK})`),
      '×',
      `${iX}x`,
      '+',
      marked(`(−${iK})`),
      '×',
      `(−${iN})`,
    ),
    oppRuleResult: unbroken(`−${iK * iX}x`, '+', iK * iN),
    oppBackTray: `(${unbroken(`${jX}x`, '−', jN)}) × (−${jK})`,
    oppBack: unbroken(`−${jX * jK}x`, '+', jN * jK),
    oppBackFirst: unbroken(`−${jX * jK}x`, '−', jN * jK),
    oppBackKept: unbroken(`${jX * jK}x`, '−', jN * jK),
    oppOneTray: `(${unbroken(`${lX}x`, '−', lN)}) × (−1)`,
    oppOne: unbroken(`−${lX}x`, '+', lN),
    oppOneFirst: unbroken(`−${lX}x`, '−', lN),
    oppOneKept: unbroken(`${lX}x`, '−', lN),
    oppLastTray: `−${mK}(${unbroken(`${mX}x`, '+', mN)})`,
    oppLast: unbroken(`−${mK * mX}x`, '−', mK * mN),
    oppLastFirst: unbroken(`−${mK * mX}x`, '+', mK * mN),
    oppLastKept: unbroken(`${mK * mX}x`, '+', mK * mN),
    oppReviewTray: `${rK}(${unbroken(`${rX}x`, '−', rN)})`,
    oppReview: unbroken(`${rK * rX}x`, '−', rK * rN),
    oppReviewTurned: unbroken(`−${rK * rX}x`, '+', rK * rN),
    ovrOneX: vAx,
    ovrOneN: vAn,
    ovrOneTray: unbroken('3', '×', over(3 * vAx, '+', 3 * vAn, 3)),
    ovrOne: unbroken(`${3 * vAx}x`, '+', 3 * vAn),
    ovrOneLayer: unbroken(`${vAx}x`, '+', vAn),
    ovrOneTimes: unbroken(`${9 * vAx}x`, '+', 9 * vAn),
    ovrTwoCopies: 3 * vBPiles,
    ovrTwoPiles: vBPiles,
    ovrTwoStep: `${vBPiles}(${unbroken(`${vBx}x`, '+', vBn)})`,
    ovrTwoTray: unbroken(3 * vBPiles, '×', over(vBx, '+', vBn, 3)),
    ovrTwo: unbroken(`${vBPiles * vBx}x`, '+', vBPiles * vBn),
    ovrTwoFirst: unbroken(`${vBPiles * vBx}x`, '+', vBn),
    ovrTwoSecond: unbroken(`${vBx}x`, '+', vBPiles * vBn),
    ovrStepK: vCBottom * vCQuo,
    ovrStepBottom: vCBottom,
    ovrStepQuo: vCQuo,
    ovrStepTray: unbroken(vCBottom * vCQuo, '×', over(vCx, '+', vCn, vCBottom)),
    ovrStep: `${vCQuo}(${unbroken(`${vCx}x`, '+', vCn)})`,
    ovrStepWhole: `${vCBottom * vCQuo}(${unbroken(`${vCx}x`, '+', vCn)})`,
    ovrStepKept: `${vCBottom}(${unbroken(`${vCx}x`, '+', vCn)})`,
    ovrMinusK: vDBottom * vDQuo,
    ovrMinusBottom: vDBottom,
    ovrMinusQuo: vDQuo,
    ovrMinusTray: unbroken(
      vDBottom * vDQuo,
      '×',
      over(vDx, '−', vDn, vDBottom),
    ),
    ovrMinus: unbroken(`${vDQuo * vDx}x`, '−', vDQuo * vDn),
    ovrMinusFirst: unbroken(`${vDQuo * vDx}x`, '−', vDn),
    ovrMinusWhole: unbroken(
      `${vDBottom * vDQuo * vDx}x`,
      '−',
      vDBottom * vDQuo * vDn,
    ),
    ovrBackK: vEBottom * vEQuo,
    ovrBackBottom: vEBottom,
    ovrBackQuo: vEQuo,
    ovrBackTray: unbroken(
      over(-vEx, '−', vEn, vEBottom),
      '×',
      vEBottom * vEQuo,
    ),
    ovrBack: unbroken(`−${vEQuo * vEx}x`, '−', vEQuo * vEn),
    ovrBackSign: unbroken(`−${vEQuo * vEx}x`, '+', vEQuo * vEn),
    ovrBackFirst: unbroken(`−${vEQuo * vEx}x`, '−', vEn),
    ovrHalfK: vF,
    ovrHalfBottom: 2 * vF,
    ovrHalfTray: unbroken(over(-vFx, '−', vFn, 2 * vF), '×', vF),
    ovrHalf: over(-vFx, '−', vFn, 2),
    ovrHalfPart: partOf(vF, 2 * vF),
    ovrHalfHalf: partOf(1, 2),
    ovrHalfInner: `(${unbroken(`−${vFx}x`, '−', vFn)})`,
    ovrHalfGone: unbroken(`−${vFx}x`, '−', vFn),
    ovrHalfKept: over(-vF * vFx, '−', vF * vFn, 2),
    ovrDivisor,
    ovrReviewTray: `(${unbroken(`${ovrDivisor * vRx}x`, '+', ovrDivisor * vRn)})\u00a0÷\u00a0(−${ovrDivisor})`,
    ovrReview: unbroken(`−${vRx}x`, '−', vRn),
    ovrReviewFirst: unbroken(`−${vRx}x`, '+', ovrDivisor * vRn),
    ovrReviewKept: unbroken(`${vRx}x`, '+', vRn),
    oppReviewSign: unbroken(`${rK * rX}x`, '+', rK * rN),
    twoOpenTray: joined(
      group(twAK, pair(1, -twAM)),
      '+',
      group(twAN, pair(twAP, twAQ)),
    ),
    twoOpened: joined(
      pair(twAK, -twAK * twAM),
      '+',
      pair(twAN * twAP, twAN * twAQ),
    ),
    twoOpen: pair(twAK + twAN * twAP, twAN * twAQ - twAK * twAM),
    twoOpenAdded: pair(twAK + twAN * twAP, twAN * twAQ + twAK * twAM),
    twoOpenMinus: pair(twAK + twAN * twAP, -(twAN * twAQ + twAK * twAM)),
    twoOnlyTray: joined(
      group(twBK, pair(1, twBM)),
      '+',
      group(twBN, pair(twBP, twBQ)),
    ),
    twoOnly: joined(
      pair(twBK, twBK * twBM),
      '+',
      pair(twBN * twBP, twBN * twBQ),
    ),
    twoOnlyFirst: joined(pair(twBK, twBM), '+', pair(twBN * twBP, twBN * twBQ)),
    twoOnlySecond: joined(
      pair(twBK, twBK * twBM),
      '+',
      pair(twBN * twBP, twBQ),
    ),
    twoBothTray: joined(
      group(twCK, pair(1, twCM)),
      '+',
      group(twCN, pair(twCP, twCQ)),
    ),
    twoBoth: pair(twCK + twCN * twCP, twCK * twCM + twCN * twCQ),
    twoBothShort: pair(twCK + twCN * twCP, twCM + twCQ),
    twoBothLetter: pair(twCK + twCP, twCK * twCM + twCN * twCQ),
    twoMinusTray: joined(
      group(twDK, pair(1, -twDM)),
      '−',
      group(twDN, pair(1, -twDQ)),
    ),
    twoMinusN: twDN,
    twoMinusQ: twDQ,
    twoMinusProduct: twDN * twDQ,
    twoMinus: pair(twDK - twDN, twDN * twDQ - twDK * twDM),
    twoMinusSign: pair(twDK - twDN, -(twDN * twDQ + twDK * twDM)),
    twoMinusAdded: pair(twDK + twDN, -(twDN * twDQ + twDK * twDM)),
    twoHiddenTray: joined(
      group(twEK, pair(1, -twEM)),
      '−',
      `(${pair(1, twEQ)})`,
    ),
    twoHiddenQ: twEQ,
    twoHidden: pair(twEK - 1, -(twEK * twEM + twEQ)),
    twoHiddenSign: pair(twEK - 1, twEQ - twEK * twEM),
    twoHiddenLetter: pair(twEK, -(twEK * twEM + twEQ)),
    twoGoneTray: joined(
      group(twFK, unbroken('a', '+', twFM)),
      '+',
      group(twFN, unbroken('a', '−', twFQ)),
    ),
    twoGoneProduct: twFK * twFM,
    twoGone: `${twFK + twFN}a`,
    twoGoneAdded: pair(twFK + twFN, twFK * twFM + twFN * twFQ, 'a'),
    twoGoneLeft: pair(twFK + twFN, -twFN * twFQ, 'a'),
    twoReviewK: twGBottom * twGQuo,
    twoReviewBottom: twGBottom,
    twoReviewQuo: twGQuo,
    twoReviewTray: unbroken(
      twGBottom * twGQuo,
      '×',
      over(twGX, '+', twGN, twGBottom),
    ),
    twoReview: pair(twGQuo * twGX, twGQuo * twGN),
    twoReviewFirst: pair(twGQuo * twGX, twGN),
    twoReviewWhole: pair(twGBottom * twGQuo * twGX, twGBottom * twGQuo * twGN),
    // 8th grade, classes g8-c001 and g8-c002
    ...(numbers.polynomials && polynomialValues(numbers.polynomials)),
    // 8th grade, classes g8-c003 and g8-c004
    ...(numbers.polynomialSums && polynomialSumValues(numbers.polynomialSums)),
    // 8th grade, class g8-c005
    ...(numbers.polynomialProducts &&
      polynomialProductValues(numbers.polynomialProducts)),
    ...(numbers.polynomialDivisions &&
      polynomialDivisionValues(numbers.polynomialDivisions)),
    // 8th grade, class g8-c006
    ...(numbers.polynomialCombinations &&
      polynomialCombinationValues(numbers.polynomialCombinations)),
    ...(numbers.polynomialFractions &&
      polynomialFractionValues(numbers.polynomialFractions)),
  };
  const fill = (text) => fillBlanks(text, values);
  const fillDrawing = (drawing) =>
    JSON.parse(/** @type {string} */ (fill(JSON.stringify(drawing))));
  const {
    options = [],
    bar,
    solved,
    mustBeRight,
    invert,
    ...texts
  } = template.cases[caseIndex];
  // A division to turn into a product with the buttons (ADR 0125)
  if (invert) {
    const [top, bottom] = [
      Number(fill(invert.top)),
      Number(fill(invert.bottom)),
    ];
    const divisor = { operation: '÷', sign: '+', top, bottom };
    return {
      prompt: /** @type {string} */ (fill(texts.prompt)),
      ask: fill(texts.ask),
      ifRight: /** @type {string} */ (fill(texts.ifRight)),
      ifWrong: '',
      solution: /** @type {string} */ (fill(texts.solution)),
      mustBeRight,
      input: 'invert',
      invert: { term: /** @type {string} */ (fill(invert.term)), divisor },
      answer: writeDivisor(asProduct(divisor)),
    };
  }
  // Solved with <guided-steps>: group the like terms and write them (ADR 0175)
  const { guided } = template.cases[caseIndex];
  if (guided) {
    // Class g8-c006: exercise 1.11, polynomials over numbers
    if (guided.fraction) {
      return {
        prompt: /** @type {string} */ (fill(texts.prompt)),
        input: 'steps',
        answer: 'right',
        options: [],
        ifRight: /** @type {string} */ (fill(texts.ifRight)),
        solution: /** @type {string} */ (fill(texts.solution)),
        illustration: '',
        guidedSteps: fractionSteps(
          fillDrawing(guided.steps),
          numbers.polynomialFractions,
          guided.fraction,
        ),
      };
    }
    // Class g8-c006: exercise 1.10, two products and reduce
    if (guided.combined) {
      return {
        prompt: /** @type {string} */ (fill(texts.prompt)),
        input: 'steps',
        answer: 'right',
        options: [],
        ifRight: /** @type {string} */ (fill(texts.ifRight)),
        solution: /** @type {string} */ (fill(texts.solution)),
        illustration: '',
        guidedSteps: combinationSteps(
          fillDrawing(guided.steps),
          numbers.polynomialCombinations,
          guided.combined,
        ),
      };
    }
    // Class g8-c005: exercise 1.8 (product) and 1.9 (division)
    if (guided.product || guided.division) {
      return {
        prompt: /** @type {string} */ (fill(texts.prompt)),
        input: 'steps',
        answer: 'right',
        options: [],
        ifRight: /** @type {string} */ (fill(texts.ifRight)),
        solution: /** @type {string} */ (fill(texts.solution)),
        illustration: '',
        guidedSteps: guided.product
          ? productSteps(
              fillDrawing(guided.steps),
              numbers.polynomialProducts,
              guided.product,
            )
          : divisionSteps(
              fillDrawing(guided.steps),
              numbers.polynomialDivisions,
              guided.division,
            ),
      };
    }
    if (guided.typed) {
      const build = {
        opposite: oppositeSteps,
        subtraction: subtractionSteps,
        difference: differenceSteps,
        column: columnSteps,
        otherColumn: otherColumnSteps,
        mixed: mixedSteps,
      };
      return {
        prompt: /** @type {string} */ (fill(texts.prompt)),
        input: 'steps',
        answer: 'right',
        options: [],
        ifRight: /** @type {string} */ (fill(texts.ifRight)),
        solution: /** @type {string} */ (fill(texts.solution)),
        illustration: '',
        guidedSteps: build[guided.typed](
          fillDrawing(guided.steps),
          numbers.polynomialSums,
        ),
      };
    }
    return {
      prompt: /** @type {string} */ (fill(texts.prompt)),
      input: 'steps',
      answer: 'right',
      options: [],
      ifRight: /** @type {string} */ (fill(texts.ifRight)),
      solution: /** @type {string} */ (fill(texts.solution)),
      illustration: '',
      guidedSteps: guided.monomial
        ? degreeSteps(
            fillDrawing(guided.steps),
            numbers.polynomials,
            guided.monomial,
          )
        : likeTermsSteps(
            fillDrawing(guided.steps),
            numbers.polynomialSums,
            guided.problem,
          ),
    };
  }
  const answered = fillDrawing(solved);
  // A step that only teaches: a solved example and "Continuar" (ADR 0174)
  if (template.cases[caseIndex].read) {
    return {
      prompt: /** @type {string} */ (fill(texts.prompt)),
      input: 'read',
      answer: 'read',
      options: [],
      ifRight: '',
      solution: /** @type {string} */ (fill(texts.solution)),
      illustration: answered,
    };
  }
  const written = options.map(fill);
  // With no `bar`, nothing is drawn until the answer: the help fades
  const drawing = bar ? fillDrawing(bar) : '';
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    ifWrong: fill(texts.ifWrong),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
    // The child moves the blocks before the options show (ADR 0117)
    move: template.cases[caseIndex].move,
    // A button puts the mirror before the options show (ADR 0083, 0118)
    mirror: template.cases[caseIndex].mirror,
    answer: written[0],
    options: turnOptions(written, bonus / 10 + caseIndex),
    illustration: drawing,
    answeredIllustration: answered,
    // Shown after a mistake: if the question stays, it must not give it away
    solutionIllustration: template.cases[caseIndex].move
      ? { ...drawing, moved: 'all' }
      : mustBeRight
        ? drawing
        : answered,
  };
}

/**
 * Fills a division-form template: a fraction written with the ÷ sign. The
 * mistakes are the real ones: the wrong order, a product, or losing the
 * parentheses.
 * @param {DivisionFormTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivisionFormTemplate(template, { letters }, caseIndex) {
  const {
    kind,
    letter: whichLetter,
    other: whichOther,
    number,
    mustBeRight,
    ...texts
  } = template.cases[caseIndex];
  const letter = letters[ORDINALS.indexOf(whichLetter)];
  const other = letters[ORDINALS.indexOf(whichOther ?? whichLetter)];
  const mi = `<mi>${letter}</mi>`;
  const mn = `<mn>${number}</mn>`;
  const math = (content) => `<math>${content}</math>`;
  const divided = (first, second) => math(`${first}<mo>÷</mo>${second}`);
  const sign = kind === 'difference' ? '−' : '+';
  const top = `${mi}<mo>${sign}</mo><mi>${other}</mi>`;
  const grouped = `<mo>(</mo>${top}<mo>)</mo>`;
  // The right answer first, then the two mistakes
  const options = {
    byNumber: [divided(mi, mn), divided(mn, mi), math(`${mn}${mi}`)],
    intoNumber: [divided(mn, mi), divided(mi, mn), math(`${mn}${mi}`)],
    sum: [divided(grouped, mn), divided(top, mn), divided(mn, grouped)],
    difference: [divided(grouped, mn), divided(top, mn), divided(mn, grouped)],
  }[kind];
  const fill = (text) => fillBlanks(text, { letter, other, number });
  return {
    mustBeRight,
    ifWrong: fill(texts.ifWrong),
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: options[0],
    options: turnOptions(options, number + caseIndex),
  };
}

/**
 * Fills a mixed-form template: an expression written without × and ÷. The
 * mistakes are the real ones: the number after the letter, or dividing
 * everything.
 * @param {MixedFormTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMixedFormTemplate(template, { letters }, caseIndex) {
  const {
    kind,
    sign,
    letter: whichLetter,
    other: whichOther,
    times,
    divisor,
    mustBeRight,
    ...texts
  } = template.cases[caseIndex];
  const letter = letters[ORDINALS.indexOf(whichLetter)];
  const other = letters[ORDINALS.indexOf(whichOther)];
  const mi = (name) => `<mi>${name}</mi>`;
  const mn = (value) => `<mn>${value}</mn>`;
  const operator = `<mo>${sign}</mo>`;
  const math = (content) => `<math>${content}</math>`;
  const fraction = (top, bottom) =>
    `<mfrac><mrow>${top}</mrow><mrow>${bottom}</mrow></mfrac>`;
  // The two parts, in the order the expression has them
  const join = (product, quotient) =>
    kind === 'timesFirst'
      ? `${product}${operator}${quotient}`
      : `${quotient}${operator}${product}`;
  const timesLetter = kind === 'timesFirst' ? letter : other;
  const dividedLetter = kind === 'timesFirst' ? other : letter;
  const product = mn(times) + mi(timesLetter);
  const quotient = fraction(mi(dividedLetter), mn(divisor));
  // The right answer first, then the two mistakes
  const options = [
    math(join(product, quotient)),
    math(fraction(join(product, mi(dividedLetter)), mn(divisor))),
    math(join(mi(timesLetter) + mn(times), quotient)),
  ];
  // With the first letter 1 and the divided one equal to the divisor, the
  // quotient is 1: the child can check the options with small numbers
  const fill = (text) =>
    fillBlanks(text, {
      letter,
      other,
      times,
      divisor,
      result: sign === '+' ? times + 1 : times - 1,
    });
  return {
    mustBeRight,
    ifWrong: fill(texts.ifWrong),
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: options[0],
    options: turnOptions(options, caseIndex + letter.charCodeAt(0)),
  };
}

/**
 * Fills a perimeter template: a regular polygon with a letter as its side.
 * The mistakes are the real ones: multiplying the sides together (y⁵), adding
 * the number of sides, or writing the number after the letter.
 * @param {PerimeterTemplate} template - The template to fill.
 * @param {{ letters: string[] }} numbers - Four different letters.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPerimeterTemplate(template, { letters }, caseIndex) {
  const {
    kind,
    sides,
    letter: whichLetter,
    drawn,
    mustBeRight,
    ...texts
  } = template.cases[caseIndex];
  const letter = letters[ORDINALS.indexOf(whichLetter)];
  const power = `${letter}<sup>${sides}</sup>`;
  // The right answer first, then the mistakes
  const options =
    kind === 'sides'
      ? [`${sides}`, `${sides - 1}`, `${sides + 1}`]
      : [`${sides}${letter}`, power, `${sides} + ${letter}`, letter + sides];
  const fill = (text) =>
    fillBlanks(text, {
      letter,
      sides,
      power,
      product: noBreak(Array(sides).fill(letter).join(' × ')),
    });
  const drawing = drawn
    ? { name: 'regular-polygon', sides, letter }
    : undefined;
  return {
    mustBeRight,
    ifWrong: fill(texts.ifWrong),
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: options[0],
    options: turnOptions(options, caseIndex + letter.charCodeAt(0)),
    illustration: drawing,
    answeredIllustration: drawing,
  };
}

/**
 * Fills a volume template: a box measured with letters. The mistakes are the
 * real ones: forgetting a measure, taking b × b as 2b, adding instead of
 * multiplying, or writing the number after the letters.
 * @param {VolumeTemplate} template - The template to fill.
 * @param {{ letters: string[], length: number, height: number }} numbers - Four
 *   different letters, the length of the box and the height of the pile.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillVolumeTemplate(template, numbers, caseIndex) {
  const { letters, length, height } = numbers;
  const {
    kind,
    letter: whichLetter,
    other: whichOther,
    drawn,
    mustBeRight,
    ...texts
  } = template.cases[caseIndex];
  const letter = letters[ORDINALS.indexOf(whichLetter)];
  const other = letters[ORDINALS.indexOf(whichOther ?? whichLetter)];
  const number = kind === 'pile' ? height : length;
  const squared = `${letter}<sup>2</sup>`;
  const sorted = [letter, other].sort().join('');
  // The right answer first, then the mistakes
  const options = {
    box: [
      `${number}${squared}`,
      `${number}${letter}`,
      `${2 * number}${letter}`,
      `${squared}${number}`,
    ],
    unit: ['cm<sup>3</sup>', 'cm<sup>2</sup>', 'cm'],
    pile: [
      `${number}${sorted}`,
      `${sorted}${number}`,
      `${letter} + ${other} + ${number}`,
      sorted,
    ],
  }[kind];
  const fill = (text) =>
    fillBlanks(text, {
      letter,
      other,
      number,
      expression: noBreak(options[0]),
    });
  const drawing = drawn
    ? { name: 'rectangular-box', length: number, letter }
    : undefined;
  return {
    mustBeRight,
    ifWrong: fill(texts.ifWrong),
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: options[0],
    options: turnOptions(options, caseIndex + letter.charCodeAt(0)),
    illustration: drawing,
    answeredIllustration: drawing,
  };
}

/**
 * Fills a seats template: how many people sit at some tables put together.
 * @param {SeatsTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Two different numbers of tables, from
 *   4 to 9.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSeatsTemplate(template, { sizes }, caseIndex) {
  const { tables: which, draw, ...texts } = template.cases[caseIndex];
  const tables = { first: sizes[0], second: sizes[1] }[which] ?? which;
  const seats = 4 * tables + 2;
  const values = {
    tables,
    seats,
    expression: noBreak(`4 × ${tables} + 2`),
  };
  const fill = (text) => fillBlanks(text, values);
  // The real mistakes: one table's 6 for each table, the ends forgotten, or
  // one table too many. With one table, 6 × 1 is right, so it is left out.
  const wrong = [...new Set([6 * tables, 4 * tables, 4 * tables + 4])]
    .filter((size) => size !== seats)
    .slice(0, 2);
  const options = [seats, ...wrong].map(String);
  const drawing = { name: 'seat-tables', tables };
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: String(seats),
    options: turnOptions(options, tables + caseIndex),
    illustration: draw ? drawing : undefined,
    answeredIllustration: drawing,
  };
}

/**
 * The pieces of an operation, the steps of its V and the answer and mistakes
 * of each step (see `veeCells`).
 * @param {OrderTemplate['cases'][number]} texts - The case.
 * @param {number[]} sizes - Five sizes from 2 to 6.
 * @returns {{ given: string, tokens: string[], steps: import('./vee.js').VeeJoin[][], answers: string[], mistakes: string[][], which?: string[] }}
 */
function orderParts({ shape, op = '+' }, sizes) {
  const [n1, n2, n3, n4, n5] = sizes;
  // A negative number goes in parentheses when it is operated again
  const written = (number) => (number < 0 ? `(${number})` : `${number}`);
  if (shape === 'times-first') {
    // With "-", the first number is big enough to stay above zero
    const [b, c] = [n2, n3];
    const a = op === '-' ? b * c + n1 : n1;
    const calc = (x, y) => (op === '-' ? x - y : x + y);
    const result = calc(a, b * c);
    return {
      given: `${a} ${op} ${b} × ${c}`,
      tokens: [`${a}`, op, `${b}`, '×', `${c}`],
      steps: [
        [{ op: 3, result: `${b * c}` }],
        [{ op: 1, result: `${result}` }],
      ],
      answers: [String(result)],
      // Left to right, and adding everything
      mistakes: [[String(calc(a, b) * c), String(a + b + c)]],
      which: [`${b} × ${c}`, `${a} ${op} ${b}`],
    };
  }
  if (shape === 'parens-end') {
    // c × (a + b): the parentheses are not at the start
    const [a, b, c] = [n1, n2, n3];
    return {
      given: `${c} × (${a} + ${b})`,
      tokens: [`${c}`, '×', '(', `${a}`, '+', `${b}`, ')'],
      steps: [
        [{ op: 4, wrap: 1, result: `${a + b}` }],
        [{ op: 1, result: `${c * (a + b)}` }],
      ],
      answers: [String(c * (a + b))],
      // The parentheses forgotten (left to right), and adding everything
      mistakes: [[String(c * a + b), String(a + b + c)]],
    };
  }
  if (shape === 'layers') {
    // u ÷ (a - b) + s × t: the parentheses are in the middle
    const [Q, b, n] = [n1, n2, n3];
    const a = b + Q;
    const u = Q * n;
    const [s, t] = [n4, n5];
    const result = n + s * t;
    return {
      given: `${u} ÷ (${a} - ${b}) + ${s} × ${t}`,
      tokens: [
        `${u}`,
        '÷',
        '(',
        `${a}`,
        '-',
        `${b}`,
        ')',
        '+',
        `${s}`,
        '×',
        `${t}`,
      ],
      steps: [
        [{ op: 4, wrap: 1, result: `${Q}` }],
        [
          { op: 1, result: `${n}` },
          { op: 5, result: `${s * t}` },
        ],
        [{ op: 1, result: `${result}` }],
      ],
      answers: [String(Q), `${n} + ${s * t}`, String(result)],
      mistakes: [
        // The sum instead of the difference, and the product
        [String(a + b), String(a * b)],
        // Left to right, and adding instead of multiplying
        [`${n + s} × ${t}`, `${n} + ${s + t}`],
        [String((n + s) * t), String(n + s + t)],
      ],
    };
  }
  // [p ÷ (-q)] + r × s - u ÷ v
  const [q, Q, r, s, v] = [n1, n2, n3, n4, n5];
  const p = q * Q;
  const u = v * Q;
  const result = -Q + r * s - Q;
  return {
    given: `[${p} ÷ (-${q})] + ${r} × ${s} - ${u} ÷ ${v}`,
    tokens: [
      '[',
      `${p}`,
      '÷',
      `(-${q})`,
      ']',
      '+',
      `${r}`,
      '×',
      `${s}`,
      '-',
      `${u}`,
      '÷',
      `${v}`,
    ],
    steps: [
      [{ op: 2, wrap: 1, result: written(-Q) }],
      [
        { op: 3, result: `${r * s}` },
        { op: 7, result: `${Q}` },
      ],
      [{ op: 1, result: written(-Q + r * s) }],
      [{ op: 1, result: `${result}` }],
    ],
    answers: [String(-Q), '', String(result)],
    // The sign lost, and the division forgotten
    mistakes: [[], [], [String(Q + r * s - Q), String(-Q + r * s - u)]],
  };
}

/**
 * Fills an order template: one step of an operation, which operation goes
 * first, or the whole result. The operation is drawn as a V (ADR 0096).
 * @param {OrderTemplate} template - The template to fill.
 * @param {{ sizes: number[] }} numbers - Five sizes from 2 to 6.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillOrderTemplate(template, { sizes }, caseIndex) {
  const texts = template.cases[caseIndex];
  const { given, tokens, steps, answers, mistakes, which } = orderParts(
    texts,
    sizes,
  );
  const last = answers.length - 1;
  const step = texts.kind === 'step' ? (texts.step ?? 0) : last;
  const isWhich = texts.kind === 'which' && which !== undefined;
  const [answer, wrong] = isWhich
    ? [which[0], which.slice(1)]
    : [answers[step], mistakes[step]];
  // Without enough real mistakes, the numbers next to the answer
  const options = [...new Set([answer, ...wrong])];
  for (let extra = 1; !isWhich && options.length < 3; extra++) {
    const near = String(Number(answer) + extra);
    if (!options.includes(near)) options.push(near);
  }
  const values = { given: noBreak(given), answer, result: answers[last] };
  const fill = (text) => fillBlanks(text, values);
  // The V: the whole thing in a worked example, only what is known in a step
  // question, and only the operation otherwise. Answered, it shows the step.
  const drawing = (shown, unknown) => ({
    name: 'vee',
    tokens,
    steps,
    shown,
    unknown,
  });
  const solved = drawing(texts.kind === 'step' ? step + 1 : steps.length);
  const open =
    texts.show === 'all'
      ? solved
      : texts.kind === 'step'
        ? drawing(step + 1, true)
        : drawing(0);
  const kept = options.map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: kept[0],
    options: turnOptions(kept, sizes[0] + caseIndex),
    illustration: open,
    answeredIllustration: isWhich ? drawing(1) : solved,
    solutionIllustration: isWhich ? drawing(1) : solved,
  };
}

/**
 * Like `keepTogether`, for an operation whose sign is inside a `<mark>`.
 * @param {string} html - Text or HTML to show.
 * @returns {string}
 */
function keepMarked(html) {
  return html.replace(
    /\) (<mark>)?([×÷])(<\/mark>)? (?=\()/g,
    ')\u00a0$1$2$3\u00a0',
  );
}

/**
 * Fills a divide-chain template: dividing by a fraction is multiplying by its
 * reciprocal, and the value is everything on top divided by the bottom, at the
 * end (ADR 0094). The sign goes apart, two at a time.
 * @param {DivideChainTemplate} template - The template to fill.
 * @param {{ x: number, k: number, top: number, bottom: number }} numbers - The first number, a multiplier k and the fraction top/bottom. The last number is top × k, so the division is exact. e.g. 3, 2 and 2/5 for 3 ÷ 2/5 × 4.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivideChainTemplate(template, numbers, caseIndex) {
  const { x, k, top, bottom } = numbers;
  const y = top * k;
  const {
    step,
    form = 'middle',
    signs = ['+', '+', '+'],
    ...texts
  } = template.cases[caseIndex];
  const [signX, signFraction, signY] = signs;
  const negative = (sign) => sign === '-';
  // A negative goes in parentheses, as in the book
  const written = (sign, text) => (negative(sign) ? `(-${text})` : text);
  const numberX = written(signX, String(x));
  const numberY = written(signY, String(y));
  const fractionOf = (up, down, sign) => written(sign, fractionHtml(up, down));
  const original = fractionOf(top, bottom, signFraction);
  const flipped = fractionOf(bottom, top, signFraction);
  // The mistake: the sign changed on the reciprocal
  const oppositeSign = negative(signFraction) ? '+' : '-';
  const opposite = fractionOf(bottom, top, oppositeSign);
  const operation = (fraction, sign) =>
    form === 'end'
      ? `${numberX} × ${numberY} ${sign} ${fraction}`
      : `${numberX} ${sign} ${fraction} × ${numberY}`;
  // What changes when turning ÷ into ×: the operation (amber) and the number,
  // which turns into its reciprocal (blue, as the sign in the notebook)
  const markedFraction = (up, down) =>
    written(
      signFraction,
      `<mark class="notebook__sign">${fractionHtml(up, down)}</mark>`,
    );
  const marked = (fraction, sign) =>
    keepMarked(operation(fraction, `<mark>${sign}</mark>`));
  const value = x * k * bottom;
  const product = x * y * bottom;
  const result = [signX, signFraction, signY].filter(negative).length % 2;
  const signedResult = result === 1 ? -value : value;
  const timesValue = k * bottom;
  const values = {
    given: noBreak(
      step === 'times'
        ? `${y} × ${fractionHtml(bottom, top)}`
        : operation(original, '÷'),
    ),
    converted: noBreak(operation(flipped, '×')),
    markedGiven: noBreak(marked(markedFraction(top, bottom), '÷')),
    markedConverted: noBreak(marked(markedFraction(bottom, top), '×')),
    product,
    value,
    result: signed(signedResult),
    y,
    top,
    bottom,
    k,
    times: y * bottom,
    timesValue,
  };
  const fill = (text) => fillBlanks(text, values);
  const [answer, options] = {
    times: [String(timesValue), [y * bottom, k * top]],
    // The answer without the span of the text: it is an option's value
    convert: [
      operation(flipped, '×'),
      [operation(original, '×'), operation(opposite, '×')],
    ],
    sign: [result === 1 ? '-' : '+', ['+', '-']],
    value: [String(value), [product, x * k * top]],
    whole: [
      signed(signedResult),
      [signed(-signedResult), signed(signedResult < 0 ? -product : product)],
    ],
  }[step];
  const unique = [...new Set([answer, ...options.map(String)])].slice(0, 3);
  // `keepTogether` here too: the screen applies it to every option
  const kept = unique.map(keepTogether);
  return {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    answer: kept[0],
    options: turnOptions(kept, x + caseIndex),
    notebook:
      step === 'value' || step === 'whole'
        ? [
            values.markedGiven,
            `= ${values.markedConverted}`,
            `= ${signed(signedResult)}`,
          ]
        : undefined,
  };
}

/** Superscript digits, to write an exponent: 2 → ², 3 → ³. */
const SUPERSCRIPTS = '⁰¹²³⁴⁵⁶⁷⁸⁹';

/**
 * Fills a power template: a product of the same number written as a power,
 * or the other way round.
 * @param {PowerTemplate} template - The template to fill.
 * @param {{ base: number, factors: 2 | 3 }} numbers - e.g. 4 and 3 for 4 × 4 × 4. The base is not 2 or 3, so swapping it with the exponent always gives another power.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPowerTemplate(template, numbers, caseIndex) {
  const texts = template.cases[caseIndex];
  const { base } = numbers;
  const factors = texts.factors ?? numbers.factors;
  const power = `${base}${SUPERSCRIPTS[factors]}`;
  const product = Array(factors).fill(base).join(' × ');
  const values = {
    base,
    factors,
    power,
    product,
    name: factors === 2 ? 'al cuadrado' : 'al cubo',
  };
  const fill = (text) => fillBlanks(text, values);
  // The mistakes: base and exponent swapped, and the result of calculating it
  const wrong = texts.expand
    ? [`${base} × ${factors}`, `${product} × ${base}`]
    : [`${factors}${SUPERSCRIPTS[base]}`, String(base ** factors)];
  const answer = texts.expand ? product : power;
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    answer,
    options: turnOptions([answer, ...wrong], base + caseIndex),
  };
}

/**
 * Fills a signed power template: a power such as (-3)³ or -3², written as a
 * product or calculated.
 * @param {SignedPowerTemplate} template - The template to fill.
 * @param {{ size: number, parens: boolean }} numbers - The number without sign, e.g. 3, and whether a negative one has parentheses. The size is not 2, so base times exponent never equals the result.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSignedPowerTemplate(template, numbers, caseIndex) {
  const texts = template.cases[caseIndex];
  const { size } = numbers;
  const { factors, negative = false } = texts;
  const parens = texts.parens ?? numbers.parens;
  const exponent = SUPERSCRIPTS[factors];
  const repeated = (factor) => Array(factors).fill(factor).join(' × ');
  // With parentheses the sign is part of the base; without, it stays outside
  const insideBase = negative && parens;
  const expanded = !negative
    ? repeated(size)
    : parens
      ? repeated(`(-${size})`)
      : `-(${repeated(size)})`;
  const magnitude = size ** factors;
  const negativeResult = negative && (!parens || factors === 3);
  const result = negativeResult ? -magnitude : magnitude;
  const power = !negative
    ? `${size}${exponent}`
    : parens
      ? `(-${size})${exponent}`
      : `-${size}${exponent}`;
  const values = { power, size, factors, expanded, result };
  const fill = (text) => fillBlanks(text, values);
  // The mistakes: the sign misplaced, and base times exponent
  const wrong =
    texts.step === 'expand'
      ? [
          !negative
            ? `${size} × ${factors}`
            : insideBase
              ? `-(${repeated(size)})`
              : repeated(`(-${size})`),
          negative ? `-${size} × ${factors}` : `${repeated(size)} × ${size}`,
        ]
      : [String(-result), String(Math.sign(result) * size * factors)];
  // `keepTogether` here too: the screen applies it, and the option tapped
  // must equal the answer
  const answer = keepTogether(
    texts.step === 'expand' ? expanded : String(result),
  );
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: fill(texts.ifRight),
    solution: fill(texts.solution),
    answer,
    options: turnOptions(
      [answer, ...wrong.map(keepTogether)],
      size + caseIndex,
    ),
  };
}

/** The boxes of the lesson, and the answer for each kind of number. */
const SET_BOXES = ['Naturales', 'Enteros', 'Racionales'];
const SET_ANSWER = {
  natural: 'Naturales',
  integer: 'Enteros',
  rational: 'Racionales',
};

/**
 * Fills a set template: the box where a number goes.
 * @param {SetTemplate} template - The template to fill.
 * @param {number} number - Size for the numbers, e.g. 15. A rational is the same with ".5", negative: -15.5.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSetTemplate(template, number, caseIndex) {
  const { kind, ifRight, solution } = template.cases[caseIndex];
  const value = {
    natural: `${number}`,
    integer: `-${number}`,
    rational: `-${number}.5`,
  }[kind];
  const box = SET_ANSWER[kind];
  return {
    prompt: fillBlanks(template.template, { value }),
    answer: box,
    options: turnOptions(
      [box, ...SET_BOXES.filter((name) => name !== box)],
      number + caseIndex,
    ),
    ifRight: fillBlanks(ifRight, { value, box }),
    solution: fillBlanks(solution, { value, box }),
    illustration: { name: 'nested-sets' },
    answeredIllustration: { name: 'nested-sets', value, kind },
  };
}

/**
 * Fills a division template. The wrong options are real mistakes: a slip in
 * the times table (one less) and subtracting instead of dividing.
 * @param {DivisionTemplate} template - The template to fill.
 * @param {{ divisor: number, quotient: number }} numbers - e.g. 3 and 4, for 12 ÷ 3.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivisionTemplate(template, numbers, caseIndex) {
  const { divisor, quotient } = numbers;
  const dividend = divisor * quotient;
  const fill = (text) =>
    text
      .replaceAll('{divisor}', String(divisor))
      .replaceAll('{quotient}', String(quotient))
      .replaceAll('{dividend}', String(dividend))
      .replaceAll(
        '{fraction}',
        `<math><mfrac><mn>${dividend}</mn><mn>${divisor}</mn></mfrac></math>`,
      );
  const { prompt, ifRight, solution } = template.cases[caseIndex];

  const options = [quotient - 1, quotient, dividend - divisor].map(String);
  return {
    prompt: fill(prompt),
    answer: String(quotient),
    options: turnOptions(options, divisor + quotient + caseIndex),
    ifRight: fill(ifRight),
    solution: fill(solution),
    solutionIllustration: {
      name: 'dot-array',
      rows: divisor,
      columns: quotient,
    },
  };
}

/**
 * Fills a simplify template: a fraction that can be made simpler, asked
 * for the number to divide by, or for the simplest fraction.
 * @param {SimplifyTemplate} template - The template to fill.
 * @param {{ smallTop: number, smallBottom: number, factor: number }} numbers -
 *   e.g. 2/5 with factor 3, which makes 6/15.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSimplifyTemplate(
  template,
  { smallTop, smallBottom, factor },
  caseIndex,
) {
  const top = smallTop * factor;
  const bottom = smallBottom * factor;
  const fill = (text) =>
    text
      .replaceAll('{factor}', String(factor))
      .replaceAll('{top}', String(top))
      .replaceAll('{bottom}', String(bottom))
      .replaceAll('{smallTop}', String(smallTop))
      .replaceAll('{smallBottom}', String(smallBottom))
      .replaceAll('{fraction}', fractionHtml(top, bottom))
      .replaceAll('{simple}', fractionHtml(smallTop, smallBottom));
  const { prompt, ifRight, solution, ask } = template.cases[caseIndex];
  const isAsk = ask === 'factor';
  // Numbers that do not divide both top and bottom are the wrong ones
  const wrong = [2, 3, 4, 5, 6, 7, 8, 9, 10, 12].filter(
    (n) => n !== factor && !(top % n === 0 && bottom % n === 0),
  );
  const answer = isAsk ? String(factor) : fractionHtml(smallTop, smallBottom);
  const options = isAsk
    ? [answer, ...wrong.slice(0, 2).map(String)]
    : [answer, fractionHtml(top, bottom), fractionHtml(smallBottom, smallTop)];
  return {
    prompt: fill(prompt),
    answer,
    options: turnOptions(options, top + caseIndex),
    ifRight: fill(ifRight),
    solution: fill(solution),
  };
}

/**
 * Fills a divide-fraction template (ADR 0121): exercise 2.10, an expression
 * divided by a fraction. The coefficient is built as top × j, so the result
 * is always a whole number.
 * @param {{ cases: any[] }} template - The template to fill.
 * @param {{ one: { k: number, a: number }, breads: number, turn: any, turnNegative: any, negative: any, review: { d: number, r: number } }} numbers -
 *   One set of numbers for each question.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillDivideFractionTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { one, breads, review } = numbers;
  // The three divisions by a fraction use the same blanks
  const set = {
    turn: numbers.turn,
    turnNegative: numbers.turnNegative,
    negative: numbers.negative,
  }[texts.numbers ?? 'turn'];
  const { top, bottom, j } = set;
  const sign = texts.numbers === 'turn' || !texts.numbers ? '+' : '-';
  const letter = { turn: 'y', turnNegative: 'x', negative: 'a' }[
    texts.numbers ?? 'turn'
  ];
  const term = `${top * j}${letter}`;
  const divisor = { operation: '÷', sign, top, bottom };
  const product = asProduct(divisor);
  const minus = sign === '-' ? '−' : '';
  // A negative goes in parentheses, as in the book
  const written = (fraction) => (sign === '-' ? `(−${fraction})` : fraction);
  const original = written(fractionHtml(top, bottom));
  const turned = written(fractionHtml(bottom, top));
  const result = `${minus}${j * bottom}${letter}`;
  const values = {
    k: one.k,
    oneTerm: `${one.k * one.a}x`,
    oneResult: `${one.a}x`,
    oneFraction: fractionHtml(1, one.k),
    breads,
    halves: breads * 2,
    half: fractionHtml(1, 2),
    term,
    division: noBreak(`${term} ÷ ${original}`),
    multiplication: noBreak(`${term} × ${turned}`),
    fraction: fractionHtml(top, bottom),
    reciprocal: fractionHtml(bottom, top),
    result,
    reviewDivision: noBreak(`−${review.d * review.r}x ÷ ${review.d}`),
    reviewResult: `−${review.r}x`,
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const question = {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    ifRight: fill(texts.ifRight),
    ifWrong: fill(texts.ifWrong),
    solution: fill(texts.solution),
    mustBeRight,
  };
  if (step === 'invert') {
    return {
      ...question,
      input: 'invert',
      invert: { term, divisor },
      answer: writeDivisor(product),
      notebook: [
        noBreak(
          `${term} <mark>÷</mark> ${written(`<mark class="notebook__sign">${fractionHtml(top, bottom)}</mark>`)}`,
        ),
        noBreak(
          `= ${term} <mark>×</mark> ${written(`<mark class="notebook__sign">${fractionHtml(bottom, top)}</mark>`)}`,
        ),
      ],
    };
  }
  // The right answer first, then the two mistakes
  const options = {
    // The same number is not its reciprocal
    same: [values.oneFraction, `${one.k}`, `−${one.k}`],
    bread: [`${breads * 2}`, `${breads}`, `${breads + 2}`],
    // Not divided by the bottom, or only divided
    product: [result, `${top * j * bottom}${letter}`, `${j}${letter}`],
    negative: [
      result,
      `${j * bottom}${letter}`,
      `−${top * j * bottom}${letter}`,
    ],
    review: [
      values.reviewResult,
      `${review.r}x`,
      `−${review.d * review.r - review.d}x`,
    ],
  }[step];
  return {
    ...question,
    answer: options[0],
    options: turnOptions(options, breads + caseIndex),
    illustration:
      step === 'bread' ? { name: 'bread-halves', count: breads } : undefined,
    answeredIllustration:
      step === 'bread' ? { name: 'bread-halves', count: breads } : undefined,
  };
}

/** The function that fills each type of template. */
/**
 * Fills one question of the review exam (ADR 0129): single choice, no hint,
 * and a mistake does not bring it back.
 * @param {{ type: 'exam', cases: Record<string, string>[] }} template
 * @param {any} numbers - From `examNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillExamTemplate(template, numbers, caseIndex) {
  const { topic, classId, name, ...texts } = template.cases[caseIndex];
  if (isProducedTopic(topic)) {
    return fillProducedExam(template.cases[caseIndex], numbers);
  }
  const { values, options, optionKinds, illustration, boardFigure } =
    examValues(topic, numbers);
  const seed = numbers.turn + caseIndex;
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  return {
    prompt: fill(texts.prompt),
    ask: fill(texts.ask),
    ifRight: fill(texts.ifRight),
    ifWrong: fill(texts.ifWrong),
    answer: options[0],
    options: turnOptions(options, seed),
    // The colour of each way turns with its option
    optionKinds: optionKinds && turnOptions(optionKinds, seed),
    illustration,
    answeredIllustration: illustration,
    solutionIllustration: illustration,
    // A board to look at (class 71 and 73 figures), when the topic has one
    boardFigure,
    isExam: true,
    // The class to go back to if this one was wrong
    review: { classId, name },
  };
}

/** The figure of each topic of the exam that the pupil answers with a number. */
const PRODUCED_FIGURES = {
  complement: ({ degrees }) => anglePair(degrees, 90),
  supplement: ({ degrees }) => anglePair(degrees, 180),
  // The angle opposite to the first one is the fourth of the six
  verticalAngle: ({ first, second }) =>
    examLines(
      [first, second],
      [
        [0, `${first}°`, 'given'],
        [3, 'x', 'asked'],
      ],
    ),
  straightAngle: ({ first, second }) =>
    examLines(
      [first, second],
      [
        [0, `${first}°`, 'given'],
        [1, `${second}°`, 'given'],
        [2, 'x', 'asked'],
      ],
    ),
};

const anglePair = (given, total) => ({
  name: 'angle-pair',
  given,
  total,
  label: `${given}°`,
});

const examLines = (angles, marks) => ({
  name: 'crossing-lines',
  slants: crossingSlants(angles),
  marks,
});

/**
 * The compass board of each construction of the exam (ADR 0172). The flags
 * are the ones the fill functions of classes 77, 79 and 80 already set.
 */
const CONSTRUCTION_BOARD = {
  // The side of a triangle (class 79)
  mediatrix: (numbers) => ({ ...numbers, triangle: true }),
  // The angle (class 77): the three letters name it on the board
  bisectAngle: ({ degrees, slant }, letters) => ({
    degrees,
    slant,
    letters,
  }),
  // The point and the line (class 80)
  distance: (numbers) => ({ ...numbers, point: true, distance: true }),
};

/** The step input of each kind of answer: a drawing, a number or the compass. */
const EXAM_INPUT = { draw: 'trace', number: 'number', construct: 'bisect' };

/**
 * A question of the exam whose answer the pupil makes: draws it on the
 * protractor or types it (ADR 0172). It has one try.
 * @param {Record<string, any>} one - The case of the template.
 * @param {any} numbers - From `examNumbers`.
 * @returns {PracticeQuestion}
 */
function fillProducedExam(one, numbers) {
  const { topic, classId, name, ifMistake = {} } = one;
  const { kind, values, drawing, construction, check } = producedQuestion(
    topic,
    numbers,
  );
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const isDrawing = kind === 'draw';
  const isConstruct = kind === 'construct';
  const letters = ['P', 'Q', 'R'];
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    ifWrong: fill(one.ifWrong),
    // What to say for each typical mistake
    ifMistake: Object.fromEntries(
      Object.entries(ifMistake).map(([key, text]) => [key, fill(text)]),
    ),
    answer: 'right',
    input: 'steps',
    isExam: true,
    review: { classId, name },
    guidedSteps: {
      oneTry: true,
      isWhole: false,
      names: {},
      // The board gives the whole construction; the other answers, a `result`
      check: isConstruct ? check : ({ result }) => check(result),
      // A construction has no figure of its own: the compass board draws it
      illustration:
        kind === 'number' ? PRODUCED_FIGURES[topic](values) : undefined,
      board: isDrawing
        ? {
            ...drawing,
            letters,
            target: drawing.degrees,
            // No row of the protractor stands out: the pupil chooses it
            noHelp: true,
          }
        : undefined,
      traceStart: drawing?.start,
      bisect: isConstruct
        ? CONSTRUCTION_BOARD[topic](construction, letters)
        : undefined,
      steps: [
        {
          step: 'exam',
          question: '',
          label: '',
          solution: '',
          ifMistake: {},
          input: EXAM_INPUT[kind],
          // A construction is not written as an equation: the board is the answer
          line: isConstruct
            ? { boxes: [], bare: true, equation: [] }
            : {
                boxes: ['result'],
                bare: true,
                equation: [
                  isDrawing ? `m∠${letters.join('')}` : 'x',
                  '=',
                  'result',
                  '°',
                ],
                said: 'x',
              },
        },
      ],
    },
  };
}

/** The letters of the segments on the grid: AB is copied, the rest are options. */
const CONGRUENT_NAMES = ['AB', 'CD', 'EF', 'GH'];

/**
 * Fills a congruent template (class 72, example 2.6): which of three segments
 * on a grid measures the same as AB. The letters are fixed; the lengths and
 * the place of the right one change.
 * @param {CongruentTemplate} template - The template to fill.
 * @param {ReturnType<import('./congruent-choice.js').congruentNumbers>} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillCongruentTemplate(template, numbers, caseIndex) {
  const { prompt, ifWrong, ifRight, solution, mustBeRight } =
    template.cases[caseIndex];
  const options = CONGRUENT_NAMES.slice(1);
  const answer = options[numbers.correct];
  const values = {
    a: 'A',
    b: 'B',
    answer,
    n: String(Math.hypot(numbers.reference.dx, numbers.reference.dy)),
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const illustration = {
    name: 'grid-segments',
    segments: placeSegments(numbers).map((ends, slot) => ({
      name: CONGRUENT_NAMES[slot],
      ...ends,
    })),
  };
  return {
    prompt: fill(prompt),
    ifWrong: fill(ifWrong),
    ifRight: fill(ifRight),
    solution: fill(solution),
    mustBeRight,
    answer,
    options,
    illustration,
    answeredIllustration: illustration,
  };
}

/**
 * Classify an angle in two steps (class 76, exercise 3, ADR 0166): its kind,
 * then its reason, the definition with its measure. `cases` has the kind of
 * each angle; `steps` has the texts of each step, and `kinds` and
 * `definitions` the words of each kind.
 * @typedef {object} AngleKindTemplate
 * @property {'angle-kind'} type
 * @property {Record<string, string>} kinds
 * @property {Record<string, string>} definitions
 * @property {Record<string, { question: string, label: string, solution: string, ifMistake: Record<string, string> }>} steps
 * @property {{ kind: 'acute' | 'right' | 'obtuse' | 'straight', steps: string[], prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-kind template: the angle is drawn to scale (no number on
 * it), and each step is a choice. The right kind, then the right reason, are
 * checked with `checkAngleChoice`.
 * @param {AngleKindTemplate} template - The template to fill.
 * @param {{ acute: number, obtuse: number }} numbers - From `angleNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleKindTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const degrees = measureOf(one.kind, numbers);
  const values = {
    degrees: `${degrees}°`,
    measure: measureWords(degrees),
    kindName: template.kinds[one.kind],
    definition: template.definitions[one.kind],
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const fillAll = (texts) =>
    Object.fromEntries(
      Object.entries(texts).map(([key, text]) => [key, fill(text)]),
    );
  // The right one first, then the others: turnOptions moves it around
  const choices = (keys, seed) =>
    turnOptions(
      keys.map((key) => ({ key, text: template.kinds[key] })),
      seed,
    );
  const kindKeys = [one.kind, ...ANGLE_KINDS.filter((k) => k !== one.kind)];
  const reasonKeys = [
    one.kind,
    ...reasonChoices(one.kind).filter((k) => k !== one.kind),
  ];
  const steps = {
    kind: {
      ...template.steps.kind,
      options: choices(kindKeys, degrees),
    },
    reason: {
      ...template.steps.reason,
      options: turnOptions(
        reasonKeys.map((key) => ({ key, text: template.definitions[key] })),
        degrees,
      ),
    },
  };
  const guided = (name) => {
    const { options, ...texts } = steps[name];
    return {
      step: name,
      question: fill(texts.question),
      label: fill(texts.label),
      solution: fill(texts.solution),
      ifMistake: fillAll(texts.ifMistake),
      input: 'choice',
      isAnswer: true,
      options: options.map(({ key, text }) => ({ key, text: fill(text) })),
    };
  };
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings new numbers, so the answer is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      illustration: {
        name: 'angle',
        letters: ['B', 'A', 'C'],
        degrees,
        slant: 0,
      },
      steps: [guided('kind'), guided('reason')],
      angleDegrees: degrees,
      isWhole: true,
    },
  };
}

/**
 * Name an angle (class 75): choose, among three names, the one with the vertex
 * in the middle. `step` has the texts of the one step; `cases` the words of
 * each screen.
 * @typedef {object} AngleNameTemplate
 * @property {'angle-name'} type
 * @property {{ question: string, label: string, solution: string, ifMistake: Record<string, string> }} step
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-name template: the figure shows the angle with its vertex
 * marked, and the pupil chooses a name. The choice is checked with
 * `checkAngleName`.
 * @param {AngleNameTemplate} template - The template to fill.
 * @param {{ vertex: string, sides: [string, string], degrees: number }} numbers
 *   - From `nameLetters`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleNameTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const { vertex, sides, degrees } = numbers;
  const names = nameChoices(vertex, sides);
  const values = { name: names[0], vertex };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const { step } = template;
  const options = turnOptions(
    names.map((name) => ({ key: name, text: `∠${name}` })),
    degrees,
  );
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings new letters, so the answer is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      illustration: {
        name: 'angle',
        letters: [sides[0], vertex, sides[1]],
        degrees,
        slant: 0,
        marked: true,
      },
      steps: [
        {
          step: 'name',
          question: fill(step.question),
          label: fill(step.label),
          solution: fill(step.solution),
          ifMistake: Object.fromEntries(
            Object.entries(step.ifMistake).map(([key, text]) => [
              key,
              fill(text),
            ]),
          ),
          input: 'choice',
          isAnswer: true,
          options,
        },
      ],
      name: { vertex, sides },
      isWhole: true,
    },
  };
}

/**
 * Measure an angle with the protractor (class 75, exercise 1.1): the board has
 * the angle and the protractor, and the pupil types the degrees. `step` has the
 * texts of the one step; `cases` the words of each screen.
 * @typedef {object} AngleMeasureTemplate
 * @property {'angle-measure'} type
 * @property {{ question: string, label: string, solution: string, boxLabel: string, equation: string[], ifMistake: Record<string, string> }} step
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-measure template: the figure is a board with the angle and a
 * protractor to place, and the number is checked with `checkMeasure`.
 * @param {AngleMeasureTemplate} template - The template to fill.
 * @param {{ degrees: number, slant: number }} numbers - From `measureNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleMeasureTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const { degrees, slant } = numbers;
  const letters = /** @type {[string, string, string]} */ (['P', 'Q', 'R']);
  const values = { name: letters.join(''), degrees: String(degrees) };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const { step } = template;
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings another angle, so the number is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      board: { degrees, slant, letters },
      steps: [
        {
          step: 'measure',
          question: fill(step.question),
          label: fill(step.label),
          solution: fill(step.solution),
          ifMistake: Object.fromEntries(
            Object.entries(step.ifMistake).map(([key, text]) => [
              key,
              fill(text),
            ]),
          ),
          input: 'number',
          isAnswer: true,
          line: {
            boxes: ['result'],
            bare: true,
            equation: step.equation.map(fill),
            said: step.boxLabel,
          },
        },
      ],
      measure: { degrees },
      names: {},
      isWhole: true,
    },
  };
}

/**
 * Draw an angle with the protractor (class 76, exercise 1.2): the board has the
 * first side and the protractor already on it, and the pupil drags the end of
 * the second side to the mark. `step` has the texts of the one step; `cases`
 * the words of each screen.
 * @typedef {object} AngleDrawTemplate
 * @property {'angle-draw'} type
 * @property {{ question: string, label: string, solution: string, equation: string[], ifMistake: Record<string, string> }} step
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-draw template: the figure is a board that asks to draw, and
 * what was traced is checked with `checkMeasure`.
 * @param {AngleDrawTemplate} template - The template to fill.
 * @param {{ degrees: number, slant: number, start: number }} numbers - From `drawNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleDrawTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const { degrees, slant, start } = numbers;
  const letters = /** @type {[string, string, string]} */ (['P', 'Q', 'R']);
  const values = { name: letters.join(''), degrees: String(degrees) };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const { step } = template;
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings another angle, so the number is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      board: { degrees, slant, letters, start, target: degrees },
      steps: [
        {
          step: 'trace',
          question: fill(step.question),
          label: fill(step.label),
          solution: fill(step.solution),
          ifMistake: Object.fromEntries(
            Object.entries(step.ifMistake).map(([key, text]) => [
              key,
              fill(text),
            ]),
          ),
          input: 'trace',
          isAnswer: true,
          line: {
            boxes: ['result'],
            bare: true,
            equation: step.equation.map(fill),
          },
        },
      ],
      measure: { degrees },
      // Where the second side starts: the check opens when it moves from there
      traceStart: start,
      names: {},
      isWhole: true,
    },
  };
}

/**
 * Bisect an angle with ruler and compass (class 77, exercise 1): the board has
 * the angle and a compass; the pupil draws the arcs and then the ray. The
 * ray is checked with `checkBisector`. How much help the board gives depends
 * on the level (`compassHelp`). `step` has the texts of the one step; `cases`
 * the words of each screen.
 * @typedef {object} AngleBisectTemplate
 * @property {'angle-bisect'} type
 * @property {{ question: string, label: string, solution: string, equation: string[], ifMistake: Record<string, string> }} step
 * @property {{ prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-bisect template: the figure is a board with the compass, and
 * what was drawn is checked with `checkBisector`.
 * @param {AngleBisectTemplate} template - The template to fill.
 * @param {{ degrees: number, slant: number }} numbers - From `bisectAngleNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleBisectTemplate(
  template,
  numbers,
  caseIndex,
  blanks = {},
) {
  const one = template.cases[caseIndex];
  const { degrees, slant } = numbers;
  const letters = /** @type {[string, string, string]} */ (['P', 'Q', 'R']);
  const values = { name: letters.join(''), ...blanks };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const { step } = template;
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings another angle, so the construction is not repeated by heart
    changesOnMistake: true,
    guidedSteps: {
      bisect: { degrees, slant, letters },
      steps: [
        {
          step: 'bisect',
          question: fill(step.question),
          label: fill(step.label),
          solution: fill(step.solution),
          ifMistake: Object.fromEntries(
            Object.entries(step.ifMistake).map(([key, text]) => [
              key,
              fill(text),
            ]),
          ),
          input: 'bisect',
          isAnswer: true,
          line: {
            boxes: [],
            bare: true,
            equation: step.equation.map(fill),
          },
        },
      ],
      names: {},
      isWhole: true,
    },
  };
}

/**
 * A perpendicular through a point of a line with ruler and compass (class 78,
 * exercise 1). It is the bisector of the straight angle at F, so the board,
 * the step and the check are those of `fillAngleBisectTemplate`.
 * @param {AngleBisectTemplate} template - The template to fill; its type is
 *   'perpendicular'.
 * @param {{ slant: number, position: number }} numbers - From `perpendicularNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPerpendicularTemplate(template, numbers, caseIndex) {
  const { slant, position } = numbers;
  const question = fillAngleBisectTemplate(
    template,
    { degrees: 180, slant },
    caseIndex,
  );
  question.guidedSteps.bisect = {
    degrees: 180,
    slant,
    position,
    line: true,
    letters: ['', 'F', ''],
  };
  return question;
}

/**
 * The perpendicular bisector of a side of a triangle (class 79, exercise 3.3,
 * ADR 0168): the same step as `fillAngleBisectTemplate`, on a triangle. The
 * blanks are {side}, {a} and {b}, the asked side and its ends.
 * @param {AngleBisectTemplate} template - The template to fill; its type is
 *   'mediatrix'.
 * @param {import('./mediatrix.js').MediatrixNumbers} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMediatrixTemplate(template, numbers, caseIndex) {
  const [a, b] = askedEnds(numbers.top).map((place) => numbers.letters[place]);
  const question = fillAngleBisectTemplate(
    template,
    { degrees: 0, slant: 0 },
    caseIndex,
    { a, b, side: `${a}${b}` },
  );
  question.guidedSteps.bisect = { ...numbers, triangle: true };
  return question;
}

/**
 * The perpendicular from a point P to the line m (class 79, exercise 3.2,
 * ADR 0169). The board, the steps and the check are those of the bisector
 * (3.3); only the figure changes: `point` tells the board to draw P and m.
 * @param {AngleBisectTemplate} template - The template to fill; its type is
 *   'perpendicular-point'.
 * @param {{ slant: number, shift: number }} numbers - From `pointLineNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPerpendicularPointTemplate(template, numbers, caseIndex) {
  const question = fillAngleBisectTemplate(
    template,
    { degrees: 0, slant: 0 },
    caseIndex,
    { p: 'P', a: 'A', b: 'B' },
  );
  question.guidedSteps.bisect = { ...numbers, point: true };
  return question;
}

/**
 * The distance from P to the line m (class 80, exercise 5): the construction
 * of `fillPerpendicularPointTemplate`; `distance` asks for one more tap, on O.
 * @param {AngleBisectTemplate} template - The template to fill; its type is
 *   'point-distance'.
 * @param {{ slant: number, shift: number, below: boolean }} numbers - From
 *   `distanceNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillPointDistanceTemplate(template, numbers, caseIndex) {
  const question = fillPerpendicularPointTemplate(template, numbers, caseIndex);
  question.guidedSteps.bisect.distance = true;
  return question;
}

/**
 * The point O at the same distance from three points (class 79, exercise 3.4,
 * ADR 0170). The board is the one of the bisector; `three` tells it to draw
 * only the points. The blanks are {a}, {b} and {c}.
 * @param {AngleBisectTemplate} template - The template to fill; its type is
 *   'circumcentre'.
 * @param {{ letters: string, angles: number[] }} numbers - From
 *   `threePointNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillCircumcentreTemplate(template, numbers, caseIndex) {
  const [a, b, c] = numbers.letters;
  const question = fillAngleBisectTemplate(
    template,
    { degrees: 0, slant: 0 },
    caseIndex,
    { a, b, c },
  );
  question.guidedSteps.bisect = { ...numbers, three: true };
  return question;
}

/**
 * Complement and supplement as a proof of three lines (class 76, exercise 4,
 * ADR 0166): the sum and its reason, the rest and its reason, the result.
 * `tasks` says what each task adds up to; `steps` has the texts of each step.
 * @typedef {object} AnglePairTemplate
 * @property {'angle-pair'} type
 * @property {Record<string, { total: number, name: string }>} tasks
 * @property {Record<string, { question: string, label: string, solution: string, boxLabel?: string, equation?: string[], options?: Record<string, string>, ifMistake: Record<string, string> }>} steps
 * @property {{ task: 'complement' | 'supplement', steps: string[], prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Fills an angle-pair template: the figure shows the two angles side by side;
 * the lines have a box for the number and the reasons are choices.
 * @param {AnglePairTemplate} template - The template to fill.
 * @param {{ complement: number, supplement: number }} numbers - From `pairNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAnglePairTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const { total, name } = template.tasks[one.task];
  const given = numbers[one.task];
  const values = { given, total, name, result: total - given };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const fillAll = (texts) =>
    Object.fromEntries(
      Object.entries(texts).map(([key, text]) => [key, fill(text)]),
    );
  const guided = (step) => {
    const texts = template.steps[step];
    const filled = {
      step,
      question: fill(texts.question),
      label: fill(texts.label),
      solution: fill(texts.solution),
      ifMistake: fillAll(texts.ifMistake),
    };
    if (texts.options) {
      // The right one is the task itself, or the first one written
      const first = one.task in texts.options ? one.task : 'subtract';
      const keys = [
        first,
        ...Object.keys(texts.options).filter((k) => k !== first),
      ];
      return {
        ...filled,
        input: 'choice',
        options: turnOptions(
          keys.map((key) => ({ key, text: fill(texts.options[key]) })),
          given / 5,
        ),
      };
    }
    return {
      ...filled,
      input: 'number',
      isAnswer: step === 'result',
      line: {
        boxes: ['result'],
        bare: true,
        equation: texts.equation.map(fill),
        said: texts.boxLabel,
      },
    };
  };
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings new numbers, so the answer is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      illustration: { name: 'angle-pair', given, total, label: `${given}°` },
      steps: one.steps.map(guided),
      pair: { task: one.task, given },
      // The tiles are texts already written; none is a named segment
      names: {},
      isWhole: true,
    },
  };
}

/**
 * Crossing lines as a proof (class 76, exercise 5, ADR 0166): one angle per
 * screen, the opposite one in two steps, the one beside it and the third of
 * three lines in three. `tasks` has the letter of the angle asked.
 * @typedef {object} AngleCrossingTemplate
 * @property {'angle-crossing'} type
 * @property {Record<string, { letter: string }>} tasks
 * @property {Record<string, { question: string, label: string, solution: string, boxLabel?: string, equation?: string[], correct?: string, options?: Record<string, string>, ifMistake: Record<string, string> }>} steps
 * @property {{ task: 'opposite' | 'beside' | 'three', steps: string[], prompt: string, ifRight: string, solution: string }[]} cases
 */

/**
 * Where the lines of each task point (degrees), as `crossingLines` takes
 * them: the first angle is always the one between the first two lines.
 * @param {number[]} given - The angles that are given, one or two.
 * @returns {number[]}
 */
function crossingSlants(given) {
  const slants = [20];
  for (const degrees of given) slants.push(slants[slants.length - 1] + degrees);
  return slants;
}

/**
 * Fills an angle-crossing template: the figure shows the crossing lines with
 * the given angles and the one asked; the numbers are boxes and the reasons
 * are choices.
 * @param {AngleCrossingTemplate} template - The template to fill.
 * @param {{ opposite: number, beside: number, three: { first: number, second: number } }} numbers - From `crossingNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillAngleCrossingTemplate(template, numbers, caseIndex) {
  const one = template.cases[caseIndex];
  const { letter } = template.tasks[one.task];
  const given =
    one.task === 'three'
      ? [numbers.three.first, numbers.three.second]
      : [numbers[one.task]];
  const result =
    one.task === 'opposite' ? given[0] : 180 - given.reduce((a, b) => a + b, 0);
  const values = {
    letter,
    given: given[0],
    // Joined with hard spaces so the sum never breaks in two lines
    givens: given.map((degrees) => `${degrees}°`).join('\u00a0+\u00a0'),
    result,
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  const fillAll = (texts) =>
    Object.fromEntries(
      Object.entries(texts).map(([key, text]) => [key, fill(text)]),
    );
  const guided = (step) => {
    const texts = template.steps[step];
    const filled = {
      step,
      question: fill(texts.question),
      label: fill(texts.label),
      solution: fill(texts.solution),
      ifMistake: fillAll(texts.ifMistake),
    };
    if (texts.options) {
      // The right reason goes first, then the list is turned
      const keys = [
        texts.correct,
        ...Object.keys(texts.options).filter((key) => key !== texts.correct),
      ];
      return {
        ...filled,
        input: 'choice',
        // The reason is part of the answer: level 3 keeps it
        isAnswer: true,
        options: turnOptions(
          keys.map((key) => ({ key, text: fill(texts.options[key]) })),
          given[0] / 5,
        ),
      };
    }
    return {
      ...filled,
      input: 'number',
      isAnswer: step === 'statement' || step === 'result',
      line: {
        boxes: ['result'],
        bare: true,
        equation: texts.equation.map(fill),
        said: fill(texts.boxLabel),
      },
    };
  };
  // The given angles are marked with their number (blue), the asked one with its letter (amber)
  const marks = [
    ...given.map((degrees, place) => [place, `${degrees}°`, 'given']),
    // The opposite angle and the third one are the third sector; the one beside, the second
    [one.task === 'beside' ? 1 : 2, letter, 'asked'],
  ];
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    // A wrong try brings new numbers, so the answer is not learned by heart
    changesOnMistake: true,
    guidedSteps: {
      illustration: {
        name: 'crossing-lines',
        slants: crossingSlants(given),
        marks,
      },
      steps: one.steps.map(guided),
      crossing: { task: one.task, given },
      // The tiles are texts already written; none is a named segment
      names: {},
      isWhole: true,
    },
  };
}

const FILLERS = {
  exam: fillExamTemplate,
  absolute: fillAbsoluteTemplate,
  add: fillAddTemplate,
  boxes: fillBoxesTemplate,
  chain: fillChainTemplate,
  solution: fillSolutionTemplate,
  'balance-play': fillBalancePlayTemplate,
  midpoint: fillMidpointTemplate,
  // Exercise 3 of class 76 (ADR 0166): the kind of an angle, then its reason
  'angle-kind': fillAngleKindTemplate,
  // Class 75: the name of an angle, with its vertex in the middle
  'angle-name': fillAngleNameTemplate,
  // Class 75, exercise 1.1: the measure of an angle, with the protractor
  'angle-measure': fillAngleMeasureTemplate,
  // Class 76, exercise 1.2: draw an angle with the protractor
  'angle-draw': fillAngleDrawTemplate,
  // Class 77, exercise 1: the bisector with ruler and compass
  'angle-bisect': fillAngleBisectTemplate,
  // Class 78, exercise 1: a perpendicular through a point of a line
  perpendicular: fillPerpendicularTemplate,
  // Class 79, exercise 3.3: the perpendicular bisector of a side
  mediatrix: fillMediatrixTemplate,
  circumcentre: fillCircumcentreTemplate,
  // Class 79, exercise 3.2 (ADR 0169): the perpendicular from a point P
  'perpendicular-point': fillPerpendicularPointTemplate,
  'point-distance': fillPointDistanceTemplate,
  // Exercise 4 of class 76 (ADR 0166): complement and supplement, three lines
  'angle-pair': fillAnglePairTemplate,
  // Exercise 5 of class 76 (ADR 0166): crossing lines, one angle per screen
  'angle-crossing': fillAngleCrossingTemplate,
  // Exercise 4 of class 72 (ADR 0154): which point, and why
  'midpoint-choice': fillMidpointChoiceTemplate,
  // Example 2.6 of class 72: which segment measures the same as AB
  congruent: fillCongruentTemplate,
  // Exercise 2.5 of class 72 (ADR 0155): lines through the midpoint
  bisectors: fillBisectorsTemplate,
  // Exercises 2.6 and 2.7 of class 73 (ADR 0156)
  collinear: fillCollinearTemplate,
  'segment-length': fillSegmentLengthTemplate,
  // Exercise 2.2 of class 71 (ADR 0151): solved in guided steps
  'segment-steps': fillSegmentStepsTemplate,
  lines: fillLinesTemplate,
  'balance-share': fillBalanceShareTemplate,
  'add-both-sides': fillAddBothSidesTemplate,
  'subtract-both-sides': fillSubtractBothSidesTemplate,
  'multiply-both-sides': fillMultiplyBothSidesTemplate,
  'divide-both-sides': fillDivideBothSidesTemplate,
  'two-steps': fillTwoStepsTemplate,
  transposition: fillTranspositionTemplate,
  'transposition-x': fillTranspositionXTemplate,
  'transposition-two': fillTranspositionTwoTemplate,
  // Exercise 1.12 (ADR 0133): same steps, other numbers
  'transposition-full': fillTranspositionTwoTemplate,
  // Exercise 1.13 (ADR 0134): parentheses first, then the steps of 1.12
  parentheses: fillParenthesesTemplate,
  // Exercise 1.14 (ADR 0136): parentheses on both sides, a negative outside
  'both-parentheses': fillBothParenthesesTemplate,
  // Exercise 1.15 (ADR 0137): the second type lets the bare x be on the right
  decimals: fillDecimalTemplate,
  'decimals-any-side': fillDecimalTemplate,
  // Exercise 1.16 (ADR 0138): hundredths; the second type mixes in 1.15
  hundredths: fillDecimalTemplate,
  'decimals-mixed': fillDecimalTemplate,
  // Exercise 1.17 (ADR 0139): the second type mixes kinds A and B
  'like-fractions': fillLikeFractionsTemplate,
  'like-fractions-mixed': fillLikeFractionsTemplate,
  // Exercise 1.18 (ADR 0140): the second type mixes every pair and sign
  // ADR 0141: the l.c.m. before the equations
  multiples: fillMultiplesTemplate,
  'unlike-fractions': fillUnlikeFractionsTemplate,
  'unlike-fractions-mixed': fillUnlikeFractionsTemplate,
  // Exercise 1.19 (ADR 0142): the fraction bar hides a parenthesis
  'two-term-fractions': fillTwoTermFractionsTemplate,
  'two-term-fractions-mixed': fillTwoTermFractionsTemplate,
  // Exercise 1.20 (ADR 0143): the l.c.m. multiplies every term
  'several-fractions': fillSeveralFractionsTemplate,
  'several-fractions-mixed': fillSeveralFractionsTemplate,
  // Exercise 2.1 (ADR 0144): from the words of a problem to its equation
  money: fillMoneyTemplate,
  // Exercise 2.2 (ADR 0145): two ways to share, one bag
  sharing: fillSharingTemplate,
  'sharing-small': fillSharingTemplate,
  // Exercise 2.3 (ADR 0146): the one who leaves later reaches the same point
  'catch-up': fillCatchUpTemplate,
  'catch-up-small': fillCatchUpTemplate,
  // Exercise 2.4 (ADR 0147): two amounts, one letter
  comparison: fillComparisonTemplate,
  'comparison-small': fillComparisonTemplate,
  convert: fillConvertTemplate,
  crossing: fillCrossingTemplate,
  flip: fillFlipTemplate,
  inverse: fillInverseTemplate,
  quotient: fillQuotientTemplate,
  reciprocal: fillReciprocalTemplate,
  power: fillPowerTemplate,
  'divide-chain': fillDivideChainTemplate,
  'divide-fraction': fillDivideFractionTemplate,
  order: fillOrderTemplate,
  group: fillGroupTemplate,
  reference: fillReferenceTemplate,
  seats: fillSeatsTemplate,
  expression: fillExpressionTemplate,
  total: fillTotalTemplate,
  age: fillAgeTemplate,
  variable: fillVariableTemplate,
  product: fillProductTemplate,
  'fraction-form': fillFractionFormTemplate,
  'division-form': fillDivisionFormTemplate,
  share: fillShareTemplate,
  'two-parts': fillTwoPartsTemplate,
  substitute: fillSubstituteTemplate,
  'mixed-form': fillMixedFormTemplate,
  perimeter: fillPerimeterTemplate,
  volume: fillVolumeTemplate,
  'signed-power': fillSignedPowerTemplate,
  'long-division': fillLongDivisionTemplate,
  'long-division-bring-down': fillLongDivisionTemplate,
  'long-division-point': fillLongDivisionTemplate,
  'long-division-decimals': fillLongDivisionTemplate,
  'fraction-decimal': fillFractionDecimalTemplate,
  arrow: fillArrowTemplate,
  jumps: fillJumpsTemplate,
  point: fillPointTemplate,
  repeat: fillRepeatTemplate,
  signs: fillSignsTemplate,
  simplify: fillSimplifyTemplate,
  undo: fillUndoTemplate,
  unparen: fillUnparenTemplate,
  subtract: fillSubtractTemplate,
  compare: fillCompareTemplate,
  division: fillDivisionTemplate,
  fraction: fillFractionTemplate,
  integer: fillIntegerTemplate,
  pick: fillPickTemplate,
  rational: fillRationalTemplate,
  set: fillSetTemplate,
  sign: fillSignTemplate,
};

/**
 * Fills a template with the function of its type.
 * @param {Template} template - The template to fill.
 * @param {any} numbers - What its type needs (`Numbers`).
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 * @throws {Error} If no function knows the type.
 */
export function fillTemplate(template, numbers, caseIndex) {
  /** @type {any} */
  const fill = FILLERS[template.type];
  if (!fill) throw new Error(`Unknown template type: ${template.type}`);
  return fill(template, numbers, caseIndex);
}

/**
 * The templates of an exercise, as a list.
 * @param {PracticeExercise} exercise
 * @returns {Template[]}
 */
function templatesOf(exercise) {
  const { practiceTemplate } = exercise;
  if (!practiceTemplate) return [];
  return Array.isArray(practiceTemplate)
    ? practiceTemplate
    : [practiceTemplate];
}

/**
 * How many practices an exercise has. Its templates say which one they belong
 * to (`part`, from 1); one without it is in the first. Each practice is done
 * alone, so each brings one new idea.
 * @param {PracticeExercise} exercise
 * @returns {number} At least 1.
 */
export function practiceParts(exercise) {
  const parts = templatesOf(exercise).map((template) => template.part ?? 1);
  return Math.max(1, ...parts);
}

/**
 * The written questions of an exercise that the app can ask.
 * @param {PracticeExercise} exercise
 * @returns {PracticeQuestion[]}
 */
function writtenQuestions(exercise) {
  const questions = (exercise.practice ?? []).filter(
    ({ options, input }) => options || input,
  );
  return /** @type {PracticeQuestion[]} */ (questions);
}

/**
 * The option picked by mistake, to show it back: the child can compare it with
 * the others. Empty if right, or if the answer was not one of the options
 * (a point on a line, a drawing).
 * @param {PracticeQuestion} question - The question answered.
 * @param {string | number} chosen - The answer given.
 * @returns {string} The option, as written on its button.
 * @example
 * wrongChoice({ answer: '+6', options: ['+6', '−6'] }, '−6'); // '−6'
 */
export function wrongChoice({ answer, options }, chosen) {
  const picked = String(chosen);
  return chosen !== answer && options?.includes(picked) ? picked : '';
}

/**
 * Says whether the app can ask something about an exercise. A warm-up alone
 * is enough: class 75 asks to name an angle before its exercise, which has no
 * practice of its own yet.
 * @param {PracticeExercise} exercise
 * @returns {boolean}
 */
export function hasPractice(exercise) {
  return (
    templatesOf(exercise).length > 0 ||
    writtenQuestions(exercise).length > 0 ||
    exercise.warmUp !== undefined
  );
}

/**
 * Asks each case of a template once. New numbers come with each case, except
 * in the steps of one problem: a template with `sameNumbers` keeps them for
 * all its cases, and a case with `sameAsBefore` keeps those of the one before.
 * @param {Template} template
 * @param {any} exercise - Where the questions come from.
 * @param {NextNumbers} nextNumbers
 * @returns {PracticeItem[]}
 */
function templateItems(template, exercise, nextNumbers) {
  const isShared = 'sameNumbers' in template && template.sameNumbers;
  let numbers;
  return template.cases.map((templateCase, caseIndex) => {
    // A step of the same problem keeps the numbers of the screen before
    const keeps =
      caseIndex > 0 && (isShared || Boolean(templateCase.sameAsBefore));
    if (!keeps) numbers = nextNumbers(template.type);
    return {
      question: fillTemplate(template, numbers, caseIndex),
      exercise,
      template,
      caseIndex,
    };
  });
}

/**
 * Builds the questions a practice starts with, exercise by exercise: its
 * warm-up, if any, and one question per case of each template or, without a
 * template, the first two written ones (a warm-up, all of them). The numbers come from outside, so
 * the function can be tested.
 * @param {PracticeExercise[]} exercises - In book order.
 * @param {NextNumbers} nextNumbers - Gives the numbers of each template question.
 * @param {number} [part] - Which practice of the exercise to ask, from 1 (see
 *   `practiceParts`). The warm-up is asked only in the first.
 * @returns {PracticeItem[]} The practice, first question first.
 */
export function startPractice(exercises, nextNumbers, part = 1) {
  const withWarmUps = exercises.flatMap((exercise) =>
    exercise.warmUp && part === 1 ? [exercise.warmUp, exercise] : [exercise],
  );
  return withWarmUps.flatMap((exercise) => {
    const templates = templatesOf(exercise);
    if (templates.length > 0) {
      return templates
        .filter((template) => (template.part ?? 1) === part)
        .flatMap((template) => templateItems(template, exercise, nextNumbers));
    }
    const written = writtenQuestions(exercise);
    return written
      .slice(0, exercise.isWarmUp ? written.length : PER_EXERCISE)
      .map((question, caseIndex) => ({ question, exercise, caseIndex }));
  });
}

/**
 * Makes the question that comes back after a mistake: the template with
 * another number, or the written question not asked yet.
 * @param {PracticeItem} item - The question answered wrong.
 * @param {NextNumbers} nextNumbers - Gives the new number.
 * @returns {PracticeQuestion}
 */
function retryQuestion(
  { exercise, template, caseIndex, question },
  nextNumbers,
) {
  if (template) {
    return fillTemplate(template, nextNumbers(template.type), caseIndex);
  }
  return writtenQuestions(exercise)[PER_EXERCISE] ?? question;
}

/**
 * The same case again after a mistake. A question with `changesOnMistake`
 * comes with new numbers; any other stays as it was.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {NextNumbers} nextNumbers
 * @returns {PracticeItem[]} A practice with the question to try now.
 */
export function tryAgain(practice, nextNumbers) {
  const [first, ...rest] = practice;
  if (!first.question.changesOnMistake) return practice;
  return [{ ...first, question: retryQuestion(first, nextNumbers) }, ...rest];
}

/**
 * «Ver otro ejemplo»: the same solved example with other numbers. It tries a
 * few times, so the child does not get the one just seen.
 * @param {PracticeItem[]} practice - The practice now, the example first.
 * @param {NextNumbers} nextNumbers - Gives the new numbers.
 * @returns {PracticeItem[]} A new practice; the one received does not change.
 */
export function anotherExample(practice, nextNumbers) {
  const [first, ...rest] = practice;
  const seen = JSON.stringify(first.question.illustration);
  let question = first.question;
  for (let tries = 0; tries < 10; tries += 1) {
    question = retryQuestion(first, nextNumbers);
    if (JSON.stringify(question.illustration) !== seen) break;
  }
  return [{ ...first, question }, ...rest];
}

/**
 * Moves the practice on after the child answers the first question.
 * Returns a new practice; the one it receives does not change.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {string | number} choice - The option the child chose, e.g. "-25", or
 *   the number of the point.
 * @param {NextNumbers} nextNumbers - Gives a number for the new question if the answer is wrong.
 * @returns {PracticeItem[]} The practice after the answer; empty when it is over.
 */
export function answerPractice(practice, choice, nextNumbers) {
  const [first, ...rest] = practice;
  // An exam asks each question once, right or wrong (ADR 0129)
  if (isRightAnswer(first.question, choice) || first.question.isExam) {
    return rest;
  }
  // It stays first until the child corrects it
  if (first.isRetry || first.question.mustBeRight) return practice;
  const question = retryQuestion(first, nextNumbers);
  return [...rest, { ...first, question, isRetry: true }];
}

/**
 * Counts the first-round questions already finished, right or wrong. A
 * retry after a mistake is not counted, so the total never grows: "2 de 2"
 * stays "de 2" even if the child has questions to review.
 * @param {PracticeItem[]} practice - The practice now, first question first.
 * @param {number} total - Questions the practice started with, one per case.
 * @returns {number} How many of them are done, from 0 to total.
 */
export function firstRoundDone(practice, total) {
  const left = practice.filter((item) => !item.isRetry).length;
  return total - left;
}

/**
 * Fills a midpoint template (class 72). The two board steps are solved by
 * dragging P; the last one is a number: the whole is twice the half.
 * @param {MidpointTemplate} template - The template to fill.
 * @param {ReturnType<import('./geometry.js').moveNumbers>} numbers - The board and `half`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMidpointTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, kinds, ...texts } = template.cases[caseIndex];
  const { a, b, start, ends, check } = numbers;
  // The whole problem is drawn on the grid, so its half is small
  const half = step === 'whole' ? numbers.drawn : numbers.half;
  const values = {
    a: ends[0],
    b: ends[1],
    half: String(half),
    whole: String(2 * half),
    // The two parts of AB in «is M the midpoint?», in squares
    left: check && String(Math.abs(check.m.x - a.x + check.m.y - a.y)),
    right: check && String(Math.abs(b.x - check.m.x + b.y - check.m.y)),
  };
  const fill = (text) => fillBlanks(text, values);
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
  };
  if (step === 'check') {
    const options = [
      'Sí',
      'No: no está sobre el segmento',
      'No: las partes no miden igual',
    ];
    const right = ['yes', 'off', 'uneven'].indexOf(check.kind);
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(kinds[check.kind].ifRight)),
      solution: /** @type {string} */ (fill(kinds[check.kind].solution)),
      stepHelp: true,
      // Three options: without a new figure, the third try is a sure guess
      changesOnMistake: true,
      answer: options[right],
      options,
      boardFigure: {
        points: [
          { name: ends[0], ...a },
          { name: ends[1], ...b },
        ],
        segment: [0, 1],
        moving: { name: 'M', ...check.m },
      },
    };
  }
  if (['data', 'relation', 'substitute', 'total', 'whole'].includes(step)) {
    const [first, last] = ends;
    // One text for each mistake, by its name
    const fillMistakes = (mistakes) =>
      Object.fromEntries(
        Object.entries(mistakes).map(([kind, text]) => [kind, fill(text)]),
      );
    // One piece for each half: a piece that moves leaves its place
    const inputs = {
      data: { step: 'halves', input: 'label', times: 2 },
      relation: { step: 'relation', input: 'tiles', moves: true },
      substitute: { step: 'substitute', input: 'number' },
      total: { step: 'total', input: 'number' },
    };
    const toStep = (one) => ({
      ...inputs[one.step],
      question: fill(one.question),
      label: fill(one.label),
      solution: fill(one.solution),
      ifMistake: fillMistakes(one.ifMistake),
    });
    // The whole problem: the drawing, then every step alone, one after another
    const isWhole = step === 'whole';
    const steps = isWhole
      ? [
          {
            step: 'draw',
            input: 'figure',
            ...texts.draw,
            ifMistake: fillMistakes(texts.draw.ifMistake),
          },
          ...template.cases.filter((one) => one.step in inputs).map(toStep),
        ]
      : [toStep(template.cases[caseIndex])];
    return {
      prompt: question.prompt,
      ifRight: question.ifRight,
      solution: question.solution,
      answer: 'right',
      input: 'steps',
      guidedSteps: {
        points: [first, 'M', last],
        names: {
          known: `${first}M`,
          unknown: `M${last}`,
          whole: first + last,
        },
        numbers: { known: half, unknown: half, whole: 2 * half },
        parts: ['known', 'unknown'],
        // Tick marks: M is the midpoint, so both halves measure the same
        isHalved: true,
        asked: 'whole',
        // After the data, a step alone starts with it on the figure
        ...(!isWhole &&
          step !== 'data' && {
            labels: { known: half, unknown: half, whole: null },
          }),
        steps,
      },
    };
  }
  // Drag P to the middle of AB
  const middle = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
  return {
    ...question,
    // «No sé», the solved step, a purple panel and a green card (ADR 0153)
    stepHelp: true,
    input: /** @type {const} */ ('board'),
    boardPlay: { goal: /** @type {const} */ ('midpoint'), a, b, start, ends },
    answer: `${middle.x},${middle.y}`,
  };
}

/**
 * Fills a bisectors template (class 72, exercise 2.5, ADR 0155). Drawing,
 * any lines through the midpoint are right; «is ℓ a bisector?» brings
 * another ℓ after a mistake, as there are only two options.
 * @param {BisectorsTemplate} template - The template to fill.
 * @param {ReturnType<import('./bisectors.js').bisectorNumbers>} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillBisectorsTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, kinds, options, ifMistake, ...texts } =
    template.cases[caseIndex];
  const { f, g, h, names, solved, check } = numbers;
  const [first, middle, last] = names;
  // The end ℓ goes through, in «is ℓ a bisector?»
  const end = isOnLine(...check.line, f) ? first : last;
  const fill = (text) =>
    fillBlanks(text, { a: first, b: middle, c: last, end });
  const points = [
    { name: first, ...f },
    { name: middle, ...g },
    { name: last, ...h },
  ];
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ifWrong: fill(texts.ifWrong),
    mustBeRight,
  };
  if (step === 'which') {
    const choices = options.map(fill);
    const isYes = check.kind === 'yes';
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(kinds[check.kind].ifRight)),
      solution: /** @type {string} */ (fill(kinds[check.kind].solution)),
      stepHelp: true,
      changesOnMistake: true,
      answer: choices[isYes ? 0 : 1],
      options: choices,
      boardFigure: { points, segment: [0, 2], crossing: check.line },
    };
  }
  const needed = step === 'three' ? 3 : 1;
  return {
    ...question,
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    ifMistake: Object.fromEntries(
      Object.entries(ifMistake).map(([kind, text]) => [kind, fill(text)]),
    ),
    // «No sé», the solved step, a purple panel and a green card (ADR 0153)
    stepHelp: true,
    input: /** @type {const} */ ('board'),
    boardPlay: {
      goal: needed === 3 ? 'bisectors' : 'bisector',
      a: f,
      b: h,
      points,
      needed,
    },
    answer: answerFromLines(solved.slice(0, needed)),
  };
}

/**
 * Fills a collinear template (class 73, ADR 0156). Every screen brings new
 * points after a mistake.
 * @param {CollinearTemplate} template - The template to fill.
 * @param {ReturnType<import('./collinear.js').collinearNumbers>} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillCollinearTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, kinds, options, ifMistake, ...texts } =
    template.cases[caseIndex];
  // `pairs` is the four points themselves; the others bring `points`
  const points = step === 'pairs' ? numbers.pairs : numbers[step].points;
  // «P, Q y R», whatever their order on the line. With two groups, the
  // names are those of the group that is in line
  const { trios, collinear } = numbers.groups;
  const names =
    step === 'groups'
      ? trios[collinear]
      : points.map(({ name }) => name).sort();
  const [first, second, third, fourth] = names;
  const fill = (text) =>
    fillBlanks(text, { a: first, b: second, c: third, d: fourth });
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ifWrong: fill(texts.ifWrong),
    mustBeRight,
    stepHelp: true,
    changesOnMistake: true,
  };
  if (step === 'two') {
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(texts.ifRight)),
      solution: /** @type {string} */ (fill(texts.solution)),
      // One line: the first option
      answer: options[0],
      options,
      boardFigure: { points, line: [0, 1] },
    };
  }
  if (step === 'groups') {
    const { line } = numbers.groups;
    const options = trios.map((trio) => joinNames(trio));
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(texts.ifRight)),
      solution: /** @type {string} */ (fill(texts.solution)),
      answer: options[collinear],
      options,
      // The ruler to look with; the line is drawn once answered
      boardFigure: { points, check: line },
    };
  }
  if (step === 'pairs') {
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(texts.ifRight)),
      solution: /** @type {string} */ (fill(texts.solution)),
      // Six pairs, one line each: the middle option
      answer: options[1],
      options,
      // Only the points: the lines are what the pupil counts
      boardFigure: { points },
    };
  }
  if (step === 'three') {
    const { kind, line } = numbers.three;
    return {
      ...question,
      ifRight: /** @type {string} */ (fill(kinds[kind].ifRight)),
      solution: /** @type {string} */ (fill(kinds[kind].solution)),
      answer: options[kind === 'yes' ? 0 : 1],
      options,
      boardFigure: { points, check: line },
    };
  }
  return {
    ...question,
    changesOnMistake: false,
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    ifMistake: Object.fromEntries(
      Object.entries(ifMistake).map(([mistake, text]) => [mistake, fill(text)]),
    ),
    input: /** @type {const} */ ('board'),
    boardPlay: { goal: /** @type {const} */ ('collinear'), points },
    answer: answerFromLines([numbers.find.line]),
  };
}

/** «P, Q y R»: three names for a sentence, with a hard space before the last. */
function joinNames([first, second, third]) {
  return `${first}, ${second} y\u00a0${third}`;
}

/** How many parts a side has, in words. */
const PART_COUNTS = { 2: 'dos', 3: 'tres' };

/**
 * Fills a midpoint-choice template (class 72, exercise 4): a segment with
 * five points and one part with no number. Every screen has the same figure;
 * the steps are solved with <guided-steps>, and «is it the midpoint?» with
 * options.
 * @param {MidpointChoiceTemplate} template - The template to fill.
 * @param {import('./midpoint-choice.js').ChoiceNumbers} numbers - From
 *   `choiceNumbers`.
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillMidpointChoiceTemplate(template, numbers, caseIndex) {
  const { letters, at, middle, hidden, checked } = numbers;
  const segments = choiceSegments(numbers);
  const { whole, half, side, other, lengths } = segments;
  const plus = '\u00a0+\u00a0';
  const checkedLeft = letters[0] + letters[checked];
  const checkedRight = letters[checked] + letters[4];
  const values = {
    whole,
    total: String(lengths[whole]),
    half: String(half),
    point: segments.point,
    side: side.name,
    other: other.name,
    hiddenPart: segments.hiddenPart,
    sideSum: side.parts.join(plus),
    sideNumbers: side.parts.map((part) => lengths[part]).join(plus),
    sideParts: `${side.parts.slice(0, -1).join(', ')} y ${side.parts.at(-1)}`,
    count: PART_COUNTS[side.parts.length],
    checked: letters[checked],
    checkedLeft,
    checkedRight,
    left: String(at[checked]),
    right: String(at[4] - at[checked]),
  };
  const fill = (text, more = {}) =>
    /** @type {string} */ (fillBlanks(text, { ...values, ...more }));
  // The same figure on every screen, to scale: the eye alone cannot decide
  const figure = {
    name: 'segment-parts',
    places: letters.map((letter, place) => [letter, at[place]]),
    hidden,
    whole: true,
  };
  // When right: the same tick mark on both halves, and their length
  const halved = { ...figure, halved: middle };
  const one = template.cases[caseIndex];
  if ('step' in one) {
    const kind = checkedKind(numbers);
    const options = one.options.map((option) => fill(option));
    return {
      prompt: fill(one.prompt),
      ifWrong: fill(one.ifWrong),
      ifRight: fill(one.kinds[kind].ifRight),
      solution: fill(one.kinds[kind].solution),
      mustBeRight: one.mustBeRight,
      stepHelp: true,
      // Without a new figure, the third try is a sure guess
      changesOnMistake: true,
      answer: options[kind === 'yes' ? 0 : 2],
      options,
      illustration: {
        ...figure,
        braces: [
          [0, checked],
          [checked, 4],
        ],
      },
      answeredIllustration: kind === 'yes' ? halved : undefined,
    };
  }
  const ends = (name) => [letters.indexOf(name[0]), letters.indexOf(name[1])];
  const steps = one.steps.map((name) =>
    choiceStep(name, template.steps[name], segments, numbers, fill),
  );
  // Step 3 alone: the side found in step 2 is already on the figure
  const isOtherAlone = one.steps.join() === 'other';
  return {
    prompt: fill(one.prompt),
    ifRight: fill(one.ifRight),
    solution: fill(one.solution),
    answer: 'right',
    input: 'steps',
    answeredIllustration: halved,
    guidedSteps: {
      points: letters,
      names: {},
      numbers: lengths,
      illustration: isOtherAlone
        ? { ...figure, braces: [ends(side.name)] }
        : figure,
      problem: numbers,
      // The screens with one step, or the two of step 2, are not saved
      isWhole: one.steps.length > 2,
      steps,
    },
  };
}

/**
 * One step of a midpoint-choice problem, ready for <guided-steps>.
 * @param {string} name - point, half, side-sum, side, other or reason.
 * @param {MidpointChoiceTemplate['steps'][string]} texts - Its texts.
 * @param {ReturnType<typeof choiceSegments>} segments
 * @param {import('./midpoint-choice.js').ChoiceNumbers} numbers
 * @param {(text: string, more?: object) => string} fill - Fills the blanks.
 * @returns {GuidedStep & object} The step.
 */
function choiceStep(name, texts, segments, numbers, fill) {
  const { whole, side, other } = segments;
  const { letters, at } = numbers;
  const step = {
    step: name,
    question: fill(texts.question),
    label: fill(texts.label),
    solution: fill(texts.solution),
    ifMistake: Object.fromEntries(
      Object.entries(texts.ifMistake).map(([kind, text]) => [kind, fill(text)]),
    ),
  };
  const box = { boxes: ['result'], bare: true };
  if (name === 'point') {
    const inner = letters.slice(1, 4);
    // Each wrong point has its own why: what it measures, or the «?» on the way
    const ifMistake = {};
    for (const letter of inner) {
      if (letter === segments.point) continue;
      const mistake = pointMistake(letter, numbers);
      const more =
        mistake.kind === 'counted'
          ? { segment: mistake.segment, length: String(mistake.length) }
          : { letter };
      ifMistake[letter] = fill(texts.ifMistake[mistake.kind], more);
    }
    return {
      ...step,
      input: 'choice',
      isAnswer: true,
      options: inner.map((letter) => ({ key: letter, text: letter })),
      ifMistake,
    };
  }
  if (name === 'half') {
    return {
      ...step,
      input: 'number',
      line: {
        ...box,
        equation: [whole, '÷', 2, '=', 'result'],
        said: fill(texts.boxLabel),
      },
    };
  }
  if (name === 'side-sum') {
    return {
      ...step,
      input: 'tiles',
      keys: [
        [side.name, ...side.parts],
        ['+', '='],
      ],
    };
  }
  if (name === 'side') {
    return {
      ...step,
      input: 'number',
      line: { ...box, equation: [side.name, '=', 'result'], says: side.name },
    };
  }
  if (name === 'other') {
    return {
      ...step,
      input: 'number',
      line: {
        boxes: ['result'],
        written: [other.name, '=', whole, '−', side.name],
        equation: [other.name, '=', 'result'],
        says: other.name,
      },
    };
  }
  // The reason: the right one is not always in the same place
  const options = Object.entries(texts.options).map(([key, text]) => ({
    key,
    text: fill(text),
  }));
  return {
    ...step,
    input: 'choice',
    isAnswer: true,
    options: turnOptions(options, at[1] + at[2]),
  };
}

/**
 * Fills a lines template (class 70). The first step is drawn on the board;
 * the others pick an option while looking at a figure.
 * @param {LinesTemplate} template - The template to fill.
 * @param {ReturnType<import('./geometry.js').lineNumbers>} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillLinesTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  const { on, off, names } = numbers;
  const [a, b, c, d] = names;
  const values = { a, b, c, d };
  const fill = (text) => fillBlanks(text, values);
  const named = (name, point) => ({ name, ...point });
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
  };
  if (step === 'draw') {
    return {
      ...question,
      input: /** @type {const} */ ('board'),
      boardPlay: {
        goal: /** @type {const} */ ('line'),
        a: on[0],
        b: on[1],
        points: [named(a, on[0]), named(b, on[1]), named(c, off)],
      },
      answer: `${on[0].x},${on[0].y},${on[1].x},${on[1].y}`,
    };
  }
  if (step === 'plane') {
    const choices = ['El plano P', 'El punto P', 'La recta P'];
    return {
      ...question,
      answer: choices[0],
      options: turnOptions(choices, on[0].x + on[0].y),
      illustration: { name: 'plane' },
    };
  }
  // Real mistakes: the line ends where its points or the board end; one
  // letter names a line; any point of the board can name it
  const choices =
    step === 'length'
      ? [
          'No se puede medir: no tiene fin',
          `Lo que hay de ${a} a ${b}`,
          'De un borde al otro de la pizarra',
        ]
      : [`recta ${c}${a}`, `recta ${a}`, `recta ${a}${d}`];
  const points = [named(a, on[0]), named(b, on[1])];
  if (step === 'name') points.push(named(c, on[2]), named(d, off));
  return {
    ...question,
    answer: choices[0],
    options: turnOptions(choices, on[0].x + on[1].y),
    boardFigure: { points, line: [0, 1] },
  };
}

/**
 * A question of class 71 about rays or distance (ADR 0158): draw ray AB,
 * name a ray, or choose the shortest of three ways from A to B.
 * @param {SegmentLengthTemplate['cases'][number]} chosenCase
 * @param {ReturnType<import('./rays.js').rayNumbers>} numbers
 * @returns {PracticeQuestion} The question.
 */
function fillRayQuestion({ step, mustBeRight, ...texts }, numbers) {
  const data = {
    ray: numbers.ray,
    'ray-name': numbers.rayName,
    shortest: numbers.shortest,
  }[step];
  const [a, b] = data.ends;
  const values = { a, b };
  if (step === 'shortest') values.n = String(numbers.shortest.paths[0].length);
  const fill = (text) => fillBlanks(text, values);
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
  };
  const points = [
    { name: a, ...data.a },
    { name: b, ...data.b },
  ];
  if (step === 'ray') {
    return {
      ...question,
      ifMistake: {
        backwards: fill(texts.ifMistake.backwards),
        other: fill(texts.ifMistake.other),
      },
      input: /** @type {const} */ ('board'),
      boardPlay: {
        goal: /** @type {const} */ ('ray'),
        a: data.a,
        b: data.b,
        points,
      },
      answer: `${data.a.x},${data.a.y},${data.b.x},${data.b.y}`,
    };
  }
  if (step === 'ray-name') {
    // Real mistakes: reading the name from the end with the arrow; a line
    const choices = [
      `rayo\u00a0${a}${b}`,
      `rayo\u00a0${b}${a}`,
      `recta\u00a0${a}${b}`,
    ];
    return {
      ...question,
      answer: choices[0],
      options: turnOptions(choices, data.a.x + data.b.y),
      boardFigure: { points, ray: [0, 1] },
    };
  }
  const choices = [
    `El segmento ${a}${b}`,
    'El camino de arriba',
    'El camino de abajo',
  ];
  // The way of each option turns with it, so its colour never depends on the order
  const seed = data.a.x + data.a.y;
  return {
    ...question,
    answer: choices[0],
    options: turnOptions(choices, seed),
    optionKinds: turnOptions(['segment', 'above', 'below'], seed),
    boardFigure: {
      points,
      paths: numbers.shortest.paths.map(
        ({ kind, points: way, length, labelAt }) => ({
          kind,
          points: way,
          label: `${length}\u00a0cm`,
          labelAt,
        }),
      ),
    },
  };
}

/**
 * Fills a guided-steps template for exercise 2.2 of class 71 (ADR 0151): the
 * middle point is on the segment from the first to the last. Each case is the
 * drawing or one step alone (ADR 0152). Segments go by
 * their role: `whole` (FH), `known` (GH) and `unknown` (FG).
 * @param {SegmentStepsTemplate} template - The template to fill.
 * @param {import('./segment-steps.js').SegmentStepsNumbers} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSegmentStepsTemplate(template, numbers, caseIndex) {
  const chosenCase = template.cases[caseIndex];
  const [first, middle, last] = numbers.points;
  const names = {
    whole: first + last,
    known: middle + last,
    unknown: first + middle,
  };
  const values = {
    ...names,
    first,
    middle,
    last,
    wholeLength: numbers.whole,
    knownLength: numbers.known,
    unknownLength: numbers.whole - numbers.known,
  };
  const fill = (text) => /** @type {string} */ (fillBlanks(text, values));
  // One text for each mistake, by its name
  const fillMistakes = (texts) =>
    Object.fromEntries(
      Object.entries(texts).map(([kind, text]) => [kind, fill(text)]),
    );
  const question = {
    prompt: fill(chosenCase.prompt),
    ifRight: fill(chosenCase.ifRight),
    solution: fill(chosenCase.solution),
    answer: 'right',
  };
  if (chosenCase.step === 'draw') {
    // Only the figure: drawn on the board, its points named with the letters
    return {
      ...question,
      mustBeRight: true,
      input: /** @type {const} */ ('board'),
      boardPlay: { goal: 'figure', letters: numbers.points },
      ifMistake: fillMistakes(chosenCase.ifMistake),
    };
  }
  // The whole problem (ADR 0152): drawing is its first step, with the same
  // mistakes as the drawing alone, and no hints
  const isWhole = chosenCase.step === 'whole';
  const draw = isWhole && {
    step: 'draw',
    input: 'figure',
    ...chosenCase.draw,
    ifMistake: template.cases.find((one) => one.step === 'draw').ifMistake,
  };
  // One step alone: the figure already has what the steps before give
  const steps = isWhole
    ? [draw, ...template.steps]
    : [template.steps.find((one) => one.step === chosenCase.step)];
  const lengths = { whole: numbers.whole, known: numbers.known };
  return {
    ...question,
    input: 'steps',
    guidedSteps: {
      points: numbers.points,
      names,
      numbers: lengths,
      labels: givenLabels(chosenCase.step, lengths),
      steps: steps.map((step) => ({
        ...step,
        question: fill(step.question),
        label: fill(step.label),
        ...(step.solution && { solution: fill(step.solution) }),
        ifMistake: fillMistakes(step.ifMistake),
      })),
    },
  };
}

/**
 * Fills a segment-length template (class 71). Some steps are drawn on the
 * board; the others pick an option while looking at a figure.
 * @param {SegmentLengthTemplate} template - The template to fill.
 * @param {ReturnType<import('./geometry.js').segmentNumbers> & ReturnType<import('./rays.js').rayNumbers>} numbers
 * @param {number} caseIndex - Position of the case in template.cases.
 * @returns {PracticeQuestion} The question.
 */
export function fillSegmentLengthTemplate(template, numbers, caseIndex) {
  const { step, mustBeRight, ...texts } = template.cases[caseIndex];
  if (step === 'ray' || step === 'ray-name' || step === 'shortest') {
    return fillRayQuestion(template.cases[caseIndex], numbers);
  }
  const data = numbers[step === 'line-up' ? 'lineUp' : step];
  const [a, b] = data.ends;
  const { length, from } = data;
  const values = {
    a,
    b,
    n: String(length),
    from: String(from),
    to: String(from + length),
  };
  const fill = (text) => fillBlanks(text, values);
  const question = {
    prompt: /** @type {string} */ (fill(texts.prompt)),
    ask: fill(texts.ask),
    hint: fill(texts.hint),
    ifWrong: fill(texts.ifWrong),
    ifOffByOne: fill(texts.ifOffByOne),
    ifRight: /** @type {string} */ (fill(texts.ifRight)),
    solution: /** @type {string} */ (fill(texts.solution)),
    mustBeRight,
  };
  if (step === 'place') {
    const { ruler } = data;
    return {
      ...question,
      input: /** @type {const} */ ('board'),
      boardPlay: {
        goal: /** @type {const} */ ('place'),
        a: data.a,
        ruler,
        points: [{ name: a, ...data.a }],
      },
      answer: `${data.a.x},${data.a.y},0`,
    };
  }
  if (step === 'guided' || step === 'line-up') {
    const { ruler } = data;
    // One right end, for the answer; `isRightAnswer` accepts the others
    const end = data.isUpright
      ? { x: data.a.x, y: data.a.y + length }
      : { x: data.a.x + length, y: data.a.y };
    return {
      ...question,
      input: /** @type {const} */ ('board'),
      boardPlay: {
        goal: /** @type {const} */ ('segment'),
        a: data.a,
        b: end,
        length,
        ruler,
        points: [{ name: a, ...data.a }],
      },
      answer: `${data.a.x},${data.a.y},${end.x},${end.y}`,
    };
  }
  const points = [
    { name: a, ...data.a },
    { name: b, ...data.b },
  ];
  if (step === 'broken') {
    // Real mistakes: reading the number under B, and counting the marks
    const choices = [length, from + length, length + 1].map(
      (squares) => `${squares}\u00a0cm`,
    );
    return {
      ...question,
      answer: choices[0],
      options: turnOptions(choices, from + length),
      boardFigure: { points, segment: [0, 1], ruler: data.ruler },
    };
  }
  const choices = [
    'No se puede medir: no tiene fin',
    `Lo que hay de ${a} a ${b}`,
    'De un borde al otro de la pizarra',
  ];
  return {
    ...question,
    answer: choices[0],
    options: turnOptions(choices, data.a.x + data.b.y),
    boardFigure: { points, line: [0, 1] },
  };
}
