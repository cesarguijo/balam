# 0062. The practice can read its questions aloud

- **Date:** 2026-12-07
- **Status:** accepted

## Context

Some students and family members read slowly. Hearing the question may help
them start. Balam runs on simple phones with little internet.

## Decision

A speaker button reads the question with the browser's voice (Web Speech API),
after its short encouragement. Nothing is read until it is tapped. The
"Sonidos" switch hides the button.

## Alternatives considered

- **Recorded audio:** warmer, but it costs data and cannot read questions with
  random numbers.
- **A cloud voice service:** better voices, but it costs money and needs
  internet.
- **Reading each new question by itself:** can annoy or distract those who do
  not need it.

## Consequences

The voice differs between phones, and some phones need internet or have no
Spanish voice; the screen says everything anyway. New math symbols must be
added to `spokenText`. Reading text that is also on screen can distract good
readers: watch how students use it.
