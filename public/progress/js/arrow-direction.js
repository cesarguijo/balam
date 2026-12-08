// Where the arrow to the current class points on the path.

/**
 * Says on which side of the screen the current class was left.
 * @param {{ top: number, bottom: number }} node - Where the class is, e.g.
 *   `{ top: 20, bottom: 100 }`.
 * @param {{ top: number, bottom: number }} view - What the family sees.
 * @returns {'up' | 'down' | null} `null` while the class can be seen.
 */
export function arrowDirection(node, view) {
  if (node.bottom <= view.top) return 'up';
  if (node.top >= view.bottom) return 'down';
  return null;
}
