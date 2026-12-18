// A notebook line never wraps (notebook.css), so prose written as a plain
// line runs off the screen. Words go in <span class="notebook__words">.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadClasses } from '../public/js/lessons/load-lessons.js';

// What fits at 320 px
const MAX_LETTERS = 34;
// These classes let the text wrap, or make it smaller
const MAY_BE_LONG = /notebook__(words|statement|label|long|sums)/;

/**
 * The text as it is seen, one item for each line on the screen.
 * @param {string} line - HTML of a notebook line.
 * @returns {string[]}
 */
const seen = (line) =>
  line
    .replace(/<math>.*?<\/math>/g, 'xx')
    .split(/<br\s*\/?>/)
    .map((part) => part.replace(/<[^>]+>/g, ''));

test('no notebook line runs off a small phone', async () => {
  const tooLong = [];
  for (const { id, exercises = [] } of await loadClasses([7, 8, 9])) {
    for (const { number, notebookExample } of exercises) {
      if (!Array.isArray(notebookExample)) continue;
      for (const line of notebookExample.flat(Infinity)) {
        if (typeof line !== 'string' || MAY_BE_LONG.test(line)) continue;
        for (const text of seen(line)) {
          if (text.length > MAX_LETTERS) {
            tooLong.push(`${id} ${number}: ${text}`);
          }
        }
      }
    }
  }
  assert.deepEqual(tooLong, []);
});
