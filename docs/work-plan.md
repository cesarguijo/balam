# Work plan: redesign in Figma, one piece at a time

The Figma designs no longer match the code, so we redesign in Figma first and
then bring each piece to the code. We build the plan as we go: add a row when
we start a new piece.

## Flow for each piece

1. **Design it in Figma** with variables only (no loose colors or sizes).
2. **Export the tokens**: `tokens/balam.tokens.json` → `npm run tokens`.
3. **Pure logic and its test**, only if the piece needs logic.
4. **Code the component** and check it at 320 px.

## Pieces

| #   | Piece                                                     | Done when                                                                                                                                                |
| --- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | ✅ **Header**                                             | The Figma header and the code header match.                                                                                                              |
| 2   | ✅ **Saved on the phone notice**                          | The unsent notice says "guardado en el celular", in Figma and in the code.                                                                               |
| 3   | ✅ **Group tabs**                                         | Figma shows one tab per group, not the bottom sheet. The code already does this.                                                                         |
| 4   | ✅ **Review: step-by-step solutions**                     | Each exercise shows its solution in numbered steps, as in Figma.                                                                                         |
| 5   | ✅ **Review: class without exercises**                    | Figma shows the per-row marks (○ ✓ ✗) and "Guardar", as the code does, not the "Revisada" buttons.                                                       |
| 6   | ✅ **Partial grade** (ADR 0032)                           | The teacher's grades screen shows each student's grade for the current partial, in Figma and code.                                                       |
| 7   | ✅ **Partial grade for families** (ADR 0032)              | The family's progress tab shows the child's grade for the current partial, in Figma and code.                                                            |
| 8   | ✅ **Remove a mastered class** (ADR 0035)                 | The teacher can remove one class marked by mistake; the rules allow removing only one class, and only a teacher of the group can do it.                  |
| 9   | ✅ **Install the teachers' app** (ADR 0012)               | The teachers' app has its own manifest and service worker; it installs on the phone with its own name and icon and opens without internet.               |
| 10  | ✅ **Absences for families** (ADR 0031)                   | The family's attendance tab shows how many days the child missed and the dates, newest first, from the progress document it already reads.               |
| 11  | ✅ **Admin role** (ADR 0038)                              | The rules let only accounts in `admins/{uid}` read and write `students/{childId}`; `npm run test:rules` proves families and teachers cannot.             |
| 12  | ✅ **Balam Admin shell** (ADR 0038)                       | `public/admin/` has its own login, manifest and service worker; it opens without internet and shows a "no internet" message.                             |
| 13  | ✅ **Enroll a student in a new family**                   | The admin creates the family account and the student; `families`, `students` and `progress` are written in one batch.                                    |
| 14  | ✅ **Add a student to an existing family** (ADR 0039)     | The admin picks a family by name and adds the child; no new account is created.                                                                          |
| 15  | ✅ **Student without a family** (ADR 0040)                | Enrolling works with or without the guardian (all three fields or none); `students` gets the identity numbers, `createdAt`, `updatedAt` and `deletedAt`. |
| 16  | ✅ **Admin's student list** (ADR 0040)                    | Balam Admin keeps the students on the device, asks only for the changes, and finds a child by name or identity number.                                   |
| 17  | ✅ **Duplicate warning** (ADR 0040)                       | Before enrolling or linking, the admin sees possible duplicates (same identity number or similar name, with grade and year).                             |
| 18  | ✅ **Link a family to a student** (ADR 0040)              | The admin makes the family account for a student who has none, without making a second student.                                                          |
| 19  | ✅ **Edit a student's record** (ADR 0041)                 | The admin edits contacts, guardian, sex and birth date, and fills in the families that already exist.                                                    |
| 20  | ✅ **Student photos** (ADR 0038)                          | Photos are saved only in the device's IndexedDB and can be exported to a backup file.                                                                    |
| 21  | ✅ **Monthly attendance report** (ADR 0042)               | Balam Admin shows the month's attendance for the homeroom group, split by boys and girls.                                                                |
| 22  | ✅ **Age statistics** (ADR 0043)                          | Balam Admin shows the ages of the homeroom group, from each student's birth date.                                                                        |
| 23  | ✅ **Grades of all subjects** (ADR 0044)                  | Balam Admin types each grade one student at a time and counts the averages by ranges typed each time.                                                    |
| 24  | ✅ **Math grade: half homework, half mastery** (ADR 0045) | The math grade gives 50 points for classes reviewed with nothing wrong and 50 for mastered ones; families see only finished partials.                    |
| 25  | ✅ **Order and presentation tags** (ADR 0046)             | When reviewing homework, the teacher can tag a class B, MB or S; tags stay only on the phone.                                                            |
| 26  | ✅ **Anecdotal record** (ADR 0046)                        | Balam Admin keeps short notes about a student only on the phone; one backup file holds the notes and the tags.                                           |
| 27  | ✅ **Personality grades** (ADR 0046)                         | At the end of a partial, Balam Admin shows each student's five traits already suggested; the admin confirms or changes them.                             |
| 28  | ✅ **Honor roll** (ADR 0047)                                 | Balam Admin picks a partial and lists the students whose cumulative average of all grades is 91 or more.                                                |
| 29  | ✅ **Failing list** (ADR 0047)                               | Balam Admin picks a partial and lists each student failing a subject (cumulative average below 70), with how many and which, most first.                 |
| 30  | ✅ **Enroll screen redesign**                                | Two tabs (student first, then optional guardian, with a dot on the tab that has an error), an app bar with a back arrow, "Niña / Niño", and one "Inscribir otro alumno" button after saving. Designs in `docs/design/screens/admin-enroll/`. |
| 31  | ✅ **Add a student to a family redesign**                  | App bar with back arrow, family search with icon and rows with arrow, chosen-family card with "Cambiar", student card, and one "Agregar a otra familia" button after saving. Designs in `docs/design/screens/admin-add-child/`. |
| 32  | ✅ **Personality grades redesign**                        | App bar with back arrow, partial rows, one card with the five traits and B / MB / S buttons, and a missing trait marked in place. Designs in `docs/design/screens/admin-personality/`. |
| 33  | ✅ **Enrollment date** (ADR 0048) | Enrolling asks for the date, today by default; editing a student can change it. It is saved in `students` and `progress`. |
| 34  | ✅ **Withdraw a student** (ADR 0048) | Balam Admin suggests the last day attended and the admin confirms it; the student stays in the lists as "Retirado" with the date, and nothing is deleted. `npm run test:rules` proves only an admin can do it. |
| 35  | ✅ **Monthly report with enrollment** (ADR 0048) | The report shows initial enrollment, entries, withdrawals and final enrollment by sex, and attendance counts only each student's days in the group. |
| 36  | ✅ **Fair math grade for late students** (ADR 0048) | The expected classes count only from the enrollment date, for teachers and families. |
| 37  | ✅ **Enroll again each year** (ADR 0049) | The admin searches a student from an earlier year and enrolls them again, choosing grade, section and first math class; a script closes the year, and `npm run test:rules` proves only an admin can do it. |
| 38  | ✅ **Open earlier classes** (ADR 0050) | From the path, a family opens any class except the future ones; "terminó esta tarea" appears only on the task to do now. |
| 39  | ✅ **Learn, then do** (ADR 0054) | Tapping a class opens one exercise at a time: practice, notebook and "Ya lo hizo", with a ring on the path (ADR 0053). The "Avance" tab is the path (ADR 0055). |
| 40  | **Practice in every exercise** | Every Lesson 1 exercise has two questions (only 1.13 is missing: moving a point on the number line), and the teacher has checked the 48 written ones. |
| 41  | **Try the help with families** | Two or three families used it, and what they did not understand is fixed. |
| 42  | **Lesson 2 of 7.º** | All subtasks (42a–42f) are done. |
| 43  | **Lesson 3 of 7.º** | All subtasks (43a–43e) are done. |
| ✅ 44 | **Review exam of unit 1** (ADR 0128, ADR 0129) | Done: the review of units 1 (g7-c028, g7-c029), 2 (g7-c050, g7-c051) and 3 (g7-c068, g7-c069; ADR 0148, seed: Paola). Missing: try them on a phone. |
| 45 | **Equation problems** (unit 3, lesson 2: c064–c067) | Done: 2.1 money (ADR 0144), 2.2 sharing (ADR 0145), 2.3 catch-up (ADR 0146): numbers, `fillCatchUpTemplate`, both practices, notebook example and seed (Valentina). 2.3 also has the `chase-bar` drawing (practice screens and notebook). Missing in 2.3: trying it on a phone (does the head-start brace read as one story with the boxes to scale?). Done: 2.4 comparison (ADR 0147): numbers, `fillComparisonTemplate`, both practices, notebook example, `compare-bar` drawing and seed (Camila). Missing in 2.4: trying it on a phone (does the extra piece with its label fit at 320 px? is the cut read as "two equal ones are left"?). |
| 46 | **Review exam of unit 4** (class 74, ADR 0128, 0129, 0164) | Plan: docs/unit-4-review-plan.md. Done: the 5 gaps (classes 71–73, ADR 0158, 0161–0163) and the exam of 10 questions (`unit-4-exercises.js`, topics in `review-exam.js`, ADR 0164). It reuses the existing drawings; the exam can now bring a board. Missing: trying it on a real phone (seed pupil Tania, `practice-u4-3-1`). |

