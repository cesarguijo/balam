/**
 * @file Blocks slide to their new place instead of jumping (ADR 0117). After
 * the drawing changes, each block is found again by its term and its order in
 * that term; it starts where it was and slides to where it is now. A pile
 * that fills a hole drops into it. A mirror does not move anything: it fades
 * in with its reflection already in it (ADR 0118).
 */

/** How long one move lasts, in milliseconds. */
const duration = 1200;

/**
 * @param {Element} box - Where the drawing is.
 * @returns {Map<string, HTMLElement>} Each block by term and order, e.g. "2-0".
 */
function blocksOf(box) {
  const counts = new Map();
  const found = new Map();
  box.querySelectorAll('.piles__block[data-term]').forEach((block) => {
    if (!(block instanceof HTMLElement)) return;
    const term = block.dataset.term;
    const order = counts.get(term) ?? 0;
    counts.set(term, order + 1);
    found.set(`${term}-${order}`, block);
  });
  return found;
}

/**
 * A pile falls into the hole under it and then both show as flat ground.
 * @param {HTMLElement} block - A block that has just been filled.
 * @param {number} delay - Wait for it to arrive first, in milliseconds.
 */
function drop(block, delay) {
  block.classList.remove('piles__block--filled');
  const fill = () => block.classList.add('piles__block--filled');
  const hole = block.parentElement?.lastElementChild;
  if (!block.classList.contains('piles__block--pile') || !hole) {
    setTimeout(fill, delay + duration);
    return;
  }
  const fall =
    hole.getBoundingClientRect().top - block.getBoundingClientRect().top;
  block
    .animate(
      [
        { transform: 'none' },
        { transform: `translateY(${fall}px)`, opacity: 0 },
      ],
      { duration, delay, easing: 'ease-in' },
    )
    .finished.then(fill);
}

/**
 * Reflecting is not moving: the mirror fades in slowly, with its reflection
 * already in it.
 * @param {HTMLElement} mirror - The mirror that has just been put.
 */
function reflect(mirror) {
  mirror.animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: duration * 1.5,
    easing: 'ease-in',
  });
}

/**
 * Draws the new drawing, and the blocks move from the old one to it.
 * @param {Element} box - Where the drawing is.
 * @param {string} html - The new drawing.
 */
export function redraw(box, html) {
  const hadMirror = box.querySelector('.piles__mirror') !== null;
  const before = new Map(
    [...blocksOf(box)].map(([key, block]) => [
      key,
      {
        place: block.getBoundingClientRect(),
        isFilled: block.classList.contains('piles__block--filled'),
      },
    ]),
  );
  box.innerHTML = html;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const mirror = box.querySelector('.piles__mirror');
  if (mirror instanceof HTMLElement && !hadMirror) {
    reflect(mirror);
    return;
  }
  for (const [key, block] of blocksOf(box)) {
    const old = before.get(key);
    if (!old) continue;
    const now = block.getBoundingClientRect();
    const left = old.place.left - now.left;
    const top = old.place.top - now.top;
    const hasMoved = Math.abs(left) > 1 || Math.abs(top) > 1;
    if (hasMoved) {
      block.animate(
        [
          { transform: `translate(${left}px, ${top}px)` },
          { transform: 'none' },
        ],
        { duration, easing: 'ease-in-out' },
      );
    }
    if (!old.isFilled && block.classList.contains('piles__block--filled')) {
      drop(block, hasMoved ? duration : 0);
    }
  }
}
