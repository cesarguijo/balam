# 0040. A student can exist without a family

- **Date:** 2026-12-05
- **Status:** accepted

## Context

ADR 0038 enrolls a student together with a family account: the guardian's name and phone are required. In class it does not always work that way. A new student shows up and the teacher must start recording reviews and attendance at once, for the grades and the statistics, but no parent has asked for an account yet, and some never will. The student still has the right to be followed in the app.

Two more problems came with it:

- **Duplicates.** A parent may ask to add a child who is already in the app, in another family or in the same one (the family did not refresh its data). Names alone do not tell: they are typed in different ways, and two children can share a name.
- **Searching children.** `createdAccounts` keeps only the first child of each family, so a sibling added later (ADR 0039) cannot be found there.

The teachers' app already works without a family: it reads only `progress`, and `familyUids` is used only to let a family read it.

## Decision

**A student without a family is a normal state.** Enrolling writes `students/{childId}` and `progress/{childId}`; the family account is optional.

- The guardian's fields go **all or none**: first name, last name and phone. With them, the family account is made as today (ADR 0038). Without them, `progress.familyUids` is `[]` and `students.familyUid` and `students.guardian` are `null`.
- **Identity numbers, optional:** `students.idNumber` for the child and `students.guardian.idNumber` for the guardian. They are kept as typed (e.g. `0801-2014-12345`) and compared without spaces or dashes.
- **`students` gets `createdAt`, `updatedAt` and `deletedAt`**, like `progress` (ADR 0030). The enrollment year is read from `createdAt`; no extra field. A student who leaves gets `deletedAt` in both `students` and `progress`, in one batch: nothing is deleted, so the statistics keep their data.

**Linking later.** When the parent shows up, the admin makes the family account and links the existing student, in one batch: `families/{uid}` and `createdAccounts/{uid}` are created, `progress.familyUids` gets the uid, `students` gets `familyUid` and `guardian`. No second student is made.

**The admin keeps a list of students on the device.** It is downloaded once; after that it asks only `updatedAt > last time` (with `limit()` and `startAfter`). The list is used to:

- find a child by name or identity number, with grade and enrollment year to tell them apart;
- warn before enrolling or linking: same child identity number → "this student already exists"; names where every word of one appears in the other → "maybe the same student", with grade and year; same guardian identity number → "this guardian already has an account" with its username. **It warns, it does not block**: the admin decides, because two children can share a name.

Every check runs on the list already on the device, so it costs no extra reads.

**Rules:**

- `students`: admin reads, creates and updates; nobody deletes (`deletedAt` instead).
- `progress`: an admin may update only `familyUids`, growing by exactly one (linking), or only `deletedAt` and `updatedAt` (a student leaves).
- **Linking:** `progress` also accepts an admin update that changes only `familyUids` (growing by exactly one) and `updatedAt`, on a student who has not left.
- **Duplicate warning.** Before saving, `findDuplicates` looks in the list kept on the device for the same identity number (digits only) or the same name (ignoring accents, capitals and word order). It lists the matches with group and year and lets the admin go on or review; it never blocks. If the list cannot be read, enrolling continues. It costs no extra reads.

## Alternatives considered

- **Keep the guardian required:** the teacher could not record a new student's work until a parent appears.
- **A placeholder family with no login:** an account nobody uses, and moving the child to the real family later would mean changing every document.
- **Identity numbers required:** some children and parents have none at hand on the first day; it would block enrollment like the guardian does.
- **Block a possible duplicate:** two different children can share a name; the admin knows the class, the app does not.
- **Search Firestore on every keystroke:** Firestore cannot search inside a name, and each search would cost reads.
- **An `enrollmentYear` field:** `createdAt` already says it.

## Consequences

- The teacher records a new student the same day, with or without a parent.
- Enrolling has two outcomes (with or without account); the screen must make clear which one happened.
- The admin's device keeps personal data of minors; logging out must erase the list.
- `students` records written before this ADR have no `createdAt`/`updatedAt`/`deletedAt`, so the list would not see them: a one-time script fills them in.
- The search in "Usuarios y claves" can move from `createdAccounts` to this list, which knows every child.
- Supersedes the part of ADR 0038 that makes the guardian's name and phone required.
