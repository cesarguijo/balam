# Figma components

Plan to refine, one by one, the components of the family app screens
(progress, path, task, help and practice). The Stitch screens are a draft;
each component is rebuilt in Figma before it is coded.

## Workflow for each component

1. Copy it from the **Draft** page to the **Components** page.
2. Rebuild it with **auto layout** and **variables only** (no loose colors or
   sizes).
3. Create its **variants** (the states in the table).
4. Check text contrast ≥ 4.5:1, touch targets ≥ 48 px and 320 px width.
5. Replace it in the draft screens.
6. Mark it as done in the table.

Before the first component: check that the variables exist for the state
colors, spacing, corner radius and font sizes.

## Components

Ordered from small to large: each one can use the ones above it.

| # | Component | Description | Variants | Code | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | `status-label` | Colored bold text that tells the state of a class. No icon: the icon lives in `class-marker`. Colors come from the `status/*` role variables. | mastered, reviewed, needs-fixing, not-reviewed, pending, current ("En curso", pending color), future | New | Done |
| 2 | `class-marker` | 48 × 48 carved stone (+4 px lip) that shows a class state with an icon. Facets are translucent white / blue-800 layers over the state fill. Always paired with a `status-label`. | mastered (ek-star: the Maya glyph Ek’, star and guide), reviewed (check), needs-fixing (alert triangle), not-reviewed (clock), pending (pencil), current (jaguar illustration), future (light stone, lock) | New | Done |
| 3 | `button` | Main action of a screen. Its tokens already exist (no CSS yet); check the Figma component matches them. | type: primary, secondary, tertiary · tone: default, danger · state: default, pressed, disabled, loading | Tokens only | Done |
| 4 | `callout` | Box with a short tip for the parent or the student. One component with an optional title, a swappable icon and a `tone`. Also used as the feedback message after an answer. No red: a wrong answer uses calm earth tones and a retry icon. | tone: neutral, success, retry · title on/off · icon swap | New | Done |
| 5 | `answer-option` | One choice in a practice question. Min height 56 px. The icon is absolutely positioned so the text never moves. Wrong uses sand-200 + brown-700 and a retry icon, not red. | default, correct, wrong, disabled | New | Done |
| 6 | `feedback-message` | Message after an answer that explains why, about the task, not the person. Built as the `tone` property of `callout` (success, retry). | — | — | Merged into `callout` |
| 7 | `exercise-block` | Book exercise: slanted tag (book shape, app colors: blue-800 + amber-200, no pink), statement and items in one column. Items are `exercise-item` instances. | type: task (statement + all items), to-fix (card + title + only items to fix) | New | Done |
| 8 | `progress-bar` | Shows how far along something is. Fill blue-800, track blue-200. The label is separate text, not part of the bar. The colored per-class bar in the progress screen was dropped: the counts text says the same. | type: course (8 px), steps (6 px, equal segments) | New | Done |
| 9 | `path-row` | One class on the path: `class-marker` + title + `status-label` + chevron (all but future). Min height 56 px, the whole row is tappable. Current wraps the whole row in an amber card with the "Ana va aquí" tag. | state: mastered, reviewed, needs-fixing, not-reviewed, pending, current, future | New | Done |
| 9b | `path-connector` | Stone ladder between two rows, 12 px wide, repeated 12 × 8 tile. Warm above the current class, gray from it down. | done, future | Inside `path-row` (CSS `::before`, no own element) | Done |
| 10 | `task-card` | Not needed: "What to do now" is a list of `path-row` (connector none) inside the existing `card`. The logic picks which classes enter the list. | — | — | Dropped |
| 11 | `lesson-block` | A lesson on the path with its classes and goal pyramid. Done uses a purple background instead of a symbol. | open, done, coming-soon | New | Done |
| 12 | `icon` | One line icon, 24 × 24, stroke 2, round caps, no fill. One variant per icon, named like the keys in `public/js/icons.js`. Other components use it with instance swap and set its color. | name: clock, check, lock, edit, refresh, pyramid, alert, bulb, chevron-right, chevron-down… | Partly (icons.js) | To do |
| 13 | `illustration` | A small drawing that explains an idea in a practice question, not a line icon. Uses palette colors only, no text inside. | name: clock-before, clock-now, clock-after… | Partly (clocks) | Partly |

## Notes

- States come from ADR 0019 and ADR 0020.
- Names match the future custom elements and BEM blocks (ADR 0003, 0005).
