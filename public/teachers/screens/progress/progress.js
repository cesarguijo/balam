/**
 * @file Teacher's progress section: the classes each student finished, to
 * review them (ADR 0018). For now it is a test version, to check that the
 * login reaches it.
 */

/**
 * Draws the progress section inside the teacher layout.
 * @param {HTMLElement} container - The layout's `<main>`, where the section is drawn.
 */
export function showProgress(container) {
  container.innerHTML = /* HTML */ ` <h2>Testing show progress</h2> `;
}
