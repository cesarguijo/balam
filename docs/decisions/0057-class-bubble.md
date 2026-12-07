# 0057. A bubble before opening a class

- **Date:** 2026-12-07
- **Status:** accepted

## Context

A tap on a class of the path opened it at once. The path does not show the class name, so the family did not know what it was opening.

## Decision

1. A tap opens a **bubble** with the class number and name, how it goes and **one button**: Practicar, Ver la tarea, Corregir or Repasar. A future class has no button.
2. The phone **vibrates** very shortly on the tap. The "Sonidos" switch turns it off too.

## Alternatives considered

- **Open the class at once:** one tap less, but without knowing what comes.

## Consequences

One more tap to open a class. It costs no reads: it uses the progress already on screen.
