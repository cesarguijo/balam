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

### Lesson 2: detailed subtasks

| Task | Done when | Notes |
|------|-----------|-------|
| ✅ 42a | **Load lesson 2 in the apps** | Nine files now import both lessons; lección 2 (c009–c015) loads in all apps. |
| ✅ 42b | **Seed data for lesson 2** | Ana has advanced to c009; Luis to c005; seed adds three families with group 7-1 to see lesson 2 classes in the families app. |
| 42c | **Arrows on the number line** (ADR forthcoming) | Pure logic (`progress/js/number-line.js` or new file) with tests. Three functions: (1) validate two jumps; (2) check the sum equals the answer; (3) draw hint path. Then ADR, then `illustration({ name: 'number-line-jumps', from, to, jumps: [a, b] })`, then interactive input (reuse `listenDrag`). Fill templates for 2.1, 2.2, 2.4. |
| 42d | **Flip the minus** | Interactive input: tap − to flip to +, tap the number to negate it. No new logic needed. Use `'toggle-minus'` input type. Fill templates for 2.7, 2.8, 2.10, 2.11. |
| 42e | **Two boxes** | Pure logic: separate positive and negative numbers, sum each box. Input: drag each number to the + or − box. Use `'boxes'` input type. Fill templates for 2.6, 2.11. |
| 42f | **Calculation templates with wrong options** | For 2.3, 2.5, 2.9, 2.12–2.14: each is a multiple-choice with four options (the right answer plus three typical mistakes, e.g., sign error, operation error, missing step). No new logic. |

Mark a piece with ✅ when it is done. The next piece is the first one without it.

## At the end of the project

Not urgent. Do these only when the app is complete:

- Build `status-badge` in Figma (it is already done in code).
- Design the partial grade in Figma: the teacher's grades screen and the line in the family's progress tab (pieces 6 and 7, already done in code).
- Finish the `icon` and `illustration` components in Figma.
