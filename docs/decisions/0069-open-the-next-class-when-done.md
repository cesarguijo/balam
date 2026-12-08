# 0069. Open the next class when everything is done

- **Date:** 2026-12-07
- **Status:** accepted

## Context

A child who marked class 8 as done found class 9 closed until the calendar
reached it (ADR 0050).

## Decision

In the families' app, when no class is left to do, the next one opens as the
current task (`openNext()`). The teachers' app does not change.

## Alternatives considered

- **Keep following the calendar:** the path looks stuck to a child who is ahead.

## Consequences

A child can go ahead of the class, one class at a time, into topics not yet
taught.
