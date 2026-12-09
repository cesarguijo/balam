/**
 * @file Notebook component: how a calculation is written in the notebook.
 * Style-only (no Custom Element).
 */

/**
 * @param {string} title - E.g. "Así se escribe en el cuaderno".
 * @param {string[]} lines - One line of the notebook each.
 * @returns {string} HTML.
 */
export function notebook(title, lines) {
  return /* HTML */ `
    <figure class="notebook">
      <figcaption class="notebook__title">${title}</figcaption>
      ${lines.map((line) => `<p class="notebook__line">${line}</p>`).join('')}
    </figure>
  `;
}
