# 0016. The push title names the group, not the school or the teacher

- **Date:** 2026-11-29
- **Status:** accepted

## Context

An urgent notice arrives as a push (ADR 0015). Its title was only the first
line of the notice, so a family with children in different groups could not
tell whom it was for. WhatsApp shows the sender; we cannot do the same,
because for privacy Balam never shows the school's name or logo, nor the
teacher's name. Android cuts the title at about 30 characters.

## Decision

The title starts with the group: "Séptimo 1 · Horario de salida". Both
sections of one grade show only the grade ("Séptimo"), a notice for every
group shows "Tercer ciclo", and any other mix shows no label, so the topic
is never cut. The Cloud Function sends the group ids; the service worker
builds the title with `pushTitle` (`public/js/push-title.js`) and the text
catalog. To import them, the service worker is now registered as a module.

## Alternatives considered

- **The child's name:** clearer, but every phone would need its own message,
  or the service worker its own copy of the children. More code for little gain.
- **Build the title in the Cloud Function:** it cannot import the text
  catalog from `public/`, so the group names would live outside `t()`.
- **Name every group ("Séptimo 1 y Octavo 2"):** too long; it hides the topic.

## Consequences

The label relies on two rules of today's school: grades 7 to 9 only, and two
sections per grade at most. Revisit it when the admin creates a `groups`
collection, a grade gets a third section, or a whole-school channel appears.
