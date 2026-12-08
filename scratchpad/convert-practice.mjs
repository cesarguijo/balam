// One-off: replaces each written `practice: [...]` block of the lesson with
// practice templates (ADR 0022). Keys are the 1-based line where the block starts.
import { readFileSync, writeFileSync } from 'node:fs';

const FILE = '/home/cesar/balam/public/js/lessons/grade-7/unit-1-lesson-1.js';

const REPLACEMENTS = {
  // Ex 1: the template already exists; the written block was never asked
  61: '',
  // Ex 6: the template already exists; the written block was never asked
  413: '',
  // Ex 2: heights and depths
  137: `        practiceTemplate: [
          {
            type: 'sign',
            template: 'Expresa {n} m {phrase} el nivel del mar con un número con signo.',
            unit: 'm',
            cases: [
              {
                phrase: 'bajo',
                sign: '-',
                ifRight: '¡Correcto! Bajo el nivel del mar va con signo negativo.',
                solution: '{n} m bajo el nivel del mar se escribe <b>-{n} m</b>.',
              },
              {
                phrase: 'sobre',
                sign: '+',
                ifRight: '¡Correcto! Sobre el nivel del mar va con signo positivo.',
                solution: '{n} m sobre el nivel del mar se escribe <b>+{n} m</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un submarino está en {value}. ¿Está sobre o bajo el nivel del mar?',
            unit: 'm',
            cases: [
              {
                sign: '-',
                answer: 'Bajo el nivel del mar',
                other: 'Sobre el nivel del mar',
                ifRight: '¡Correcto! El signo negativo indica bajo el nivel del mar.',
                solution: 'El signo de {value} es negativo, así que el submarino está <b>bajo el nivel del mar</b>.',
              },
            ],
          },
        ],`,
  // Ex 3: east and west
  207: `        practiceTemplate: [
          {
            type: 'sign',
            template: 'Un punto está {n} km {phrase} de O. Expresa su posición.',
            unit: 'km',
            cases: [
              {
                phrase: 'al Oeste',
                sign: '-',
                ifRight: '¡Correcto! Hacia el Oeste va con signo negativo.',
                solution: '{n} km al Oeste de O se escribe <b>-{n} km</b>.',
              },
              {
                phrase: 'al Este',
                sign: '+',
                ifRight: '¡Correcto! Hacia el Este va con signo positivo.',
                solution: '{n} km al Este de O se escribe <b>+{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un punto está en {value}. ¿Hacia dónde está de O?',
            unit: 'km',
            cases: [
              {
                sign: '-',
                answer: 'Al Oeste',
                other: 'Al Este',
                ifRight: '¡Correcto! El signo negativo indica el Oeste.',
                solution: 'El signo de {value} es negativo, así que el punto está <b>al Oeste</b> de O.',
              },
            ],
          },
        ],`,
  // Ex 4: north and south
  273: `        practiceTemplate: [
          {
            type: 'sign',
            template: 'Un punto está {n} km {phrase} de O. Expresa su posición.',
            unit: 'km',
            cases: [
              {
                phrase: 'al Sur',
                sign: '-',
                ifRight: '¡Correcto! Hacia el Sur va con signo negativo.',
                solution: '{n} km al Sur de O se escribe <b>-{n} km</b>.',
              },
              {
                phrase: 'al Norte',
                sign: '+',
                ifRight: '¡Correcto! Hacia el Norte va con signo positivo.',
                solution: '{n} km al Norte de O se escribe <b>+{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Un punto está en {value}. ¿Hacia dónde está de O?',
            unit: 'km',
            cases: [
              {
                sign: '-',
                answer: 'Al Sur',
                other: 'Al Norte',
                ifRight: '¡Correcto! El signo negativo indica el Sur.',
                solution: 'El signo de {value} es negativo, así que el punto está <b>al Sur</b> de O.',
              },
            ],
          },
        ],`,
  // Ex 5: movement, with north positive
  337: `        practiceTemplate: [
          {
            type: 'sign',
            template: 'Si el Norte es positivo, ¿cómo se expresa moverse {n} km hacia el {phrase}?',
            unit: 'km',
            cases: [
              {
                phrase: 'Sur',
                sign: '-',
                ifRight: '¡Correcto! Moverse hacia el Sur va con signo negativo.',
                solution: 'Si el Norte es positivo, el Sur es negativo. Moverse {n} km hacia el Sur se escribe <b>-{n} km</b>.',
              },
            ],
          },
          {
            type: 'pick',
            template: 'Si el Norte es positivo, ¿hacia dónde va un carro que se mueve {value}?',
            unit: 'km',
            cases: [
              {
                sign: '+',
                answer: 'Hacia el Norte',
                other: 'Hacia el Sur',
                ifRight: '¡Correcto! El signo positivo indica el Norte.',
                solution: 'El signo de {value} es positivo, así que el carro va <b>hacia el Norte</b>.',
              },
              {
                sign: '-',
                answer: 'Hacia el Sur',
                other: 'Hacia el Norte',
                ifRight: '¡Correcto! El signo negativo indica el Sur.',
                solution: 'El signo de {value} es negativo, así que el carro va <b>hacia el Sur</b>.',
              },
            ],
          },
        ],`,
  // Ex 7: less or more than zero
  475: `        practiceTemplate: {
          type: 'sign',
          template: 'Expresa el número {n} {phrase} cero.',
          cases: [
            {
              phrase: 'menor que',
              sign: '-',
              ifRight: '¡Correcto! Menor que cero va con signo negativo.',
              solution: 'Menor que cero es negativo. El número {n} menor que cero se escribe <b>-{n}</b>.',
            },
            {
              phrase: 'mayor que',
              sign: '+',
              ifRight: '¡Correcto! Mayor que cero va con signo positivo.',
              solution: 'Mayor que cero es positivo. El número {n} mayor que cero se escribe <b>+{n}</b>.',
            },
          ],
        },`,
  // Ex 8: integers
  517: `        practiceTemplate: {
          type: 'integer',
          template: '¿Cuál de estos números {ask}?',
          cases: [
            { ask: 'es entero', sign: '-', kind: 'integer' },
            { ask: 'es entero', sign: '+', kind: 'integer' },
            { ask: 'NO es entero', sign: '-', kind: 'decimal' },
          ],
        },`,
  // Ex 9: rational numbers
  569: `        practiceTemplate: [
          {
            type: 'rational',
            template: '¿Qué es {fraction}?',
            cases: [{}, {}],
          },
          {
            type: 'pick',
            template: '¿{value} es un número racional?',
            cases: [
              {
                sign: '-',
                answer: 'Sí',
                other: 'No',
                ifRight: '¡Correcto! Todo entero es racional.',
                solution: '{value} se puede escribir como fracción con 1 abajo. <b>Sí</b> es racional.',
              },
            ],
          },
        ],`,
  // Ex 10: decimals as fractions
  614: `        practiceTemplate: {
          type: 'fraction',
          template: 'Escribe {decimal} como fracción.',
          cases: [{ sign: '+' }, { sign: '-' }, { sign: '+' }],
        },`,
  // Ex 11: boxes of numbers
  673: `        practiceTemplate: {
          type: 'set',
          template: '¿En qué caja va {value}?',
          cases: [
            {
              kind: 'natural',
              ifRight: '¡Correcto! {value} sirve para contar, así que va en {box}.',
              solution: '{value} sirve para contar: va en <b>{box}</b>.',
            },
            {
              kind: 'integer',
              ifRight: '¡Correcto! Los negativos sin decimales van en {box}.',
              solution: '{value} es negativo y no tiene decimales: va en <b>{box}</b>.',
            },
            {
              kind: 'rational',
              ifRight: '¡Correcto! Los números con decimales van en {box}.',
              solution: '{value} tiene decimales: va en <b>{box}</b>.',
            },
          ],
        },`,
  // Ex 14: comparing integers
  910: `        practiceTemplate: {
          type: 'compare',
          template: '{left} ___ {right}',
          cases: [
            { left: { sign: '-' }, right: { sign: '+' } },
            { left: { sign: '-' }, right: { sign: '+' } },
            { left: { sign: '-' }, right: { sign: '-' } },
          ],
        },`,
  // Ex 15: absolute value
  982: `        practiceTemplate: {
          type: 'absolute',
          template: 'Encuentra |{value}|.',
          cases: [{ sign: '-' }, { sign: '+' }, { sign: '-' }],
        },`,
  // Ex 16: comparing, with absolute values
  1046: `        practiceTemplate: {
          type: 'compare',
          template: '{left} ___ {right}',
          cases: [
            { left: { sign: '-' }, right: { sign: '-' } },
            { left: { sign: '-', abs: true }, right: { sign: '-', abs: true } },
            { left: { sign: '+' }, right: { sign: '+' } },
          ],
        },`,
};

const lines = readFileSync(FILE, 'utf8').split('\n');
const out = [];
let i = 0;
let replaced = 0;
while (i < lines.length) {
  const lineNo = i + 1;
  if (lineNo in REPLACEMENTS) {
    if (!lines[i].startsWith('        practice: [') && !lines[i].startsWith('        practice: [')) {
      // Only written blocks start with "practice: [" at this indent
    }
    // Skip the block until the line that closes it (8 spaces + "],")
    let end = i;
    if (lines[i].trimEnd().endsWith('[')) {
      while (lines[end] !== '        ],') end++;
    } else {
      throw new Error(`Line ${lineNo} is not a practice block: ${lines[i]}`);
    }
    if (REPLACEMENTS[lineNo] !== '') out.push(REPLACEMENTS[lineNo]);
    i = end + 1;
    replaced++;
    continue;
  }
  out.push(lines[i]);
  i++;
}
writeFileSync(FILE, out.join('\n'));
console.log(`Replaced ${replaced} of ${Object.keys(REPLACEMENTS).length} blocks`);
