import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  anglePairFigure,
  angleFigure,
  crossingLines,
  crossingSectors,
  getHandAngle,
  getSignedMinutes,
  illustration,
  columnPanel,
  distribution,
  goesInSteps,
} from '../public/components/illustration/illustration.js';

describe('getHandAngle', () => {
  test('now points to the 12', () => {
    assert.equal(getHandAngle(0), 0);
  });

  test('each minute after now turns 6 degrees clockwise', () => {
    assert.equal(getHandAngle(15), 90);
  });

  test('minutes before now turn back from the 12', () => {
    // 20 minutes before is where 40 minutes after would be
    assert.equal(getHandAngle(-20), 240);
  });

  test('a full hour comes back to the 12', () => {
    assert.equal(getHandAngle(60), 0);
  });
});

describe('getSignedMinutes', () => {
  test('after now has a plus sign', () => {
    assert.equal(getSignedMinutes(15), '+15');
  });

  test('before now has a minus sign', () => {
    assert.equal(getSignedMinutes(-20), '-20');
  });

  test('now has no sign', () => {
    assert.equal(getSignedMinutes(0), '0');
  });
});

describe('nested sets', () => {
  /** The HTML of one box, without the boxes inside it. */
  const boxOf = (html, kind) =>
    html.split(`nested-sets__box--${kind}`)[1].split('nested-sets__box--')[0];

  test('draws the three boxes, one inside the other, with no number', () => {
    const html = illustration('nested-sets');
    assert.ok(html.indexOf('--rational') < html.indexOf('--integer'));
    assert.ok(html.indexOf('--integer') < html.indexOf('--natural'));
    assert.ok(!html.includes('nested-sets__number'));
  });

  test('writes the number in its box only', () => {
    const html = illustration({
      name: 'nested-sets',
      value: '-15',
      kind: 'integer',
    });
    assert.match(boxOf(html, 'integer'), /nested-sets__number">-15</);
    assert.equal(html.split('nested-sets__number').length, 2);
  });
});

describe('number line with points', () => {
  const line = { name: 'number-line-points', from: -3, to: 3, step: 0.5 };

  test('draws one mark per step', () => {
    const html = illustration(line);
    assert.equal(html.split('v12').length - 1, 7); // whole numbers
    assert.equal(html.split('v8').length - 1, 6); // halves
  });

  test('draws each point with its kind', () => {
    const html = illustration({
      ...line,
      points: [
        { at: 1.5, kind: 'chosen' },
        { at: -1.5, kind: 'right' },
      ],
    });
    assert.ok(html.includes('illustration__point--chosen'));
    assert.ok(html.includes('illustration__point--right'));
  });
});

describe('illustration number-line-mirror', () => {
  const line = { name: 'number-line-mirror', from: -5, to: 5, at: 3 };
  const before = { ...line, placed: false };

  test('before the mirror there is only the side of the arrow', () => {
    const html = illustration(before);
    assert.equal(html.split('illustration__line-arrow').length - 1, 1);
    assert.ok(html.includes('>+5</text>'));
    assert.ok(html.includes('>0</text>'));
    assert.ok(!html.includes('>-5</text>'));
    assert.ok(!html.includes('illustration__mirror'));
    assert.ok(!html.includes('illustration__line-reflection'));
  });

  test('before the mirror, an arrow on the negative side keeps its side', () => {
    const html = illustration({ ...before, at: -4 });
    assert.ok(html.includes('>-5</text>'));
    assert.ok(!html.includes('>+5</text>'));
  });

  test('the mirror covers the other side and shows the line in it', () => {
    const html = illustration(line);
    assert.ok(html.includes('illustration__mirror-glass'));
    assert.ok(html.includes('illustration__mirror-label'));
    assert.ok(html.includes('illustration__line-mirrored'));
    // The glass goes from the left end (4) to 0, at 6 steps of 26
    assert.ok(html.includes('x="4"'));
    assert.ok(html.includes('width="152"'));
  });

  test('the mirror reflects the arrow too: always, as a real one', () => {
    const html = illustration(line);
    assert.ok(html.includes('illustration__line-reflection'));
    // -3 on a line from -5 to 5 sits at 3 steps of 26, plus the margin
    assert.ok(html.includes('M78 30'));
  });

  test('with the mirror, every whole number is written', () => {
    const html = illustration(line);
    for (const label of ['-5', '-1', '0', '+1', '+5']) {
      assert.ok(html.includes(`>${label}</text>`), label);
    }
  });

  test('the shine goes over the reflection, as on glass', () => {
    const html = illustration(line);
    assert.ok(
      html.indexOf('illustration__mirror-shine') >
        html.indexOf('illustration__line-reflection'),
    );
  });
});

describe('illustration long-division', () => {
  test('reads the division and its remainder aloud', () => {
    const html = illustration({
      name: 'long-division',
      dividend: 17,
      divisor: 5,
    });
    assert.match(html, /aria-label="17 ÷ 5 = 3, residuo 2"/);
  });

  test('with decimals, reads the whole quotient and no remainder', () => {
    const html = illustration({
      name: 'long-division',
      dividend: 7,
      divisor: 4,
      decimals: true,
    });
    assert.match(html, /aria-label="7 ÷ 4 = 1.75"/);
  });

  test('draws the decimal point on the digit before it', () => {
    const html = illustration({
      name: 'long-division',
      dividend: 7,
      divisor: 4,
      decimals: true,
    });
    assert.equal(html.match(/long-division__cell--point/g)?.length, 2);
  });
});

describe('segment with several points (class 72, exercise 4)', () => {
  const places = [
    ['B', 0],
    ['C', 1],
    ['D', 6],
    ['E', 7],
    ['F', 12],
  ];
  const draw = (data) =>
    illustration({ name: 'segment-parts', places, ...data });
  const count = (svg, text) => svg.split(text).length - 1;

  test('each part has a brace with its length over it', () => {
    const svg = draw({});
    assert.equal(count(svg, 'illustration__brace'), 4);
    assert.match(svg, /aria-label="BC = 1, CD = 5, DE = 1, EF = 5"/);
  });

  test('the part with no number has «?»', () => {
    const svg = draw({ hidden: 1 });
    assert.match(svg, />\?</);
    assert.match(svg, /CD = \?/);
    // Only EF shows its 5: CD has «?»
    assert.equal(count(svg, '>5<'), 1);
  });

  test('the whole has a brace under it, with its length', () => {
    const svg = draw({ hidden: 1, whole: true });
    assert.equal(count(svg, 'illustration__brace'), 5);
    assert.match(svg, /BF = 12"/);
  });

  test('other segments under it: a side, or the two halves', () => {
    const svg = draw({ braces: [[2, 4]] });
    assert.match(svg, /DF = 6/);
  });

  test('the midpoint: the same tick mark on both halves and their number', () => {
    const svg = draw({ halved: 2 });
    assert.equal(count(svg, 'illustration__tick'), 2);
    assert.match(svg, /BD = 6, DF = 6/);
  });
});

describe('grid-segments', () => {
  const segments = [
    { name: 'AB', from: { x: 0, y: 0 }, to: { x: 4, y: 0 } },
    { name: 'CD', from: { x: 9, y: 0 }, to: { x: 9, y: 4 } },
    { name: 'EF', from: { x: 0, y: 8 }, to: { x: 3, y: 12 } },
    { name: 'GH', from: { x: 9, y: 8 }, to: { x: 14, y: 8 } },
  ];
  const svg = illustration({ name: 'grid-segments', segments });

  test('draws one line per segment, with its letters', () => {
    assert.equal((svg.match(/class="illustration__segment"/g) ?? []).length, 4);
    for (const { name } of segments) assert.ok(svg.includes(`>${name}<`));
  });

  test('the grid has a line at every square, 17 across and 15 up', () => {
    assert.equal((svg.match(/class="illustration__grid"/g) ?? []).length, 32);
  });

  test('says in words which segments are drawn, for the screen reader', () => {
    assert.ok(
      svg.includes('aria-label="Cuadrícula con los segmentos AB, CD, EF, GH"'),
    );
  });
});

/** The `<text>` of a figure: its content and where it is drawn. */
const textsOf = (html) =>
  [...html.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)"[^>]*>([^<]*)</g)].map(
    ([, x, y, content]) => ({ x: Number(x), y: Number(y), content }),
  );

describe('angle figure', () => {
  test('writes the three letters and no number', () => {
    const html = angleFigure({ letters: ['P', 'Q', 'R'], degrees: 40 });
    assert.deepEqual(
      textsOf(html).map(({ content }) => content),
      ['P', 'Q', 'R'],
    );
    assert.ok(!html.includes('°'));
  });

  test('the label goes inside the angle, and the aria-label keeps quiet', () => {
    const html = angleFigure({
      letters: ['P', 'Q', 'R'],
      degrees: 40,
      label: '40°',
    });
    assert.ok(textsOf(html).some(({ content }) => content === '40°'));
    assert.match(html, /aria-label="Ángulo PQR"/);
  });

  test('without letters, only the label is written and it names the angle', () => {
    const html = angleFigure({ degrees: 30, label: 'x' });
    assert.deepEqual(
      textsOf(html).map(({ content }) => content),
      ['x'],
    );
    assert.match(html, /aria-label="Ángulo x"/);
  });

  test('with `marked`, a dot shows the vertex; without it there is none', () => {
    const plain = angleFigure({ letters: ['P', 'Q', 'R'], degrees: 40 });
    const marked = angleFigure({
      letters: ['P', 'Q', 'R'],
      degrees: 40,
      marked: true,
    });
    assert.doesNotMatch(plain, /illustration__vertex/);
    assert.match(marked, /<circle class="illustration__vertex"/);
  });

  test('an arc marks the angle; the right angle gets a square corner', () => {
    const arc = angleFigure({ letters: ['P', 'Q', 'R'], degrees: 40 });
    const square = angleFigure({ letters: ['P', 'Q', 'R'], degrees: 90 });
    assert.match(arc, /illustration__arc" d="M[^"]* A/);
    assert.doesNotMatch(square, /illustration__arc" d="M[^"]* A/);
    assert.match(square, /illustration__square/);
  });

  test('letters never touch each other or leave the drawing', () => {
    for (let degrees = 5; degrees <= 180; degrees += 5) {
      for (const slant of [0, (180 - degrees) / 2, 180 - degrees]) {
        const texts = textsOf(
          angleFigure({ letters: ['P', 'Q', 'R'], degrees, slant }),
        );
        for (const [i, a] of texts.entries()) {
          assert.ok(
            a.x >= 8 && a.x <= 232 && a.y >= 8 && a.y <= 112,
            `${degrees}/${slant} out`,
          );
          for (const b of texts.slice(i + 1)) {
            const distance = Math.hypot(a.x - b.x, a.y - b.y);
            assert.ok(distance >= 20, `${degrees}/${slant}: ${distance}`);
          }
        }
      }
    }
  });

  test('is drawn by its name', () => {
    assert.match(
      illustration({ name: 'angle', letters: ['P', 'Q', 'R'], degrees: 40 }),
      /illustration--angle/,
    );
  });
});

describe('crossing lines', () => {
  test('sectors: two lines make two pairs of equal angles', () => {
    assert.deepEqual(crossingSectors([20, 100]), [80, 100, 80, 100]);
  });

  test('sectors: three lines make six, in any order of the slants', () => {
    assert.deepEqual(crossingSectors([130, 10, 70]), [60, 60, 60, 60, 60, 60]);
    assert.deepEqual(crossingSectors([0, 30, 100]), [30, 70, 80, 30, 70, 80]);
  });

  test('sectors: repeated or out-of-range slants are an error', () => {
    assert.throws(() => crossingSectors([20, 20]), RangeError);
    assert.throws(() => crossingSectors([20, 180]), RangeError);
    assert.throws(() => crossingSectors([-5, 90]), RangeError);
    assert.throws(() => crossingSectors([20]), RangeError);
  });

  test('draws one path per line and a label only where marked', () => {
    const html = crossingLines({
      slants: [20, 100],
      marks: [
        [0, '80°'],
        [2, 'x'],
      ],
    });
    assert.equal(html.match(/illustration__line/g).length, 2);
    assert.equal(html.match(/illustration__arc/g).length, 2);
    assert.deepEqual(
      textsOf(html).map(({ content }) => content),
      ['80°', 'x'],
    );
  });

  test('labels stay inside the drawing, inside their own angle', () => {
    for (const slants of [
      [20, 100],
      [0, 60, 120],
      [10, 90, 130],
    ]) {
      const sizes = crossingSectors(slants);
      const marks = sizes.map((_, sector) => [sector, 'x']);
      const texts = textsOf(crossingLines({ slants, marks }));
      for (const { x, y } of texts) {
        assert.ok(
          x >= 8 && x <= 152 && y >= 8 && y <= 112,
          `${slants}: ${x},${y}`,
        );
      }
    }
  });

  test('a mark with a tone fills its angle: given is one color, asked another', () => {
    const html = crossingLines({
      slants: [20, 100],
      marks: [
        [0, '80°', 'given'],
        [2, 'x', 'asked'],
        [1, 'y'],
      ],
    });
    assert.equal(html.match(/illustration__wedge--given/g).length, 1);
    assert.equal(html.match(/illustration__wedge--asked/g).length, 1);
    assert.equal(html.match(/illustration__wedge /g).length, 2);
  });

  test('a number with a tone sits in a pill of its color; a letter does not', () => {
    const html = crossingLines({
      slants: [20, 100],
      marks: [
        [0, '80°', 'given'],
        [2, 'x', 'asked'],
      ],
    });
    assert.equal(html.match(/illustration__pill--given/g).length, 1);
    assert.doesNotMatch(html, /illustration__pill--asked/);
  });

  test('a faint circle sits at the centre, and a toned angle has a bigger arc of its color', () => {
    const html = crossingLines({
      slants: [20, 100],
      marks: [
        [0, '80°', 'given'],
        [1, 'y'],
      ],
    });
    assert.equal(html.match(/illustration__centre/g).length, 1);
    assert.equal(html.match(/illustration__arc--given/g).length, 1);
    // The plain mark keeps the small arc; the toned one is wider than the circle
    const radius = (text) => Number(/A(\d+) /.exec(text)[1]);
    const arcs = html.match(/<path class="illustration__arc[^>]*>/g);
    assert.ok(radius(arcs[0]) > radius(arcs[1]));
  });

  test('with only a given and an asked angle there is no gray circle', () => {
    const html = crossingLines({
      slants: [20, 100],
      marks: [
        [0, '80°', 'given'],
        [1, 'y', 'asked'],
      ],
    });
    assert.doesNotMatch(html, /illustration__centre/);
  });

  test('a mark for a sector that does not exist is an error', () => {
    assert.throws(
      () => crossingLines({ slants: [20, 100], marks: [[4, 'x']] }),
      RangeError,
    );
  });

  test('is drawn by its name', () => {
    assert.match(
      illustration({ name: 'crossing-lines', slants: [20, 100] }),
      /illustration--angle/,
    );
  });
});

describe('angle pair figure', () => {
  test('the given angle carries its number and x is the other one', () => {
    const html = anglePairFigure({ given: 35, total: 90, label: '35°' });
    const words = textsOf(html).map(({ content }) => content);
    assert.deepEqual(words.sort(), ['35°', 'x']);
  });

  test('two angles that make a square corner show it; two that make a line do not', () => {
    const complement = anglePairFigure({ given: 35, total: 90, label: '35°' });
    const supplement = anglePairFigure({ given: 35, total: 180, label: '35°' });
    assert.match(complement, /illustration__square/);
    assert.doesNotMatch(supplement, /illustration__square/);
  });

  test('each angle has its arc, drawn to scale and sharing a side', () => {
    const html = anglePairFigure({ given: 35, total: 180, label: '35°' });
    assert.equal(html.match(/illustration__arc/g).length, 2);
  });

  test('a small angle puts its number outside, so it does not sit on the sides', () => {
    const html = anglePairFigure({ given: 5, total: 90, label: '5°' });
    const five = textsOf(html).find(({ content }) => content === '5°');
    // Beyond the arc of 24 and the label ring of 44 from the vertex
    assert.ok(Math.hypot(five.x - 120, five.y - 95) > 60);
  });

  test('works with the illustration name angle-pair', () => {
    const html = illustration({
      name: 'angle-pair',
      given: 35,
      total: 90,
      label: '35°',
    });
    assert.match(html, /illustration--angle/);
  });
});

test('line-point: the line m of the book with the point F on it', () => {
  const svg = illustration({ name: 'line-point', line: 'm', point: 'F' });
  assert.match(svg, /<circle class="illustration__vertex"/);
  assert.match(svg, />F<\/text>/);
  assert.match(svg, />m<\/text>/);
  assert.match(svg, /aria-label="Recta m con el punto F"/);
});

test('line-point outside: the point P is above the line m, not on it', () => {
  const data = { name: 'line-point', line: 'm', point: 'P', outside: true };
  const svg = illustration(data);
  const height = Number(svg.match(/<circle[^>]*cy="(\d+)"/)[1]);
  const line = Number(svg.match(/d="M\d+ (\d+)/)[1]);
  assert.ok(height < line - 30);
  assert.match(svg, /fuera de él|fuera de ella/);
});

describe('term-boxes as a card', () => {
  const html = illustration({
    name: 'term-boxes',
    card: true,
    boxes: ['−7'],
    captions: ['grado ?'],
  });

  test('the caption goes inside its box, with no steps', () => {
    assert.match(html, /<span>−7<\/span><span class="term-boxes__caption">/);
    assert.doesNotMatch(html, /term-boxes--steps/);
  });
});

describe('term-boxes in steps', () => {
  const html = illustration({
    name: 'term-boxes',
    boxes: ['5<i>m</i>²', '+6<i>m</i>'],
    captions: ['grado 2', 'grado 1'],
    steps: [
      { mark: 0, notes: ['first'] },
      { mark: 1, notes: ['second'] },
      { mark: 0, notes: ['biggest', 'no adding'] },
    ],
  });

  test('only the first box is marked and captioned at the start', () => {
    assert.equal(html.match(/term-boxes__box--marked/g).length, 1);
    assert.match(html, /term-boxes__caption">grado 2/);
    assert.match(html, /term-boxes__caption[^"]*--hidden">grado 1/);
  });

  test('each caption goes inside its box', () => {
    assert.match(
      html,
      /<span>5<i>m<\/i>²<\/span><span class="term-boxes__caption">grado 2/,
    );
  });

  test('only the first note shows', () => {
    assert.equal(html.match(/term-boxes__step"/g).length, 3);
    assert.equal(html.match(/term-boxes__step" [^>]*hidden/g).length, 2);
  });
});

describe('term-boxes that change in a step', () => {
  const html = illustration({
    name: 'term-boxes',
    boxes: ['8<i>m</i>', '+2<i>m</i>'],
    after: ['', '−2<i>m</i>'],
    captions: ['igual', 'era +2<i>m</i>'],
    steps: [
      { mark: [0], notes: ['same'] },
      { mark: [1], notes: ['changes'] },
    ],
  });

  test('the new sign waits hidden', () => {
    assert.match(html, /term-boxes__after" hidden>−2/);
    assert.equal(html.match(/term-boxes__before/g).length, 1);
  });
});

describe('column-sum in steps', () => {
  const step = (mark) => ({ name: mark, title: mark, mark, notes: [mark] });
  const html = illustration({
    name: 'column-sum',
    rows: [
      ['9<i>m</i>', '+ 6'],
      ['4<i>m</i>', '− 2'],
    ],
    result: ['13<i>m</i>', '+ 4'],
    headers: ['m', 'n'],
    steps: ['row0', 'row1', 'col0', 'col1'].map(step),
  });

  test('only the first row is written and marked at the start', () => {
    assert.equal(html.match(/term-boxes__like/g).length, 2);
    assert.match(html, /data-from="0"[^>]*><span>9<i>m/);
    assert.match(html, /--hidden" data-from="1"[^>]*><span>4<i>m/);
  });
});

describe('columnPanel', () => {
  const html = columnPanel({
    headers: ['x', 'y'],
    rows: [
      ['8x', '− 3y'],
      ['−2x', '+ 2y'],
    ],
    results: ['6x', '?'],
    active: 0,
  });

  test('only the column in turn is marked', () => {
    assert.equal(html.match(/term-boxes__like/g).length, 3);
  });
});

test('distribution shows one card a step, each with its rows so far', () => {
  const example = {
    factor: '3',
    note: '',
    result: '9x + 12y',
    terms: [
      { term: '3<i>x</i>', times: '3 × 3x', product: '9x' },
      { term: '4<i>y</i>', times: '3 × 4y', product: '12y' },
    ],
  };
  const html = distribution(example);
  const cards = html.split('distribution__step"').slice(1);
  const [first, , last] = cards;
  // Only the first card shows at the start
  assert.equal(cards.length, 3);
  assert.equal(cards.filter((card) => /^\s*hidden/.test(card)).length, 2);
  assert.ok(!first.includes('3 × 4y'));
  assert.ok(!first.includes('9x + 12y'));
  assert.ok(last.includes('9x + 12y'));
  const fraction = distribution({ ...example, factor: undefined, bottom: '4' });
  assert.ok(fraction.includes('distribution__bar'));
  assert.ok(!html.includes('<i>'));
});

test('a distribution goes one step at a time', () => {
  assert.equal(goesInSteps({ name: 'distribution' }), true);
  assert.equal(goesInSteps({ name: 'term-boxes' }), false);
  assert.equal(goesInSteps({ name: 'term-boxes', steps: [] }), true);
});
