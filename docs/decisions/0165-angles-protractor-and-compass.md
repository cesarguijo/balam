# 0165. Angles on the phone: a protractor and a compass of taps (unit 5)

- **Date:** 2026-12-17
- **Status:** accepted; exercises 1.3–1.5 changed by ADR 0166 (a first proof)

## Context

Unit 5 «Ángulos» (classes `g7-c075` to `g7-c080`) is taught with a
protractor, a ruler and a compass: measure and draw angles (75, 76), the
bisector (77), perpendiculars (78), the perpendicular bisector (79) and the
distance from a point to a line (80). A basic phone has no compass, and
turning things with two fingers is hard on it (ADR 0150, 0157).

The teacher's guide (pp. 128–129) names the two common mistakes with a
protractor: reading the **wrong scale** (140° for 40°, it has two rows of
numbers) and not putting its **centre on the vertex**. Every construction
uses the same moves: arcs from a centre, with the **same radius**, whose
crossings are joined with the ruler.

The project rules still hold: low cognitive load, worked example → similar
problem → less help, no timers, generated numbers, no frameworks, works with
little internet.

## Decision

### 1. Measure and draw angles (classes 75, 76)

- **The protractor is placed with two taps**, like the class 73 ruler
  (ADR 0157): tap the vertex, then a side. It glides into place with its
  centre on the vertex and its 0° on that side. No two-finger turning.
- **Measure:** the pupil reads it and types the number (numeric keyboard).
- **Draw:** the protractor is already on the given side; the pupil drags the
  point at the end of the second side to the mark. It jumps **5° at a time**.
- **Exactness:** angles are generated in steps of 10° on the first screen,
  then 5°. The answer must be exact: with that snap no tolerance is needed.
  At 320 px one degree is about 2 px, finer than a finger.
- **Feedback names the scale:** typing 140 for 40 says «El 0 está a la
  derecha, sobre QP. Lee la fila que empieza en 0».
- **Edge cases:** 0° and 180° are never asked; 90° comes in class 76 as
  «recto». Tapping two sides does nothing: the protractor waits for a vertex.

### 2. Constructions with the compass (classes 77 to 80)

- **A compass of taps:** the first tap is the centre, the second sets the
  opening; after that, each tap on a point draws an arc with **the same
  opening** until «Cambiar abertura». «Same radius» never depends on aim.
- **Crossings become points** the pupil can tap, because the ruler only
  rests on points (ADR 0157). Then the class 73 ruler joins them (two taps
  and «Trazar rayo» / «Trazar recta»).
- **Compass and ruler on the same board:** an exception to «one tool per
  class» (ADR 0149); a construction needs both.
- **Only the part of the arc that is needed is drawn**, not the whole
  circle, so the screen stays clean.
- **Help fades in three screens** (ADR 0151): 1) the book's construction
  plays step by step with «Siguiente»; 2) the pupil builds it with each
  step's prompt; 3) only the task. The end result is checked (the ray goes
  through E), not each arc.
- **Edge case:** if the arcs do not cross (opening too small), no point
  appears and the hint says «Abre más el compás».
- **Class 80** is class 78's perpendicular plus one last step, choosing O; it
  needs no other tool.
- **To refine while building class 77:** how the pupil moves the compass once
  it has the wanted opening, and how the marks (arcs) are placed.

### 3. Practices with generated numbers

| Class | Exercise | Screen | Generated | Trap it looks for |
| --- | --- | --- | --- | --- |
| 75 | Naming | Choose ∠PQR, ∠QPR, ∠RQP | letters | vertex not in the middle |
| 75 | 1.1 Measure | Protractor of two taps + number | angle (10° then 5° steps), its slant | wrong scale |
| 76 | 1.2 Draw | Drag the point to the mark | angle | wrong scale |
| 76 | 1.3 Classify | Choose agudo, recto, obtuso, llano | measure | exactly 90° and 180° |
| 76 | 1.4 Complement, supplement | Type m∠x | angle (5°–85° complement, 5°–175° supplement) | using 180 for 90 |
| 76 | 1.5 Vertical angles | Type one angle per screen | one angle with 2 lines, then two with 3 lines as in the book | adding to 180 when they are opposite |
| 77–80 | Constructions | Compass + ruler | the figure: angle opening, point position, segment length | — |

- In 1.5 each screen asks **one** angle and the feedback says why
  («opuestos por el vértice: miden lo mismo»). The calculation is one step,
  so guided steps would only add load.
- In the constructions what is generated is **the figure**, so a retry is
  never the same.
- Each practice ends with «Repaso:» screens of the class before.

### 4. Figures

- **Both tools live in the board**, each in its own file
  (`components/board/protractor.js`, `components/board/compass.js`):
  `board.js` keeps the taps, points and Undo, and calls them to draw.
- **Pure logic first**, with tests: `progress/js/angles.js` (classify,
  complement, supplement, vertical angles, angle from three points, the mark
  under a drag) and `progress/js/compass.js` (arc crossings, does a line go
  through a point).
- **Two new `illustration` figures:** an angle with its arc and letter, and
  two or three lines crossing at a point, with angles marked.
- **Board without a grid for angles** (new attribute): slanted sides at any
  degree make the grid a distraction, and it does not measure angles.
- At 320 px the protractor is at most about 280 px wide; its numbers (every
  10°) must be readable without overlapping.

### 5. Order of work

Simplest first: pure logic, static figures and class 76 exercises 1.3–1.5
(no new tool), then the protractor, then the compass. Before each new kind of
screen (the protractor, the construction) **Stitch** proposes a design. If
the group reaches class 75 before the protractor is ready, it is taught in
the notebook with a real protractor; the app only adds practice. The unit
review exam (c081, c082) comes last.

## Alternatives considered

- **Protractor already placed, only read it:** skips step 1 of the book
  (centre on the vertex).
- **Choose the measure among options:** can be guessed and the protractor is
  not used; the wrong scale is kept only as a feedback case.
- **Constructions as guided steps where the pupil picks the right step:**
  recognising a step is not knowing how to do it.
- **Watch an animation, then order the steps:** the pupil only watches;
  kept only as the first, worked-example screen.
- **Guided steps for vertical angles:** more load for a one-step calculation.
- **A separate `<balam-protractor>` component:** repeats taps, points and
  Undo; two ways to do the same thing.
- **Everything inside `board.js`:** a file of over 2000 lines that a teacher
  who is learning cannot read.
- **Book order (75 → 80):** starts with the hardest piece and nothing is
  ready for a long time.

## Consequences

- Pupils construct, as in the notebook, and practice is ready early (class
  76) while the tools are built.
- The board grows two tools and an attribute; splitting them into files keeps
  `board.js` from growing much more.
- Two details of the compass are left open until class 77; they get their own
  ADR if they change this one.
- Class 76 stays without exercise 1.2 until the protractor is done.
