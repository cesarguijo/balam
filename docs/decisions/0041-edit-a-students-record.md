# 0041. The admin edits a student's record

- **Date:** 2026-12-05
- **Status:** accepted

## Context

Records enrolled before ADR 0040 have no sex, birth date or identity numbers, and phones change. The admin needs to fix them without making a second student. The admin's list (ADR 0040) keeps only name, group and dates, so the personal data must be read when needed.

## Decision

- **Editable:** the child's identity number, sex and birth date; and, if the student has a family, the guardian's phone and identity number. Sex and birth date are required, so old records get filled in.
- **Not editable here:** the name and the group. They are copied into `families` and `progress`, and changing them needs more writes; they are a separate piece if needed.
- **One read to open** (`getDoc` of `students/{id}`), because the list on the device does not keep these fields.
- **One batch to save:** the student, plus the guardian in every sibling's `students` record (one query with `limit(20)` on `familyUid`), so a family never has two phones. Every document gets `updatedAt`, so the lists on the admins' devices download the change.
- **Rules:** no change; an admin may already update `students` (ADR 0040).
- The logic is pure: `checkStudentEdit` and `toStudentUpdate` in `public/admin/js/enroll.js`.

## Alternatives considered

- **Edit the guardian's name:** it is also in `families` and `createdAccounts`; more writes for a rare change.
- **Keep sex and birth date in the list:** more data on the device and more to erase on log out, for a screen used rarely.

## Consequences

- Opening the edit screen costs one read; saving costs one query plus the writes.
- The edit needs internet; without it the screen says so.
