# 0048. Enrollment and withdrawal dates

- **Date:** 2026-12-06
- **Status:** accepted

## Context

Students arrive and leave during the year. The monthly report needs, for girls and boys: initial enrollment, students who entered, students who withdrew, and final enrollment.

Today there is only `deletedAt`, which hides a student from every list **and every month**: withdrawing in June would also change March's report. And a student who enters late is expected to have finished classes given before they arrived.

## Decision

1. **Two dates**, `YYYY-MM-DD` texts in `students/{childId}` and `progress/{childId}`:
   - `enrolledOn`: first day in the group. Asked when enrolling, today by default. A document without it counts from the start of the school year.
   - `withdrawnOn`: **last day the student attended**, or `null`.
2. **Withdrawing never deletes or hides.** It sets only `withdrawnOn`; `deletedAt` stays `null`. The student stays in every list of names (search, grades, personality, progress, attendance) with the label "Retirado" and the date, so the lists match the official ones. A withdrawn student cannot be marked absent, gets no suggested grades and no quiz. Reports that count students leave them out; monthly reports use the dates.
3. **Balam suggests the last day attended; the admin confirms it.** The suggestion is the last school day without an absence, up to today. Only absences are saved (ADR 0031), so a day when the teacher forgot attendance looks like a day attended. The screen shows the recent days with their absences, and the date can be changed, also later.
4. **Monthly report:** nothing new is saved; it is calculated from the dates. The student enters in the month of `enrolledOn` (if after the start of the school year) and withdraws in the month of `withdrawnOn`.
5. **Attendance counts only the days in the group**, from `enrolledOn` to `withdrawnOn`, both included. Absences outside are ignored. The principal gives a number of school days, not dates (ADR 0042), so a student here for half of the calendar's school days is expected for half of that number.
6. **Math grade:** a late student starts at class 1 and is expected to finish classes only for the time they were here. `entryPoint` is how many partials had passed on entering, with fractions: 0 for the first day, 2.5 for the middle of the third.

   `expected = pathLength × (partial − entryPoint) ÷ 4`

   With `entryPoint` 0 it is the formula of ADR 0032. Partials that ended before entering have no grade.

### Worked example

Ana enters in the middle of the third partial (`entryPoint` 2.5), with 115 classes. At the end of it she is expected to have 115 × 0.5 ÷ 4 ≈ **14** classes, instead of 86.

## Alternatives considered

- **Only `deletedAt`:** it is the moment of the tap, not the last day attended, and it erases the student from past months.
- **Hide the withdrawn student from the lists** (first version of this ADR): the lists stop matching the official ones, and earlier grades cannot be entered.
- **Save each month's enrollment:** it can disagree with the dates after a correction.
- **Set the withdrawal date with no confirmation:** wrong when the teacher forgot attendance.
- **Count the entry partial in full:** unfair to a student who arrives at its end.

## Consequences

- The rules need one more case: only an admin may set these dates in `progress`.
- Registering a withdrawal in April with a last day in March changes March's report, even if it was already handed in. The withdrawal screen warns when the date falls in an earlier month.
- Changing sections and coming back after withdrawing are left for later.
