# 0061. Flat buttons

- **Date:** 2026-12-07
- **Status:** accepted

## Context

The button had a carved-stone style (chamfers, facets and a lip) that did not match the new, plainer screens.

## Decision

Buttons are **flat with round corners**: primary is deep blue, secondary pale blue with a border, tertiary only text, destructive pink. The X that closes a screen is a white circle. The colors change in the `action.*` tokens.

## Alternatives considered

- **Keep the carved stone:** more character, but more CSS and a different language from the rest.

## Consequences

Less CSS. The facet, strip, lip and chamfer tokens are no longer used and can be removed in Figma.