### Lesson 2: detailed subtasks

| Task | Done when | Notes |
|------|-----------|-------|
| ✅ 42a | **Load lesson 2 in the apps** | Nine files now import both lessons; lección 2 (c009–c015) loads in all apps. |
| ✅ 42b | **Seed data for lesson 2** | Ana has advanced to c009; Luis to c005; seed adds three families with group 7-1 to see lesson 2 classes in the families app. |
| ✅ 42c | **Arrows on the number line** (ADR 0067) | Template `jumps` in exercises 2.1, 2.2 and 2.4; each arrow must match its number, in order. |
| ✅ 42d | **Flip the minus** | Interactive input: tap − to flip to +, tap the number to negate it. No new logic needed. Template `flip`. 2.7 done another way, with arrows (ADR 0071). 2.8 done without arrows (ADR 0072). 2.10 done (ADR 0073). 2.11 done (ADR 0074). |
| ✅ 42e | **Two boxes** | Pure logic: separate positive and negative numbers, sum each box. Input: drag each number to the + or − box. Use `'boxes'` input type. 2.6 done (ADR 0070). 2.11 done (ADR 0074). |
| 42f | **Calculation templates with wrong options** | 2.3 and 2.5 done (template `add`). 2.12 done another way, step by step (ADR 0075). 2.13 done with the number line (ADR 0076). 2.14 done with the number line (ADR 0077). 2.9 done as practice screens (ADR 0120). 2.10 done as practice screens (ADR 0121). 2.11 of lesson 2 done as practice screens (ADR 0122). 2.12 of lesson 2 done as practice screens (ADR 0123). 2.13 of lesson 2 done as practice screens (ADR 0124). 2.14 of lesson 2 done as practice screens (ADR 0125). 2.15 of lesson 2 done as practice screens (ADR 0126). 2.16 of lesson 2 done as practice screens (ADR 0127). |

