/**
 * @file Balam Admin's photo backup screen (ADR 0038): saves every photo of
 * the device to one file, and puts them back from that file. Photos live
 * only in this device, so this file is their only copy.
 */

import { BalamButton } from '../../../components/button/button.js';
import { drawAppBar } from '../../../components/app-bar/app-bar.js';
import { icon } from '../../../js/icons.js';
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
  const appBar = drawAppBar(/* HTML */ `
    <button
      class="icon-button ripple"
      data-back
      aria-label="${t('admin.enroll.back')}"
    >
      ${icon('arrow-left')}
    </button>
    <h1>${t('admin.photos.title')}</h1>
  `);

  app.innerHTML = /* HTML */ `
    ${appBar}
    <div class="photos">
      <p class="photos__note">${t('admin.photos.note')}</p>
      <section class="photos__card">
        <h2 class="photos__heading">${t('admin.photos.photos-heading')}</h2>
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
      </section>
      <section class="photos__card">
        <h2 class="photos__heading">${t('admin.photos.notes-heading')}</h2>
        <balam-button
          data-notes-export
          text="${t('admin.photos.export')}"
        ></balam-button>
        <balam-button
          data-notes-import
          text="${t('admin.photos.import')}"
          variant="secondary"
        ></balam-button>
        <input
          type="file"
          accept="application/json,.json"
          data-notes-file
          hidden
        />
      </section>
      <p class="photos__status" role="status" data-message></p>
    </div>
  `;

  const message = requireElement(app, '[data-message]', HTMLElement);
  const fileInput = requireElement(app, '[data-file]', HTMLInputElement);

  /**
   * Writes the status message; the green box is only for what went well.
   * @param {string} key - Text key.
   * @param {boolean} [done] - `true` when the action worked.
   */
  function say(key, done = false) {
    message.textContent = t(key);
    message.classList.toggle('photos__status--done', done);
  }

  requireElement(app, '[data-back]', HTMLButtonElement).addEventListener(
    'click',
    onBack,
  );

  requireElement(app, '[data-export]', BalamButton).addEventListener(
    'click',
    () => {
      getAllPhotos()
        .then((photos) => {
          if (Object.keys(photos).length === 0) {
            say('admin.photos.none');
            return;
          }
          download(buildBackup(photos));
          say('admin.photos.exported', true);
        })
        .catch(() => {
          say('admin.photos.error.unknown');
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
            say('admin.photos.notes-none');
            return;
          }
          download(
            buildPersonalityBackup({ tags, notes }),
            'balam-personality',
          );
          say('admin.photos.notes-exported', true);
        })
        .catch(() => {
          say('admin.photos.error.unknown');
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
        say('admin.photos.notes-imported', true);
      })
      .catch((error) => {
        say(
          error instanceof Error && error.message.startsWith('not a Balam')
            ? 'admin.photos.error.read'
            : 'admin.photos.error.unknown',
        );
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
        say('admin.photos.imported', true);
      })
      .catch((error) => {
        say(
          error instanceof Error && error.message.startsWith('not a Balam')
            ? 'admin.photos.error.read'
            : 'admin.photos.error.unknown',
        );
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
