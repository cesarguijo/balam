# 0013. Two-pane layout for teachers on desktop

- **Date:** 2026-11-28
- **Status:** accepted

## Context

Teachers often work on a computer. On a wide screen, the phone flow (one screen at a time: groups → a group's messages → back → another group) wastes space and adds steps: to switch groups the teacher has to go back first. Desktop apps that teachers already know, such as WhatsApp Web, show the list and the open item side by side, with the main navigation on the left.

On phones the app must keep working as it does now. The families' app is not affected.

## Decision

The teacher layout (`showTeacher`) has two slots: a **primary** screen (a main section, such as the groups list) and an optional **secondary** screen opened from it (such as a group's messages). Each route in `teachers/js/router.js` says what goes in each slot and, when the address is not the nav item's own, which `section` the nav bar marks:

```js
'#/group-messages': (app, params) =>
  showTeacher(app, {
    primary: showGroups,
    secondary: (box) => showGroupMessage(box, params),
    section: '#/groups',
  }),
```

The layout decides how it looks, only with CSS (`teachers.css`):

- **Phone (up to 1024 px):** one screen at a time, nav bar at the bottom. When there is a secondary screen, it covers everything and the primary screen and the nav bar are hidden.
- **Desktop (from 1025 px):** three columns: nav rail | primary | secondary (`auto 1fr 2fr`). The same nav bar turns vertical and becomes a rail.

Screens do not know about the layout: `showGroupMessage` only draws the chat. The one exception is that the chat hides its back arrow on desktop, because the list is already visible.

## Alternatives considered

- **Each secondary screen draws its own list** (our first try): the list had to be repeated in every secondary screen, and the layout CSS spread across screens with `:has()` and `#app` rules.
- **Nav bar at the bottom of the left column:** it worked, but it looked like a stretched phone and took vertical space, which desktop screens lack.
- **Tabs at the top of the left column:** four sections with labels do not fit well, and it is a different pattern from the phone.

## Consequences

- Switching groups takes one click, with a pattern teachers already know.
- The layout lives in one place. A new secondary screen (for example, a student's grades) only needs a new route.
- It is only CSS: no extra JavaScript, and phones download nothing new.
- A secondary route also draws its primary screen, even on phones where it is hidden. Today this is cheap (the groups come from the session, no Firestore reads). If a primary screen starts reading Firestore, revisit this so phones do not pay for a hidden screen.
- The 1025 px breakpoint is repeated in several CSS files, because CSS variables do not work inside media queries.
- On desktop, the right column is empty until a secondary screen is open; it needs an empty state.
- Revisit if the families' app needs the same layout: then the layout would move to shared components.