### Lesson 3: detailed subtasks

| Task | Done when | Notes |
|------|-----------|-------|
| ✅ 43a | **Load lesson 3 in the apps** | c016–c027 moved to their lesson file with answer keys; classes with no exercises work (ADR 0079); Lucía (familia4) tries it. |
| ✅ 43b | **Sense of multiplying** (c016) | Class 1 has only a practice: the same arrow repeated (ADR 0080). |
| ✅ 43b2 | **From multiplying to dividing** (c020) | Class 5 has only a practice: dividing undoes multiplying (ADR 0086). |
| 43c | **Multiply with signs** (c017–c019) | Exercises 3.1–3.5 have help and practice. Done: 3.1 (ADR 0081), 3.2 (ADR 0082), 3.3 (ADR 0083). 3.4 (ADR 0084), 3.5 (ADR 0085). Lesson 3 practices done. |
| 43d | **Divide with signs** (c021–c023) | Exercises 3.6–3.9 have help and practice. Done: 3.6 (ADR 0087), 3.7 (ADR 0088), 3.8 (ADR 0089, 0090: four practices, each alone — one step, bring a digit down, after the point, fractions with sign and period; the path ring has one piece per practice), 3.9 (ADR 0091: reciprocal, checked by multiplying to get 1). |
| 43e | **Powers and combined operations** (c024–c027) | Exercises 3.10–3.15 have help and practice. Done: 3.10 (ADR 0092: count the factors), 3.11 (ADR 0093: expand first, with or without parentheses), 3.12 (ADR 0094: multiply by the reciprocal, all on top and divide at the end), 3.13 (ADR 0095, 0096: the V of the operations), 3.14 (ADR 0097: group the number that repeats, with dots), 3.15 (ADR 0098: compare with a reference, with bars). Class c027 is done. |

Mark a piece with ✅ when it is done. The next piece is the first one without it.

## Geometry board (unit 4, ADR 0149)

In class order. A class is done when its tool **and** its practice are done.

| Piece | Class | Board tool | Practice |
| --- | --- | --- | --- |
| ✅ B1 | 70 (point, line) | ✅ Point, Line | ✅ `lines`: draw, length, name, plane |
| ✅ B2 | 71 (segment, ray) | ✅ Segment, Ray · ✅ Ruler | ✅ `segment-length`: draw and name a ray, draw with the ruler, broken ruler, shortest way (ADR 0150, 0158) |
| ✅ B3 | 72 (midpoint) | ✅ Move | ✅ `midpoint`: midpoint, length · ✅ `midpoint-choice` (ex. 4) · ✅ `bisectors` (2.5, ADR 0155) |
| ✅ B4 | 73 (collinear points) | ✅ Line says which points it goes through | ✅ `collinear`: ex. 2.6 and 2.7 (ADR 0156) · ✅ lines through pairs of 4 points (ADR 0162) · ✅ which group of three is in line (ADR 0163) |

