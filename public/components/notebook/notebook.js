/**
 * @file Notebook component: how a calculation is written in the notebook.
 * Style-only (no Custom Element).
 */

/**
 * @param {string} title - E.g. "Así se escribe en el cuaderno".
 * @param {(string | string[])[]} lines - One line of the notebook each. A list
 *   of lines is one case, drawn inside its own box.
 * @returns {string} HTML.
 */
export function notebook(title, lines) {
  const draw = (line) =>
    Array.isArray(line)
      ? `<div class="notebook__case">${line.map(draw).join('')}</div>`
      : `<p class="notebook__line">${line}</p>`;
  return /* HTML */ `
    <figure class="notebook">
      <figcaption class="notebook__title">${title}</figcaption>
      ${lines.map(draw).join('')}
    </figure>
  `;
}
