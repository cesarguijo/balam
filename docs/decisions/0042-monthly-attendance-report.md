# 0042. Monthly attendance report

- **Date:** 2026-12-06
- **Status:** accepted

## Context

The homeroom teacher must report each month's attendance, split by girls and boys. The absences already exist (ADR 0031) and the sex is in `students/{id}` (ADR 0038). Nothing joins them.

## Decision

- **A screen in Balam Admin** ("Asistencia del mes") shows, for one group and one month: the school days, and for girls and boys the number of students, the absences and the attendance percent.
- **Attendance percent** = (students × school days − absences) ÷ (students × school days), rounded.
- **School days are the number the principal gives each month.** The admin types it and saves it in `schoolDays/{groupId}_{YYYY-MM}` (`days`, `updatedAt`); one read per month. Until it is saved, the screen shows a suggestion calculated from the calendar (Monday to Friday inside the school year, without holiday and exam weeks, `SCHOOL_YEAR`, ADR 0025) and says so, because the calendar cannot know a single day off.
- **Absences counted** are those whose date is in the month.
- **Two queries per group**, both with `limit(100)`: `students` (sex, `deletedAt`) and `progress` (absences), joined by id. Changing the month does not read again.
- **The groups to choose** come from the student list kept on the device (ADR 0040), so no extra read.
- **Rules:** an admin may now read `progress` (it could not before); its writing is unchanged. `schoolDays` is read and written only by admins; nobody deletes it.
- **Students without a sex** (old records) are left out and counted in a note, so the admin knows to fill them in (ADR 0041).
- The logic is pure: `schoolDaysOfMonth`, `parseSchoolDays` and `monthReport` in `public/admin/js/attendance-report.js`.

## Alternatives considered

- **Copy `sex` into `progress`:** one query less, but `progress` would hold personal data that ADR 0038 keeps out.
- **Always calculate the school days:** a day off for a reason the calendar does not know would give a wrong percent.
- **Read all absences through the teachers' app:** it is not for administrative reports.

## Consequences

- One report costs two reads per student (about 60 for a class of 30), plus one per month viewed.
- The admin must type the principal's number each month for the percent to be exact.
- Needs internet; without it the screen says so.
