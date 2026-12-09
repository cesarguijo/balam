# 0090. Long division with the divisor on the left, as the CNB asks

- **Date:** 2026-12-09
- **Status:** accepted

## Context

ADR 0089 planned two layouts of long division and a question, before the
first practice, asking the family which one they know: the divisor on the
left with the quotient on top, or the divisor on the right with the quotient
below it.

The Currículo Nacional Básico (CNB) asks schools to teach the divisor on the
left. The class follows the CNB, so the child writes it that way in the
notebook, whatever layout the parent learned.

## Decision

Balam draws long division in one layout only: the divisor on the left, the
quotient on top, and the line on the left of and above the dividend. There is
no question to choose the layout and nothing is saved on the phone.

The rest of ADR 0089 stays: exercise 3.8 still gets its practices in order
(long division → keep dividing → 3.8).

## Alternatives considered

- **Keep both layouts and let the family choose (ADR 0089):** the parent
  would feel at home, but the child would practice a layout the class does
  not use, and the app would have one more screen and one more saved choice.

## Consequences

- Less code: one drawing, no layout screen, no `localStorage` key.
- A parent who learned the other layout sees a new one. The first practice
  (long division with whole numbers) shows it step by step, so the layout is
  learned there.
