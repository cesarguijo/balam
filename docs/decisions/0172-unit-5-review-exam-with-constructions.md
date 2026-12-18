# 0172. The review exam of unit 5 asks to construct, not to choose

- **Date:** 2026-12-18
- **Status:** accepted

## Context

Units 1 to 4 end with exams on the phone: single choice, one question per
topic, no hint before answering (ADR 0129, 0148, 0164). Unit 4 left out its
one drawing exercise, because a drawing is not single choice.

Unit 5 (angles) has two exercise classes, «(1/2)» and «(2/2)», Student's Book
pp. 116–117, ids `g7-c081` and `g7-c082`. Four of its seven exercises are
constructions:

| Ex. | Topic | Taught in |
| --- | --- | --- |
| 1 | Draw 55°, 135°, 170° with the protractor | Class 76, 1.2 (`angle-draw`) |
| 2 | Complement | Class 76, 1.4 |
| 3 | Supplement | Class 76, 1.4 |
| 4 | Missing angles where three lines cross | Class 76, 1.5 (vertical angles and the straight angle) |
| 5 | Perpendicular bisector of two sides of a triangle | Class 79 (`mediatrix`) |
| 6 | Angle bisector | Class 77 (`angle-bisect`) |
| 7 | Distance from a point to a line | Class 80 (`point-distance`) |

Every topic is already taught, so there are no gaps to close first, as there
were in unit 4.

What the research says (`docs/investigacion.md`, «Examen de la unidad 5»):

- Producing an answer helps memory as much as, or more than, choosing it,
  when the pupil can succeed (Smith and Karpicke 2014; Rowland 2014). The
  meta-analyses do not fully agree (Adesope 2017).
- The typical mistakes of the unit are reading the wrong scale of the
  protractor and confusing 90° with 180°. Balam already names both
  (`wrong-scale`, `used-180`).
- Choosing the right picture of a construction shows that the pupil
  recognizes it, not that they can make it.

## Decision

- **The exam keeps the rules of ADR 0129**: one exam per class, generated
  numbers, no hint before answering, one line with the why after, a mistake
  does not bring the question back, no timer, a practice score out of 50 on
  the last exam, the topics to review on the progress screen.
- **What changes: a question may be answered the same way as in its class**,
  not only by choosing. Three kinds of question:
  - `draw`: the protractor board, with no numbers written on the band (the
    last help level of `angle-draw`).
  - `number`: the numeric keyboard, typed degrees.
  - `construct`: the compass board at its last level, with no help (the third
    of the three fading screens of ADR 0167).
- **Exam of `g7-c081`, five questions:**
  1. Draw an angle (`draw`), never 55°, 135° or 170°.
  2. The complement (`number`). `used-180` gets its own line.
  3. The supplement (`number`). Confusing it with 90° gets its own line.
  4. Three lines cross; one angle is the vertical angle of a given one
     (`number`). `added-to-180` gets its own line.
  5. Three lines cross; one angle completes a straight angle (`number`).
  Exercise 4 of the book gives questions 4 and 5, and one entry in the
  summary, as exercises 4 and 5 of unit 1.
- **Exam of `g7-c082`, three questions:**
  6. The perpendicular bisector of **one** side of a triangle (`construct`).
  7. The bisector of an angle (`construct`).
  8. The distance from a point to a line (`construct`).
- **Only the measure is typed**, without the statement and reason lines of
  the classes (ADR 0166). The reason goes in the line with the why.
- **A construction is right or wrong as a whole**, with the checks the boards
  already make. If it is wrong, the line with the why names the step that
  failed (for example, arcs with different openings).
- Each mistake sends the pupil to the class of its topic: 76, 77, 79 or 80.
- The eight questions weigh the same in the score out of 50.
- The texts are in Spanish in the lesson file, as in units 1 to 4.

## Alternatives considered

- **Single choice only (choose the right construction among three
  pictures):** it asks the pupil to recognize, not to construct. It is also
  less effective for memory when the pupil can succeed.
- **Leave out the constructions, as in unit 4:** here they are four of the
  seven exercises, the heart of the unit.
- **Constructions in the notebook, reviewed by the teacher:** ADR 0129 removed
  the notebook from the review. The teacher would see the mistakes days later.
- **Statement and reason lines in questions 2 to 5:** the classes already
  practiced them. In an exam they make it twice as long without asking
  anything new.
- **Both sides of the triangle in question 6:** the same skill twice, and
  a longer exam.

## Consequences

- The exam screen must host the protractor board, the numeric keyboard and
  the compass board, not only the options. This is the main cost of this
  ADR. It reuses the boards and checks of classes 76 to 80, with no new
  boards.
- `review-exam.js` gets new topics for the numbers and figures; the boards
  keep their own logic.
- A construction is harder than choosing, so the score of this unit may be
  lower than that of units 1 to 4. It is a practice score, not a grade
  (ADR 0129).
- Units 1 to 4 do not change.
- To revisit if, on a real phone, the compass at the last level is too hard
  without help: then the exam could start with the bisector, the
  construction practiced most.
