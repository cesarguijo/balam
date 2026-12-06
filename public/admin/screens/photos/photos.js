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
import {
  getAllNotes,
  getAllTags,
  savePersonality,
} from '../../../js/personality-store.js';
import {
  buildBackup as buildPersonalityBackup,
  onlyMissing,
  readBackup as readPersonalityBackup,
} from '../../js/personality-backup.js';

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
      <balam-button
        data-notes-export
        text="${t('admin.photos.notes-export')}"
      ></balam-button>
      <balam-button
        data-notes-import
        text="${t('admin.photos.notes-import')}"
        variant="secondary"
      ></balam-button>
      <input
        type="file"
        accept="application/json,.json"
        data-notes-file
        hidden
      />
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

  const notesFile = requireElement(app, '[data-notes-file]', HTMLInputElement);

  requireElement(app, '[data-notes-export]', BalamButton).addEventListener(
    'click',
    () => {
      Promise.all([getAllTags(), getAllNotes()])
        .then(([tags, notes]) => {
          if (tags.length === 0 && notes.length === 0) {
            message.textContent = t('admin.photos.notes-none');
            return;
          }
          download(
            buildPersonalityBackup({ tags, notes }),
            'balam-personality',
          );
          message.textContent = t('admin.photos.notes-exported');
        })
        .catch(() => {
          message.textContent = t('admin.photos.error.unknown');
        });
    },
  );

  requireElement(app, '[data-notes-import]', BalamButton).addEventListener(
    'click',
    () => notesFile.click(),
  );

  // Adds what the phone lacks; it never deletes or replaces
  notesFile.addEventListener('change', () => {
    const file = notesFile.files?.[0];
    notesFile.value = '';
    if (!file) return;
    file
      .text()
      .then(async (text) => {
        const incoming = readPersonalityBackup(text);
        const [tags, notes] = await Promise.all([getAllTags(), getAllNotes()]);
        await savePersonality({
          tags: onlyMissing(tags, incoming.tags),
          notes: onlyMissing(notes, incoming.notes),
        });
        message.textContent = t('admin.photos.notes-imported');
      })
      .catch((error) => {
        message.textContent =
          error instanceof Error && error.message.startsWith('not a Balam')
            ? t('admin.photos.error.read')
            : t('admin.photos.error.unknown');
      });
  });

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
 * @param {string} [name] - Start of the file name.
 */
function download(text, name = 'balam-photos') {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(
    new Blob([text], { type: 'application/json' }),
  );
  link.download = `${name}-${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  URL.revokeObjectURL(link.href);
}
