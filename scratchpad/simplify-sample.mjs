import { SIMPLIFY_FRACTION } from '/home/cesar/balam/public/js/lessons/warm-ups.js';
import { startPractice } from '/home/cesar/balam/public/progress/js/practice.js';
for (const n of [{ smallTop: 1, smallBottom: 2, factor: 2 }, { smallTop: 2, smallBottom: 5, factor: 5 }, { smallTop: 3, smallBottom: 4, factor: 3 }]) {
  for (const { question: q } of startPractice([{ warmUp: SIMPLIFY_FRACTION }], () => n)) {
    console.log(q.prompt.replace(/<[^>]+>/g, '') , '|', q.answer.replace(/<[^>]+>/g, ''), '|', q.options.map(o => o.replace(/<[^>]+>/g, '')).join(' / '));
  }
}
