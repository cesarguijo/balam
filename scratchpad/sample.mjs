import { CLASSES } from '/home/cesar/balam/public/js/lessons/grade-7/unit-1-lesson-1.js';
import { startPractice } from '/home/cesar/balam/public/progress/js/practice.js';
const rnd = (type) => {
  if (type === 'division') return { divisor: 3, quotient: 4 };
  if (type === 'compare') return { first: 5, second: 15 };
  if (type === 'fraction') return { top: 2, bottom: 5 };
  if (type === 'rational') return { top: 8, bottom: 4 };
  return 25;
};
for (const { exercises } of CLASSES) for (const ex of exercises) {
  const items = startPractice([ex], rnd);
  console.log(`--- ex ${ex.number}`);
  for (const { question: q } of items) console.log(`  ${q.prompt.replace(/<[^>]+>/g,'')} | ${q.answer.replace(/<[^>]+>/g,'')} | ${q.options.map(o=>o.replace(/<[^>]+>/g,'')).join(' / ')}`);
}
