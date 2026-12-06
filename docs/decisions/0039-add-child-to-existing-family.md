# 0039. Add a child to a family that already exists

- **Date:** 2026-12-05
- **Status:** accepted

## Context

Balam Admin enrolls a new family with one child (ADR 0038). When a sibling joins the school, the family already has an account: making a second account would split the notices between two logins. The rules only let an admin _create_ `families/{uid}`, never update it.

Three questions mattered:

- How does the admin find the family? `createdAccounts/{uid}` already has the username and guardian name, and its id is the family's uid.
- Where does the guardian's phone come from? It lives only in `students` (ADR 0038); `families` and `createdAccounts` never hold it.
- How far can the admin change a family document?

## Decision

A new "Agregar alumno" screen lists the families from `createdAccounts`, searchable by username or guardian. After the admin picks one, they fill in the same child fields as in enrollment. One batch then:

- updates `families/{uid}` with `arrayUnion` for the child and its groupId (`arrayUnion` never repeats a group);
- creates `students/{childId}` and `progress/{childId}`.

The guardian is copied from a sibling's `students` record (`where familyUid == uid`, `limit(1)`): one read, and the phone stays in one place.

The rules allow an admin to update `families/{uid}` only if the changed keys are `children` and `groupIds`, and `children` grows by exactly one. Removing, replacing or renaming is refused.

## Alternatives considered

- **Copy the phone into `createdAccounts`:** saves one read, but the personal data would live in two places (against ADR 0038).
- **Ask the guardian's data again:** more typing, and the two records of the same family could disagree.
- **Fill `createdAccounts` for the families made with `scripts/create-family.js`:** those test families have no guardian name, no phone and no `students` record, so they could not be completed anyway. Piece 19 (edit a student's record) fills them in.
- **Let the admin update any field of `families`:** simpler rule, but a mistake could remove a child or change its group.

## Consequences

- Adding a child costs one read (the sibling's record) plus three writes.
- The families app keeps the children on the phone: the new child shows after the family taps "Actualizar datos". The success message tells the admin to say so.
- `createdAccounts` still shows the first child only; it records how the account was created and nobody edits it.
- Families made by the script do not appear in the list until piece 19 gives them a `createdAccounts` and `students` record.
- Moving a child to another group or removing one is not possible from the screen; it would need its own rule.
