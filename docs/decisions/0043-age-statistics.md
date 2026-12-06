# 0043. Age statistics

- **Date:** 2026-12-06
- **Status:** accepted

## Context

The homeroom teacher must report how many girls and boys of each age there are in the group. The birth date and the sex are already in `students/{id}` (ADR 0038, ADR 0041), but nothing counts them.

## Decision

- **A screen in Balam Admin** ("Edades del grupo") shows one table with four columns: grade, age, girls (**N**) and boys (**V**, *varones*), the initials the school forms use. One row per grade and age, youngest first, and a total row.
- **The age is counted on today's date**, in whole years, like on an ID: the birthday counts on its own day.
- **The grade is the part of `groupId` before the dash** (`7-1` → 7, ADR 0010).
- **One query for all the admin's groups** (`where('groupId', 'in', groups)`, `limit(200)`). The groups come from the student list kept on the device (ADR 0040), so no extra read. Firestore allows at most 30 values in `in`, far more than one admin's groups.
- **Students who left** (`deletedAt`) are skipped.
- **Students without sex or birth date** (old records) are left out and counted in a note, so the admin knows to fill them in (ADR 0041), as in the attendance report (ADR 0042).
- **Rules do not change:** admins could already read `students`.
- The logic is pure: `ageOn` and `ageReport` in `public/admin/js/age-report.js`.

## Alternatives considered

- **Keep the birth date in the student list on the device:** the table would cost no reads, but the list would carry personal data to every screen that does not need it.
- **One table per group, like the attendance report:** the grade column would always repeat the same value; one table for all groups is what the form asks for.
- **Count the age on a fixed date (e.g. the start of the school year):** nobody asked for it yet (YAGNI); `ageOn` already takes the day, so it is a small change.

## Consequences

- Each time the screen opens it costs one read per student (about 30 for one group).
- Needs internet; without it the screen says so.
