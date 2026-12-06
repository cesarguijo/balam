# 0037. "Update" button when a new version is deployed

- **Date:** 2026-12-05
- **Status:** accepted

## Context

ADR 0036 chose no "update app" button: closing and opening the app was
enough. In practice Android keeps an installed app open in the background,
so "opening" it again only brings back the same page, with the old files.
After a `firebase deploy` the phone could stay on the old version for days,
and nobody knows they should close the app for real. This happens in both
apps: the teachers' app also shows its saved copy first (ADR 0036).

## Decision

Every `firebase deploy` writes its version name, the deploy date and time
such as `2027.02.14.1830`, in `public/version.txt` (`predeploy` in
`firebase.json`). The time keeps two deploys on the same day apart. When the app opens, it
reads the stamp of the files it is running; when it opens and every time it
comes back to the screen, it asks the server for its stamp. If they differ,
`<balam-update-banner>` shows "Hay una versión nueva de Balam" and the version
name, with an "Actualizar" button, which deletes the saved files and reloads the page.
This changes the part of ADR 0036 that said there is no button.

## Alternatives considered

- **Keep closing and opening the app (ADR 0036):** does not work when
  Android keeps the app in the background.
- **Take over at once without asking (`skipWaiting`):** the new service
  worker is only installed when `sw.js` changes, not when other files change;
  and a reload in the middle of a review could lose what was being written.
- **A version number written by hand in `sw.js`:** someone must remember to
  change it on every deploy; a forgotten change hides the update.

## Consequences

- Nothing to remember: the deploy writes the stamp. `version.txt` is not in
  git.
- One tiny request (a few bytes) each time the app opens or comes back. It
  goes to Hosting, not Firestore, so it costs no reads.
- On Live Server there is no `version.txt`, so the banner never shows.
- The banner only shows with internet, so deleting the saved files before
  reloading is safe.
- The families now see one more message, but only after a deploy, and it asks
  for one tap.
