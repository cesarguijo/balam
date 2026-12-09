/**
 * @file Notebook component: how a calculation is written in the notebook.
 * Style-only (no Custom Element).
 */

/**
 * A table as it is drawn in the notebook (e.g. "Complete la tabla").
 * @param {string} title - E.g. "Así se escribe en el cuaderno".
 * @param {{ headers: string[], rows: string[][] }} table - The titles of the
 *   columns and the rows under them.
 * @returns {string} HTML.
 * @example
 * notebookTable('Así se escribe', {
 *   headers: ['Nº de mesas', 'PO', 'Respuesta'],
 *   rows: [['1', '4 × 1 + 2', '6 personas']],
 * });
 */
export function notebookTable(title, { headers, rows }) {
  const cells = (tag, list) =>
    list
      .map((cell) => `<${tag} class="notebook__cell">${cell}</${tag}>`)
      .join('');
  return /* HTML */ `
    <figure class="notebook">
      <figcaption class="notebook__title">${title}</figcaption>
      <table class="notebook__table">
        <thead>
          <tr>
            ${cells('th', headers)}
          </tr>
        </thead>
        <tbody>
          ${rows.map((row) => `<tr>${cells('td', row)}</tr>`).join('')}
        </tbody>
      </table>
    </figure>
  `;
}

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
