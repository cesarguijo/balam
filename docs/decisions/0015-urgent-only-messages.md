# 0015. Messages are urgent-only and always send a push

- **Date:** 2026-11-29
- **Status:** accepted

## Context

The teacher writes messages to the families of a group (stored as notices in Firestore). Some are urgent for the same day, for example "students leave at 4:30". The family has to see these in time, even when Balam is closed, so they need a push notification.

Families that get too many notifications silence the app, and then they also miss the urgent ones (see [investigacion.md](../investigacion.md)). Each message also costs Firestore reads.

So we had to decide which messages send a push, and where the information that is not urgent goes.

## Decision

**Every message is urgent and every message sends a push.** If it is not urgent, it is not sent as a message.

| Information                | Where it goes                         | Firestore |
| -------------------------- | ------------------------------------- | --------- |
| Urgent, for today          | Message + push notification           | yes       |
| Academic (grades, tasks)   | Notes                                 | yes       |
| Events (dates, ceremonies) | Fixed events section (future feature) | no        |

Events are part of the app's code. They change with a new version (`firebase deploy`), not with Firestore writes. The service worker caches them, so they cost zero reads and work offline.

The screen for writing a message shows a short reminder of the rule, for example: "Only for urgent notices for today. Academic information goes in Notes." The actual text lives in the i18n catalog.

## Alternatives considered

- **A "send push" switch on each message:** one more decision for the teacher every time, and it lets non-urgent messages in. Over time the messages tab fills up and families stop reading it.
- **Push only for some message types (urgent, reminder, info…):** more states for the code, the design and the families, with no clear gain.
- **Events in Firestore:** they change a few times a year. Reading them from Firestore costs reads on every visit, when a new app version is enough.

## Consequences

**We gain:**

- One rule with no exceptions: message = urgent = push. Simpler code (no switch, no message types) and simpler for families.
- Few notifications, so families trust them and do not silence the app.
- Events cost no reads and work offline.

**We accept:**

- **The rule depends on the teacher.** The code cannot tell whether a message is urgent; the reminder on the screen helps, but it does not enforce it.
- **Push needs a Cloud Function**, because the key to send pushes must stay on the server. Cloud Functions need Firebase's Blaze plan (pay as you go). For one class it should stay inside the free quota; we set a budget alert to be sure.
- **On iPhone, push only works if the family installed Balam** on the home screen ([0011](0011-use-without-installing.md) lets them use it without installing). Those families see the message when they open the app.
- Changing an event needs a new deploy.
- **A phone's push registration can die** (the service worker is reinstalled after a new version, or the site data is cleared). Each phone is saved in `pushIds` by its FID. The Cloud Function deletes the FIDs FCM answers with `installation-id-not-registered`, and the families' app saves the phone again once per visit while the notices are on. That costs one write per visit, only for families with push on, and also keeps the groups up to date.

Worth revisiting if teachers start sending non-urgent messages often, or if events change so often that a deploy each time is a burden.
