/**
 * @file Playground screen for the notice day component: its samples and
 * the code to copy.
 */

import { drawCode } from '../js/catalog.js';
import { drawNoticeDay } from '../../components/notice-day/notice-day.js';

/**
 * Code to copy for each sample, written exactly as it goes in a screen's
 * template. `\${` keeps `${t('…')}` as text instead of running it here.
 */
const code = {
  noticeDay: `import { drawNoticeDay } from '../../../components/notice-day/notice-day.js';
import { dayLabel } from '../js/dates.js';

<!-- One block per day: the label and that day's notices -->
\${drawNoticeDay(dayLabel(notices[0].createdAt, new Date()), notices)}`,
};

/**
 * Shows the notice day samples inside the catalog.
 * @param {HTMLElement} app - Container where the screen is drawn.
 */
export function showNoticeDay(app) {
  app.innerHTML = /* HTML */ `
    <section class="playground__section">
      <h2 class="text-title">Notice day</h2>
      <div class="playground__sample">
        <h3>A day with an edited notice and a normal one</h3>
        ${drawNoticeDay('Hoy', [
          {
            id: 'sample-1',
            text: 'Suspensión de clases\nMañana no hay clases por junta de consejo.',
            createdAt: new Date(2026, 10, 26, 13, 20),
            updatedAt: new Date(2026, 10, 26, 15, 12),
            groupIds: ['7-1'],
          },
          {
            id: 'sample-2',
            text: 'Tarea de matemáticas\nPágina 45, para el viernes.',
            createdAt: new Date(2026, 10, 26, 15, 10),
            updatedAt: null,
            groupIds: ['7-1'],
          },
        ])}
      </div>
      ${drawCode(code.noticeDay)}
    </section>
  `;
}
