# 0056. Marimba sounds made by the browser

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Sound makes an answer feel alive, but the app is for simple phones with little internet, and distractions hurt learning (Mayer).

## Decision

1. **Four sounds only:** right answer, not yet, exercise done and task done. "Not yet" is one calm, lower note.
2. **The browser makes them** with Web Audio (`public/js/sound.js`), imitating a marimba. There are no files.
3. **A "Sonidos" switch** in the account screen, on by default and saved on the phone.
4. Sound never says something the screen does not say too.

## Alternatives considered

- **MP3 files:** richer sound, but more to download and licenses to check.

## Consequences

It works offline and costs almost nothing. The sounds are simple. Browsers allow sound only after a tap, so the app prepares it on each tap.
