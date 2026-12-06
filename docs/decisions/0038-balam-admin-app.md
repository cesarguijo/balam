# 0038. Balam Admin: a third app for student and family records

- **Date:** 2026-12-05
- **Status:** accepted

## Context

Today students and families are created with `scripts/create-family.js`, from the teacher's computer, with the Admin SDK. There is no screen for it. As homeroom teacher, the teacher also has to collect data that no app keeps yet: each student's sex and birth date (for the monthly attendance report and age statistics), the parents' and guardian's contacts, and photos.

The conditions that mattered:

- These are administrative tasks, not classroom tasks, so they do not belong in Balam Docentes.
- For now only the teacher uses it, but other admins may come later.
- It is used mostly on a computer, but in an emergency (a parent comes for their account and it does not exist) it must work on a phone.
- It must not work without internet, but it must open and say so.
- Contacts and birth dates are personal data of minors: families and teachers must never read them.
- Photos must stay on the teacher's device.
- No server and no paid plan.

## Decision

A third app, **Balam Admin**, in `public/admin/`, next to `public/families/` and `public/teachers/` (ADR 0012). It uses the shared code in `public/js/`, `public/components/` and `public/css/`.

**Admin role.** An account is an admin if it has a document in `admins/{uid}`, the same way `teachers/{uid}` makes a teacher (ADR 0010). The document has no fields yet. To add another admin, create another document.

**Families.** A family account gets a `name` (e.g. "Familia López"). If the guardian already has a family, the new child is added to its `children` (and `groupIds`); no new account is created.

**Student records.** A new collection, `students/{childId}`, readable and writable only by admins. `childId` is the same id as in `families/{uid}.children` and `progress/{childId}`.

```js
{
  name, groupId, sex, birthDate, familyUid,
  guardian: { name, phone, relationship }, // name and phone required; relationship optional
  mother: { name, phone },                 // optional
  father: { name, phone },                 // optional
}
```

`families/{uid}` and `progress/{childId}` never hold phones, parents' names or birth dates.

**Creating accounts.** The app opens a second Firebase app instance (`initializeApp(config, 'secondary')`) and creates the family account with `createUserWithEmailAndPassword` there. The admin's session, in the main instance, stays signed in. The secondary instance signs out right after. The form asks the guardian's first and last name in two fields (people write the first name first, and two fields need no comma rule). The username is first name + last name + the enrollment year, in lowercase without spaces or accents (`María López` → `marialopez2026`); the year, not a birth year, so no age is revealed and no extra field is asked. The password is last name + year (`lopez2026`), so families remember it. We accept that someone who knows the family can guess both. If writing the documents fails, the new account is deleted, so the same username can be tried again.

**Initial credentials.** Each enrollment also writes `createdAccounts/{uid}` (username, initial password, names, grade) in the same batch; only admins read it, and nobody edits it. A "Usuarios y claves" screen lists it with a search box, so the admin can give the login back to a parent who lost it. It keeps the password as it was at creation: if the family changes it, the list is out of date. Resetting another account's password is not possible from a browser (only the Admin SDK or a Cloud Function can); it stays in `scripts/create-family.js`.

**Without internet.** A service worker caches the app shell, so the app opens and shows a "no internet" message. Firestore offline persistence stays off: nothing is saved while offline, so nothing can be saved twice or out of order.

**Photos.** Stored only in the device's IndexedDB, never uploaded. An "export backup" button saves them to a file.

**Later, under the same admin-only rule:** personality notes and grades from other subjects. They are not designed yet.

## Alternatives considered

- **Add these screens to Balam Docentes:** mixes classroom and administrative tasks, and any teacher account could reach screens with personal data.
- **Cloud Functions with the Admin SDK:** could also reset forgotten passwords, but needs the paid Blaze plan.
- **Keep the scripts only:** they cannot be used from a phone, and every change needs the terminal.
- **A `role: 'admin'` field in a user document:** one more pattern to learn; `admins/{uid}` follows the one `teachers/{uid}` already uses.
- **Put contacts in `families/{uid}`:** the family could read the other parent's phone, and the document grows for every read the families app does.
- **Photos in Firebase Storage:** costs storage and transfer, and puts images of minors in the cloud.

## Consequences

**We gain:**

- Students and families are created from a screen, on a computer or a phone.
- Personal data lives in one place that only admins can read.
- Adding an admin is adding one document.
- No server and no cost.

**We accept:**

- A forgotten password cannot be reset from Balam Admin: `scripts/create-family.js` still does it.
- Each rule check for an admin reads `admins/{uid}` (`get()`): one more Firestore read per request.
- Creating a student writes four documents (`createdAccounts`, `families`, `students`, `progress`); they must be written together in one batch so they never disagree. The rules let an admin create (not update) `families/{uid}` and `progress/{childId}`.
- Photos are lost if the device is lost or the browser data is cleared, unless there is a backup.
- The current families have no `name` and no `students` record; they must be filled in from Balam Admin.

**Revisit the decision if:** someone other than the teacher needs to reset passwords (Cloud Functions), admins need different permissions from each other (then roles need fields), or photos must be seen on more than one device.
