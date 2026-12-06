# 0046. Personality grades, suggested from data and an anecdotal record

- **Date:** 2026-12-06
- **Status:** accepted

## Context

Each partial, the report card has five personality traits per student: punctuality, work spirit, order and presentation, sociability, and interpersonal relationships. Each one gets **B** (Bueno, the lowest), **MB** (Muy Bueno) or **S** (Satisfactorio, the highest).

With about 30 students that is 150 subjective decisions per partial, made from memory. Memory favors the students who stand out and forgets the quiet ones.

What the traits mean in class:

- **Order and presentation:** uniform and hygiene, a tidy notebook, readable handwriting, clean homework.
- **Sociability:** does the student take part and work with others? (how many bridges they build)
- **Interpersonal relationships:** how does the student treat others: respect, no fights, solving conflicts? (how they cross those bridges)

Like the other grades, these are not shown to families (ADR 0044).

## Decision

1. **Each trait gets its grade from its own source**, and the app turns it into a suggestion:

   | Trait                       | Key                    | Suggestion                                                                  |
   | --------------------------- | ---------------------- | --------------------------------------------------------------------------- |
   | Punctuality                 | `punctuality`          | Absences in the partial: 0–1 → S, 2–3 → MB, 4 or more → B                   |
   | Work spirit                 | `workSpirit`           | Homework half of the math grade (ADR 0045): 45–50 → S, 35–44 → MB, < 35 → B |
   | Order and presentation      | `orderAndPresentation` | The tag repeated most in the partial; a tie goes to the higher; none → S    |
   | Sociability                 | `sociability`          | Always S                                                                    |
   | Interpersonal relationships | `interpersonal`        | S if the record has no notes in the partial; otherwise no suggestion        |

   An absence or a note belongs to the partial of its day (`currentPartial`).

2. **Order and presentation tags.** When reviewing homework in the teachers' app, three optional buttons, **B · MB · S**, tag that class. The teacher taps one only when the homework stands out. Tags are kept **only on the phone**, in the same IndexedDB as the anecdotal notes (point 3): `{ studentId, partial, classId, tag }`. Both apps live on the same site (ADR 0012), so the teachers' app writes them and Balam Admin reads them. They never reach Firebase.

3. **Anecdotal record for interpersonal relationships.** In Balam Admin the teacher writes a short note: the student, the day and what happened. Notes are kept **only on the phone**, like the photos (ADR 0038). They never reach Firebase. Tags and notes share one IndexedDB database (`balam-personality`) and **one backup file**. The backup screen of Balam Admin (the one for photos) gets two more buttons: **export** saves the file, **import** reads it on another phone. Importing **adds** what is missing (each tag and note has an id) and never deletes, so the data of two phones can be joined. The field's example reminds the teacher to write facts, not labels ("Empujó a Luis en la fila", not "es agresivo"), and to write a complaint as a complaint ("Luis dice que Carlos…").

4. **Closing the partial in Balam Admin.** The admin picks the partial. Then the screen shows one student at a time with the five traits, each with **B · MB · S** and the suggestion already chosen. When interpersonal has notes, nothing is chosen, the screen shows "2 anotaciones", and the admin can read them. The admin confirms or changes each trait, then goes to the next student.

5. **The final grades** go in the grades document of ADR 0044: `grades/{groupId}_{year}`, field `personality.{studentId}.p{partial}.{trait}`. Only admins read and write it.

6. The logic is pure: one suggestion function per trait, plus `mostRepeatedTag`, with tests.

### Worked example

Partial 2, Carlos: 1 absence, 41 homework points, tags MB, S, MB, no sociability change, 2 notes about a fight.

| Trait                       | Suggestion            |
| --------------------------- | --------------------- |
| Punctuality                 | S (1 absence)         |
| Work spirit                 | MB (41 points)        |
| Order and presentation      | MB (2 of 3 tags)      |
| Sociability                 | S                     |
| Interpersonal relationships | — (2 notes: you pick) |

The teacher reads the two notes, picks B or MB for interpersonal, and confirms the other four. Five taps instead of five decisions from memory.

## Alternatives considered

- **Grade the five traits from memory for every student:** 150 subjective decisions per partial, biased toward the students who stand out.
- **Anecdotal notes for every trait:** too much typing during recess; most traits have a better source.
- **Notes in Firestore:** they describe conflicts between minors; keeping them on one phone is more private and costs nothing.
- **Order tags in `progress`:** families read that document, and the rules cannot hide one field.
- **Order tags in their own Firestore document:** writes and rules for data only the teacher reads.
- **A required tag on every review:** about 30 extra taps per class; most homework is normal.

## Consequences

- Most students take five confirmations; only the few with notes need thought.
- Tags and notes cost nothing in Firebase. Closing a partial costs the reads of ADR 0044 (the grades document and the group's `progress`).
- Tags and notes exist only on the phone where they were written. To change phone, or to join two, export on one and import on the other.
- If the phone is lost without a backup, the tags and notes are lost. The final grades are safe in Firestore.
- Punctuality is measured with absences, not late arrivals: the app does not record lateness. Revisit if the school asks for lateness.
- The cut-offs (absences, homework points) are a first guess. Change them in one pure function if they do not fit the group.
- Notes from earlier years stay on the phone until deleted. Add a way to delete them if the list grows too long.
