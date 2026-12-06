/**
 * @file Balam Admin's photo backup screen (ADR 0038): saves every photo of
 * the device to one file, and puts them back from that file. Photos live
 * only in this device, so this file is their only copy.
 */

import { BalamButton } from '../../../components/button/button.js';
import { t } from '../../../js/i18n/es.js';
import { requireElement } from '../../../js/utils.js';
import { buildBackup, readBackup } from '../../js/photos.js';
import { getAllPhotos, savePhotos } from '../../js/photos-store.js';

/**
 * Shows the backup screen.
 * @param {HTMLElement} app - Container where the screen is drawn.
 * @param {() => void} onBack - Runs when the admin goes back to the home.
 */
export function showPhotosBackup(app, onBack) {
  app.innerHTML = /* HTML */ `
    <div class="add-child">
      <h1 class="text-title">${t('admin.photos.title')}</h1>
      <p class="add-child__message">${t('admin.photos.note')}</p>
      <balam-button
        data-export
        text="${t('admin.photos.export')}"
      ></balam-button>
      <balam-button
        data-import
        text="${t('admin.photos.import')}"
        variant="secondary"
      ></balam-button>
      <input type="file" accept="application/json,.json" data-file hidden />
      <p class="add-child__message" role="status" data-message></p>
      <balam-button
        data-back
        text="${t('admin.enroll.back')}"
        variant="tertiary"
      ></balam-button>
    </div>
  `;

  const message = requireElement(app, '[data-message]', HTMLElement);
  const fileInput = requireElement(app, '[data-file]', HTMLInputElement);
  requireElement(app, '[data-back]', BalamButton).addEventListener(
    'click',
    onBack,
  );

  requireElement(app, '[data-export]', BalamButton).addEventListener(
    'click',
    () => {
      getAllPhotos()
        .then((photos) => {
          if (Object.keys(photos).length === 0) {
            message.textContent = t('admin.photos.none');
            return;
          }
          download(buildBackup(photos));
          message.textContent = t('admin.photos.exported');
        })
        .catch(() => {
          message.textContent = t('admin.photos.error.unknown');
        });
    },
  );

  requireElement(app, '[data-import]', BalamButton).addEventListener(
    'click',
    () => fileInput.click(),
  );

  fileInput.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    fileInput.value = '';
    if (!file) return;
    file
      .text()
      .then((text) => savePhotos(readBackup(text)))
      .then(() => {
        message.textContent = t('admin.photos.imported');
      })
      .catch((error) => {
        message.textContent =
          error instanceof Error && error.message.startsWith('not a Balam')
            ? t('admin.photos.error.read')
            : t('admin.photos.error.unknown');
      });
  });
}

/**
 * Makes the browser download a text as a backup file named with today's date.
 * @param {string} text
 */
function download(text) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([text], { type: 'application/json' }),
  );
  link.download = `balam-photos-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}
