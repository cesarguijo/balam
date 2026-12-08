# 0022. Practice from templates, with mistakes retried at the end

- **Date:** 2026-12-02
- **Status:** proposed

## Context

Each exercise has a short practice (ADR 0021). With fixed questions, a child
who gets one wrong and sees it again can remember the answer instead of
understanding the idea. The review of Lesson 1 also showed that exercises 1
to 7 are the same question in different settings (temperature, sea level,
directions, time, numbers around zero): a number and a word that decides the
sign.

Practice must end, and it must not feel like pressure (Sweller, Rohrer; see
`docs/investigacion.md`).

## Decision

Practice questions come from **templates**: a sentence with blanks and a pure
function that fills them with a number and a case, and works out the answer
and the wrong options. Example:

```js
{
  template: 'Expresa {n} minutos {when} de ahora.',
  cases: [
    { when: 'antes', sign: '-' },
    { when: 'después', sign: '+' },
  ],
}
```

One practice runs like this:

1. Each template is asked **twice**, one question per case when it has two
   cases (for example, one "antes" and one "después").
2. A wrong answer shows its feedback and is **moved to the end**, as a new
   question from the same template with other numbers.
3. If that retry at the end is wrong again, the child **can only correct it**:
   they see the solution, tap "Volver a intentar" and choose again until they
   get it. Then the practice
   ends.

So a practice has at most 2 questions per template plus one per mistake, and
there is always some time between a mistake and its retry.

Each template says its `type` (e.g. `'sign'`), and `fillTemplate` picks the
function that fills it. A new kind of question adds a type and its function.

An exercise may have **several templates** (a list), because one exercise can
ask different kinds of question, for example "Expresa 25 m bajo el nivel del
mar" and "Un submarino está en -25 m. ¿Está sobre o bajo?". Each template
asks all its cases, and a mistake comes back from the template it came from.

The lesson's written questions are now templates, except the number line where
the child has to move a point: it keeps its written form. The arrows on the
number line are a template too, which draws the arrow from its number.

Types in use: `sign`, `pick` (a value with a sign and two words), `compare`
(`<` or `>`, also with absolute values), `absolute`, `arrow`, `integer`, `fraction`,
`rational`, `set` (the box of a number), `simplify` (the factor of a fraction and its simplest form), and `division`.

## Alternatives considered

- **Fixed questions:** simple, but a retry repeats the same numbers, so it
  tests memory, not the idea.
- **Ask again right away until 3 right answers, at most 3 mistakes:** the
  retry comes right after the feedback, so the child repeats what they just
  read; and the end depends on a limit that feels arbitrary.

## Consequences

- One template serves many exercises: the "sign from a word" template covers
  exercises 1 to 7 of Lesson 1.
- Templates are logic, so each one needs its pure function and tests in
  `tests/`. Each kind of exercise (sign, `<` / `>`, absolute value, sets,
  fractions) will need its own.
- Exercises that train a visual skill, such as the number line, do not fit a
  text template. They need an interactive illustration and get their own
  decision.
- The lesson file stores templates instead of finished questions, so the
  review page (`public/review/`) must show a few sample questions of each
  template.
