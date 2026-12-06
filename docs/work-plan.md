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

| #   | Piece                                        | Done when                                                                                                                                  |
| --- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | ✅ **Header**                                | The Figma header and the code header match.                                                                                                |
| 2   | ✅ **Saved on the phone notice**             | The unsent notice says "guardado en el celular", in Figma and in the code.                                                                 |
| 3   | ✅ **Group tabs**                            | Figma shows one tab per group, not the bottom sheet. The code already does this.                                                           |
| 4   | ✅ **Review: step-by-step solutions**        | Each exercise shows its solution in numbered steps, as in Figma.                                                                           |
| 5   | ✅ **Review: class without exercises**       | Figma shows the per-row marks (○ ✓ ✗) and "Guardar", as the code does, not the "Revisada" buttons.                                         |
| 6   | ✅ **Partial grade** (ADR 0032)              | The teacher's grades screen shows each student's grade for the current partial, in Figma and code.                                         |
| 7   | ✅ **Partial grade for families** (ADR 0032) | The family's progress tab shows the child's grade for the current partial, in Figma and code.                                              |
| 8   | ✅ **Remove a mastered class** (ADR 0035)    | The teacher can remove one class marked by mistake; the rules allow removing only one class, and only a teacher of the group can do it.    |
| 9   | ✅ **Install the teachers' app** (ADR 0012)  | The teachers' app has its own manifest and service worker; it installs on the phone with its own name and icon and opens without internet. |
| 10  | ✅ **Absences for families** (ADR 0031)      | The family's attendance tab shows how many days the child missed and the dates, newest first, from the progress document it already reads. |

Mark a piece with ✅ when it is done. The next piece is the first one without it.

## At the end of the project

Not urgent. Do these only when the app is complete:

- Build `status-badge` in Figma (it is already done in code).
- Design the partial grade in Figma: the teacher's grades screen and the line in the family's progress tab (pieces 6 and 7, already done in code).
- Finish the `icon` and `illustration` components in Figma.
