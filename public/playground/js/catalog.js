/**
 * @file Playground frame: the field to pick a component and the place
 * where the open component is drawn, like `showTeacher` does for the
 * teachers' screens. Also the helper that shows the code to copy.
 */

/**
 * One component screen of the playground.
 * @typedef {object} CatalogScreen
 * @property {string} route - Its route, e.g. `#/loader`.
 * @property {string} title - Its name in the nav, e.g. `Loader`.
 * @property {(app: HTMLElement) => void} show - Draws its samples.
 */

/**
 * Draws the catalog frame and the chosen component inside it. On top, a
 * field with autocomplete picks the component to show.
 * @param {HTMLElement} app - Container where the catalog is drawn.
 * @param {CatalogScreen[]} screens - Every component, for the nav.
 * @param {CatalogScreen} current - The component to show.
 */
export function showCatalog(app, screens, current) {
  document.title = `${current.title} - Balam catalog`;

  const options = screens
    .map((screen) => /* HTML */ `<option value="${screen.title}"></option>`)
    .join('');

  app.innerHTML = /* HTML */ `
    <div class="playground-layout">
      <nav class="playground__nav" aria-label="Components">
        <label class="playground__search">
          <span class="playground__search-label">Component</span>
          <input
            class="playground__search-input"
            list="playground-components"
            value="${current.title}"
            autocomplete="off"
            data-catalog-search
          />
        </label>
        <datalist id="playground-components">${options}</datalist>
      </nav>
      <div class="playground" data-catalog-screen></div>
    </div>
  `;

  setUpSearch(app, screens, current);

  const screen = app.querySelector('[data-catalog-screen]');
  if (!(screen instanceof HTMLElement)) {
    throw new Error('[data-catalog-screen] not found in the catalog');
  }
  current.show(screen);
  window.scrollTo(0, 0);
}

/**
 * Wires the component field. The browser suggests names while typing (the
 * `<datalist>`); as soon as the text is exactly a component, it opens.
 * Enter opens the first component whose name contains the text.
 * @param {HTMLElement} app - Container where the catalog was drawn.
 * @param {CatalogScreen[]} screens - Every component, to search in.
 * @param {CatalogScreen} current - The open component, to restore its name.
 * @throws {Error} If the field is missing from the frame.
 */
function setUpSearch(app, screens, current) {
  const search = app.querySelector('[data-catalog-search]');
  if (!(search instanceof HTMLInputElement)) {
    throw new Error('[data-catalog-search] not found in the catalog');
  }

  /**
   * Opens the component that matches the typed text, if any.
   * @param {boolean} exact - `true` only opens an exact name; `false` also
   *   opens the first name that contains the text.
   */
  const openMatch = (exact) => {
    const text = search.value.trim().toLowerCase();
    const match =
      screens.find((screen) => screen.title.toLowerCase() === text) ??
      (exact
        ? undefined
        : screens.find((screen) => screen.title.toLowerCase().includes(text)));
    if (match && match !== current) location.hash = match.route;
  };

  // Selected on focus, so typing replaces the current name at once
  search.addEventListener('focus', () => search.select());
  search.addEventListener('input', () => openMatch(true));
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') openMatch(false);
  });
  // Leaving the field without picking puts the open component back
  search.addEventListener('blur', () => {
    search.value = current.title;
  });
}

/**
 * Draws a code example below a sample. Escapes it so the browser shows the
 * tags as text instead of drawing them.
 * @param {string} text - The code, as written in `code`.
 * @returns {string} HTML of the code block.
 */
export function drawCode(text) {
  const escaped = text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
  return /* HTML */ `<pre
    class="playground__code"
  ><code>${escaped}</code></pre>`;
}