## Angles (unit 5, ADR 0165)

Simplest first. ★ = ask Stitch for a design before the piece.

| Piece | What | Done when |
| --- | --- | --- |
| A1 ✅ | `progress/js/angles.js` + tests | Classify, complement, supplement, vertical angles; each known mistake recognized |
| A2 ✅ | `illustration` figures: angle with arc and letter; 2 or 3 crossing lines | Both work at 320 px, letters never touch |
| A3a ✅ | Class 76, 1.3 classify as a proof (ADR 0166): kind, then its reason | 90° and 180° in every practice; reason is the definition with the measure |
| A3b ✅ | Class 76, 1.4 complement and supplement as a proof: `angle-pair` figure, three lines with reasons | Numeric keyboard; `used-180` caught; fading levels |
| A3c ✅ | Class 76, 1.5 vertical angles: one angle per screen, statement and reason | `added-to-180` caught; two lines, then three as in the book |
| ★ A4 | Protractor: board without grid, two-tap placement, two scales (`board/protractor.js`) | Class 75 (naming, 1.1 measure) and class 76 (1.2 draw) practices. **Board done** (drawing, two taps, scale hint, draw mode; try it in the playground `#/board`). **Class 75 naming done** as a warm-up before exercise 1 (`NAME_AN_ANGLE` in `warm-ups.js`, type `angle-name`, vertex marked with a dot). **Class 75 1.1 measure done** (type `angle-measure`: board with protractor via `guided-steps` `boardElement`, typed degrees, `wrong-scale` named; angles in steps of 5° from 20° to 170°, without the book's 30°, 90° and 135°; `help` fades with the level: only at level 1 the numbers are written on the band to read, `measureHelp`). Exercise 1.1 of class 75 now shows the book's three angles (30°, 135°, 90°) with a note that it is done in the classroom (`inClass`). **Class 76 1.2 draw done** (type `angle-draw`: `guided-steps` input `trace`, the board asks to draw with `target`, the pupil drags the end of the second side in steps of 5°; angles from 20° to 170° without the book's 45°, 140° and 160°; `wrong-scale` named; test pupil Marta, `familia20` / `secret123`). Left: testing both classes on a real phone |
| ★ A5 ✅ | Compass of taps (`board/compass.js`, `progress/js/compass.js`) + three fading screens | Class 77 bisector; settle moving the compass and placing the marks. **Pure logic done** (`progress/js/compass.js`: arc crossings, bisector apex, ray check, hinge of the drawn compass, taps; `bisectAngleNumbers` and `compassHelp` in `angle-practice.js`). **Stitch designs ready** (`docs/design/screens/bisectriz/`, realistic compass, three states). **Done** ([ADR 0167](decisions/0167-compass-of-taps.md)): board (`board/compass.js`, `compass` attribute, playground `#/board`), class 77 practice `angle-bisect` with three fading screens, seed pupil Olga (`familia21`). To try on the phone |
| A6 | Classes 78, 79, 80 with the compass | Perpendicular, perpendicular bisector, distance point–line. **Class 78 done**: `perpendicular` practice, the bisector of a straight angle on the same compass board (line m, point F, right-angle mark), seed pupil Pablo (`familia22`); to try on the phone. **Class 79, 3.3 done** ([ADR 0168](decisions/0168-mediatrix-on-its-own-board.md)): `mediatrix` practice on `<balam-mediatrix-board>`, triangle figure, seed pupil Rita (`familia23`); to try on the phone. **Class 79, 3.2 done** ([ADR 0169](decisions/0169-perpendicular-from-a-point-on-the-same-board.md)): `perpendicular-point` practice on the same `<balam-mediatrix-board>` (figure `point`), with the book's figure in the homework, seed Rita (`familia23`); to try on the phone. **Class 79, 3.4 done** ([ADR 0170](decisions/0170-point-o-with-two-bisectors.md)): `circumcentre` practice on the same board (figure `three`); to try on the phone. **Class 80, exercise 5 done** ([ADR 0171](decisions/0171-distance-from-a-point-to-a-line.md)): `point-distance` practice on the same board (figure `point` with `distance`, P above and below m), seed pupil Saúl (`familia24`); to try on the phone; the homework figure still to compare with the book's page 115 |
| A7 | Unit 5 review exam (c081, c082, ADR 0129, [ADR 0172](decisions/0172-unit-5-review-exam-with-constructions.md)) | Accepted: the exam asks to draw, type and construct on the class boards, not only to choose |

## At the end of the project

Not urgent. Do these only when the app is complete:

- Build `status-badge` in Figma (it is already done in code).
- Design the partial grade in Figma: the teacher's grades screen and the line in the family's progress tab (pieces 6 and 7, already done in code).
- Finish the `icon` and `illustration` components in Figma.
