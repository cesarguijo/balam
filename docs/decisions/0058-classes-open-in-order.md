# 0058. Classes open in order

- **Date:** 2026-12-07
- **Status:** accepted; changes point 1 of 0050

## Context

Every class the group had reached opened from the path (ADR 0050), so a child could start class 4 without finishing class 3.

## Decision

On the path, the classes **after the one to do now are locked**, with the same lock as the future ones. Done classes still open to review.

## Alternatives considered

- **Open every class the group reached:** a child who is behind can follow today's topic, but skips what it builds on.

## Consequences

A child who is behind must catch up in order.
