# 0047. Honor roll and failing list in Balam Admin

- **Date:** 2026-12-06
- **Status:** accepted

## Context

After each partial the homeroom teacher hands two reports to the principal: the honor roll (the best students) and the list of students who are failing subjects. The grades of all subjects are already in Balam Admin (ADR 0044).

These reports are only for consultation. The official grades are computed in SACE, the national system, so a small difference with the report card is not a problem. The simplest rule wins.

In Balam a "class" is already a lesson of the teacher's guide, so here we always say **subject** for Spanish, Math, Science and the rest.

## Decision

1. **Both reports are cumulative.** The admin picks the partial (1 to 4). The report uses every grade from partial 1 up to that one.
2. **Honor roll:** add all the student's grades up to that partial, divide by how many there are, and round once. A student with **91 or more** is on the honor roll. Partial 1 divides by 9, partial 2 by 18, partial 4 by 36.
3. **Failing list:** for each subject, add its grades up to that partial, divide by how many partials, and round. A subject below **70** is failing. The list shows each student with how many subjects they are failing and which ones, most failing subjects first.
4. **Rounding:** half goes up (69.5 → 70, passing; 90.5 → 91, on the honor roll).
5. **Students with a missing grade** up to that partial are left out of both reports and counted in a note, as in ADR 0044, so the admin knows what to fill in.
6. **One read:** both reports use the group's `grades/{groupId}_{year}` document (ADR 0044). Nothing new is saved; the numbers are recalculated each time.
7. The logic is pure: `cumulativeAverage`, `honorRoll` and `failingList`, with their tests.

### Worked examples

**Honor roll, partial 2.** Luis has 18 grades (9 subjects × 2 partials) that add up to 1 640: 1 640 ÷ 18 = 91.1 → **91**. He is on the honor roll.

**Failing list, partial 2.** Ana has 65 in Science in partial 1 and 75 in partial 2: (65 + 75) ÷ 2 = **70**. She is not failing Science. With 80 and 58 she would have 69 and be failing it.

## Alternatives considered

- **Round each subject first, then the final average** (as ADR 0044 and the report card do): rounds twice. SACE holds the official grade, so the simpler rule is enough.
- **Only the grades of the current partial:** a student who recovers (65 then 75) would still look like failing; the cumulative average shows the real situation.
- **Report only at the end of the year:** the principal asks for it every partial, and it warns in time.
- **Save the reports:** they change whenever a grade changes; recalculating costs no reads.

## Consequences

- No new collection, rules or writes; each report costs one read.
- The honor roll average can differ by 1 point from the final average in the ADR 0044 statistics. Accepted: both are for consultation.
- The thresholds 91 and 70 live in the code. If the school changes them, change one constant.
- Students with missing grades do not appear until the admin fills them in.
